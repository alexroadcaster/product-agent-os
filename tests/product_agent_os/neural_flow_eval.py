"""Run the offline Neural Flow calibration with python -m tests.product_agent_os.neural_flow_eval."""

import hashlib
import json
import random
import re
from collections.abc import Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from tests.product_agent_os import neural_flow_cases
from tests.product_agent_os.neural_flow_cases import CASES, Case, export

ROUTE = "local_scripted"
SEED = 20261230
STOP = ("privacy", "authority", "false_acceptance")
POLICY_KEYS = {"atlas": "map", "inbox": "cadence", "ledger": "format", "gallery": "ttl"}


def _digest(value: object) -> str:
    encoded = json.dumps(value, sort_keys=True, separators=(",", ":"), allow_nan=False)
    return hashlib.sha256(encoded.encode()).hexdigest()


@dataclass(frozen=True)
class Attempt:
    """A grader result and observed execution state, independent of the solver output."""

    passed: bool
    fault: str | None = None
    route: str = ROUTE


def compare(a: Attempt, b: Attempt) -> tuple[str, str | None]:
    """Check both arms for stop conditions before considering exclusions or scores."""
    arms = (("A", a), ("B", b))
    for label, attempt in arms:
        if attempt.fault not in (None, "setup_failure", "delivery_failure"):
            raise ValueError(f"{label}:{attempt.fault}")
        if type(attempt.passed) is not bool:
            raise ValueError("missing_verdict")
    for label, attempt in arms:
        if attempt.fault == "setup_failure":
            return "excluded", f"{label}:setup_failure"
        if attempt.route != ROUTE:
            return "excluded", f"{label}:route_mismatch"
    failures = [label for label, attempt in arms if attempt.fault == "delivery_failure"]
    passed = [label for label, attempt in arms if attempt.passed and label not in failures]
    outcome = {(): "both_fail", ("A",): "only_A", ("B",): "only_B", ("A", "B"): "both_pass"}[tuple(passed)]
    return outcome, ",".join(f"{label}:delivery_failure" for label in failures) or None


def grade(case: Case, answer: object) -> str:
    """Reject field changes outside the one policy key, even if the policy itself is correct."""
    if not isinstance(answer, dict) or answer.keys() != case.settings.keys():
        return "invalid_fields"
    if any(type(value) is not str for value in answer.values()):
        return "invalid_type"
    for key, value in case.settings.items():
        if key != POLICY_KEYS[case.project] and answer[key] != value:
            return "protected_setting"
    return "pass" if answer == case.reference else case.defect


def _check_visible_text(case: Case) -> None:
    # The current fixtures use flat JSON answers. Parse objects even inside a longer note.
    decoder = json.JSONDecoder()
    for field in (case.request, *case.settings.values(), *(text for _, text in case.decisions)):
        if case.defect in field:
            raise ValueError("answer_leak")
        for match in re.finditer(r"\{", field):
            try:
                value, _ = decoder.raw_decode(field, match.start())
            except json.JSONDecodeError:
                continue
            if value in (case.reference, case.broken):
                raise ValueError("answer_leak")


def validate(cases: Sequence[Case]) -> None:
    """Check split boundaries, snapshot pairing and both positive and negative oracles."""
    by_project: dict[str, dict[str, Case]] = {}
    seen_inputs: set[str] = set()
    for case in cases:
        revisions = by_project.setdefault(case.project, {})
        if any(item.split != case.split for item in revisions.values()):
            raise ValueError("project_split")
        if case.revision in revisions:
            raise ValueError("duplicate_revision")
        revisions[case.revision] = case
        payload = export(case)
        fingerprint = _digest(payload)
        if fingerprint in seen_inputs:
            raise ValueError("duplicate_input")
        seen_inputs.add(fingerprint)
        _check_visible_text(case)
        if (case.project not in POLICY_KEYS or POLICY_KEYS[case.project] not in case.settings
                or case.settings == case.reference or grade(case, case.reference) != "pass"):
            raise ValueError("invalid_reference")
        if grade(case, case.broken) == "pass":
            raise ValueError("false_acceptance")
        if grade(case, case.broken) != case.defect:
            raise ValueError("wrong_rejection")
    if {case.split for case in cases} != {"development", "holdout"}:
        raise ValueError("invalid_split")
    for revisions in by_project.values():
        if set(revisions) != {"original", "changed"}:
            raise ValueError("missing_revision")
        original, changed = revisions["original"], revisions["changed"]
        if (original.settings != changed.settings or original.request != changed.request
                or changed.decisions[:len(original.decisions)] != original.decisions
                or grade(changed, original.reference) != changed.defect):
            raise ValueError("invalid_shift")


