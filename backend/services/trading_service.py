class TradingService:

    @staticmethod
    def get_balance():

        return {
            "USDT": 10000,
            "BTC": 0.25,
            "ETH": 2.5
        }

    @staticmethod
    def get_positions():

        return [
            {
                "symbol": "BTCUSDT",
                "qty": 0.01
            },
            {
                "symbol": "ETHUSDT",
                "qty": 0.5
            }
        ]