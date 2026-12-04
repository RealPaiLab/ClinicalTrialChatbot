"""The durable store for signed-in users' conversations (Postgres, or in-memory)."""

from __future__ import annotations

from functools import lru_cache

import asyncpg
from pydantic_ai.conversation_store import ConversationStore, InMemoryConversationStore
from pydantic_ai_harness.conversation_store import PostgresConversationStore

from core.config import get_settings

# The harness creates `{prefix}_conv_*` tables on first use; Alembic skips them.
CONVERSATION_TABLE = "chat"
CONVERSATION_TABLE_PREFIX = f"{CONVERSATION_TABLE}_conv_"

_pool: asyncpg.Pool | None = None


def _uses_postgres() -> bool:
    return get_settings().conversation_store == "redis"


async def open_conversation_pool() -> None:
    """Open the store's asyncpg pool (app startup); a no-op for in-memory runs."""
    global _pool
    if not _uses_postgres() or _pool is not None:
        return
    dsn = get_settings().database_url.replace(
        "postgresql+asyncpg://", "postgresql://", 1
    )
    # Pinned to `public`: ingestion only swaps its own tables, never these.
    _pool = await asyncpg.create_pool(
        dsn, min_size=1, max_size=5, server_settings={"search_path": "public"}
    )


async def aclose_conversation_pool() -> None:
    """Close the pool on shutdown; a no-op if it was never opened."""
    global _pool
    if _pool is not None:
        await _pool.close()
        _pool = None
    get_durable_conversation_store.cache_clear()


@lru_cache
def get_durable_conversation_store() -> ConversationStore:
    """Postgres when conversations go to Redis, else in-memory (tests, CLI, local)."""
    if not _uses_postgres():
        return InMemoryConversationStore()
    if _pool is None:
        raise RuntimeError("open_conversation_pool() must run before the store is used")
    return PostgresConversationStore(_pool, table=CONVERSATION_TABLE, media_store=None)
