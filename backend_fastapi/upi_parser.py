import re
from dataclasses import dataclass, field
from typing import Optional
from urllib.parse import parse_qs, urlparse

UPI_VPA_RE = re.compile(r"^[a-z0-9._-]{2,64}@[a-z0-9]{2,32}$", re.IGNORECASE)
CREDENTIAL_KEYWORD_RE = re.compile(
    r"(upi\s*pin|mpin|atm\s*pin|\botp\b|\bcvv\b|\bcvc\b|password)", re.IGNORECASE
)
DIGITS_4_TO_6_RE = re.compile(r"^\d{4,6}$")
CARD_DIGITS_RE = re.compile(r"^\d{13,19}$")

KNOWN_PSP_HANDLES = {
    "okaxis", "okhdfcbank", "okicici", "oksbi", "ybl", "ibl", "axl",
    "paytm", "ptyes", "ptaxis", "pthdfc", "ptsbi", "upi", "sbi",
    "icici", "hdfcbank", "axisbank", "kotak", "federal", "fbl",
    "airtel", "jio", "apl", "rapl", "finomal", "finomaldemo",
}


@dataclass
class ParsedUpiPayload:
    upi_id: str
    display_name: Optional[str] = None
    amount: Optional[float] = None
    currency: str = "INR"
    note: Optional[str] = None
    merchant_code: Optional[str] = None
    warnings: list[str] = field(default_factory=list)


def detect_sensitive_credential(value: str) -> bool:
    trimmed = value.strip()
    if not trimmed:
        return False
    if CREDENTIAL_KEYWORD_RE.search(trimmed):
        return True
    if DIGITS_4_TO_6_RE.match(trimmed):
        return True
    compact = re.sub(r"[\s-]", "", trimmed)
    if CARD_DIGITS_RE.match(compact):
        return True
    return False


def validate_upi_id(raw_upi_id: str) -> tuple[bool, str, Optional[str]]:
    trimmed = raw_upi_id.strip()
    if not trimmed:
        return False, "", "Please enter a UPI ID."
    if detect_sensitive_credential(trimmed):
        return False, "", "Sensitive credentials (PIN/OTP/card) are rejected by FINOMAL Shield."

    normalized = trimmed.lower()
    if ".." in normalized or normalized.startswith(".") or ".@" in normalized:
        return False, normalized, "Invalid UPI ID format."
    if not UPI_VPA_RE.match(normalized):
        return False, normalized, "Enter a valid UPI ID in the format name@bankhandle."

    _, handle = normalized.split("@", 1)
    if len(handle) < 2 or handle.isdigit():
        return False, normalized, "Invalid bank/app handle after @."

    return True, normalized, None


def is_recognized_psp_handle(upi_id: str) -> bool:
    parts = upi_id.lower().split("@", 1)
    return len(parts) == 2 and parts[1] in KNOWN_PSP_HANDLES


def parse_upi_uri(raw_qr: str) -> ParsedUpiPayload:
    trimmed = raw_qr.strip()
    if not trimmed:
        raise ValueError("QR code content is empty.")
    if detect_sensitive_credential(trimmed):
        raise ValueError("Sensitive credentials detected and blocked.")

    parsed = urlparse(trimmed)
    if parsed.scheme.lower() != "upi" or parsed.netloc.lower() != "pay":
        raise ValueError("Not a valid upi://pay QR code.")

    params = parse_qs(parsed.query, keep_blank_values=False)
    raw_pa = params.get("pa", [""])[0].strip()
    if not raw_pa:
        raise ValueError("Missing receiver UPI ID (pa) in QR code.")

    valid, normalized, err = validate_upi_id(raw_pa)
    if not valid:
        raise ValueError(err or "Invalid receiver UPI ID.")

    warnings: list[str] = []
    amount: Optional[float] = None
    raw_am = params.get("am", [""])[0].strip()
    if raw_am:
        if not re.match(r"^\d+(\.\d{1,2})?$", raw_am):
            raise ValueError(f"Invalid amount parameter: {raw_am}")
        amount = float(raw_am)
        if amount <= 0:
            raise ValueError("Payment amount must be greater than zero.")
        if amount > 100000:
            warnings.append("Amount exceeds ₹1,00,000 standard UPI limit.")

    currency = params.get("cu", ["INR"])[0].strip().upper()
    if not re.match(r"^[A-Z]{3}$", currency):
        raise ValueError(f"Invalid currency parameter: {currency}")
    if currency != "INR":
        warnings.append(f"Unexpected currency {currency} (expected INR).")

    display_name = params.get("pn", [None])[0]
    note = params.get("tn", [None])[0]
    merchant_code = params.get("mc", [None])[0]

    if note and detect_sensitive_credential(note):
        raise ValueError("QR payment note contains blocked credential pattern.")

    return ParsedUpiPayload(
        upi_id=normalized,
        display_name=display_name.strip() if display_name else None,
        amount=amount,
        currency=currency,
        note=note.strip() if note else None,
        merchant_code=merchant_code.strip() if merchant_code else None,
        warnings=warnings,
    )
