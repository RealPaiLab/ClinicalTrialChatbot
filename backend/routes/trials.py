from __future__ import annotations

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException

from core.access import Access, access
from core.dependencies import get_trial_search
from schemas.contact import TrialContacts
from schemas.trial import TrialCitation
from services.trial_search_service import TrialSearchService

router = APIRouter(prefix="/trials", tags=["trials"])


@router.get("/{trial_ref}", openapi_extra=access(Access.PUBLIC))
async def get_trial(
    trial_ref: str,
    trial_search: Annotated[TrialSearchService, Depends(get_trial_search)],
) -> TrialCitation:
    trials = await trial_search.get_by_refs([trial_ref.strip().upper()])
    if not trials:
        raise HTTPException(status_code=404, detail=f"Trial {trial_ref} not found")
    return trials[0]


@router.get("/{trial_ref}/contacts", openapi_extra=access(Access.PUBLIC))
async def get_trial_contacts(
    trial_ref: str,
    trial_search: Annotated[TrialSearchService, Depends(get_trial_search)],
) -> TrialContacts:
    result = await trial_search.get_contacts(trial_ref.strip().upper())
    if result is None:
        raise HTTPException(status_code=404, detail=f"Trial {trial_ref} not found")
    return result
