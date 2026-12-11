"""Trial citation schemas."""

from __future__ import annotations

from pydantic import BaseModel, Field

from schemas.source import SourceCode

# The state every site of a trial takes once no registry lists it any more.
REMOVED_STATE = "removed"


class TrialSiteInfo(BaseModel):
    """A trial site (joined to its Location)."""

    name_en: str
    address: str | None = None
    city: str | None = None
    province: str | None = None
    lat: float | None = None
    lon: float | None = None
    state: str | None = None
    cancer_type_names: list[str] = Field(default_factory=list)
    # Which registries list this centre; both when two corpora carry the trial.
    data_sources: list[str] = Field(default_factory=list)


class TrialCitation(BaseModel):
    """A trial in a shape safe to cite and render, keyed by its ref."""

    trial_ref: str
    nct_number: str | None = None
    acronym_or_protocol_id: str | None = None
    short_title_en: str | None = None
    official_title_en: str | None = None
    description_en: str | None = None
    inclusion_criteria_en: str | None = None
    exclusion_criteria_en: str | None = None
    phases: list[str] = Field(default_factory=list)
    treatment_type_names: list[str] = Field(default_factory=list)
    intervention_names: list[str] = Field(default_factory=list)
    treatment_lines: list[str] = Field(default_factory=list)
    disease_stages: list[str] = Field(default_factory=list)
    # Age eligibility verbatim from the source, when it states one. Text, not a filter.
    age_range_text: str | None = None
    # Source code to the token its public trial URL is built from.
    source_keys: dict[str, str] = Field(default_factory=dict)
    # The distinct sources over every site the trial has, before any narrowing.
    data_sources: list[str] = Field(default_factory=list)
    sites: list[TrialSiteInfo] = Field(default_factory=list)

    @property
    def is_removed(self) -> bool:
        return any(site.state == REMOVED_STATE for site in self.sites)


class TrialSearchPage(BaseModel):
    """One page of results plus how many trials matched in total."""

    total: int
    trials: list[TrialCitation] = Field(default_factory=list)


class TrialFilter(BaseModel):
    """Structured-search filters"""

    cancer_types: list[str] = Field(default_factory=list)
    locations: list[str] = Field(default_factory=list)
    statuses: list[str] = Field(default_factory=list)
    phases: list[str] = Field(default_factory=list)
    treatment_types: list[str] = Field(default_factory=list)
    disease_stages: list[str] = Field(default_factory=list)
    data_sources: list[SourceCode] = Field(default_factory=list)
