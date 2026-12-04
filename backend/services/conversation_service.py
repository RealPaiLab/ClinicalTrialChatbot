"""Session conversations: read from the Redis snapshot, signed-in ones in Postgres."""

from __future__ import annotations

from collections.abc import Iterator, Sequence

from pydantic import ValidationError
from pydantic_ai.conversation_store import (
    ConversationConflict,
    ConversationEntry,
    ConversationRecord,
    ConversationStore,
)
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    UserPromptPart,
)
from pydantic_ai.usage import RunUsage

from core.logger import get_logger
from repository.conversation.repository import (
    ConversationRepository,
    ConversationSnapshot,
)
from schemas.conversation import ConversationListItem, ConversationReply
from schemas.memory import ConversationMemory
from schemas.viewer import Viewer

logger = get_logger(__name__)


def recent_turns(history: list[ModelMessage], turns: int) -> list[ModelMessage]:
    """Window history to its last `turns` patient turns, sliced on a user boundary."""
    if not history or turns <= 0:
        return []
    seen = 0
    for i in range(len(history) - 1, -1, -1):
        msg = history[i]
        if isinstance(msg, ModelRequest) and any(
            isinstance(part, UserPromptPart) for part in msg.parts
        ):
            seen += 1
            if seen >= turns:
                return history[i:]
    return history


def turn_count(history: list[ModelMessage]) -> int:
    """How many patient turns the stored history already holds."""
    return sum(
        1
        for msg in history
        if isinstance(msg, ModelRequest)
        and any(isinstance(part, UserPromptPart) for part in msg.parts)
    )


def _without_tool_parts(messages: list[ModelMessage]) -> Iterator[ModelMessage]:
    """Rebuild history keeping only patient prompts and assistant text."""
    for msg in messages:
        if isinstance(msg, ModelRequest):
            prompts = [p for p in msg.parts if isinstance(p, UserPromptPart)]
            if prompts:
                yield ModelRequest(parts=prompts)
        elif isinstance(msg, ModelResponse):
            texts = [p for p in msg.parts if isinstance(p, TextPart)]
            if texts:
                yield ModelResponse(parts=texts)


def user_facing_turns(history: list[ModelMessage], turns: int) -> list[ModelMessage]:
    """Last `turns` patient turns with tool calls/returns stripped."""
    return list(_without_tool_parts(recent_turns(history, turns)))


def _metadata(
    memory: ConversationMemory, replies: list[ConversationReply]
) -> dict[str, object]:
    return {
        "memory": memory.model_dump(mode="json", exclude={"title"}),
        "replies": [reply.model_dump(mode="json") for reply in replies],
    }


def _from_record(
    record: ConversationRecord, entries: Sequence[ConversationEntry]
) -> ConversationSnapshot:
    metadata = record.metadata or {}
    try:
        memory = ConversationMemory.model_validate(metadata.get("memory", {}))
        replies = [
            ConversationReply.model_validate(r) for r in metadata.get("replies", [])
        ]
    except ValidationError as exc:
        logger.warning("Stored conversation metadata is unreadable: %s", exc)
        memory, replies = ConversationMemory(), []
    memory.title = record.title
    return ConversationSnapshot(
        conversation_id=record.conversation_id,
        scope=record.scope,
        record=record,
        messages=[entry.message for entry in entries],
        usage=record.usage,
        memory=memory,
        replies=replies,
    )


async def _append(
    durable: ConversationStore,
    base: ConversationSnapshot,
    new_messages: list[ModelMessage],
    usage: RunUsage,
) -> ConversationRecord:
    """Write the turn's messages after the stored head, checked against its revision."""
    previous = base.record
    parent_id = previous.head_id if previous is not None else None
    entries: list[ConversationEntry] = []
    for message in new_messages:
        entry = ConversationEntry(parent_id=parent_id, message=message)
        entries.append(entry)
        parent_id = entry.id
    record = ConversationRecord(
        conversation_id=base.conversation_id,
        head_id=parent_id,
        usage=base.usage + usage,
        scope=base.scope,
        branches=list(previous.branches) if previous is not None else [],
    )
    await durable.write_record(
        record,
        new_entries=entries,
        expected_revision=previous.revision if previous is not None else None,
    )
    return record


