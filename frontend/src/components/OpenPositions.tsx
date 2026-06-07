import { useEffect, useState } from "react";
import { getPositions } from "../api/api";
import type { Position } from "../types/trading";

function OpenPositions() {
  const [positions, setPositions] = useState<Position[]>([]);

  useEffect(() => {
    const loadPositions = async () => {
      try {
        const data = await getPositions();
        setPositions(data);
      } catch (error) {
        console.error("Failed to load positions:", error);
      }
    };

    loadPositions();
  }, []);

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">
        Open Positions
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="text-left pb-3">Symbol</th>
            <th className="text-left pb-3">Side</th>
            <th className="text-left pb-3">Entry Price</th>
            <th className="text-left pb-3">PnL</th>
          </tr>
        </thead>

        <tbody>
          {positions.map((position, index) => (
            <tr
              key={index}
              className="border-b border-slate-700"
            >
              <td className="py-3 font-medium">
                {position.symbol}
              </td>

              <td
                className={`py-3 font-semibold ${
                  position.side === "LONG"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {position.side}
              </td>

              <td className="py-3">
                {position.entry}
              </td>

              <td
                className={`py-3 font-semibold ${
                  position.pnl.startsWith("+")
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {position.pnl}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OpenPositions;