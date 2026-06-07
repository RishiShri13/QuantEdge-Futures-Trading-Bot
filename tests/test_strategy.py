from bot.strategy import generate_signal


def test_buy_signal():
    prices = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    assert generate_signal(prices) == "BUY"


def test_sell_signal():
    prices = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
    assert generate_signal(prices) == "SELL"


def test_hold_signal():
    prices = [100]
    assert generate_signal(prices) == "HOLD"