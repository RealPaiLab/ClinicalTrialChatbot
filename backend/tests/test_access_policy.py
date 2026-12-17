from __future__ import annotations

import json
import os
import subprocess
import sys
from collections.abc import Iterator
from pathlib import Path
from unittest.mock import MagicMock
from uuid import uuid4

import httpx2
import pytest
from fastapi import HTTPException, Request
from fastapi.dependencies.models import Dependant
from fastapi.routing import APIRoute, RouteContext, iter_route_contexts
from fastapi.testclient import TestClient
from pydantic_ai.conversation_store import InMemoryConversationStore
from pydantic_ai.messages import ModelRequest, UserPromptPart
from pydantic_ai.usage import RunUsage

from core import dependencies
from core.access import ACCESS_KEY, Access
from core.config import get_settings
from core.langfuse import get_langfuse_client, trace_id_from_session
from main import app
from repository.auth_session_repository import AuthSessionRepository
from schemas.conversation import ConversationReply
from schemas.memory import ConversationMemory
from schemas.viewer import Viewer
from services.conversation_history_service import ConversationHistoryService
from services.conversation_service import ConversationService
from tests.factories import (
    StubAuthSessions,
    StubChatService,
    StubTrialSearch,
    StubTurnstile,
    make_conversation_service,
)

ALICE = "user-alice"
BOB = "user-bob"
GUEST = "anon-guest"
SHARED_SESSION = "same-session-id"


def _api_routes() -> list[RouteContext]:
    return [
        context
        for context in iter_route_contexts(app.routes)
        if isinstance(context.route, APIRoute)
    ]


def _policy(route: RouteContext) -> Access:
    return Access((route.openapi_extra or {})[ACCESS_KEY])


def _depends_on_viewer(dependant: Dependant) -> bool:
    return any(
        dep.call is dependencies.get_viewer or _depends_on_viewer(dep)
        for dep in dependant.dependencies
    )


def test_every_route_declares_an_access_policy() -> None:
    assert "/chat/stream" in [route.path for route in _api_routes()]
    missing = [
        f"{sorted(route.methods or ())} {route.path}"
        for route in _api_routes()
        if ACCESS_KEY not in (route.openapi_extra or {})
    ]
    assert missing == []
    for route in _api_routes():
        _policy(route)


def test_public_routes_never_resolve_the_caller() -> None:
    """Public routes answer everyone identically and never call the auth service."""
    leaking = [
        route.path
        for route in _api_routes()
        if _policy(route) is Access.PUBLIC and _depends_on_viewer(route.dependant)
    ]
    assert leaking == []


def test_session_routes_resolve_the_caller() -> None:
    unchecked = [
        route.path
        for route in _api_routes()
        if _policy(route) is Access.AUTH_SESSION
        and not _depends_on_viewer(route.dependant)
    ]
    assert unchecked == []


def test_signed_in_routes_turn_anonymous_callers_away() -> None:
    unchecked = [
        route.path
        for route in _api_routes()
        if _policy(route) is Access.SIGNED_IN
        and not any(
            dep.call is dependencies.get_signed_in_viewer
            for dep in route.dependant.dependencies
        )
    ]
    assert unchecked == []


def test_dev_only_routes_are_not_mounted_in_production() -> None:
    script = (
        "import json, main; from fastapi.routing import APIRoute, iter_route_contexts;"
        "print(json.dumps([[r.path, (r.openapi_extra or {}).get('x-access')]"
        " for r in iter_route_contexts(main.app.routes)"
        " if isinstance(r.route, APIRoute)]))"
    )
    result = subprocess.run(
        [sys.executable, "-c", script],
        cwd=Path(__file__).resolve().parents[1],
        env={**os.environ, "ENVIRONMENT": "production"},
        capture_output=True,
        text=True,
        check=True,
    )
    routes = json.loads(result.stdout.strip().splitlines()[-1])
    assert "/chat/stream" in [path for path, _ in routes]
    assert [path for path, policy in routes if policy == Access.DEV_ONLY] == []
    assert "/docs" not in [path for path, _ in routes]


@pytest.fixture
def chat_service() -> StubChatService:
    return StubChatService()


@pytest.fixture
def langfuse() -> MagicMock:
    return MagicMock()


@pytest.fixture
def durable() -> InMemoryConversationStore:
    return InMemoryConversationStore()


@pytest.fixture
def conversations(durable: InMemoryConversationStore) -> ConversationService:
    return make_conversation_service(durable)


@pytest.fixture
def client(
    chat_service: StubChatService,
    langfuse: MagicMock,
    conversations: ConversationService,
) -> Iterator[TestClient]:
    sessions = StubAuthSessions(
        {
            ALICE: Viewer(user_id=ALICE),
            BOB: Viewer(user_id=BOB),
            GUEST: Viewer(user_id=GUEST, is_anonymous=True),
        }
    )
    app.dependency_overrides.update(
        {
            dependencies.get_auth_session_repository: lambda: sessions,
            dependencies.get_chat_service: lambda: chat_service,
            dependencies.get_turnstile_service: lambda: StubTurnstile(),
            dependencies.get_conversation_history_service: lambda: (
                ConversationHistoryService(conversations, StubTrialSearch())
            ),
            get_langfuse_client: lambda: langfuse,
        }
    )
    yield TestClient(app)
    app.dependency_overrides.clear()


def _cookie(token: str | None) -> dict[str, str]:
    return {"cookie": f"better-auth.session_token={token}"} if token else {}


def _chat(client: TestClient, token: str | None) -> int:
    response = client.post(
        "/chat/stream",
        json={"session_id": SHARED_SESSION, "user_message": "hello"},
        headers=_cookie(token),
    )
    return response.status_code


