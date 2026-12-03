from __future__ import annotations

from scripts.pipeline.db.swap import _generation_name, generation_prefix
from scripts.pipeline.stages.validate import (
    Check,
    ValidationReport,
    _coverage,
    _drop_pct,
)


def test_generation_names_sort_newest_last_so_listing_can_order_them() -> None:
    prefix = generation_prefix("ctc")
    name = _generation_name("ctc")

    assert name.startswith(prefix)
    assert sorted([f"{prefix}20260101T000000Z", name])[-1] == name


def test_a_shrinking_corpus_is_measured_against_what_is_live() -> None:
    assert _drop_pct(1000, 950) == 5.0
    assert _drop_pct(1000, 1200) == 0.0
    assert _drop_pct(0, 0) == 0.0


def test_coverage_of_an_empty_table_is_not_a_failure() -> None:
    """A first run has nothing live to compare against."""
    assert _coverage(0, 0) == 1.0
    assert _coverage(146, 148) < 1.0


def test_one_failed_check_fails_the_gate() -> None:
    report = ValidationReport(
        checks=[
            Check("volume", True, ""),
            Check("embedding coverage", False, "regressed"),
        ]
    )

    assert not report.passed
    assert [check.name for check in report.failures] == ["embedding coverage"]
