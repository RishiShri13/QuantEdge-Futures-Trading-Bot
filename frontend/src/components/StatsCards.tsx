import { useEffect, useState } from "react";
import { getStats } from "../api/api";
import type { Stats } from "../types/trading";

function StatsCards() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    };

    loadStats();
  }, []);

  if (!stats) {
    return (
      <div className="text-white">
        Loading stats...
      </div>
    );
  }

  const cards = [
    {
      title: "Portfolio Value",
      value: stats.portfolioValue,
    },
    {
      title: "Daily PnL",
      value: stats.dailyPnl,
    },
    {
      title: "Win Rate",
      value: stats.winRate,
    },
    {
      title: "Active Positions",
      value: stats.activePositions,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-slate-800 p-6 rounded-xl"
        >
          <p className="text-slate-400">
            {card.title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;