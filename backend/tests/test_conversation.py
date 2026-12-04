import time

import pytest
from pydantic_ai.conversation_store import InMemoryConversationStore
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    ToolCallPart,
    ToolReturnPart,
    UserPromptPart,
)
from pydantic_ai.usage import RunUsage

from agents.clinical_trials.guards import conversation_nct_numbers
from core.kv import factory as kv_factory
from core.kv.factory import _STORE_BUILDERS, get_key_value_store
from core.kv.memory import InMemoryKeyValueStore
from core.kv.redis import RedisKeyValueStore
from schemas.conversation import ConversationReply
from schemas.memory import ConversationMemory
from schemas.viewer import Viewer
from services.conversation_service import ConversationService
from tests.factories import (
    CountingConversationStore,
    FakeRedis,
    make_conversation_service,
)

ALICE = Viewer(user_id="alice")
ANONYMOUS = Viewer(user_id="anon-1", is_anonymous=True)


def _turn(n: int = 1) -> list[ModelMessage]:
    return [
        ModelRequest(parts=[UserPromptPart(content=f"question {n}")]),
        ModelResponse(parts=[TextPart(content=f"answer {n}")]),
    ]


def _scratchpad(title: str | None = None) -> ConversationMemory:
    memory = ConversationMemory(title=title)
    memory.record(1, "Lives in Thunder Bay")
    return memory


async def _chat(
    service: ConversationService, viewer: Viewer, session: str = "s1", n: int = 1
) -> None:
    snapshot = await service.load(session, viewer)
    await service.save_turn(
        snapshot,
        _turn(n),
        RunUsage(requests=1),
        _scratchpad(title="Thunder Bay"),
        ConversationReply(message=f"answer {n}"),
    )


async def test_a_turn_round_trips_through_the_snapshot() -> None:
    service = make_conversation_service()
    await _chat(service, ANONYMOUS)
    await _chat(service, ANONYMOUS, n=2)

    snapshot = await service.load("s1", ANONYMOUS)

    assert len(snapshot.messages) == 4
    assert [n.text for n in snapshot.memory.notes] == ["Lives in Thunder Bay"]
    assert [r.message for r in snapshot.replies] == ["answer 1", "answer 2"]
    assert snapshot.usage.requests == 2


async def test_tool_parts_survive_the_snapshot() -> None:
    """Tool calls and returns must round-trip: conversation_nct_numbers reads them."""
    service = make_conversation_service()
    snapshot = await service.load("s1", ANONYMOUS)
    messages: list[ModelMessage] = [
        ModelRequest(parts=[UserPromptPart(content="breast cancer")]),
        ModelResponse(parts=[ToolCallPart("semantic_search", {}, tool_call_id="c1")]),
        ModelRequest(
            parts=[
                ToolReturnPart(
                    tool_name="semantic_search",
                    content=[{"nct_number": "NCT03333333"}],
                    tool_call_id="c1",
                )
            ]
        ),
    ]
    await service.save_turn(
        snapshot,
        messages,
        RunUsage(),
        ConversationMemory(),
        ConversationReply(message="x"),
    )

    reloaded = await service.load("s1", ANONYMOUS)
    assert conversation_nct_numbers(reloaded.messages) == {"NCT03333333"}