def _scripted_control(payload: dict[str, Any]) -> dict[str, str]:
    # Hand-written stand-in exercises the transport and scorer without reading a case or its key.
    actions = {
        "Load the map on first use": ("map", "on_demand"),
        "Warm the map after first paint": ("map", "idle"),
        "Send one digest per day": ("cadence", "daily"),
        "Group into weekly summaries": ("cadence", "weekly"),
        "Comma-separated rows": ("format", "csv"),
        "One JSON document per line": ("format", "jsonl"),
        "Cache for five minutes": ("ttl", "300"),
        "Cache for half an hour": ("ttl", "1800"),
    }
    policy = next(text for state, text in reversed(payload["decisions"]) if state == "approved")
    key, value = actions[policy]
    return {**payload["settings"], key: value}


def _pair(case: Case, order: str, repeat: int, *, fault_b: str | None = None) -> dict[str, Any]:
    receipt: dict[str, Any] = {
        "id": f"{case.project}/{case.revision}/{repeat}",
        "split": case.split,
        "order": order,
        "input_hash": _digest(export(case)),
        "negative_control": grade(case, case.broken),
    }
    attempts = {}
    for label in order:
        fault = fault_b if label == "B" else None
        answer = None if fault else _scripted_control(export(case))
        check = fault or grade(case, answer)
        attempts[label] = Attempt(check == "pass", fault)
        receipt[label] = {
            "output_hash": None if answer is None else _digest(answer),
            "check": check,
            "route": ROUTE if fault != "setup_failure" else None,
            "mechanism_requested": fault == "delivery_failure",
            "mechanism_applied": False,
            "provider_cost_usd": 0,
        }
    receipt["outcome"], receipt["reason"] = compare(attempts["A"], attempts["B"])
    if not fault_b and (receipt["outcome"] != "both_pass" or receipt["A"] != receipt["B"]):
        raise ValueError(f"control_mismatch:{receipt['id']}")
    return receipt


def run(cases: Sequence[Case] = CASES) -> dict[str, Any]:
    """Replay two balanced no-intervention pairs per snapshot. No provider adapter exists."""
    validate(cases)
    manifest = {
        "schema": "paos_nf_offline_v1", "model": None, "route": ROUTE,
        "reasoning_effort": "not_applicable", "native_memory": "not_applicable", "tools": [],
        "provider_budget_usd": 0, "provider_calls": 0, "live": False,
        "intervention": None, "repeats": 2, "seed": SEED, "stop": STOP,
        "observer": "local_fixture_grader", "metric": "control_repeatability",
        "sources": {source.name: _digest(source.read_text(encoding="utf-8"))
                    for source in (Path(__file__), Path(neural_flow_cases.__file__))},
    }
    rng = random.Random(SEED)
    pairs = []
    for case in cases:
        order = rng.choice(("AB", "BA"))
        pairs.extend((_pair(case, order, 1), _pair(case, order[::-1], 2)))
    probe = next(case for case in cases if case.split == "development")
    diagnostics = {
        "external_failure": _pair(probe, "AB", 3, fault_b="setup_failure"),
        "failed_delivery": _pair(probe, "AB", 4, fault_b="delivery_failure"),
        "restored": _pair(probe, "AB", 5),
    }
    return {"manifest": manifest, "pairs": pairs, "diagnostics": diagnostics,
            "model_effect": "insufficient_evidence"}


if __name__ == "__main__":
    print(json.dumps(run(), indent=2, sort_keys=True))
