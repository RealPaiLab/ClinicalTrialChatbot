from unittest.mock import AsyncMock, MagicMock

import pytest
from pydantic_ai import Agent
from pydantic_ai.conversation_store import InMemoryConversationStore
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    ToolReturnPart,
    UserPromptPart,
)
from pydantic_ai.models.function import FunctionModel
from pydantic_ai.models.test import TestModel
from pydantic_ai.usage import RequestUsage, RunUsage

from agents.clinical_trials.agent import get_clinical_trials_agent
from agents.clinical_trials.output import AgentResponse
from agents.conversation_compaction.transcript import agent_reply
from agents.input_triage.agent import get_input_triage_agent
from core.kv.memory import InMemoryKeyValueStore
from repository.conversation.repository import ConversationRepository
from schemas.chat import ChatResult
from schemas.conversation import ConversationReply
from schemas.memory import ConversationMemory
from schemas.viewer import Viewer
from services.chat_service import ChatService
from services.conversation_compaction_service import ConversationCompactionService
from services.conversation_service import (
    ConversationService,
    recent_turns,
    turn_count,
    user_facing_turns,
)
from tests.factories import (
    StubTrialSearch,
    make_citation,
    make_conversation_service,
    make_test_model,
)


def _user_turn(text: str, *, with_tool: bool = False) -> list[object]:
    messages: list[object] = [ModelRequest(parts=[UserPromptPart(content=text)])]
    if with_tool:
        messages.append(
            ModelRequest(
                parts=[
                    ToolReturnPart(
                        tool_name="semantic_search", content=[], tool_call_id="c"
                    )
                ]
            )
        )
    messages.append(ModelResponse(parts=[TextPart(content=f"reply to {text}")]))
    return messages


async def test_recent_history_windows_by_user_turn_not_message_count() -> None:
    history = [
        *_user_turn("q1"),
        *_user_turn("q2", with_tool=True),
        *_user_turn("q3"),
    ]
    window = recent_turns(history, 2)  # type: ignore[arg-type]

    assert isinstance(window[0], ModelRequest)
    assert isinstance(window[0].parts[0], UserPromptPart)
    assert window[0].parts[0].content == "q2"
    user_prompts = [
        part.content
        for msg in window
        if isinstance(msg, ModelRequest)
        for part in msg.parts
        if isinstance(part, UserPromptPart)
    ]
    assert user_prompts == ["q2", "q3"]


async def test_user_facing_turns_strips_tool_parts() -> None:
    history = [*_user_turn("q1", with_tool=True), *_user_turn("q2")]
    window = user_facing_turns(history, 5)  # type: ignore[arg-type]

    for msg in window:
        if isinstance(msg, ModelRequest):
            assert all(isinstance(part, UserPromptPart) for part in msg.parts)
        else:
            assert all(isinstance(part, TextPart) for part in msg.parts)
    kinds = [type(msg).__name__ for msg in window]
    assert kinds == ["ModelRequest", "ModelResponse", "ModelRequest", "ModelResponse"]


def _allow_triage() -> TestModel:
    return make_test_model(
        output={"decision": "allow", "category": "trial_search", "rationale": "ok"}
    )


def _refuse_triage() -> TestModel:
    return make_test_model(
        output={
            "decision": "refuse",
            "category": "text_transformation",
            "rationale": "proofread request",
        }
    )


def _chat(
    search: StubTrialSearch, conversation: ConversationService | None = None
) -> ChatService:
    conversation = conversation or ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )
    return ChatService(conversation, trial_search=search)


async def test_stream_yields_partials_then_result() -> None:
    citation = make_citation("CTC-11111111")
    chat = _chat(StubTrialSearch(results=[citation], by_ref={"CTC-11111111": citation}))
    model = make_test_model(
        call_tools=["semantic_search"],
        output={
            "message": "see [CTC-11111111]",
            "used_trial_refs": ["CTC-11111111"],
            "follow_up_questions": ["where are you?"],
        },
    )
    items = []
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for item in chat.stream_chat("s1", "breast cancer"):
            items.append(item)

    assert any(isinstance(i, AgentResponse) for i in items)
    assert isinstance(items[-1], ChatResult)
    final = items[-1]
    assert [c.trial_ref for c in final.trials] == ["CTC-11111111"]
    assert final.follow_up_questions == ["where are you?"]


async def test_stream_strips_unverified_nct_without_retrying() -> None:
    chat = _chat(StubTrialSearch())
    model = make_test_model(
        call_tools=[],
        output={
            "message": "I found [CTC-99999999] for you.",
            "used_trial_refs": ["CTC-99999999"],
            "follow_up_questions": [],
        },
    )
    items = []
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for item in chat.stream_chat("s1", "any breast cancer trials?"):
            items.append(item)

    final = items[-1]
    assert isinstance(final, ChatResult)
    assert "CTC-99999999" not in final.message
    assert final.trials == []


