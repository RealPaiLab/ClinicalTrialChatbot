"""Compacts older turns into a summary once the agent's prompt passes a threshold."""

from __future__ import annotations

from pydantic_ai import Agent
from pydantic_ai.messages import ModelMessage

from agents.clinical_trials.guards import (
    conversation_nct_numbers,
    conversation_trial_refs,
)
from agents.conversation_compaction.agent import get_conversation_compaction_agent
from agents.conversation_compaction.transcript import (
    keep_from,
    last_input_tokens,
    render_transcript,
)
from core.logger import get_logger
from schemas.memory import ConversationMemory

logger = get_logger(__name__)


def _compaction_request(previous: str | None, transcript: str) -> str:
    earlier = previous or "(none yet)"
    return f"# Previous summary\n\n{earlier}\n\n# Turns to fold in\n\n{transcript}"


class ConversationCompactionService:
    """Provider-agnostic: raw messages stay stored, the agent sees summary plus tail."""

    def __init__(
        self,
        *,
        token_threshold: int,
        keep_turns: int,
        agent: Agent[None, str] | None = None,
    ) -> None:
        self._token_threshold = token_threshold
        self._keep_turns = keep_turns
        self._agent = agent or get_conversation_compaction_agent()

    async def compact(
        self, history: list[ModelMessage], memory: ConversationMemory
    ) -> bool:
        """Compact what precedes the kept turns when due; True if memory changed."""
        tail = history[memory.compacted_through :]
        if last_input_tokens(tail) < self._token_threshold:
            return False
        cut = keep_from(tail, self._keep_turns)
        if cut == 0:
            return False
        try:
            result = await self._agent.run(
                _compaction_request(memory.summary, render_transcript(tail[:cut]))
            )
        except Exception as exc:
            logger.warning(
                "Compaction failed, sending full history: %s", type(exc).__name__
            )
            return False
        summary = result.output.strip()
        if not summary:
            return False
        folded = tail[:cut]
        memory.summary = summary
        memory.compacted_through += cut
        memory.compacted_refs = sorted(
            set(memory.compacted_refs) | conversation_trial_refs(folded)
        )
        memory.compacted_ncts = sorted(
            set(memory.compacted_ncts) | conversation_nct_numbers(folded)
        )
        return True

    @staticmethod
    def model_history(
        history: list[ModelMessage], memory: ConversationMemory
    ) -> list[ModelMessage]:
        """The messages the agent receives: everything after the compacted prefix."""
        return history[memory.compacted_through :]
