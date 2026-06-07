from fastapi import APIRouter

router = APIRouter(
    prefix="/api",
    tags=["Trading"]
)


@router.get("/balance")
def get_balance():
    return {
        "USDT": 10000,
        "BTC": 0.25,
        "ETH": 2.5
    }


@router.get("/trade-history")
def get_trade_history():
    return [
        {
            "symbol": "BTCUSDT",
            "side": "BUY",
            "qty": 0.01,
            "price": 68000
        },
        {
            "symbol": "ETHUSDT",
            "side": "SELL",
            "qty": 0.50,
            "price": 3400
        },
        {
            "symbol": "SOLUSDT",
            "side": "BUY",
            "qty": 5,
            "price": 170
        }
    ]


@router.get("/positions")
def get_positions():
    return [
        {
            "symbol": "BTCUSDT",
            "side": "LONG",
            "entry": "$68,240",
            "pnl": "+$324"
        },
        {
            "symbol": "ETHUSDT",
            "side": "SHORT",
            "entry": "$3,420",
            "pnl": "+$112"
        },
        {
            "symbol": "SOLUSDT",
            "side": "LONG",
            "entry": "$178",
            "pnl": "-$18"
        }
    ]


@router.get("/btc-price")
def get_btc_price():
    return {
        "price": 108000
    }


@router.get("/stats")
def get_stats():
    return {
        "portfolioValue": "$15,842",
        "dailyPnl": "+$428",
        "winRate": "74.2%",
        "activePositions": "3"
    }