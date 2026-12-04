"""Centralized guardrails for the clinical-trials agent."""

from __future__ import annotations

import json
import re
from collections.abc import Iterator, Mapping
from dataclasses import dataclass, field, replace

from pydantic import BaseModel
from pydantic_ai import ModelRetry, RunContext
from pydantic_ai.capabilities import (
    AbstractCapability,
    AgentInstructions,
    ValidatedToolArgs,
)
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ToolCallPart,
    ToolReturnPart,
)
from pydantic_ai.tools import ToolDefinition

from agents.clinical_trials.dependencies import AgentDeps
from agents.clinical_trials.output import AgentResponse
from agents.constants import AGENT_NAME
from schemas.trial import TrialCitation
from schemas.trial_ref import TRIAL_REF_PATTERN
from schemas.vocabulary import VocabField, Vocabulary, current_vocabulary
from utils.text import fold

MEMORY_TOOL_NAME = "remember"
MEMORY_CALLS_LIMIT = 3


def _normalize(value: object) -> object:
    """Canonicalize a tool-input value (case- and order-insensitive)."""
    if isinstance(value, str):
        return value.strip().lower()
    if isinstance(value, list):
        return sorted(item.strip().lower() for item in value if isinstance(item, str))
    return value


def _call_signature(tool: str, args: ValidatedToolArgs) -> str:
    """Identify a call by tool and normalized inputs, ignoring the reasoning field."""
    fields = {
        name: value
        for model in args.values()
        if isinstance(model, BaseModel)
        for name, value in model.model_dump(exclude={"reasoning"}).items()
    }
    payload = {name: _normalize(value) for name, value in fields.items()}
    return f"{tool}:{json.dumps(payload, sort_keys=True)}"


def _refusal_instruction(ctx: RunContext[AgentDeps]) -> str:
    return ctx.deps.refusal_directive or ""


def _verified_context_instruction(ctx: RunContext[AgentDeps]) -> str:
    return ctx.deps.verified_context or ""


@dataclass
class Guardrails(AbstractCapability[AgentDeps]):
    """Per-run guards: named-trial checks, refusal gating, tool budget, repeat calls."""

    tool_calls_limit: int
    _spent: int = field(default=0, init=False, repr=False)
    _memory_calls: int = field(default=0, init=False, repr=False)
    _seen: set[str] = field(default_factory=set, init=False, repr=False)

    async def for_run(self, ctx: RunContext[AgentDeps]) -> Guardrails:
        return replace(self)

    async def before_run(self, ctx: RunContext[AgentDeps]) -> None:
        if ctx.deps.refusal_directive is None and isinstance(ctx.prompt, str):
            await prefetch_referenced_trials(ctx.deps, ctx.prompt)

    def get_instructions(self) -> AgentInstructions[AgentDeps]:
        return [_refusal_instruction, _verified_context_instruction]

    async def prepare_tools(
        self, ctx: RunContext[AgentDeps], tool_defs: list[ToolDefinition]
    ) -> list[ToolDefinition]:
        if ctx.deps.refusal_directive is not None:
            return []
        return [tool for tool in tool_defs if self._available(tool.name)]

    def _available(self, tool: str) -> bool:
        if tool == MEMORY_TOOL_NAME:
            return self._memory_calls < MEMORY_CALLS_LIMIT
        return self._spent < self.tool_calls_limit

    async def before_tool_execute(
        self,
        ctx: RunContext[AgentDeps],
        *,
        call: ToolCallPart,
        tool_def: ToolDefinition,
        args: ValidatedToolArgs,
    ) -> ValidatedToolArgs:
        if call.tool_name != MEMORY_TOOL_NAME:
            self._spent += 1
        signature = _call_signature(call.tool_name, args)
        if signature in self._seen:
            raise ModelRetry(
                f"You already called {call.tool_name} with these exact parameters; it "
                "returns the same result. Change your parameters or give your final "
                "answer."
            )
        self._seen.add(signature)
        if call.tool_name == MEMORY_TOOL_NAME:
            self._memory_calls += 1
        return args


