"""NF24. Held-out replay may inspect a frozen reference but never installs a rule."""
import json
import subprocess
import sys
import unittest

from tests.product_agent_os.test_neural_flow_learning import CONTEXT, ROOT, initial, record, states
from tests.product_agent_os import neural_flow_transfer as transfer


class TransferTests(unittest.TestCase):
    def setUp(self):
        self.state = record(initial(), "lesson")
        self.pin = transfer.freeze(self.state, CONTEXT, "map", 1200)

    def test_holdout_excludes_source_answers_and_keeps_negative_results(self):
        rows = [
            transfer.Pair("later", 1300, True, False, True),
            transfer.Pair("other", 1400, False, True, False),
        ]
        report = transfer.compare(self.pin, rows)
        self.assertEqual((report["rescued"], report["unrelated_harm"]), (1, 1))
        self.assertEqual(report["decision"], "narrow")
        self.assertFalse(report["auto_apply"])
        self.assertNotIn("rules", self.state)
        self.assertEqual(transfer.compare(self.pin, [rows[1]])["decision"], "withdraw")
        self.assertEqual(transfer.compare(self.pin, [rows[0]])["decision"], "insufficient_evidence")
        for bad in (rows * 2, [transfer.Pair("early", 1200, True, True, True)],
                    [transfer.Pair(CONTEXT["task"], 1300, True, True, False)]):
            with self.assertRaises(ValueError):
                transfer.compare(self.pin, bad)

    def test_fresh_process_rechecks_revocation_expiry_and_replacement(self):
        def visible(state, now):
            packet = json.dumps([state, CONTEXT, self.pin, now])
            result = subprocess.run([sys.executable, "-B", "-m", "tests.product_agent_os.neural_flow_transfer"],
                                    input=packet, cwd=ROOT, text=True, capture_output=True, check=True, timeout=15)
            return json.loads(result.stdout)
        self.assertEqual(visible(self.state, 1300), {"available": True})
        self.assertEqual(visible(self.state, 5000), {"available": False})
        revised = record(self.state, "lesson", summary="Different proposal")
        self.assertEqual(visible(revised, 1500), {"available": False})
        revoked = states.with_memory_event(self.state, CONTEXT, kind="lesson", key="map", action="revoke", now=1400)
        self.assertEqual(visible(revoked, 1500), {"available": False})
        self.assertNotIn("summary", self.pin)
        self.assertNotIn("reference", self.pin)

    def test_future_solver_sees_no_answer_or_lesson_body(self):
        from tests.product_agent_os.neural_flow_cases import CASES

        case = next(case for case in CASES if case.project == "ledger" and case.revision == "changed")
        seen = []

        def solve(packet, hint):
            seen.append((packet, hint))
            return {**packet["settings"], "format": "jsonl" if hint else "csv"}

        pair = transfer.replay(self.state, CONTEXT, self.pin, case, 1300, True, solve)
        self.assertEqual((pair.control, pair.assisted), (False, True))
        self.assertEqual(seen[0][0], seen[1][0])
        self.assertIsNone(seen[0][1])
        self.assertEqual(seen[1][1], self.pin["digest"])
        self.assertNotIn("jsonl", json.dumps(seen))
        with self.assertRaises(ValueError):
            transfer.replay(self.state, CONTEXT, self.pin, CASES[0], 1300, False, solve)
        with self.assertRaises(ValueError):
            transfer.replay(self.state, CONTEXT, self.pin, case, 5000, False, solve)
        self.assertEqual(len(seen), 2)
