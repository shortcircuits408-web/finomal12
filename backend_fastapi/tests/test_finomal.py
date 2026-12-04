import sqlite3
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from providers import FraudIntelligenceProvider, SyntheticDemoIntelligenceProvider
from risk_engine import FraudRiskEngine
from upi_parser import detect_sensitive_credential, parse_upi_uri, validate_upi_id


class TestFinomalBackend(unittest.TestCase):
    def setUp(self) -> None:
        self.engine = FraudRiskEngine(SyntheticDemoIntelligenceProvider())

    def test_valid_qr_parsing(self) -> None:
        parsed = parse_upi_uri(
            "upi://pay?pa=annapoorna.tiffin@okaxis&pn=Annapoorna%20Tiffin&am=120.00&cu=INR"
        )
        self.assertEqual(parsed.upi_id, "annapoorna.tiffin@okaxis")
        self.assertEqual(parsed.amount, 120.0)

    def test_invalid_qr_and_missing_pa(self) -> None:
        with self.assertRaises(ValueError):
            parse_upi_uri("https://phishing.example.com")
        with self.assertRaises(ValueError):
            parse_upi_uri("upi://pay?pn=NoVpa&am=200")
        with self.assertRaises(ValueError):
            parse_upi_uri("upi://pay?pa=shop@okaxis&am=-50")

    def test_sensitive_credential_detection(self) -> None:
        self.assertTrue(detect_sensitive_credential("458912"))
        self.assertTrue(detect_sensitive_credential("my upi pin is 1234"))
        valid, _, _ = validate_upi_id("123456")
        self.assertFalse(valid)

    def test_all_four_risk_categories(self) -> None:
        low = self.engine.evaluate(request_id="r1", upi_id="annapoorna.tiffin@okaxis", amount=120)
        self.assertEqual(low["category"], "LOW_RISK_INDICATORS")

        susp = self.engine.evaluate(
            request_id="r2", upi_id="quick.refund.help@ybl", note="Refund verification"
        )
        self.assertEqual(susp["category"], "SUSPICIOUS")

        high = self.engine.evaluate(request_id="r3", upi_id="kyc.verify.urgent99@paytm")
        self.assertEqual(high["category"], "HIGH_RISK")

        unknown = self.engine.evaluate(request_id="r4", upi_id="fresh.merchant2026@okicici")
        self.assertEqual(unknown["category"], "UNKNOWN")

    def test_unavailable_provider_returns_unknown(self) -> None:
        class BrokenProvider(FraudIntelligenceProvider):
            provider_name = "Broken"
            is_synthetic_demo = True

            def lookup_recipient(self, upi_id: str):
                raise ConnectionError("Down")

        res = FraudRiskEngine(BrokenProvider()).evaluate(
            request_id="r5", upi_id="someone@oksbi"
        )
        self.assertEqual(res["category"], "UNKNOWN")

    def test_sql_migration_applies_cleanly(self) -> None:
        sql_path = Path(__file__).resolve().parents[1] / "migrations" / "001_initial.sql"
        conn = sqlite3.connect(":memory:")
        conn.executescript(sql_path.read_text(encoding="utf-8"))
        tables = {
            row[0]
            for row in conn.execute(
                "SELECT name FROM sqlite_master WHERE type='table'"
            ).fetchall()
        }
        self.assertIn("risk_history", tables)
        self.assertIn("privacy_audit_log", tables)
        conn.close()


if __name__ == "__main__":
    unittest.main()
