"""Reading stored pydantic-ai messages as patient turns."""

from __future__ import annotations

from pydantic import ValidationError
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    ToolCallPart,
    UserPromptPart,
)

from agents.clinical_trials.output import AgentResponse

# pydantic-ai's default structured-output tool name (`DEFAULT_OUTPUT_TOOL_NAME`).
OUTPUT_TOOL_NAME = "final_result"


def is_patient_turn(message: ModelMessage) -> bool:
    """True for the request that opens a turn: it carries the patient's prompt."""
    return isinstance(message, ModelRequest) and any(
        isinstance(part, UserPromptPart) for part in message.parts
    )


def user_text(message: ModelRequest) -> str:
    return "\n".join(
        part.content
        for part in message.parts
        if isinstance(part, UserPromptPart) and isinstance(part.content, str)
    )


def agent_reply(message: ModelResponse) -> AgentResponse | None:
    """The structured answer a response carries, if it is the turn's final one."""
    for part in message.parts:
        if isinstance(part, ToolCallPart) and part.tool_name == OUTPUT_TOOL_NAME:
            try:
                return AgentResponse.model_validate(part.args_as_dict())
            except ValidationError:
                return None
    return None


def last_input_tokens(messages: list[ModelMessage]) -> int:
    """Prompt size of the latest model call, cached tokens included."""
    for message in reversed(messages):
        if isinstance(message, ModelResponse):
            return message.usage.input_tokens
    return 0


def keep_from(messages: list[ModelMessage], turns: int) -> int:
    """Index where the last `turns` patient turns start, or 0 if there are fewer."""
    starts = [i for i, message in enumerate(messages) if is_patient_turn(message)]
    return starts[-turns] if 0 < turns <= len(starts) else 0


def render_transcript(messages: list[ModelMessage]) -> str:
    """Patient prompts and the agent's answers, with tool traffic left out."""
    lines: list[str] = []
    for message in messages:
        if isinstance(message, ModelRequest) and is_patient_turn(message):
            lines.append(f"Patient: {user_text(message)}")
        elif isinstance(message, ModelResponse):
            reply = agent_reply(message)
            texts = [
                part.content for part in message.parts if isinstance(part, TextPart)
            ]
            if reply is not None:
                refs = (
                    f" [trials shown: {', '.join(reply.used_trial_refs)}]"
                    if reply.used_trial_refs
                    else ""
                )
                lines.append(f"Assistant: {reply.message}{refs}")
            elif texts:
                lines.append(f"Assistant: {' '.join(texts)}")
    return "\n\n".join(lines)