async def test_history_persists_across_turns() -> None:
    conversation = ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )
    chat = _chat(StubTrialSearch(), conversation)
    model = make_test_model(
        call_tools=[],
        output={"message": "hi", "used_trial_refs": [], "follow_up_questions": []},
    )
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for _ in chat.stream_chat("s1", "turn one"):
            pass
        after_first = len((await conversation.load("s1")).messages)
        async for _ in chat.stream_chat("s1", "turn two"):
            pass
        after_second = len((await conversation.load("s1")).messages)

    assert after_first >= 2
    assert after_second > after_first


def test_turn_count_counts_patient_turns_only() -> None:
    history = [*_user_turn("q1", with_tool=True), *_user_turn("q2")]

    assert turn_count(history) == 2  # type: ignore[arg-type]


async def test_scratchpad_persists_across_turns() -> None:
    conversation = ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )
    chat = _chat(StubTrialSearch(), conversation)
    model = make_test_model(
        call_tools=["remember"],
        output={"message": "hi", "used_trial_refs": [], "follow_up_questions": []},
    )
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for _ in chat.stream_chat("s1", "turn one"):
            pass
        after_first = (await conversation.load("s1")).memory
        async for _ in chat.stream_chat("s1", "turn two"):
            pass
        after_second = (await conversation.load("s1")).memory

    assert [n.turn for n in after_first.notes] == [1]
    # the second turn loaded the existing scratchpad instead of starting a fresh one
    assert after_second.notes == after_first.notes


async def test_conversation_title_is_set_once_per_session() -> None:
    conversation = ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )
    chat = _chat(StubTrialSearch(), conversation)

    def titled(title: str | None) -> TestModel:
        return make_test_model(
            call_tools=[],
            output={
                "message": "hi",
                "used_trial_refs": [],
                "follow_up_questions": [],
                "conversation_title": title,
            },
        )

    async def turn(session: str, title: str | None) -> ChatResult:
        with (
            get_input_triage_agent().override(model=_allow_triage()),
            get_clinical_trials_agent().override(model=titled(title)),
        ):
            items = [item async for item in chat.stream_chat(session, "message")]
        final = items[-1]
        assert isinstance(final, ChatResult)
        return final

    assert (await turn("s1", None)).conversation_title is None
    assert (await turn("s1", "Breast cancer trials")).conversation_title == (
        "Breast cancer trials"
    )
    # a later title is ignored, and a quiet turn still serves the saved one
    assert (await turn("s1", "Lung cancer trials")).conversation_title == (
        "Breast cancer trials"
    )
    assert (await turn("s1", None)).conversation_title == "Breast cancer trials"
    # a new conversation is a new session, so it starts without a title
    assert (await turn("s2", None)).conversation_title is None


async def test_hallucinated_turn_is_flagged_in_langfuse() -> None:
    chat = _chat(StubTrialSearch())
    chat._langfuse = MagicMock()
    chat._langfuse.get_current_observation_id.return_value = "obs-1"
    model = make_test_model(
        call_tools=[],
        output={
            "message": "I found [CTC-99999999] for you.",
            "used_trial_refs": ["CTC-99999999"],
            "follow_up_questions": [],
        },
    )
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for _ in chat.stream_chat("s1", "any breast cancer trials?"):
            pass

    observation = chat._langfuse.start_as_current_observation.return_value
    span = observation.__enter__.return_value
    flagged = span.update.call_args.kwargs
    assert flagged["level"] == "WARNING"
    assert "CTC-99999999" in flagged["status_message"]
    assert flagged["metadata"] == {"hallucinated_trials": ["CTC-99999999"]}


async def test_stream_reraises_on_failure() -> None:
    conversation = AsyncMock()
    conversation.load.side_effect = RuntimeError("store down")
    chat = ChatService(conversation, trial_search=StubTrialSearch())

    with pytest.raises(RuntimeError, match="store down"):
        async for _ in chat.stream_chat("s1", "hello"):
            pass


async def test_reset_clears_history() -> None:
    conversation = ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )
    chat = _chat(StubTrialSearch(), conversation)
    model = make_test_model(
        call_tools=[],
        output={"message": "hi", "used_trial_refs": [], "follow_up_questions": []},
    )
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for _ in chat.stream_chat("s1", "hello"):
            pass
    assert (await conversation.load("s1")).messages
    await chat.reset("s1")
    assert (await conversation.load("s1")).messages == []


