from pydantic_ai import Agent
from pydantic_ai.messages import (
    ModelMessage,
    ModelRequest,
    ModelResponse,
    TextPart,
    ToolCallPart,
    UserPromptPart,
)
from pydantic_ai.models.function import AgentInfo, FunctionModel
from pydantic_ai.usage import RequestUsage

from schemas.memory import ConversationMemory
from services.conversation_compaction_service import ConversationCompactionService

THRESHOLD = 1000


def _turn(n: int, input_tokens: int) -> list[ModelMessage]:
    return [
        ModelRequest(parts=[UserPromptPart(content=f"question {n}")]),
        ModelResponse(
            parts=[
                ToolCallPart(
                    "final_result",
                    {"message": f"answer {n}", "used_trial_refs": [f"CTC-{n}"]},
                )
            ],
            usage=RequestUsage(input_tokens=input_tokens),
        ),
    ]


def _history(turns: int, last_input_tokens: int) -> list[ModelMessage]:
    return [
        message
        for n in range(1, turns + 1)
        for message in _turn(n, last_input_tokens if n == turns else 100)
    ]


def _service(
    reply: str | Exception, prompts: list[str]
) -> ConversationCompactionService:
    def respond(messages: list[ModelMessage], info: AgentInfo) -> ModelResponse:
        prompts.append(
            "".join(
                str(part.content)
                for part in messages[-1].parts
                if isinstance(part, UserPromptPart)
            )
        )
        if isinstance(reply, Exception):
            raise reply
        return ModelResponse(parts=[TextPart(content=reply)])

    return ConversationCompactionService(
        token_threshold=THRESHOLD,
        keep_turns=2,
        agent=Agent(FunctionModel(respond), output_type=str),
    )


async def test_below_the_threshold_nothing_is_compacted() -> None:
    prompts: list[str] = []
    memory = ConversationMemory()

    changed = await _service("summary", prompts).compact(_history(5, 999), memory)

    assert not changed
    assert prompts == []
    assert memory.compacted_through == 0


async def test_past_the_threshold_older_turns_fold_and_the_last_ones_stay_raw() -> None:
    prompts: list[str] = []
    memory = ConversationMemory(summary="Breast cancer, stage II.")
    history = _history(5, THRESHOLD)

    assert await _service("Updated summary.", prompts).compact(history, memory)

    assert memory.summary == "Updated summary."
    assert memory.compacted_through == 6
    assert "Breast cancer, stage II." in prompts[0]
    assert "question 3" in prompts[0] and "CTC-3" in prompts[0]
    assert "question 4" not in prompts[0]
    kept = ConversationCompactionService.model_history(history, memory)
    assert kept == history[6:]
    assert isinstance(kept[0], ModelRequest)


async def test_only_turns_after_the_previous_compaction_are_folded_again() -> None:
    prompts: list[str] = []
    memory = ConversationMemory(summary="old", compacted_through=4)

    assert await _service("new", prompts).compact(_history(6, THRESHOLD), memory)

    assert "question 2" not in prompts[0]
    assert "question 3" in prompts[0] and "question 4" in prompts[0]
    assert memory.compacted_through == 8


async def test_a_failed_compaction_keeps_the_full_history() -> None:
    memory = ConversationMemory()
    history = _history(5, THRESHOLD)

    assert not await _service(RuntimeError("down"), []).compact(history, memory)

    assert memory.summary is None
    assert ConversationCompactionService.model_history(history, memory) == history
