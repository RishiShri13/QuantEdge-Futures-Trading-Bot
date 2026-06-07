function Settings() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Trading Settings
      </h1>

      <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-6">
          Trading Configuration
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between">
            <span>Exchange</span>
            <span>Binance Futures Testnet</span>
          </div>

          <div className="flex justify-between">
            <span>Trading Pair</span>
            <span>BTCUSDT</span>
          </div>

          <div className="flex justify-between">
            <span>Leverage</span>
            <span>10x</span>
          </div>

          <div className="flex justify-between">
            <span>Risk Per Trade</span>
            <span>2%</span>
          </div>

          <div className="flex justify-between">
            <span>API Status</span>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              Connected
            </span>
          </div>

          <div className="flex justify-between">
            <span>Bot Status</span>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              Running
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;