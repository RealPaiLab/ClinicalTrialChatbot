from __future__ import annotations

from collections.abc import Callable

import httpx2

from scripts.pipeline.sources import CtcApiSource
from tests.factories import make_source_trial

BASE_URL = "https://api.example.test/api/studies"

Handler = Callable[[httpx2.Request], httpx2.Response]


def trial(source_id: str, nct: str, acronym: str) -> dict[str, object]:
    return make_source_trial(
        nct,
        acronym=acronym,
        updated_at="2026-08-21T17:45:56.916749+00:00",
        sites=[("Cross Cancer Institute", "11562 University Ave", "recruiting")],
        cancer_types=["Sarcoma"],
        id=source_id,
        shortTitleEn="A trial",
    )


def build_source(handler: Handler, pages: list[int]) -> CtcApiSource:
    return CtcApiSource(
        base_url=BASE_URL,
        page_size=2,
        on_page=pages.append,
        transport=httpx2.MockTransport(handler),
    )


async def test_every_page_is_fetched_and_parsed() -> None:
    served = [
        trial("11111111-1111-1111-1111-111111111111", "NCT01", "A-1"),
        trial("22222222-2222-2222-2222-222222222222", "NCT02", "A-2"),
        trial("33333333-3333-3333-3333-333333333333", "NCT03", "A-3"),
    ]

    def handler(request: httpx2.Request) -> httpx2.Response:
        if request.url.path.endswith("/count"):
            return httpx2.Response(200, json={"totalCount": len(served)})
        page = int(request.url.params["page"])
        return httpx2.Response(200, json={"studies": served[page * 2 : page * 2 + 2]})

    pages: list[int] = []
    records = await build_source(handler, pages).load()

    assert len(pages) == 2
    assert len(records.raw) == 3
    assert sorted(t.nct_number or "" for t in records.trials) == [
        "NCT01",
        "NCT02",
        "NCT03",
    ]
    assert records.trials[0].sites[0].cancer_type_names == ["Sarcoma"]


async def test_the_raw_payload_is_kept_alongside_the_records() -> None:
    """Capture stays lossless: coordinators have no column but must survive."""
    served = trial("11111111-1111-1111-1111-111111111111", "NCT01", "A-1")
    served["sites"][0]["coordinators"] = [  # type: ignore[index]
        {"firstName": "Ada", "lastName": "Lovelace", "email": "coordinator@example.org"}
    ]

    def handler(request: httpx2.Request) -> httpx2.Response:
        if request.url.path.endswith("/count"):
            return httpx2.Response(200, json={"totalCount": 1})
        return httpx2.Response(200, json={"studies": [served]})

    records = await build_source(handler, []).load()

    assert records.raw == [served]
    coordinator = records.trials[0].sites[0].coordinators[0]
    assert (coordinator.full_name, coordinator.email) == (
        "Ada Lovelace",
        "coordinator@example.org",
    )


async def test_a_trial_served_on_two_pages_is_kept_once() -> None:
    """Paging repeats a record when the corpus shifts mid-fetch."""
    repeated = trial("11111111-1111-1111-1111-111111111111", "NCT01", "A-1")

    def handler(request: httpx2.Request) -> httpx2.Response:
        if request.url.path.endswith("/count"):
            return httpx2.Response(200, json={"totalCount": 4})
        return httpx2.Response(200, json={"studies": [repeated]})

    records = await build_source(handler, []).load()

    assert len(records.raw) == 1
    assert len(records.trials) == 1
