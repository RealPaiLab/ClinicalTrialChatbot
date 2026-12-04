import pytest
from pydantic import BaseModel
from pydantic_ai import ModelRetry
from pydantic_ai.messages import ToolCallPart
from pydantic_ai.tools import ToolDefinition

from agents.clinical_trials.dependencies import AgentDeps
from agents.clinical_trials.guards import MEMORY_CALLS_LIMIT, Guardrails
from agents.clinical_trials.tool_schemas import (
    RememberInput,
    SemanticSearchInput,
    SyntacticSearchInput,
)
from tests.factories import StubTrialSearch, make_run_context

TOOLS = [
    ToolDefinition(name=name)
    for name in ("semantic_search", "get_trial_details", "remember")
]


async def _fresh(limit: int = 10) -> tuple[Guardrails, AgentDeps]:
    deps = AgentDeps(trial_search=StubTrialSearch())
    guard = await Guardrails(tool_calls_limit=limit).for_run(make_run_context(deps))
    return guard, deps


async def _execute(
    guard: Guardrails, deps: AgentDeps, tool: str, args: BaseModel
) -> None:
    await guard.before_tool_execute(
        make_run_context(deps),
        call=ToolCallPart(tool, {}),
        tool_def=ToolDefinition(name=tool),
        args={"args": args},
    )


async def _offered(guard: Guardrails, deps: AgentDeps) -> list[str]:
    prepared = await guard.prepare_tools(make_run_context(deps), TOOLS)
    return [tool.name for tool in prepared]


async def test_a_spent_budget_hides_search_but_keeps_the_scratchpad() -> None:
    guard, deps = await _fresh(limit=2)
    await _execute(
        guard, deps, "semantic_search", SemanticSearchInput(reasoning="r", query="a")
    )
    await _execute(
        guard, deps, "semantic_search", SemanticSearchInput(reasoning="r", query="b")
    )

    assert await _offered(guard, deps) == ["remember"]


async def test_notes_do_not_spend_the_search_budget_but_have_their_own_cap() -> None:
    guard, deps = await _fresh(limit=1)
    for n in range(MEMORY_CALLS_LIMIT):
        await _execute(
            guard, deps, "remember", RememberInput(reasoning="r", notes=[f"{n}"])
        )

    assert await _offered(guard, deps) == ["semantic_search", "get_trial_details"]


async def test_a_refused_turn_offers_no_tools() -> None:
    guard, deps = await _fresh()
    deps.refusal_directive = "SAFETY OVERRIDE: blocked."

    assert await _offered(guard, deps) == []


async def test_a_repeat_up_to_case_order_and_reasoning_is_rejected() -> None:
    guard, deps = await _fresh(limit=2)
    await _execute(
        guard,
        deps,
        "syntactic_search",
        SyntacticSearchInput(
            reasoning="a", cancer_types=["Breast Cancer", "Lung Cancer"]
        ),
    )
    with pytest.raises(ModelRetry, match="already called syntactic_search"):
        await _execute(
            guard,
            deps,
            "syntactic_search",
            SyntacticSearchInput(
                reasoning="b", cancer_types=[" lung cancer", "BREAST CANCER"]
            ),
        )

    assert await _offered(guard, deps) == ["remember"]


async def test_the_same_inputs_on_another_tool_or_with_a_query_are_new_calls() -> None:
    guard, deps = await _fresh()
    lung = ["Lung Cancer"]
    await _execute(
        guard,
        deps,
        "syntactic_search",
        SyntacticSearchInput(reasoning="r", cancer_types=lung),
    )
    await _execute(
        guard,
        deps,
        "syntactic_search",
        SyntacticSearchInput(reasoning="r", query="immuno", cancer_types=lung),
    )
    await _execute(
        guard,
        deps,
        "semantic_search",
        SemanticSearchInput(reasoning="r", query="immuno", cancer_types=lung),
    )


async def test_each_run_starts_with_a_fresh_budget() -> None:
    shared = Guardrails(tool_calls_limit=1)
    deps = AgentDeps(trial_search=StubTrialSearch())
    first = await shared.for_run(make_run_context(deps))
    await _execute(
        first, deps, "semantic_search", SemanticSearchInput(reasoning="r", query="a")
    )

    second = await shared.for_run(make_run_context(deps))

    assert "semantic_search" in await _offered(second, deps)
    await _execute(
        second, deps, "semantic_search", SemanticSearchInput(reasoning="r", query="a")
    )
