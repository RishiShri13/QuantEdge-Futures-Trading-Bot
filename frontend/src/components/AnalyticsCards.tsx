function AnalyticsCards() {
  const metrics = [
    {
      title: "Sharpe Ratio",
      value: "1.82",
    },
    {
      title: "ROI",
      value: "26.4%",
    },
    {
      title: "Profit Factor",
      value: "2.12",
    },
    {
      title: "Max Drawdown",
      value: "4.3%",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-slate-800 p-6 rounded-xl shadow-lg"
        >
          <p className="text-slate-400">
            {metric.title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {metric.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsCards;