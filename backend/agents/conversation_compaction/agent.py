"""Conversation-compaction agent factory."""

from __future__ import annotations

from functools import lru_cache

from pydantic_ai import Agent

from agents.conversation_compaction.prompts import get_compaction_prompt
from core.config import get_settings
from core.llm import get_llm


@lru_cache
def get_conversation_compaction_agent() -> Agent[None, str]:
    """Build the cached compaction agent (no tools, no deps, plain text out)."""
    settings = get_settings()
    return Agent(
        get_llm(model=settings.compaction_llm_model or settings.llm_model),
        output_type=str,
        instructions=get_compaction_prompt,
    )
