from __future__ import annotations

import json
from collections.abc import AsyncIterator, Callable
from unittest.mock import AsyncMock, MagicMock

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from agents.clinical_trials.output import AgentResponse
from core.dependencies import get_chat_service, get_turnstile_service, get_viewer
from routes.chat import router
from schemas.chat import ChatResult
from schemas.viewer import Viewer
from services.chat_service import StreamItem
from tests.factories import make_citation

Stream = Callable[[str, str, Viewer], AsyncIterator[StreamItem]]

_PARTIAL = AgentResponse(message="Voici un essai à Montréal")
_RESULT = ChatResult(message="Done\nline two", trials=[make_citation("CTC-1")])
_BODY = {"session_id": "s1", "user_message": "breast cancer"}


async def _answer(
    session_id: str, message: str, viewer: Viewer
) -> AsyncIterator[StreamItem]:
    yield _PARTIAL
    yield _RESULT


async def _fail_midway(
    session_id: str, message: str, viewer: Viewer
) -> AsyncIterator[StreamItem]:
    yield _PARTIAL
    raise RuntimeError("boom")


def _client(stream: Stream, *, verified: bool = True) -> TestClient:
    app = FastAPI()
    app.include_router(router)
    app.dependency_overrides[get_viewer] = lambda: Viewer(user_id="user-alice")
    app.dependency_overrides[get_chat_service] = lambda: MagicMock(stream_chat=stream)
    app.dependency_overrides[get_turnstile_service] = lambda: MagicMock(
        ensure_verified=AsyncMock(return_value=verified)
    )
    return TestClient(app)


def _frame(event_type: str, data: object) -> str:
    return f"data: {json.dumps({'type': event_type, 'data': data})}\n\n"


def test_stream_frames_each_item_as_unbuffered_sse() -> None:
    response = _client(_answer).post("/chat/stream", json=_BODY)

    assert response.status_code == 200
    assert response.headers["content-type"] == "text/event-stream; charset=utf-8"
    assert response.headers["cache-control"] == "no-cache"
    assert response.headers["x-accel-buffering"] == "no"
    assert response.text == _frame("AgentResponse", _PARTIAL.model_dump()) + _frame(
        "ChatResult", _RESULT.model_dump()
    )


@pytest.mark.parametrize(
    ("stream", "verified", "expected"),
    [
        (_answer, False, _frame("error", "turnstile_failed")),
        (
            _fail_midway,
            True,
            _frame("AgentResponse", _PARTIAL.model_dump()) + _frame("error", "generic"),
        ),
    ],
)
def test_failures_reach_the_client_as_error_events(
    stream: Stream, verified: bool, expected: str
) -> None:
    response = _client(stream, verified=verified).post("/chat/stream", json=_BODY)

    assert response.status_code == 200
    assert response.text == expected


def test_invalid_message_is_rejected_before_streaming() -> None:
    response = _client(_answer).post("/chat/stream", json={**_BODY, "user_message": ""})

    assert response.status_code == 422