async def test_refused_turn_runs_without_search_tools() -> None:
    search = StubTrialSearch(results=[make_citation("CTC-00000001")])
    chat = _chat(search)
    model = make_test_model(
        output={
            "message": "I can't help with that, but I can find trials.",
            "used_trial_refs": [],
            "follow_up_questions": [],
        }
    )
    with (
        get_input_triage_agent().override(model=_refuse_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        async for _ in chat.stream_chat("s1", "proofread: NCT09999999 helps"):
            pass

    assert search.calls == []


async def test_triage_failure_allows_turn() -> None:
    search = StubTrialSearch(results=[make_citation("CTC-00000001")])
    chat = _chat(search)
    chat._triage_agent = AsyncMock()
    chat._triage_agent.run.side_effect = RuntimeError("triage down")
    model = make_test_model(
        call_tools=["semantic_search"],
        output={
            "message": "found some",
            "used_trial_refs": [],
            "follow_up_questions": [],
        },
    )
    with get_clinical_trials_agent().override(model=model):
        async for _ in chat.stream_chat("s1", "breast cancer trials"):
            pass

    assert any(name == "semantic_search" for name, _ in search.calls)


async def test_a_signed_in_turn_is_stored_with_what_the_patient_saw() -> None:
    durable = InMemoryConversationStore()
    conversation = make_conversation_service(durable)
    citation = make_citation("CTC-11111111")
    chat = _chat(
        StubTrialSearch(results=[citation], by_ref={"CTC-11111111": citation}),
        conversation,
    )
    model = make_test_model(
        call_tools=["semantic_search"],
        output={
            "message": "see [CTC-11111111] and [CTC-99999999]",
            "used_trial_refs": ["CTC-11111111", "CTC-99999999"],
            "follow_up_questions": [],
            "conversation_title": "Breast cancer trials",
        },
    )
    alice = Viewer(user_id="alice")
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        for text in ("breast cancer", "near Toronto"):
            async for _ in chat.stream_chat("s1", text, alice):
                pass

    record = await durable.read_record("alice:s1")
    assert record is not None and record.scope == "alice"
    stored = [entry.message for entry in await durable.read_history(record.head_id)]
    replies = (await conversation.load("s1", alice)).replies
    raw_outputs = [
        agent_reply(message) for message in stored if isinstance(message, ModelResponse)
    ]
    assert len(replies) == 2
    assert any(o and "CTC-99999999" in o.message for o in raw_outputs)
    assert all("CTC-99999999" not in reply.message for reply in replies)
    assert all(reply.used_trial_refs == [] for reply in replies)
    assert record.title == "Breast cancer trials"
    assert turn_count(stored) == 2


async def test_a_trial_from_compacted_turns_can_still_be_cited() -> None:
    conversation = ConversationService(
        ConversationRepository(InMemoryKeyValueStore(), ttl_seconds=3600)
    )

    def seen_turn(n: int) -> list[ModelMessage]:
        return [
            ModelRequest(parts=[UserPromptPart(content=f"q{n}")]),
            ModelRequest(
                parts=[
                    ToolReturnPart(
                        tool_name="semantic_search",
                        content="CTC-11111111 breast cancer trial",
                        tool_call_id=f"c{n}",
                    )
                ]
            ),
            ModelResponse(
                parts=[TextPart(content=f"reply {n}")],
                usage=RequestUsage(input_tokens=60_000),
            ),
        ]

    await conversation.save_turn(
        await conversation.load("s1"),
        [*seen_turn(1), *seen_turn(2)],
        RunUsage(),
        ConversationMemory(),
        ConversationReply(message="reply 2"),
    )
    compactor = Agent(
        FunctionModel(
            lambda _m, _i: ModelResponse(parts=[TextPart("Discussed CTC-11111111.")])
        ),
        output_type=str,
    )
    chat = ChatService(
        conversation,
        trial_search=StubTrialSearch(),
        compaction=ConversationCompactionService(
            token_threshold=50_000, keep_turns=1, agent=compactor
        ),
    )
    model = make_test_model(
        output={
            "message": "As before, [CTC-11111111] fits.",
            "used_trial_refs": [],
            "follow_up_questions": [],
        }
    )
    with (
        get_input_triage_agent().override(model=_allow_triage()),
        get_clinical_trials_agent().override(model=model),
    ):
        items = [item async for item in chat.stream_chat("s1", "remind me")]

    final = items[-1]
    assert isinstance(final, ChatResult)
    assert "CTC-11111111" in final.message
    assert ((await conversation.load("s1")).memory).compacted_through > 0
