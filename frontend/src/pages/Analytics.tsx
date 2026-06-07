import AnalyticsCards from "../components/AnalyticsCards";
import PerformanceChart from "../components/PerformanceChart";

function Analytics() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-8">
        Trading Analytics
      </h1>

      <AnalyticsCards />

      <PerformanceChart />
    </>
  );
}

export default Analytics;