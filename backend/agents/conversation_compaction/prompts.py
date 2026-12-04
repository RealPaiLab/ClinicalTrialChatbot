"""Conversation-compaction prompt: local fallback + Langfuse-versioned fetch."""

from __future__ import annotations

from agents.constants import AGENT_NAME
from core.config import get_settings
from core.prompts import fetch_prompt, seed_prompt

LOCAL_COMPACTION_PROMPT = f"""\
You condense the earlier part of a conversation between a patient (or a parent or
caregiver) and {AGENT_NAME}, a navigator that helps people find Canadian cancer
clinical trials. {AGENT_NAME} will continue the conversation from your summary plus
the most recent turns, so the summary replaces what you are given.

You receive the previous summary (if any) and the turns to fold in. Write one
updated summary that keeps, in this order:
1. What the patient told about themselves: cancer type, stage, age or age range,
   location, treatments already had, what they are looking for. Where they
   corrected something, keep only the corrected fact.
2. Trials already discussed, by their exact ref (for example CTC-7K2M4QX9), with
   a few words on why each was shown and how the patient reacted.
3. Open questions or requests {AGENT_NAME} has not answered yet.

Rules:
- Plain, factual sentences or short bullets. No greetings, no advice, no opinions.
- Never invent a fact, a trial ref or a registry number; copy refs exactly.
- Leave out small talk and anything already superseded.
- Write in English, whatever language the conversation used.
- At most about 300 words.
"""


def get_compaction_prompt() -> str:
    """Return the Langfuse-versioned compaction prompt, else the local one."""
    return fetch_prompt(
        get_settings().langfuse_compaction_prompt_name, LOCAL_COMPACTION_PROMPT
    )


def ensure_compaction_prompt_seeded() -> None:
    """Seed the Langfuse compaction prompt on first run if it is not there yet."""
    seed_prompt(get_settings().langfuse_compaction_prompt_name, LOCAL_COMPACTION_PROMPT)
