"""Stored conversations and their history API."""

from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, Field

from schemas.trial import TrialCitation


class ConversationReply(BaseModel):
    """What the patient saw for one turn, after the citation guardrail ran."""

    message: str
    used_trial_refs: list[str] = Field(default_factory=list)
    follow_up_questions: list[str] = Field(default_factory=list)


class ConversationListItem(BaseModel):
    # The client's session id; the user-scoped store key never leaves the backend.
    id: str
    title: str | None
    updated_at: datetime


class ConversationTurn(BaseModel):
    user_message: str
    reply: ConversationReply | None


class ConversationDetail(BaseModel):
    id: str
    title: str | None
    turns: list[ConversationTurn]
    # Every trial the replies cite, so the map can be rebuilt without more requests.
    trials: list[TrialCitation]
