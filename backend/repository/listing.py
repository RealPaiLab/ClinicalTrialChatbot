"""Whether a registry still lists a trial, as SQL every reader shares."""

from __future__ import annotations

from sqlalchemy import ColumnElement, exists

from models.trial import Trial
from models.trial_site import TrialSite
from schemas.trial import REMOVED_STATE


def site_is_listed() -> ColumnElement[bool]:
    """Null-safe, since a registry may state nothing about a site."""
    return TrialSite.state.is_distinct_from(REMOVED_STATE)


def trial_is_listed() -> ColumnElement[bool]:
    return ~exists().where(
        TrialSite.trial_id == Trial.id, TrialSite.state == REMOVED_STATE
    )
