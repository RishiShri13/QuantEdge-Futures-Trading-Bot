import pytest

from bot.validators import validate_order


def test_valid_order():

    assert validate_order(
        "BTCUSDT",
        "BUY",
        "MARKET",
        0.01
    ) is True


def test_invalid_side():

    with pytest.raises(ValueError):

        validate_order(
            "BTCUSDT",
            "UP",
            "MARKET",
            0.01
        )


def test_invalid_quantity():

    with pytest.raises(ValueError):

        validate_order(
            "BTCUSDT",
            "BUY",
            "MARKET",
            -1
        )


def test_limit_order_without_price():

    with pytest.raises(ValueError):

        validate_order(
            "BTCUSDT",
            "BUY",
            "LIMIT",
            0.01
        )