async def _read_durable(
    durable: ConversationStore, conversation_id: str, scope: str
) -> ConversationSnapshot | None:
    record = await durable.read_record(conversation_id)
    if record is None or record.scope != scope:
        return None
    return _from_record(record, await durable.read_history(record.head_id))


class ConversationService:
    """Reads hit the snapshot cache first; signed-in turns also append to Postgres."""

    def __init__(
        self,
        cache: ConversationRepository,
        durable: ConversationStore | None = None,
    ) -> None:
        self._cache = cache
        # Without a durable store (CLI, red team, tests) every session is cache-only.
        self._durable = durable

    def _scope(self, viewer: Viewer | None) -> str | None:
        """The user id a conversation persists under, or None if it stays cached."""
        if self._durable is None or viewer is None or viewer.is_anonymous:
            return None
        return viewer.user_id

    @staticmethod
    def conversation_id(session_id: str, viewer: Viewer | None) -> str:
        return viewer.conversation_id(session_id) if viewer else session_id

    async def load(
        self, session_id: str, viewer: Viewer | None = None
    ) -> ConversationSnapshot:
        """The conversation so far, or an empty one for a new or expired session."""
        conversation_id = self.conversation_id(session_id, viewer)
        scope = self._scope(viewer)
        cached = await self._cache.get(conversation_id)
        if cached is not None and cached.scope == scope:
            return cached
        if scope is not None and self._durable is not None:
            stored = await _read_durable(self._durable, conversation_id, scope)
            if stored is not None:
                await self._cache.put(stored)
                return stored
        return ConversationSnapshot(conversation_id=conversation_id, scope=scope)

    async def save_turn(
        self,
        snapshot: ConversationSnapshot,
        new_messages: list[ModelMessage],
        usage: RunUsage,
        memory: ConversationMemory,
        reply: ConversationReply,
    ) -> None:
        """Append one turn: Postgres first when persisted, then refresh the snapshot."""
        base = snapshot
        record = None
        durable = self._durable
        if snapshot.scope is not None and durable is not None:
            # Evict first, so a failed refresh can never leave a stale revision behind.
            await self._cache.evict(snapshot.conversation_id)
            try:
                record = await _append(durable, snapshot, new_messages, usage)
            except ConversationConflict:
                # Another tab saved in between: continue from the stored copy, once.
                base = await _read_durable(
                    durable, snapshot.conversation_id, snapshot.scope
                ) or ConversationSnapshot(
                    conversation_id=snapshot.conversation_id, scope=snapshot.scope
                )
                record = await _append(durable, base, new_messages, usage)
        replies = [*base.replies, reply]
        if record is not None and durable is not None:
            record = await durable.write_details(
                record.conversation_id,
                {"title": memory.title, "metadata": _metadata(memory, replies)},
                expected_revision=record.revision,
            )
        await self._cache.put(
            ConversationSnapshot(
                conversation_id=snapshot.conversation_id,
                scope=snapshot.scope,
                record=record,
                messages=[*base.messages, *new_messages],
                usage=base.usage + usage,
                memory=memory,
                replies=replies,
            )
        )

    async def list_for(self, viewer: Viewer, limit: int) -> list[ConversationListItem]:
        """A signed-in user's conversations, newest first, keyed by session id."""
        scope = self._scope(viewer)
        if scope is None or self._durable is None:
            return []
        prefix = viewer.conversation_id("")
        records = await self._durable.list_conversations(scope=scope, limit=limit)
        return [
            ConversationListItem(
                id=record.conversation_id.removeprefix(prefix),
                title=record.title,
                updated_at=record.updated_at,
            )
            for record in records
        ]

    async def delete(self, session_id: str, viewer: Viewer) -> bool:
        """Delete a signed-in user's conversation everywhere; False if not theirs."""
        scope = self._scope(viewer)
        if scope is None or self._durable is None:
            return False
        conversation_id = self.conversation_id(session_id, viewer)
        record = await self._durable.read_record(conversation_id)
        await self._cache.evict(conversation_id)
        if record is None or record.scope != scope:
            return False
        await self._durable.delete(conversation_id, scope=scope)
        return True

    async def reset(self, session_id: str) -> None:
        await self._cache.evict(session_id)
