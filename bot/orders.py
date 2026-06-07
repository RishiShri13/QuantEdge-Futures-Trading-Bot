import logging
from binance.client import Client


def place_order(
    client: Client,
    symbol: str,
    side: str,
    order_type: str,
    quantity: float,
    price: float | None = None
):
    try:

        if order_type == "MARKET":

            order = client.futures_create_order(
                symbol=symbol,
                side=side,
                type="MARKET",
                quantity=quantity
            )

        elif order_type == "LIMIT":

            order = client.futures_create_order(
                symbol=symbol,
                side=side,
                type="LIMIT",
                quantity=quantity,
                price=price,
                timeInForce="GTC"
            )

        elif order_type == "STOP_MARKET":

            order = client.futures_create_order(
                symbol=symbol,
                side=side,
                type="STOP_MARKET",
                stopPrice=price,
                quantity=quantity
            )

        else:
            raise ValueError(
                f"Unsupported order type: {order_type}"
            )

        logging.info(f"Order placed successfully: {order}")

        return order

    except Exception as e:

        logging.error(
            f"Failed to place order "
            f"[{symbol} {side} {order_type}] : {e}"
        )

        return {
            "error": str(e),
            "symbol": symbol,
            "side": side,
            "type": order_type
        }