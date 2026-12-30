"""Offline holdout scoring, separate from the plugin's task-scoped memory reader."""
import hashlib
import json
import sys
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from tests.product_agent_os.neural_flow_cases import Case, export
from tests.product_agent_os.neural_flow_eval import grade

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "plugins" / "product-agent-os" / "scripts"))

from product_agent_os.self_learning_candidates import build_memory_review


@dataclass(frozen=True)
class Pair:
    """Independent grader results only. No future answer enters the frozen candidate."""

    task: str
    observed_at: int
    related: bool
    control: bool
    assisted: bool


def freeze(state: dict[str, Any], context: dict[str, Any], key: str, now: int) -> dict[str, Any]:
    """Require a currently reviewable lesson and pin the exact history of that lesson."""
    cards = build_memory_review(state, context, kind="lesson", now=now)["cards"]
    if not any(card["key"] == key for card in cards):
        raise ValueError("unavailable")
    history = [event for event in state["memory_events"] if event["kind"] == "lesson" and event["key"] == key
               and all(event[field] == context[field] for field in ("project", "actor", "task"))]
    digest = hashlib.sha256(json.dumps(history, sort_keys=True).encode()).hexdigest()
    return {"digest": digest, "task": context["task"], "key": key, "at": now, "expires": history[-1]["expires_at"]}


def available(state: dict[str, Any], context: dict[str, Any], pin: dict[str, Any], now: int) -> bool:
    """Check current visibility before replay without exposing the lesson in another task."""
    try:
        current = freeze(state, context, pin["key"], now)
        return now >= pin["at"] and {**current, "at": pin["at"]} == pin
    except ValueError:
        return False


def replay(state: dict[str, Any], context: dict[str, Any], pin: dict[str, Any], case: Case,
           now: int, related: bool, solve: Callable[[dict[str, Any], str | None], object]) -> Pair:
    """Offer a synthetic intervention ID only, keeping the paired oracle outside both solver inputs."""
    if case.split != "holdout" or now <= pin["at"] or not available(state, context, pin, now):
        raise ValueError("invalid replay")
    control = grade(case, solve(export(case), None))
    if not available(state, context, pin, now):
        raise ValueError("withdrawn")
    assisted = grade(case, solve(export(case), pin["digest"]))
    return Pair(f"{case.project}/{case.revision}", now, related, control == "pass", assisted == "pass")


def compare(pin: dict[str, Any], pairs: list[Pair]) -> dict[str, Any]:
    """Retain negative outcomes after withdrawal. Dispositions apply to synthetic cases only."""
    seen = {pin["task"]}
    rescued = related_harm = unrelated_harm = 0
    classes = set()
    for row in pairs:
        if (not row.task or row.task in seen or not pin["at"] < row.observed_at < pin["expires"]
                or not all(type(value) is bool for value in (row.related, row.control, row.assisted))):
            raise ValueError("invalid holdout")
        seen.add(row.task)
        classes.add(row.related)
        rescued += int(row.related and row.assisted and not row.control)
        related_harm += int(row.related and row.control and not row.assisted)
        unrelated_harm += int(not row.related and row.control and not row.assisted)
    decision = "insufficient_evidence"
    if related_harm or (unrelated_harm and not rescued):
        decision = "withdraw"
    elif rescued and len(classes) == 2:
        decision = "narrow" if unrelated_harm else "retain_for_review"
    return {"digest": pin["digest"], "rescued": rescued, "related_harm": related_harm,
            "unrelated_harm": unrelated_harm, "decision": decision, "auto_apply": False}


if __name__ == "__main__":
    print(json.dumps({"available": available(*json.load(sys.stdin))}))
