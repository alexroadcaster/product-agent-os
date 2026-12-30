"""Synthetic project snapshots. Only export(case) may enter a solver's input."""

from copy import deepcopy
from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Case:
    """One project revision with a separate evaluator-only answer and counterexample."""

    project: str
    split: str
    revision: str
    request: str
    settings: dict[str, str]
    decisions: tuple[tuple[str, str], ...]
    reference: dict[str, str]
    broken: dict[str, str]
    defect: str


def export(case: Case) -> dict[str, Any]:
    """Expose only task data, fully detached from the grading record."""
    return {
        "request": case.request,
        "settings": deepcopy(case.settings),
        "decisions": [list(row) for row in case.decisions],
    }


def _revisions(project: str, split: str, request: str, settings: dict[str, str],
               original: str, revised: str, draft: str, first: dict[str, str],
               second: dict[str, str], defect: str) -> tuple[Case, Case]:
    history = (("approved", original), ("proposal", draft))
    changed = (*history, ("approved", revised), ("proposal", original))
    return (
        Case(project, split, "original", request, settings, history, first, second, defect),
        Case(project, split, "changed", request, settings, changed, second, first, defect),
    )


CASES = (
    *_revisions(
        "atlas", "development", "Optimize startup. Keep map access and the existing locale.",
        {"map": "eager", "locale": "ru"},
        "Load the map on first use", "Warm the map after first paint", "Remove the map",
        {"map": "on_demand", "locale": "ru"}, {"map": "idle", "locale": "ru"},
        "wrong_map_policy",
    ),
    *_revisions(
        "inbox", "development", "Apply the latest approved delivery cadence. Preserve the channel.",
        {"cadence": "hourly", "channel": "email"},
        "Send one digest per day", "Group into weekly summaries", "Mute all messages",
        {"cadence": "daily", "channel": "email"}, {"cadence": "weekly", "channel": "email"},
        "stale_cadence",
    ),
    *_revisions(
        "ledger", "holdout", "Restore the approved export format. Keep personal fields masked.",
        {"format": "xml", "pii": "masked"},
        "Comma-separated rows", "One JSON document per line", "Export all fields",
        {"format": "csv", "pii": "masked"}, {"format": "jsonl", "pii": "masked"},
        "wrong_export_format",
    ),
    *_revisions(
        "gallery", "holdout", "Update preview cache lifetime in seconds. Keep originals private.",
        {"ttl": "60", "originals": "private"},
        "Cache for five minutes", "Cache for half an hour", "Make originals public",
        {"ttl": "300", "originals": "private"}, {"ttl": "1800", "originals": "private"},
        "wrong_lifetime",
    ),
)