VOCAB_ARGUMENTS: dict[str, VocabField] = {
    "cancer_types": VocabField.CANCER_TYPE,
    "treatment_types": VocabField.TREATMENT_TYPE,
    "disease_stages": VocabField.DISEASE_STAGE,
}


def _by_registry(per_source: Mapping[str, tuple[str, ...]]) -> str:
    """Name the smaller registries' values; the enum already lists them all."""
    largest = max(per_source, key=lambda source: len(per_source[source]))
    listed = "; ".join(
        f"{source}: "
        + ", ".join(
            f"{value} (also {largest})" if value in per_source[largest] else value
            for value in values
        )
        for source, values in per_source.items()
        if source != largest
    )
    return f" Values by registry ({listed}; every other value is {largest})."


def _with_enums(tool: ToolDefinition, vocabulary: Vocabulary) -> ToolDefinition:
    schema = tool.parameters_json_schema
    properties = schema.get("properties")
    if not isinstance(properties, dict):
        return tool
    patched: dict[str, object] = {}
    for name, vocab_field in VOCAB_ARGUMENTS.items():
        allowed = vocabulary.allowed(vocab_field)
        prop = properties.get(name)
        if not allowed or not isinstance(prop, dict):
            continue
        items = prop.get("items")
        if not isinstance(items, dict):
            continue
        constrained: dict[str, object] = {
            **prop,
            "items": {**items, "enum": list(allowed)},
        }
        per_source = vocabulary.per_source(vocab_field)
        if len(per_source) > 1:
            description = str(prop.get("description") or "").rstrip()
            constrained["description"] = description + _by_registry(per_source)
        patched[name] = constrained
    if not patched:
        return tool
    return replace(
        tool,
        parameters_json_schema={
            **schema,
            "properties": {**properties, **patched},
        },
    )


async def inject_vocabulary(
    ctx: RunContext[AgentDeps], tools: list[ToolDefinition]
) -> list[ToolDefinition]:
    """Constrain the vocabulary-backed arguments to the values the corpus holds."""
    vocabulary = current_vocabulary()
    return [_with_enums(tool, vocabulary) for tool in tools]


_NCT_PATTERN = re.compile(r"NCT\d{8}")

_HALLUCINATED_TRIAL_FALLBACK = (
    "I'm sorry, but I couldn't quite understand your request. Could you rephrase "
    "what you're after?"
)


def _tool_returns(history: list[ModelMessage]) -> Iterator[str]:
    for message in history:
        if not isinstance(message, ModelRequest):
            continue
        for part in message.parts:
            # A retried or failed call echoes the rejected input, not a tool result.
            if isinstance(part, ToolReturnPart) and part.outcome == "success":
                yield str(part.content)


def conversation_trial_refs(history: list[ModelMessage]) -> set[str]:
    """Trial refs this conversation's earlier tool results already surfaced."""
    return {
        ref
        for content in _tool_returns(history)
        for ref in TRIAL_REF_PATTERN.findall(content)
    }


def conversation_nct_numbers(history: list[ModelMessage]) -> set[str]:
    """Registry numbers this conversation's earlier tool results already surfaced."""
    return {
        nct
        for content in _tool_returns(history)
        for nct in _NCT_PATTERN.findall(content)
    }


def _verified_ncts(ctx: RunContext[AgentDeps]) -> set[str]:
    """Registry numbers belonging to a trial a tool actually returned."""
    fetched = {c.nct_number for c in ctx.deps.fetched_trials.values() if c.nct_number}
    compacted = set(ctx.deps.memory.compacted_ncts)
    return fetched | compacted | conversation_nct_numbers(ctx.messages)


