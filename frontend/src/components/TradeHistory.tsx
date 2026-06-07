import { useEffect, useState } from "react";
import { getTradeHistory } from "../api/api";

function TradeHistory() {
  const [trades, setTrades] = useState<any[]>([]);

  useEffect(() => {
    const loadTrades = async () => {
      const data = await getTradeHistory();
      setTrades(data);
    };

    loadTrades();
  }, []);

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg mt-8">
      <h2 className="text-xl font-bold mb-4">
        Trade History
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-700 text-slate-400">
            <th className="text-left pb-3">Symbol</th>
            <th className="text-left pb-3">Side</th>
            <th className="text-left pb-3">Qty</th>
            <th className="text-left pb-3">Price</th>
          </tr>
        </thead>

        <tbody>
          {trades.map((trade, index) => (
            <tr
              key={index}
              className="border-b border-slate-700"
            >
              <td className="py-3">{trade.symbol}</td>

              <td
                className={`py-3 font-semibold ${
                  trade.side === "BUY"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {trade.side}
              </td>

              <td className="py-3">{trade.qty}</td>

              <td className="py-3">${trade.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TradeHistory;