"""Whole-conversation snapshots in the key-value store: the read path for every chat."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, Field, ValidationError
from pydantic_ai.conversation_store import ConversationRecord
from pydantic_ai.messages import ModelMessage
from pydantic_ai.usage import RunUsage

from core.kv.base import KeyValueStore
from core.logger import get_logger
from schemas.conversation import ConversationReply
from schemas.memory import ConversationMemory

logger = get_logger(__name__)

_KEY_VERSION = "v2"


class ConversationSnapshot(BaseModel):
    """Everything a turn starts from; `record` mirrors the durable copy, if any."""

    model_config = ConfigDict(arbitrary_types_allowed=True)

    conversation_id: str
    # The owner's user id when the conversation is persisted in Postgres, else None.
    scope: str | None = None
    record: ConversationRecord | None = None
    messages: list[ModelMessage] = Field(default_factory=list)
    usage: RunUsage = Field(default_factory=RunUsage)
    memory: ConversationMemory = Field(default_factory=ConversationMemory)
    # One per turn, in order: what the patient saw after the guardrails ran.
    replies: list[ConversationReply] = Field(default_factory=list)


def _key(conversation_id: str) -> str:
    return f"conv:{_KEY_VERSION}:{conversation_id}"


class ConversationRepository:
    """Snapshots under one sliding TTL; an unreadable one reads as a miss."""

    def __init__(self, store: KeyValueStore, *, ttl_seconds: int) -> None:
        self._store = store
        self._ttl_seconds = ttl_seconds

    async def get(self, conversation_id: str) -> ConversationSnapshot | None:
        raw = await self._store.get(_key(conversation_id))
        if raw is None:
            return None
        try:
            return ConversationSnapshot.model_validate_json(raw)
        except ValidationError as exc:
            logger.warning("Cached conversation is unreadable, dropping it: %s", exc)
            return None

    async def put(self, snapshot: ConversationSnapshot) -> None:
        await self._store.set(
            _key(snapshot.conversation_id),
            snapshot.model_dump_json().encode("utf-8"),
            ttl_seconds=self._ttl_seconds,
        )

    async def evict(self, conversation_id: str) -> None:
        await self._store.delete(_key(conversation_id))
