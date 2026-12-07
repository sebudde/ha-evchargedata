from custom_components.charge_board.payment import (
    clean_payee,
    normalize,
    payee,
    valid_bic,
    valid_iban,
)

IBAN = "DE89370400440532013000"  # the standard example IBAN


def test_iban_check_digits():
    assert valid_iban(IBAN)
    assert not valid_iban("DE89370400440532013001")  # one digit off
    assert not valid_iban("DE8937")  # too short
    assert valid_iban(normalize("de89 3704 0044 0532 0130 00"))


def test_bic_format():
    assert valid_bic("COBADEFFXXX")
    assert valid_bic("COBADEFF")
    assert not valid_bic("COBADE")


def test_clean_payee_tidies_and_drops_empty_fields():
    data, errors = clean_payee(
        {
            "landlord_name": " Max Vermieter ",
            "landlord_iban": "de89 3704 0044 0532 0130 00",
            "landlord_bic": "",
            "peak_price": 0.34,
        }
    )
    assert errors == {}
    assert data == {"landlord_name": "Max Vermieter", "landlord_iban": IBAN, "peak_price": 0.34}


def test_clean_payee_errors():
    _, errors = clean_payee({"landlord_iban": "DE00 1234", "landlord_bic": "XX"})
    assert errors == {
        "landlord_iban": "invalid_iban",
        "landlord_bic": "invalid_bic",
        "landlord_name": "payee_name_required",
    }


def test_payee_only_with_an_iban():
    assert payee({"landlord_name": "Max"}) is None
    assert payee({"landlord_name": "Max", "landlord_iban": IBAN}) == {
        "name": "Max",
        "iban": IBAN,
        "bic": None,
    }
