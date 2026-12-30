"""Review-only Neural Flow memory. No filesystem writes or instruction changes."""

from __future__ import annotations

import re
from typing import Any

KINDS = ("insight", "lesson", "style")
MAX_EVENTS = 256
_SCOPE = ("project", "actor", "task", "constraints")
_DIGEST = re.compile(r"[a-f0-9]{64}")
_KEY = re.compile(r"[a-z][a-z0-9_-]{0,63}")
_PRIVATE = re.compile(
    r"[\x00-\x1f]|@|(?:^|\s)(?:[a-z]:[/\\]|/|\\\\)|sk-[a-z0-9_-]{8,}|bearer\s+|"
    r"(?:password|api[_-]?key|access[_-]?token|secret|token)\s*[:=]|BEGIN .*PRIVATE KEY|raw (?:private chat|transcript)",
    re.I,
)
_BASE = {"kind", "key", "action", "created_at", *_SCOPE}
_CONTENT = {"summary", "reason", "condition", "supports", "counters", "expires_at", "versions"}


def _ref(value: Any) -> bool:
    return isinstance(value, str) and bool(_DIGEST.fullmatch(value))


def _number(value: Any) -> bool:
    return type(value) is int and 0 <= value <= 2**53 - 1


def observations(context: dict[str, Any]) -> dict[str, int]:
    """Accept only the reference-only export. Aliases do not add evidence."""
    if (not isinstance(context, dict) or set(context) != {"schema", *_SCOPE, "observations"}
            or context["schema"] != "paos_learning_input_v1" or not all(_ref(context[k]) for k in _SCOPE)):
        raise ValueError("invalid_context")
    rows = context["observations"]
    if not isinstance(rows, list) or len(rows) > 256:
        raise ValueError("invalid_observations")
    versions: dict[str, int] = {}
    for row in rows:
        if not isinstance(row, dict) or set(row) != {"source", "revision", "topic"}:
            raise ValueError("invalid_observation")
        source, revision = row["source"], row["revision"]
        if (not _ref(source) or not _ref(row["topic"]) or not _number(revision) or not revision
                or versions.setdefault(source, revision) != revision):
            raise ValueError("invalid_source_revision")
    return versions


def _ids(values: Any) -> list[str]:
    if not isinstance(values, list) or len(values) > 256 or not all(_ref(item) for item in values):
        raise ValueError("invalid_references")
    return sorted(set(values))


def validate_event(event: dict[str, Any]) -> None:
    """Reject unknown fields even when a journal is loaded in another session."""
    if not isinstance(event, dict) or not _BASE.issubset(event):
        raise ValueError("invalid_event")
    kind, key, action = event["kind"], event["key"], event["action"]
    if (kind not in KINDS or not isinstance(key, str) or not _KEY.fullmatch(key)
            or not _number(event["created_at"]) or not all(_ref(event[k]) for k in _SCOPE)):
        raise ValueError("invalid_scope")
    if action in ("reject", "revoke") and set(event) == _BASE:
        return
    if action != "propose" or set(event) != _BASE | _CONTENT:
        raise ValueError("invalid_event_shape")
    for name in ("summary", "reason", "condition"):
        value = event[name]
        if not isinstance(value, str) or not value.strip() or len(value) > 512 or _PRIVATE.search(value):
            raise ValueError("redacted_summary_required")
    if not _number(event["expires_at"]) or event["expires_at"] <= event["created_at"]:
        raise ValueError("invalid_expiry")
    supports, counters = _ids(event["supports"]), _ids(event["counters"])
    versions = event["versions"]
    if (not isinstance(versions, dict) or set(versions) != set(supports + counters)
            or any(not _number(v) or not v for v in versions.values())
            or set(supports).intersection(counters) or (kind != "insight" and counters)
            or (kind == "style" and supports) or (kind != "style" and not supports)):
        raise ValueError("invalid_classification")


def validate_history(events: Any) -> None:
    """Array order is authoritative, including equal timestamps and tombstones."""
    if not isinstance(events, list) or len(events) > MAX_EVENTS:
        raise ValueError("invalid_history")
    previous = -1
    active = set()
    for event in events:
        validate_event(event)
        if event["created_at"] < previous:
            raise ValueError("out_of_order")
        task = None if event["kind"] == "style" else event["task"]
        key = (event["project"], event["actor"], task, event["kind"], event["key"])
        if event["action"] == "propose":
            active.add(key)
        elif key not in active:
            raise ValueError("unknown_candidate")
        else:
            active.remove(key)
        previous = event["created_at"]
    if len(events) + len(active) > MAX_EVENTS:
        raise ValueError("revocation_capacity")


def make_event(context: dict[str, Any], *, kind: str, key: str, now: int,
               action: str = "propose", **details: Any) -> dict[str, Any]:
    """Prepare one immutable journal entry with each observed source classified once."""
    versions = observations(context)
    event = {k: context[k] for k in _SCOPE}
    event.update(kind=kind, key=key, created_at=now, action=action)
    if action == "propose":
        if set(details) != _CONTENT - {"versions"}:
            raise ValueError("invalid_fields")
        event.update(details)
        event.update(versions={} if kind == "style" else versions,
                     supports=_ids(details["supports"]), counters=_ids(details["counters"]))
    elif details:
        raise ValueError("withdrawal_has_no_content")
    validate_event(event)
    return event


def review_cards(events: list[dict[str, Any]], context: dict[str, Any], kind: str, now: int) -> list[dict[str, Any]]:
    """Select latest scoped revisions first so a revocation never revives an earlier version."""
    versions = observations(context)
    if kind not in KINDS or not _number(now):
        raise ValueError("invalid_review")
    latest = {}
    fields = ("project", "actor") if kind == "style" else ("project", "actor", "task")
    for event in events:
        if event["kind"] == kind and all(event[k] == context[k] for k in fields):
            latest[event["key"]] = event
    cards = []
    for event in latest.values():
        if event["action"] != "propose" or not event["created_at"] <= now < event["expires_at"]:
            continue
        if kind != "style":
            if event["constraints"] != context["constraints"]:
                continue
            if any(versions.get(source) != rev for source, rev in event["versions"].items()):
                continue
            if kind == "lesson" and versions != event["versions"]:
                continue
        unreviewed = sorted(versions.keys() - event["versions"].keys()) if kind != "style" else []
        status = "candidate"
        if kind == "insight":
            status = "contradicted" if event["counters"] else "needs_review" if unreviewed else "hypothesis"
        cards.append({
            "key": event["key"], "kind": kind, "status": status, "condition": event["condition"],
            "counters": _ids(event["counters"]), "unreviewed": unreviewed, "supports": _ids(event["supports"]),
            "support_count": len(set(event["supports"])), "expires_at": event["expires_at"],
            "summary": event["summary"], "reason": event["reason"],
        })
    return cards
