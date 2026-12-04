"""The clinical-trials agent's features, each bundled as a pydantic-ai capability."""

from __future__ import annotations

from pydantic_ai import RunContext
from pydantic_ai.capabilities import Capability, PrepareTools

from agents.clinical_trials.dependencies import AgentDeps
from agents.clinical_trials.guards import inject_vocabulary
from agents.clinical_trials.memory import (
    render_memory,
    render_summary,
    render_title_lock,
)
from agents.clinical_trials.tools import (
    define_term,
    get_trial_details,
    remember,
    semantic_search,
)


def trial_search() -> list[Capability[AgentDeps] | PrepareTools[AgentDeps]]:
    """Search and details tools, with arguments constrained to the corpus vocabulary."""
    # `syntactic_search` is deliberately not registered (kept for /debug).
    return [
        Capability(tools=[semantic_search, get_trial_details], id="trial_search"),
        PrepareTools(inject_vocabulary),
    ]


def glossary() -> Capability[AgentDeps]:
    """Plain-language definitions of medical terms."""
    return Capability(tools=[define_term], id="glossary")


def _summary(ctx: RunContext[AgentDeps]) -> str:
    return render_summary(ctx.deps.memory) or ""


def _notes(ctx: RunContext[AgentDeps]) -> str:
    return render_memory(ctx.deps.memory) or ""


def _title_lock(ctx: RunContext[AgentDeps]) -> str:
    return render_title_lock(ctx.deps.memory) or ""


def patient_memory() -> Capability[AgentDeps]:
    """The scratchpad tool, plus the summary, notes and title fed back each turn."""
    return Capability(
        tools=[remember],
        instructions=[_summary, _notes, _title_lock],
        id="patient_memory",
    )
