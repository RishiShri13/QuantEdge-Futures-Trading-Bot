from bot.validators import validate_order
from bot.strategy import generate_signal

from colorama import Fore, Style
from tabulate import tabulate

last_order = None


def print_menu():
    print(Fore.CYAN + "\n=== 🚀 DEMO TRADING BOT ===" + Style.RESET_ALL)
    print("1. Place Demo Order")
    print("2. View Last Order")
    print("3. Generate Strategy Signal")
    print("4. View Account Balance")
    print("5. View Open Positions")
    print("6. Exit")


def get_order_input():

    print(Fore.YELLOW + "\nEnter Order Details:" + Style.RESET_ALL)

    symbol = input("Symbol (e.g. BTCUSDT): ").upper()
    side = input("Side (BUY/SELL): ").upper()
    order_type = input("Type (MARKET/LIMIT/STOP_MARKET): ").upper()

    quantity = float(input("Quantity: "))

    price = None

    if order_type in ["LIMIT", "STOP_MARKET"]:
        price = float(input("Price / Stop Price: "))

    return symbol, side, order_type, quantity, price


def place_demo_order(
    symbol,
    side,
    order_type,
    quantity,
    price
):

    return {
        "orderId": 100001,
        "symbol": symbol,
        "status": "FILLED",
        "side": side,
        "type": order_type,
        "executedQty": quantity,
        "price": price
    }


def print_order_result(order):

    table = [
        ["Order ID", order.get("orderId")],
        ["Symbol", order.get("symbol")],
        ["Status", order.get("status")],
        ["Side", order.get("side")],
        ["Type", order.get("type")],
        ["Executed Qty", order.get("executedQty")]
    ]

    print(
        Fore.GREEN +
        "\n✅ Order Processed Successfully!\n" +
        Style.RESET_ALL
    )

    print(tabulate(table, tablefmt="grid"))


def run_strategy():

    raw = input(
        "\nEnter prices separated by commas:\n"
    )

    try:

        prices = [
            float(x.strip())
            for x in raw.split(",")
        ]

        signal = generate_signal(prices)

        print(
            Fore.CYAN +
            f"\n📈 Generated Signal: {signal}" +
            Style.RESET_ALL
        )

    except Exception:

        print(
            Fore.RED +
            "\nInvalid price input." +
            Style.RESET_ALL
        )


def view_balance():

    print(
        Fore.CYAN +
        "\n===== DEMO ACCOUNT BALANCE =====" +
        Style.RESET_ALL
    )

    balances = {
        "USDT": 10000.00,
        "BTC": 0.25,
        "ETH": 2.50
    }

    for asset, amount in balances.items():
        print(f"{asset}: {amount}")


def view_positions():

    print(
        Fore.CYAN +
        "\n===== DEMO OPEN POSITIONS =====" +
        Style.RESET_ALL
    )

    positions = [
        {
            "symbol": "BTCUSDT",
            "qty": 0.01
        },
        {
            "symbol": "ETHUSDT",
            "qty": 0.50
        }
    ]

    for p in positions:
        print(
            f"{p['symbol']} | Qty={p['qty']}"
        )


def main():

    global last_order

    print(
        Fore.GREEN +
        "\n✅ Running in OFFLINE DEMO MODE" +
        Style.RESET_ALL
    )

    while True:

        print_menu()

        choice = input("\nChoose option: ")

        if choice == "1":

            try:

                (
                    symbol,
                    side,
                    order_type,
                    quantity,
                    price
                ) = get_order_input()

                validate_order(
                    symbol,
                    side,
                    order_type,
                    quantity,
                    price
                )

                result = place_demo_order(
                    symbol,
                    side,
                    order_type,
                    quantity,
                    price
                )

                last_order = result

                print_order_result(result)

            except Exception as e:

                print(
                    Fore.RED +
                    f"\nError: {e}" +
                    Style.RESET_ALL
                )

        elif choice == "2":

            if last_order:
                print_order_result(last_order)

            else:
                print("\nNo orders placed yet.")

        elif choice == "3":

            run_strategy()

        elif choice == "4":

            view_balance()

        elif choice == "5":

            view_positions()

        elif choice == "6":

            print(
                Fore.CYAN +
                "\n👋 Exiting..." +
                Style.RESET_ALL
            )

            break

        else:

            print(
                Fore.RED +
                "\nInvalid choice." +
                Style.RESET_ALL
            )


if __name__ == "__main__":
    main()