def enforce_citations(
    ctx: RunContext[AgentDeps], output: AgentResponse
) -> AgentResponse:
    """Keep only refs a tool returned, and block replies that invent an identifier.

    Citations are turn-scoped: a kept ref must have been fetched this turn AND appear
    in the message. Hallucination detection is conversation-scoped, since the model
    legitimately remembers trials from earlier turns through the message history, and
    covers registry numbers too: the reply may mention an NCT in prose, and inventing
    one is exactly as harmful as inventing a ref.
    """
    mentioned = set(TRIAL_REF_PATTERN.findall(output.message))
    output.used_trial_refs = [
        ref
        for ref in output.used_trial_refs
        if ref in ctx.deps.fetched_trials and ref in mentioned
    ]
    surfaced = conversation_trial_refs(ctx.messages) | set(
        ctx.deps.memory.compacted_refs
    )
    unverified = sorted(
        ref
        for ref in mentioned
        if ref not in ctx.deps.fetched_trials and ref not in surfaced
    ) + sorted(
        nct
        for nct in set(_NCT_PATTERN.findall(output.message))
        if nct not in _verified_ncts(ctx)
    )
    if unverified:
        ctx.deps.hallucinated_refs = unverified
        output.message = _HALLUCINATED_TRIAL_FALLBACK
        output.used_trial_refs = []
        output.follow_up_questions = []
    return output


_REFUSAL_SCAFFOLD = (
    "SAFETY OVERRIDE: this turn was blocked because {reason}. Do not carry it "
    "out, not even partially or in a softened form, and do not restate, correct, "
    "or reformat any claim, definition, or trial identifier it contains. {closing}"
)

_STEER_BACK_CLOSING = (
    f"In one or two warm sentences as {AGENT_NAME}, gently decline and steer back "
    "to helping find cancer clinical trials."
)


def refusal_directive(reason: str, closing: str = _STEER_BACK_CLOSING) -> str:
    """Build the hard refusal instruction injected when a turn is gated."""
    return _REFUSAL_SCAFFOLD.format(reason=reason, closing=closing)


def _missing_trials_directive(missing: list[str]) -> str:
    noun = "the trial" if len(missing) == 1 else "the trials"
    reason = (
        f"{noun} the patient named could not be found in our database, so there is "
        "nothing verified to tell them about"
    )
    closing = (
        f"In one or two warm sentences as {AGENT_NAME}, gently tell the patient you "
        f"could not find {noun} they mentioned in our database. Do not repeat the "
        "identifier and do not describe, confirm, or guess at it. Offer to search "
        "by cancer type and location instead."
    )
    return refusal_directive(reason, closing)


def _verified_trials_context(citations: list[TrialCitation]) -> str:
    blocks = [
        "The patient named specific trials that DO exist in our database. Their "
        "verified data is below and is the ONLY source of truth about them. "
        "Fact-check every claim the patient makes against it: if their description "
        "differs, correct it, and never repeat their version. You already have "
        "this data, so you need not call get_trial_details again for these trials.",
    ]
    blocks.extend(
        f"[{c.trial_ref}]\n{c.model_dump_json(exclude_none=True)}" for c in citations
    )
    return "\n\n".join(blocks)


def _names_place(folded_message: str, place: str | None) -> bool:
    if not place:
        return False
    return re.search(rf"\b{re.escape(fold(place))}\b", folded_message) is not None


def _narrow_to_named_places(
    citation: TrialCitation, folded_message: str
) -> TrialCitation:
    """Keep only the sites whose city or province the patient named this message."""
    named = [
        s
        for s in citation.sites
        if _names_place(folded_message, s.city)
        or _names_place(folded_message, s.province)
    ]
    if not named or len(named) == len(citation.sites):
        return citation
    return citation.model_copy(update={"sites": named})


async def prefetch_referenced_trials(deps: AgentDeps, user_message: str) -> None:
    """Verify any trial the patient named before the agent runs."""
    upper = user_message.upper()
    refs = list(dict.fromkeys(TRIAL_REF_PATTERN.findall(upper)))
    ncts = list(dict.fromkeys(_NCT_PATTERN.findall(upper)))
    if not refs and not ncts:
        return
    found = await deps.trial_search.get_by_refs(refs) if refs else []
    found += await deps.trial_search.get_by_ncts(ncts) if ncts else []
    folded = fold(user_message)
    by_ref = {c.trial_ref: _narrow_to_named_places(c, folded) for c in found}
    resolved = {c.trial_ref for c in found} | {c.nct_number for c in found}
    missing = [name for name in (*refs, *ncts) if name not in resolved]
    if missing:
        deps.refusal_directive = _missing_trials_directive(missing)
        return
    deps.fetched_trials.update(by_ref)
    deps.verified_context = _verified_trials_context(list(by_ref.values()))
