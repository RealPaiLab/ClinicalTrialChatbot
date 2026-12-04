from __future__ import annotations

from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Response, status

from core.access import Access, access
from core.dependencies import get_conversation_history_service, get_signed_in_viewer
from schemas.conversation import ConversationDetail, ConversationListItem
from schemas.viewer import Viewer
from services.conversation_history_service import ConversationHistoryService

router = APIRouter(prefix="/conversations", tags=["conversations"])

History = Annotated[
    ConversationHistoryService, Depends(get_conversation_history_service)
]
Caller = Annotated[Viewer, Depends(get_signed_in_viewer)]


@router.get("", openapi_extra=access(Access.SIGNED_IN))
async def list_conversations(
    history: History, caller: Caller
) -> list[ConversationListItem]:
    return await history.list(caller)


@router.get("/{conversation_id}", openapi_extra=access(Access.SIGNED_IN))
async def get_conversation(
    conversation_id: UUID, history: History, caller: Caller
) -> ConversationDetail:
    detail = await history.get(str(conversation_id), caller)
    if detail is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND)
    return detail


@router.delete(
    "/{conversation_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    openapi_extra=access(Access.SIGNED_IN),
)
async def delete_conversation(
    conversation_id: UUID, history: History, caller: Caller
) -> Response:
    if not await history.delete(str(conversation_id), caller):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
