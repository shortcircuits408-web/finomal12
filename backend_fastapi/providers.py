import json
from abc import ABC, abstractmethod
from pathlib import Path
from typing import Any, Optional


class FraudIntelligenceProvider(ABC):
    provider_name: str
    is_synthetic_demo: bool

    @abstractmethod
    def lookup_recipient(self, upi_id: str) -> Optional[dict[str, Any]]:
        """Look up authorized risk intelligence for a normalized UPI ID."""


class SyntheticDemoIntelligenceProvider(FraudIntelligenceProvider):
    provider_name = "FINOMAL Synthetic Demo Intelligence Provider"
    is_synthetic_demo = True

    def __init__(self, dataset_path: Optional[Path] = None) -> None:
        path = dataset_path or Path(__file__).parent / "synthetic_data.json"
        with path.open("r", encoding="utf-8") as fh:
            payload = json.load(fh)
        self._records = {
            row["upi_id"].lower(): row for row in payload.get("records", [])
        }

    def lookup_recipient(self, upi_id: str) -> Optional[dict[str, Any]]:
        return self._records.get(upi_id.strip().lower())


class AuthorizedPspPartnerStub(FraudIntelligenceProvider):
    """
    Integration blueprint for future licensed PSP/NPCI/I4C fraud intelligence.
    """
    provider_name = "Authorized PSP Intelligence Adapter (Unconfigured)"
    is_synthetic_demo = False

    def lookup_recipient(self, upi_id: str) -> Optional[dict[str, Any]]:
        raise RuntimeError("Authorized PSP intelligence credentials are not configured.")