def _feedback(client: TestClient, token: str | None) -> int:
    response = client.post(
        "/feedback",
        json={"session_id": SHARED_SESSION, "observation_id": "obs", "score": 1},
        headers=_cookie(token),
    )
    return response.status_code


@pytest.mark.parametrize("token", [None, "forged"])
def test_session_routes_refuse_callers_without_an_auth_session(
    client: TestClient,
    chat_service: StubChatService,
    langfuse: MagicMock,
    token: str | None,
) -> None:
    assert _chat(client, token) == 401
    assert _feedback(client, token) == 401
    assert chat_service.sessions == []
    langfuse.create_score.assert_not_called()


def test_one_session_id_never_reaches_another_users_conversation(
    client: TestClient, chat_service: StubChatService, langfuse: MagicMock
) -> None:
    for token in (ALICE, BOB, GUEST):
        assert _chat(client, token) == 200
        assert _feedback(client, token) == 200

    expected = [f"{user}:{SHARED_SESSION}" for user in (ALICE, BOB, GUEST)]
    assert chat_service.sessions == expected
    scored = [call.kwargs["trace_id"] for call in langfuse.create_score.call_args_list]
    assert scored == [trace_id_from_session(scope) for scope in expected]


async def _alice_conversation(conversations: ConversationService) -> str:
    session_id = str(uuid4())
    await conversations.save_turn(
        await conversations.load(session_id, Viewer(user_id=ALICE)),
        [ModelRequest(parts=[UserPromptPart(content="hello")])],
        RunUsage(),
        ConversationMemory(title="Alice's chat"),
        ConversationReply(message="hi"),
    )
    return session_id


@pytest.mark.parametrize("token", [None, GUEST, BOB, ALICE])
async def test_stored_conversations_are_served_only_to_their_owner(
    client: TestClient,
    conversations: ConversationService,
    durable: InMemoryConversationStore,
    token: str | None,
) -> None:
    conversation_id = await _alice_conversation(conversations)
    path = f"/conversations/{conversation_id}"

    listed = client.get("/conversations", headers=_cookie(token))
    opened = client.get(path, headers=_cookie(token))
    deleted = client.delete(path, headers=_cookie(token))

    if token in (None, GUEST):
        assert {listed.status_code, opened.status_code, deleted.status_code} == {401}
    elif token == BOB:
        assert listed.json() == []
        assert (opened.status_code, deleted.status_code) == (404, 404)
    else:
        assert [item["title"] for item in listed.json()] == ["Alice's chat"]
        assert opened.json()["turns"] == [
            {
                "user_message": "hello",
                "reply": {
                    "message": "hi",
                    "used_trial_refs": [],
                    "follow_up_questions": [],
                },
            }
        ]
        assert deleted.status_code == 204
    stored = await durable.read_record(f"{ALICE}:{conversation_id}")
    assert (stored is not None) == (token != ALICE)


@pytest.mark.parametrize("token", [None, ALICE, GUEST])
def test_eval_webhook_rejects_callers_without_the_secret(
    client: TestClient, token: str | None, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setenv("EVAL_WEBHOOK_SECRET", "right")
    get_settings.cache_clear()
    try:
        response = client.post(
            "/evals/run", json={"payload": {"secret": "wrong"}}, headers=_cookie(token)
        )
    finally:
        get_settings.cache_clear()
    assert response.status_code == 401


async def test_no_session_cookie_is_refused_without_asking_the_auth_service() -> None:
    sessions = MagicMock()
    request = Request({"type": "http", "headers": [(b"cookie", b"other=1")]})

    with pytest.raises(HTTPException) as refused:
        await dependencies.get_viewer(request, sessions)
    assert refused.value.status_code == 401
    sessions.viewer_for.assert_not_called()


def _session_repository(handler: httpx2.MockTransport) -> AuthSessionRepository:
    return AuthSessionRepository(
        httpx2.AsyncClient(transport=handler, base_url="http://auth")
    )


@pytest.mark.parametrize(
    ("user", "expected"),
    [
        ({"id": ALICE, "isAnonymous": None}, Viewer(user_id=ALICE)),
        ({"id": GUEST, "isAnonymous": True}, Viewer(user_id=GUEST, is_anonymous=True)),
    ],
)
async def test_session_lookup_forwards_the_cookie_and_reads_the_user(
    user: dict[str, object], expected: Viewer
) -> None:
    seen: list[str] = []

    def handler(request: httpx2.Request) -> httpx2.Response:
        seen.append(request.headers["cookie"])
        return httpx2.Response(200, json={"user": user, "session": {}})

    repository = _session_repository(httpx2.MockTransport(handler))
    cookie = "better-auth.session_token=abc.sig"

    assert await repository.viewer_for(cookie) == expected
    assert seen == [cookie]


@pytest.mark.parametrize(
    "response",
    [
        httpx2.Response(200, content=b"null"),
        httpx2.Response(401),
        httpx2.Response(500),
        httpx2.Response(200, json={"unexpected": True}),
    ],
)
async def test_any_session_lookup_failure_means_no_viewer(
    response: httpx2.Response,
) -> None:
    repository = _session_repository(httpx2.MockTransport(lambda _: response))
    assert await repository.viewer_for("better-auth.session_token=x") is None


async def test_unreachable_auth_service_means_no_viewer() -> None:
    def handler(request: httpx2.Request) -> httpx2.Response:
        raise httpx2.ConnectError("down", request=request)

    repository = _session_repository(httpx2.MockTransport(handler))
    assert await repository.viewer_for("better-auth.session_token=x") is None
