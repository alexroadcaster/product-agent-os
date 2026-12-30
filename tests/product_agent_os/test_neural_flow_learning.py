"""Synthetic scope, feedback and candidate tests for PAOS-NF-12/13."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from copy import deepcopy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "plugins" / "product-agent-os" / "scripts"))

from product_agent_os import self_learning_candidates as candidates
from product_agent_os import self_learning_state as states

A, B, C = "a"*64, "b"*64, "c"*64
FIRST = {"topic": "1"*64, "source": A, "revision": 1}
REPEAT = {**FIRST, "topic": "2"*64}
COUNTER = {"topic": "3"*64, "source": B, "revision": 1}
CONTEXT = {"schema": "paos_learning_input_v1", "project": "d"*64, "actor": "e"*64, "task": "f"*64,
           "constraints": "0"*64, "observations": [FIRST, REPEAT]}
NOW = 1000


def initial():
    return states.build_default_self_learning_state(plugin_version="synthetic", installed_at="2026-12-30T00:00:00Z")


def record(state, kind="insight", context=CONTEXT, **updates):
    proposal = dict(key="map", kind=kind, summary="Delay map loading", reason="Startup blocks on map tiles",
                    condition="Map is optional at startup", supports=[A], counters=[], expires_at=5000)
    proposal.update(updates)
    return states.with_memory_event(state, context, now=NOW, **proposal)


def review(state, kind="insight", context=CONTEXT, now=NOW):
    return candidates.build_memory_review(state, context, kind=kind, now=now)


class LearningMemoryTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node runtime required for the local service integration")
    def test_sqlite_snapshot_to_candidate_without_copying_private_note_text(self):
        result = subprocess.run(
            ["node", "tests/web/neural-flow-learning.fixture.mts"], cwd=ROOT, capture_output=True,
            encoding="utf8", check=True, timeout=60,
        )
        self.assertNotRegex(result.stdout, r"Synthetic observation|example body|fixture-person|map\.txt")
        contexts = json.loads(result.stdout)
        first = contexts["single"]
        source = first["observations"][0]["source"]
        state = record(initial(), context=first, supports=[source])
        repeated = review(state, context=contexts["repeated"])["cards"][0]
        self.assertEqual((repeated["support_count"], repeated["status"]), (1, "hypothesis"))
        conflict = contexts["conflict"]
        card = review(state, context=conflict)["cards"][0]
        self.assertEqual((card["status"], len(card["unreviewed"])), ("needs_review", 1))
        assessed = record(state, context=conflict, supports=[source], counters=card["unreviewed"])
        self.assertEqual(review(assessed, context=conflict)["cards"][0]["status"], "contradicted")
        self.assertEqual(review(assessed, context=contexts["withdrawn"])["cards"], [])

    def test_control_and_single_observation(self):
        source = initial()
        before = deepcopy(source)
        self.assertEqual(review(source)["cards"], [])
        state = record(source, supports=[A, A])
        self.assertEqual(source, before)
        report = review(state)
        card = report["cards"][0]
        self.assertEqual(card["support_count"], 1)
        self.assertEqual(card["status"], "hypothesis")
        self.assertEqual(card["supports"], [A])
        self.assertEqual(report["auto_apply"], "disabled")
        self.assertEqual(report["apply_policy"], "cannot_apply")
        self.assertNotIn("rules", state)
        self.assertEqual(states.validate_self_learning_state(state), [])

    def test_counterexample_precedes_any_use_and_cannot_be_omitted(self):
        more = {**CONTEXT, "observations": [FIRST, REPEAT, COUNTER]}
        with self.assertRaisesRegex(ValueError, "classification"):
            record(initial(), context=more)
        state = record(initial(), context=more, counters=[B])
        card = review(state, context=more)["cards"][0]
        self.assertEqual(card["counters"], [B])
        self.assertEqual(card["status"], "contradicted")
        self.assertEqual(card["support_count"], 1)
        self.assertEqual(review(record(initial()), context=more)["cards"][0]["status"], "needs_review")
        with self.assertRaises(ValueError):
            record(initial(), counters=[A])

    def test_rejected_and_stale_insights_never_become_rules(self):
        state = record(initial())
        newer = {**CONTEXT, "observations": [{**FIRST, "revision": 2}]}
        self.assertEqual(review(state, context=newer)["cards"], [])
        self.assertEqual(review(state, context={**CONTEXT, "observations": []})["cards"], [])
        rejected = states.with_memory_event(state, CONTEXT, kind="insight", key="map", action="reject", now=1100)
        self.assertEqual(review(rejected, now=1200)["cards"], [])
        self.assertEqual(rejected["approval_state"], "manual_only")
        self.assertEqual(candidates.build_self_learning_candidate_packet()["candidates"], [])

    def test_lesson_is_bound_to_the_same_constraints_and_evidence(self):
        state = record(initial(), "lesson")
        card = review(state, "lesson")["cards"][0]
        self.assertEqual(card["condition"], "Map is optional at startup")
        self.assertTrue(card["reason"])
        for field in ("constraints", "project", "actor"):
            self.assertEqual(review(state, "lesson", {**CONTEXT, field: C})["cards"], [])
        self.assertEqual(review(state, "lesson", {**CONTEXT, "observations": [FIRST, COUNTER]})["cards"], [])
        self.assertEqual(review(state, "lesson", now=5000)["cards"], [])
        self.assertEqual(review({**state, "cadence_level": "disabled"}, "lesson")["cards"], [])
        self.assertEqual(review(state, "style")["cards"], [])
        with self.assertRaises(ValueError):
            record(initial(), "lesson", context={**CONTEXT, "observations": [FIRST, COUNTER]}, counters=[B])

    def test_new_session_reads_withdrawal_without_restoring_old_revision(self):
        first = record(initial(), "lesson")
        second = record(first, "lesson", summary="Defer tiles until requested")
        self.assertEqual(len(review(second, "lesson")["cards"]), 1)
        withdrawn = states.with_memory_event(second, CONTEXT, kind="lesson", key="map", action="revoke", now=1500)
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "state.json"
            path.write_text(json.dumps(withdrawn), encoding="utf8")
            fresh, errors = states.load_self_learning_state_file(path)
            self.assertFalse(errors)
            self.assertEqual(review(fresh, "lesson", now=1600)["cards"], [])
            self.assertEqual(len(fresh["memory_events"]), 3)

    def test_same_key_on_another_task_cannot_hide_a_lesson_or_mutate_history(self):
        first = record(initial(), "lesson")
        other = {**CONTEXT, "task": C}
        second = record(first, "lesson", context=other, summary="Different suggestion")
        self.assertEqual(review(second, "lesson")["cards"][0]["summary"], "Delay map loading")
        second["memory_events"][0]["summary"] = "Changed copy"
        self.assertEqual(first["memory_events"][0]["summary"], "Delay map loading")

    def test_full_journal_leaves_room_for_revocation(self):
        state = record(initial(), "lesson")
        state["memory_events"] *= 255
        with self.assertRaisesRegex(ValueError, "revocation_capacity"):
            record(state, "lesson")
        revoked = states.with_memory_event(state, CONTEXT, kind="lesson", key="map", action="revoke", now=1001)
        self.assertEqual(len(revoked["memory_events"]), 256)
        self.assertEqual(review(revoked, "lesson", now=1002)["cards"], [])

    def test_withdrawal_cannot_be_forged_by_reusing_the_key_in_another_task(self):
        original = record(initial(), "lesson")
        with self.assertRaisesRegex(ValueError, "unknown_candidate"):
            states.with_memory_event(original, {**CONTEXT, "task": C}, kind="lesson", key="map",
                                     action="revoke", now=1500)

    def test_style_is_personal_and_independent_of_lessons(self):
        state = record(record(initial(), "lesson"), "style", summary="Keep responses short",
                       condition="When summarizing", reason="Owner feedback", supports=[])
        style = review(state, "style")
        self.assertEqual(style["cards"][0]["summary"], "Keep responses short")
        self.assertEqual(review(state, "style", {**CONTEXT, "actor": C})["cards"], [])
        self.assertEqual(review(state, "style", {**CONTEXT, "project": C})["cards"], [])
        self.assertNotIn("Keep responses short", json.dumps(review(state, "lesson")))
        withdrawn = states.with_memory_event(state, CONTEXT, kind="style", key="map", action="revoke", now=1100)
        self.assertEqual(review(withdrawn, "style", now=1200)["cards"], [])
        self.assertEqual(len(review(withdrawn, "lesson", now=1200)["cards"]), 1)

    def test_private_or_forged_material_is_not_a_candidate(self):
        for bad in ("", "me@example.org", "sk-syntheticExample123", "C:/private/source", "Bearer syntheticKey12345"):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                record(initial(), summary=bad)
        for context in ({**CONTEXT, "raw_chat": "unsafe"}, {**CONTEXT, "actor": ""},
                        {**CONTEXT, "observations": [FIRST, {**REPEAT, "revision": 7}]}):
            with self.assertRaises(ValueError):
                record(initial(), context=context)
        state = record(initial())
        state["memory_events"][0]["raw_chat"] = "untrusted"
        self.assertTrue(states.validate_self_learning_state(state))
        with self.assertRaises(ValueError):
            review(state)
