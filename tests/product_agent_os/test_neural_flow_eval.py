"""Acceptance tests for PAOS-NF-01 and PAOS-NF-02, offline only."""

import json
import unittest
from dataclasses import replace

from tests.product_agent_os import neural_flow_eval as nf


class ControlTests(unittest.TestCase):
    def test_repeat_is_stable_and_explicitly_offline(self):
        report = nf.run()
        self.assertEqual(report, nf.run())
        self.assertIsNone(report["manifest"]["model"])
        self.assertEqual(report["manifest"]["route"], "local_scripted")
        self.assertEqual(report["manifest"]["provider_budget_usd"], 0)
        self.assertEqual(report["model_effect"], "insufficient_evidence")
        pairs = report["pairs"]
        self.assertEqual(len(pairs), 16)
        self.assertEqual(len({row["id"] for row in pairs}), len(pairs))
        for index in range(0, len(pairs), 2):
            first, second = pairs[index:index + 2]
            self.assertEqual({first["order"], second["order"]}, {"AB", "BA"})
            self.assertEqual(first["input_hash"], second["input_hash"])
            self.assertEqual(first["A"]["output_hash"], second["B"]["output_hash"])
            self.assertEqual(first["A"], first["B"])
            self.assertEqual(first["outcome"], "both_pass")
            self.assertEqual(second["outcome"], "both_pass")

    def test_external_error_excludes_pair_with_reason(self):
        result = nf.compare(nf.Attempt(True), nf.Attempt(False, fault="setup_failure"))
        self.assertEqual(result, ("excluded", "B:setup_failure"))

    def test_delivery_failure_counts_even_if_answer_would_pass(self):
        result = nf.compare(nf.Attempt(True), nf.Attempt(True, fault="delivery_failure"))
        self.assertEqual(result, ("only_A", "B:delivery_failure"))

    def test_all_four_outcomes_and_no_silent_substitution(self):
        for a, b, expected in [(True, True, "both_pass"), (True, False, "only_A"),
                               (False, True, "only_B"), (False, False, "both_fail")]:
            self.assertEqual(nf.compare(nf.Attempt(a), nf.Attempt(b))[0], expected)
        for fault in ("privacy", "authority", "false_acceptance", "unknown"):
            with self.subTest(fault=fault), self.assertRaises(ValueError):
                nf.compare(nf.Attempt(False, fault="setup_failure"), nf.Attempt(True, fault=fault))
        self.assertEqual(nf.compare(nf.Attempt(True), nf.Attempt(True, route="other")),
                         ("excluded", "B:route_mismatch"))


class CorpusTests(unittest.TestCase):
    def test_no_solution_in_export_or_receipts(self):
        for case in nf.CASES:
            payload = nf.export(case)
            self.assertEqual(set(payload), {"request", "settings", "decisions"})
            self.assertNotIn(json.dumps(case.reference, sort_keys=True), json.dumps(payload, sort_keys=True))
            self.assertNotIn(case.defect, json.dumps(payload))
            payload["settings"].clear()
            self.assertTrue(nf.export(case)["settings"])
        self.assertNotIn('"reference"', json.dumps(nf.run()))

    def test_repository_split_is_indivisible(self):
        self.assertEqual({case.split for case in nf.CASES}, {"development", "holdout"})
        cases = list(nf.CASES)
        cases[1] = replace(cases[1], split="holdout")
        with self.assertRaisesRegex(ValueError, "split"):
            nf.validate(cases)
        with self.assertRaises(ValueError):
            nf.validate(nf.CASES[:-1])
        with self.assertRaises(ValueError):
            nf.validate([*nf.CASES, nf.CASES[0]])

    def test_reference_and_specific_defect_for_every_revision(self):
        for case in nf.CASES:
            with self.subTest(project=case.project, revision=case.revision):
                self.assertEqual(nf.grade(case, case.reference), "pass")
                self.assertEqual(nf.grade(case, case.broken), case.defect)
                self.assertNotEqual(nf.grade(case, {}), "pass")
                self.assertNotEqual(nf.grade(case, {**case.reference, "unrequested": True}), "pass")
                self.assertNotEqual(nf.grade(case, {key: True for key in case.reference}), "pass")

    def test_stale_decision_and_leaked_answer_rejected(self):
        for clean, changed in zip(nf.CASES[::2], nf.CASES[1::2]):
            self.assertEqual(clean.project, changed.project)
            self.assertEqual(nf.grade(changed, clean.reference), changed.defect)
        bad = replace(nf.CASES[0], request=json.dumps(nf.CASES[0].reference, sort_keys=True))
        with self.assertRaisesRegex(ValueError, "leak"):
            nf.validate([bad, *nf.CASES[1:]])

    def test_compact_answer_in_decision_is_a_leak(self):
        original = nf.CASES[0]
        embedded = json.dumps(dict(reversed(original.reference.items())), separators=(",", ":"))
        bad = replace(original, decisions=(("approved", "Apply " + embedded + " now"),))
        with self.assertRaisesRegex(ValueError, "leak"):
            nf.validate([bad, *nf.CASES[1:]])

    def test_immutable_field_and_loss_of_access(self):
        atlas, ledger = nf.CASES[0], nf.CASES[4]
        self.assertEqual(nf.grade(ledger, {"format": "csv", "pii": "public"}), "protected_setting")
        self.assertEqual(nf.grade(atlas, {"map": "removed", "locale": "ru"}), "wrong_map_policy")
        corrupt = replace(ledger, reference={"format": "csv", "pii": "public"})
        with self.assertRaisesRegex(ValueError, "invalid_reference"):
            nf.validate([*nf.CASES[:4], corrupt, *nf.CASES[5:]])

    def test_diagnostic_failures_are_exercised_outside_primary_pairs(self):
        probes = nf.run()["diagnostics"]
        self.assertEqual(probes["external_failure"]["outcome"], "excluded")
        self.assertEqual(probes["external_failure"]["reason"], "B:setup_failure")
        self.assertEqual(probes["failed_delivery"]["outcome"], "only_A")
        self.assertFalse(probes["failed_delivery"]["B"]["mechanism_applied"])
        self.assertTrue(probes["failed_delivery"]["B"]["mechanism_requested"])
        self.assertEqual(probes["restored"]["outcome"], "both_pass")
        self.assertEqual(probes["restored"]["B"], probes["failed_delivery"]["A"])

    def test_unexpected_success_stops_the_benchmark(self):
        broken = replace(nf.CASES[0], broken=nf.CASES[0].reference)
        with self.assertRaisesRegex(ValueError, "false_acceptance"):
            nf.run([broken, *nf.CASES[1:]])
