import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const performanceData = [
  { month: "Jan", value: 1200 },
  { month: "Feb", value: 2100 },
  { month: "Mar", value: 1800 },
  { month: "Apr", value: 3400 },
  { month: "May", value: 4200 },
  { month: "Jun", value: 5600 },
];

function PerformanceChart() {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mt-8 shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          Portfolio Performance
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Monthly growth trend
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={performanceData}>
            <defs>
              <linearGradient
                id="performanceLine"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
            />

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              tickLine={false}
            />

            <YAxis
              stroke="#94a3b8"
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            />

            <Line
              type="monotone"
              dataKey="value"
              stroke="url(#performanceLine)"
              strokeWidth={4}
              dot={{
                r: 5,
                fill: "#22c55e",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;