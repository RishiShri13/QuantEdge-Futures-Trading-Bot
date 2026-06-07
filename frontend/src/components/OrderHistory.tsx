function OrderHistory() {
  const orders = [
    {
      time: "09:15",
      symbol: "BTCUSDT",
      type: "MARKET BUY",
      status: "Filled",
    },
    {
      time: "10:32",
      symbol: "ETHUSDT",
      type: "LIMIT SELL",
      status: "Filled",
    },
    {
      time: "11:48",
      symbol: "SOLUSDT",
      type: "MARKET BUY",
      status: "Filled",
    },
    {
      time: "14:05",
      symbol: "BNBUSDT",
      type: "TAKE PROFIT",
      status: "Completed",
    },
  ];

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          Recent Orders
        </h2>

        <input
          type="text"
          placeholder="Search orders..."
          className="bg-slate-700 px-3 py-2 rounded-lg text-sm"
        />
      </div>

      <table className="w-full">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="text-left pb-3">Time</th>
            <th className="text-left pb-3">Symbol</th>
            <th className="text-left pb-3">Order Type</th>
            <th className="text-left pb-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr
              key={index}
              className="border-b border-slate-700"
            >
              <td className="py-3">{order.time}</td>

              <td className="py-3 font-medium">
                {order.symbol}
              </td>

              <td className="py-3">{order.type}</td>

              <td className="py-3">
                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  {order.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderHistory;