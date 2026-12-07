"""Bank details of the landlord, for the payment QR code on the cost statement (pure functions)."""

from __future__ import annotations

import re

_IBAN = re.compile(r"^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$")
_BIC = re.compile(r"^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$")


def normalize(value: str | None) -> str:
    """Without spaces, upper case: "de89 3704 ..." -> "DE893704..."."""
    return re.sub(r"\s+", "", value or "").upper()


def valid_iban(iban: str) -> bool:
    """ISO 13616 check: the rearranged number modulo 97 is 1."""
    if not _IBAN.match(iban):
        return False
    rearranged = iban[4:] + iban[:4]
    return int("".join(str(int(c, 36)) for c in rearranged)) % 97 == 1


def valid_bic(bic: str) -> bool:
    return bool(_BIC.match(bic))


def clean_payee(data: dict) -> tuple[dict, dict[str, str]]:
    """Options with the landlord's name, IBAN and BIC tidied (empty ones removed), and the
    form errors: an invalid IBAN or BIC, or an IBAN without a name."""
    out = dict(data)
    errors: dict[str, str] = {}
    name = (out.get("landlord_name") or "").strip()
    iban = normalize(out.get("landlord_iban"))
    bic = normalize(out.get("landlord_bic"))
    for key, value in (("landlord_name", name), ("landlord_iban", iban), ("landlord_bic", bic)):
        if value:
            out[key] = value
        else:
            out.pop(key, None)
    if iban and not valid_iban(iban):
        errors["landlord_iban"] = "invalid_iban"
    if bic and not valid_bic(bic):
        errors["landlord_bic"] = "invalid_bic"
    if iban and not name:
        errors["landlord_name"] = "payee_name_required"
    return out, errors


def payee(options: dict) -> dict | None:
    """Who the landlord statement asks to pay, or None without an IBAN."""
    iban = options.get("landlord_iban")
    if not iban:
        return None
    return {
        "name": options.get("landlord_name", ""),
        "iban": iban,
        "bic": options.get("landlord_bic"),
    }
