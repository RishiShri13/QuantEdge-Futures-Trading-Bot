def validate_order(symbol, side, order_type, quantity, price=None):
    # Symbol validation
    if not symbol:
        raise ValueError("Symbol is required")

    symbol = symbol.upper()

    # Side validation
    if side not in ["BUY", "SELL"]:
        raise ValueError("Side must be BUY or SELL")

    # Order type validation
    if order_type not in ["MARKET", "LIMIT", "STOP_MARKET"]:
        raise ValueError(
            "Order type must be MARKET, LIMIT, or STOP_MARKET"
        )

    # Quantity validation
    try:
        quantity = float(quantity)
    except ValueError:
        raise ValueError("Quantity must be numeric")

    if quantity <= 0:
        raise ValueError("Quantity must be positive")

    # Price validation
    if order_type == "LIMIT":
        if price is None:
            raise ValueError("Price required for LIMIT orders")

        if float(price) <= 0:
            raise ValueError("Price must be positive")

    if order_type == "STOP_MARKET":
        if price is None:
            raise ValueError("Stop price required")

        if float(price) <= 0:
            raise ValueError("Stop price must be positive")

    return True