import { useEffect, useState } from "react";
import { getBTCPrice } from "../api/api";

import TradeHistory from "../components/TradeHistory";
import StatsCards from "../components/StatsCards";
import PerformanceChart from "../components/PerformanceChart";
import OpenPositions from "../components/OpenPositions";
import BotStatus from "../components/BotStatus";

function Dashboard() {
  const [btcPrice, setBtcPrice] = useState(0);

  useEffect(() => {
    const loadPrice = async () => {
      const data = await getBTCPrice();
      setBtcPrice(Number(data.price));
    };

    loadPrice();

    const interval = setInterval(loadPrice, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          QuantEdge Futures Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          AI-powered futures trading analytics platform.
        </p>
      </div>

      {/* BTC LIVE CARD (NEW ADDITION) */}
      <div className="bg-slate-800 p-6 rounded-xl w-64 mb-8 border border-slate-700">
        <p className="text-slate-400">Live BTC Price</p>

        <h2 className="text-3xl font-bold text-green-400 mt-2">
          ${btcPrice}
        </h2>
      </div>

      {/* STATS */}
      <StatsCards />

      {/* CHART */}
      <PerformanceChart />

      {/* TABLE SECTION */}
      <div className="grid grid-cols-2 gap-6 mt-8">
        <OpenPositions />
        <BotStatus />
      </div>
      <TradeHistory />
    </>
  );
}

export default Dashboard;