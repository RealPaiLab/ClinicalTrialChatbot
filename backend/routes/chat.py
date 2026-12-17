from __future__ import annotations

from collections.abc import AsyncIterable
from typing import Annotated

from fastapi import APIRouter, Depends, Request
from fastapi.sse import EventSourceResponse, ServerSentEvent

from core.access import Access, access
from core.dependencies import get_chat_service, get_turnstile_service, get_viewer
from core.errors import ChatErrorCode, error_code
from schemas.chat import ChatRequest, ChatResult
from schemas.viewer import Viewer
from services.chat_service import ChatService
from services.turnstile_service import TurnstileService

router = APIRouter(prefix="/chat", tags=["chat"])


def _event(event_type: str, data: object) -> ServerSentEvent:
    return ServerSentEvent(data={"type": event_type, "data": data})


@router.post(
    "/stream",
    response_class=EventSourceResponse,
    openapi_extra=access(Access.AUTH_SESSION),
)
async def stream_chat(
    request: ChatRequest,
    http_request: Request,
    chat_service: Annotated[ChatService, Depends(get_chat_service)],
    turnstile: Annotated[TurnstileService, Depends(get_turnstile_service)],
    viewer: Annotated[Viewer, Depends(get_viewer)],
) -> AsyncIterable[ServerSentEvent]:
    try:
        client_ip: str | None = getattr(http_request.state, "client_ip", None)
        if not await turnstile.ensure_verified(
            request.verification_id or request.session_id,
            request.turnstile_token,
            client_ip,
        ):
            yield _event("error", ChatErrorCode.TURNSTILE_FAILED.value)
            return
        async for item in chat_service.stream_chat(
            request.session_id, request.user_message, viewer
        ):
            event_type = (
                "ChatResult" if isinstance(item, ChatResult) else "AgentResponse"
            )
            yield _event(event_type, item.model_dump())
    except Exception as exc:
        yield _event("error", error_code(exc).value)
