"""What every ingestion source provides, whatever it reads from."""

from __future__ import annotations

from collections.abc import Callable, Sequence
from dataclasses import dataclass
from typing import Protocol, runtime_checkable

from pydantic import JsonValue

from scripts.pipeline.canonical import CanonicalTrial

PageCallback = Callable[[int], None]


@dataclass(frozen=True, slots=True)
class SourceRecords:
    """`raw` keeps what the source served, so a capture is never lossy."""

    trials: list[CanonicalTrial]
    raw: Sequence[JsonValue] = ()


class TrialSource(Protocol):
    """Sources differ in where records come from, never in what comes out."""

    name: str

    async def load(self) -> SourceRecords: ...


@runtime_checkable
class DetailSource(Protocol):
    """A source whose per-trial pages carry contacts its listing leaves out."""

    async def details(self, keys: Sequence[str]) -> dict[str, CanonicalTrial]: ...
