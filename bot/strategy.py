import numpy as np


def moving_average(prices, period):

    if len(prices) < period:
        return None

    return np.mean(prices[-period:])


def generate_signal(prices):

    sma5 = moving_average(prices, 5)
    sma10 = moving_average(prices, 10)

    if sma5 is None or sma10 is None:
        return "HOLD"

    if sma5 > sma10:
        return "BUY"

    if sma5 < sma10:
        return "SELL"

    return "HOLD"


if __name__ == "__main__":

    prices = [
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        107,
        108,
        109
    ]

    print(generate_signal(prices))