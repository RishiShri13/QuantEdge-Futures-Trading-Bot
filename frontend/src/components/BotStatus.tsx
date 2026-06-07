function BotStatus() {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-6">
        Bot Status
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Status</span>

          <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
            Running
          </span>
        </div>

        <div className="flex justify-between">
          <span>Exchange</span>

          <span className="text-slate-300">
            Binance Futures
          </span>
        </div>

        <div className="flex justify-between">
          <span>Trading Pair</span>

          <span className="text-slate-300">
            BTCUSDT
          </span>
        </div>

        <div className="flex justify-between">
          <span>Leverage</span>

          <span className="text-slate-300">
            10x
          </span>
        </div>

        <div className="flex justify-between">
          <span>Risk Per Trade</span>

          <span className="text-slate-300">
            2%
          </span>
        </div>

        <div className="flex justify-between">
          <span>Last Sync</span>

          <span className="text-slate-300">
            2 mins ago
          </span>
        </div>
      </div>
    </div>
  );
}

export default BotStatus;