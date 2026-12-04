"""Clinical-trials agent factory."""

from __future__ import annotations

from functools import lru_cache

from pydantic_ai import Agent

from agents.clinical_trials.capabilities import glossary, patient_memory, trial_search
from agents.clinical_trials.dependencies import AgentDeps
from agents.clinical_trials.guards import Guardrails, enforce_citations
from agents.clinical_trials.output import AgentResponse
from agents.clinical_trials.prompts import get_clinical_trials_prompt
from core.config import get_settings
from core.llm import get_llm


@lru_cache
def get_clinical_trials_agent() -> Agent[AgentDeps, AgentResponse]:
    """Build the cached clinical-trials agent."""
    limit = get_settings().agent_tool_calls_limit
    agent = Agent(
        get_llm(),
        deps_type=AgentDeps,
        output_type=AgentResponse,
        instructions=get_clinical_trials_prompt,
        capabilities=[
            Guardrails(tool_calls_limit=limit),
            *trial_search(),
            glossary(),
            patient_memory(),
        ],
        retries={"tools": limit, "output": 1},
        end_strategy="early",
    )
    agent.output_validator(enforce_citations)
    return agent