async def test_an_anonymous_session_expires_with_its_snapshot(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    clock = {"now": 1000.0}
    monkeypatch.setattr(time, "monotonic", lambda: clock["now"])
    durable = InMemoryConversationStore()
    service = make_conversation_service(durable)
    await _chat(service, ANONYMOUS)

    clock["now"] = 1000.0 + 3601
    assert (await service.load("s1", ANONYMOUS)).messages == []
    assert await durable.list_conversations() == []


async def test_an_unreadable_snapshot_reads_as_a_new_session() -> None:
    kv = InMemoryKeyValueStore()
    service = make_conversation_service(kv=kv)
    await _chat(service, ANONYMOUS)
    for key in list(kv._entries):
        await kv.set(key, b"{not json", ttl_seconds=60)

    assert (await service.load("s1", ANONYMOUS)).messages == []


async def test_a_signed_in_conversation_outlives_its_snapshot() -> None:
    kv = InMemoryKeyValueStore()
    service = make_conversation_service(InMemoryConversationStore(), kv)
    await _chat(service, ALICE)
    await _chat(service, ALICE, n=2)
    kv._entries.clear()

    snapshot = await service.load("s1", ALICE)

    assert len(snapshot.messages) == 4
    assert snapshot.memory.title == "Thunder Bay"
    assert [n.text for n in snapshot.memory.notes] == ["Lives in Thunder Bay"]
    assert [r.message for r in snapshot.replies] == ["answer 1", "answer 2"]


async def test_turns_read_from_the_cache_not_postgres() -> None:
    durable = CountingConversationStore()
    service = make_conversation_service(durable)
    await _chat(service, ALICE)
    first_turn_reads = durable.reads
    await _chat(service, ALICE, n=2)
    await _chat(service, ALICE, n=3)

    # only the very first load misses the cache and asks Postgres
    assert first_turn_reads == 1
    assert durable.reads == 1


async def test_a_turn_saved_by_another_tab_is_kept() -> None:
    service = make_conversation_service(InMemoryConversationStore())
    await _chat(service, ALICE)
    stale = await service.load("s1", ALICE)
    await _chat(service, ALICE, n=2)

    await service.save_turn(
        stale,
        _turn(3),
        RunUsage(),
        _scratchpad(),
        ConversationReply(message="answer 3"),
    )

    snapshot = await service.load("s1", ALICE)
    assert [r.message for r in snapshot.replies] == ["answer 1", "answer 2", "answer 3"]
    assert len(snapshot.messages) == 6


async def test_conversations_are_listed_and_deleted_per_user() -> None:
    durable = InMemoryConversationStore()
    service = make_conversation_service(durable)
    bob = Viewer(user_id="bob")
    await _chat(service, ALICE, session="s1")
    await _chat(service, bob, session="s1")

    listed = await service.list_for(ALICE, limit=10)
    assert [(item.id, item.title) for item in listed] == [("s1", "Thunder Bay")]

    assert await service.delete("s1", ALICE)
    assert (await service.load("s1", ALICE)).messages == []
    assert len((await service.load("s1", bob)).messages) == 2
    assert not await service.delete("s1", ALICE)


async def test_redis_keeps_each_snapshot_under_its_ttl() -> None:
    redis = FakeRedis()
    service = make_conversation_service(kv=RedisKeyValueStore(redis))  # type: ignore[arg-type]
    await _chat(service, ANONYMOUS)

    assert redis.ttls == {"conv:v2:anon-1:s1": 3600}


async def test_a_redis_outage_degrades_to_a_new_session() -> None:
    service = make_conversation_service(kv=RedisKeyValueStore(FakeRedis(fail=True)))  # type: ignore[arg-type]
    await _chat(service, ANONYMOUS)

    assert (await service.load("s1", ANONYMOUS)).messages == []


async def test_a_redis_outage_still_serves_signed_in_users_from_postgres() -> None:
    service = make_conversation_service(
        InMemoryConversationStore(),
        RedisKeyValueStore(FakeRedis(fail=True)),  # type: ignore[arg-type]
    )
    await _chat(service, ALICE)

    assert len((await service.load("s1", ALICE)).messages) == 2


def test_factory_builds_each_store(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(kv_factory, "get_redis_client", lambda: FakeRedis())
    assert isinstance(_STORE_BUILDERS["memory"](), InMemoryKeyValueStore)
    assert isinstance(_STORE_BUILDERS["redis"](), RedisKeyValueStore)


def test_get_key_value_store_builds_the_configured_store(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    fake = type("S", (), {"conversation_store": "memory"})
    monkeypatch.setattr(kv_factory, "get_settings", fake)
    get_key_value_store.cache_clear()
    assert isinstance(get_key_value_store(), InMemoryKeyValueStore)
    get_key_value_store.cache_clear()


def test_get_key_value_store_unknown_store_raises(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    fake = type("S", (), {"conversation_store": "bogus"})
    monkeypatch.setattr(kv_factory, "get_settings", fake)
    get_key_value_store.cache_clear()
    with pytest.raises(ValueError):
        get_key_value_store()
    get_key_value_store.cache_clear()
