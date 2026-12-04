import uuid
from datetime import datetime, timezone
from typing import Any, Optional

from providers import FraudIntelligenceProvider
from upi_parser import (
    detect_sensitive_credential,
    is_recognized_psp_handle,
    validate_upi_id,
)

HIGH_RISK_TERMS = (
    "kyc", "lottery", "prize", "jackpot", "customercare",
    "helpline", "accountblock", "simblock", "police", "cbi", "trai",
)
SUSPICIOUS_TERMS = (
    "refund", "cashback", "reward", "claim", "urgent",
    "verify", "advance", "olx", "army", "bonus", "gift",
)


class FraudRiskEngine:
    def __init__(self, provider: FraudIntelligenceProvider) -> None:
        self.provider = provider

    def evaluate(
        self,
        *,
        request_id: str,
        upi_id: str,
        display_name: Optional[str] = None,
        amount: Optional[float] = None,
        currency: str = "INR",
        note: Optional[str] = None,
    ) -> dict[str, Any]:
        valid, normalized, err = validate_upi_id(upi_id)
        if not valid:
            raise ValueError(err or "Invalid UPI ID")

        if (display_name and detect_sensitive_credential(display_name)) or (
            note and detect_sensitive_credential(note)
        ):
            raise ValueError("Sensitive credentials are blocked by FINOMAL Shield.")

        combined = f"{normalized} {display_name or ''} {note or ''}".lower()
        high_terms = [kw for kw in HIGH_RISK_TERMS if kw in combined]
        susp_terms = [kw for kw in SUSPICIOUS_TERMS if kw in combined]
        recognized_handle = is_recognized_psp_handle(normalized)

        reasons: list[dict[str, str]] = []
        registry_entry = None
        provider_ok = True
        try:
            registry_entry = self.provider.lookup_recipient(normalized)
        except Exception:
            provider_ok = False

        if registry_entry:
            cat = registry_entry["synthetic_category"]
            reasons.append(
                {
                    "code": "SYNTHETIC_REGISTRY_MATCH",
                    "severity": "info"
                    if cat == "LOW_RISK_INDICATORS"
                    else "warning"
                    if cat == "SUSPICIOUS"
                    else "critical",
                    "title_en": "Synthetic demo registry match",
                    "detail_en": registry_entry["summary_en"],
                }
            )

        if high_terms:
            reasons.append(
                {
                    "code": "LEXICAL_IMPERSONATION_PATTERN",
                    "severity": "critical",
                    "title_en": "High-risk scam keywords detected",
                    "detail_en": f"Matched impersonation terms: {', '.join(high_terms)}",
                }
            )

        if susp_terms:
            reasons.append(
                {
                    "code": "LEXICAL_SUSPICIOUS_INDUCEMENT",
                    "severity": "warning",
                    "title_en": "Suspicious refund/reward/urgency keywords",
                    "detail_en": f"Matched inducement terms: {', '.join(susp_terms)}",
                }
            )

        if not recognized_handle:
            reasons.append(
                {
                    "code": "UNRECOGNIZED_PSP_HANDLE",
                    "severity": "warning",
                    "title_en": "Uncommon PSP handle",
                    "detail_en": "Handle after @ is not in common Indian PSP handle list.",
                }
            )

        # Modular heuristic baseline score (synthetic demo calibration only)
        score = 0
        if registry_entry:
            if registry_entry["synthetic_category"] == "HIGH_RISK":
                score += 75
            elif registry_entry["synthetic_category"] == "SUSPICIOUS":
                score += 32
            if registry_entry.get("synthetic_velocity_flag"):
                score += 10
            if registry_entry.get("is_verified_demo_merchant"):
                score -= 20

        score += len(high_terms) * 35
        score += min(len(susp_terms) * 10, 20)
        if not recognized_handle:
            score += 12
        if amount is not None and amount >= 20000 and not (
            registry_entry and registry_entry.get("is_verified_demo_merchant")
        ):
            score += 12

        if not provider_ok:
            category = (
                "HIGH_RISK"
                if high_terms
                else "SUSPICIOUS"
                if susp_terms
                else "UNKNOWN"
            )
        elif (
            (registry_entry and registry_entry["synthetic_category"] == "HIGH_RISK")
            or high_terms
            or score >= 65
        ):
            category = "HIGH_RISK"
        elif (
            (registry_entry and registry_entry["synthetic_category"] == "SUSPICIOUS")
            or susp_terms
            or not recognized_handle
            or score >= 25
        ):
            category = "SUSPICIOUS"
        elif registry_entry and registry_entry["synthetic_category"] == "LOW_RISK_INDICATORS":
            category = "LOW_RISK_INDICATORS"
        else:
            category = "UNKNOWN"
            reasons.append(
                {
                    "code": "RECIPIENT_NOT_IN_DATASET",
                    "severity": "info",
                    "title_en": "Recipient not found in demo dataset",
                    "detail_en": "Missing data never forces a LOW_RISK_INDICATORS result.",
                }
            )

        return {
            "evaluation_id": f"eval_{uuid.uuid4()}",
            "request_id": request_id,
            "upi_id": normalized,
            "display_name": display_name,
            "amount": amount,
            "currency": currency.upper(),
            "category": category,
            "is_synthetic_demo": self.provider.is_synthetic_demo,
            "provider_name": self.provider.provider_name,
            "analyzed_at": datetime.now(timezone.utc).isoformat(),
            "reasons": reasons,
            "indicators_checked": [
                "upi_syntax_and_psp_handle",
                "rule_based_lexical_classifier",
                "synthetic_demo_registry" if provider_ok else "synthetic_demo_registry_unavailable",
            ],
            "indicators_unavailable": [
                "live_npci_account_holder_name",
                "live_i4c_cybercrime_and_velocity_feed",
            ],
        }
