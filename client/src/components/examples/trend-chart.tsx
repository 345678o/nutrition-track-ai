import { TrendChart } from "../trend-chart";

export default function TrendChartExample() {
  const weightData = [
    { date: "Jan 1", weight: 58.5, bmi: 21.2, riskScore: 35 },
    { date: "Jan 8", weight: 57.2, bmi: 20.7, riskScore: 42 },
    { date: "Jan 15", weight: 55.8, bmi: 20.2, riskScore: 50 },
    { date: "Jan 22", weight: 54.1, bmi: 19.6, riskScore: 58 },
    { date: "Jan 29", weight: 52.5, bmi: 19.0, riskScore: 65 },
    { date: "Feb 5", weight: 51.2, bmi: 18.5, riskScore: 72 },
  ];

  return (
    <div className="p-6">
      <div className="grid gap-6">
        <TrendChart
          data={weightData}
          title="Weight Trend (6 weeks)"
          dataKey="weight"
          color="hsl(var(--chart-1))"
        />
        <TrendChart
          data={weightData}
          title="Risk Score Progression"
          dataKey="riskScore"
          color="hsl(var(--chart-4))"
        />
      </div>
    </div>
  );
}
