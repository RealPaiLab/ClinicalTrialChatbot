"""A signed-in user's stored conversations: list, reopen, delete."""

from __future__ import annotations

from pydantic_ai.messages import ModelRequest

from agents.clinical_trials.dependencies import TrialSearch
from agents.conversation_compaction.transcript import is_patient_turn, user_text
from schemas.conversation import (
    ConversationDetail,
    ConversationListItem,
    ConversationTurn,
)
from schemas.viewer import Viewer
from services.conversation_service import ConversationService

MAX_LISTED = 100


class ConversationHistoryService:
    def __init__(
        self, conversations: ConversationService, trial_search: TrialSearch
    ) -> None:
        self._conversations = conversations
        self._trial_search = trial_search

    async def list(self, viewer: Viewer) -> list[ConversationListItem]:
        return await self._conversations.list_for(viewer, MAX_LISTED)

    async def get(self, session_id: str, viewer: Viewer) -> ConversationDetail | None:
        """The conversation as the patient saw it, or None if it is not theirs."""
        snapshot = await self._conversations.load(session_id, viewer)
        if snapshot.record is None:
            return None
        prompts = [
            user_text(message)
            for message in snapshot.messages
            if isinstance(message, ModelRequest) and is_patient_turn(message)
        ]
        turns = [
            ConversationTurn(
                user_message=prompt,
                reply=snapshot.replies[i] if i < len(snapshot.replies) else None,
            )
            for i, prompt in enumerate(prompts)
        ]
        refs = list(
            dict.fromkeys(
                ref for reply in snapshot.replies for ref in reply.used_trial_refs
            )
        )
        trials = await self._trial_search.get_by_refs(refs) if refs else []
        return ConversationDetail(
            id=session_id, title=snapshot.memory.title, turns=turns, trials=trials
        )

    async def delete(self, session_id: str, viewer: Viewer) -> bool:
        return await self._conversations.delete(session_id, viewer)
