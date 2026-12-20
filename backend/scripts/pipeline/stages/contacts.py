"""Fill in the coordinators a registry serves only on each trial's own page."""

from __future__ import annotations

import uuid
from dataclasses import dataclass

from sqlalchemy import bindparam, select, update

from models import Trial, TrialSite
from repository.listing import site_is_listed
from scripts.pipeline.canonical import to_site_rows
from scripts.pipeline.db.provenance import listed_by
from scripts.pipeline.db.shadow import LIVE_SCHEMA, shadow_connection
from scripts.pipeline.sources import DetailSource


@dataclass(frozen=True, slots=True)
class ContactsResult:
    trials: int
    failed: int
    sites: int
    contacts: int


async def _keys(schema: str, data_source: str) -> dict[uuid.UUID, str]:
    statement = select(Trial.id, Trial.source_keys[data_source].astext).where(
        listed_by(Trial.id, data_source)
    )
    async with shadow_connection(schema) as connection:
        rows = (await connection.execute(statement)).all()
    return {trial_id: key for trial_id, key in rows if key}


async def _write(schema: str, data_source: str, rows: list[dict[str, object]]) -> None:
    """Only a site this source alone lists, so no other registry's contacts change."""
    statement = (
        update(TrialSite)
        .where(
            TrialSite.trial_id == bindparam("trial"),
            TrialSite.location_id == bindparam("location"),
            TrialSite.data_sources == [data_source],
            site_is_listed(),
        )
        .values(coordinators=bindparam("contacts"))
    )
    async with shadow_connection(schema) as connection:
        await connection.execute(statement, rows)


async def refresh_contacts(
    source: DetailSource, *, data_source: str, schema: str = LIVE_SCHEMA
) -> ContactsResult:
    """Reads the published trials, so it runs any time after a publish."""
    keys = await _keys(schema, data_source)
    served = await source.details(list(keys.values()))
    if keys and not served:
        raise RuntimeError(f"none of the {len(keys)} trial pages could be read")

    rows: list[dict[str, object]] = []
    contacts = 0
    for trial_id, key in keys.items():
        if key not in served:
            continue
        for site in to_site_rows(served[key], data_source):
            rows.append(
                {
                    "trial": trial_id,
                    "location": site.location_id,
                    "contacts": site.coordinators,
                }
            )
            contacts += len(site.coordinators)
    if rows:
        await _write(schema, data_source, rows)

    return ContactsResult(
        trials=len(served),
        failed=len(keys) - len(served),
        sites=len(rows),
        contacts=contacts,
    )
