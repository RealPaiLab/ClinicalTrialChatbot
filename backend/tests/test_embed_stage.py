from __future__ import annotations

import uuid
from unittest.mock import AsyncMock

import pytest

import scripts.pipeline.stages.embed as embed_module
from core.embeddings import EmbeddingProvider
from scripts.pipeline.stages.embed import embed
from tests.factories import StubEmbedder


@pytest.fixture
def batch(monkeypatch: pytest.MonkeyPatch) -> AsyncMock:
    """The stage with its database and both OpenAI paths stubbed."""
    documents = {uuid.uuid4(): f"trial {i}" for i in range(3)}
    vectors = AsyncMock(side_effect=lambda schema, provider, rows: len(rows))
    batch = AsyncMock(return_value=(3, "batch_1"))
    monkeypatch.setattr(
        embed_module, "_pending_documents", AsyncMock(return_value=documents)
    )
    monkeypatch.setattr(embed_module, "_write", vectors)
    monkeypatch.setattr(embed_module, "_embed_openai_batch", batch)
    monkeypatch.setattr(embed_module, "get_embedder", lambda provider: StubEmbedder())
    return batch


async def test_a_scheduled_refresh_embeds_directly(batch: AsyncMock) -> None:
    """A batch can outlive the systemd timeout, and a refresh is a handful of rows."""
    result = await embed(
        provider=EmbeddingProvider.OPENAI, schema="b", batch_size=2, batch_above=3
    )

    batch.assert_not_awaited()
    assert result.embedded == 3
    assert result.batch_id is None


@pytest.mark.parametrize(
    ("batch_above", "batch_id"), [(2, None), (500, "batch_submitted")]
)
async def test_a_rebuild_or_a_resume_goes_through_batch(
    batch: AsyncMock, batch_above: int, batch_id: str | None
) -> None:
    result = await embed(
        provider=EmbeddingProvider.OPENAI,
        schema="b",
        batch_above=batch_above,
        batch_id=batch_id,
    )

    batch.assert_awaited_once()
    assert result.batch_id == "batch_1"
