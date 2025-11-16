import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

type DataPoint = {
  date: string;
  weight?: number;
  bmi?: number;
  riskScore?: number;
  hemoglobin?: number;
  albumin?: number;
};

type TrendChartProps = {
  data: DataPoint[];
  title: string;
  dataKey: "weight" | "bmi" | "riskScore" | "hemoglobin" | "albumin";
  color?: string;
};

export function TrendChart({ data, title, dataKey, color = "hsl(var(--chart-1))" }: TrendChartProps) {
  const getLabel = (key: string) => {
    switch (key) {
      case "weight":
        return "Weight (kg)";
      case "bmi":
        return "BMI";
      case "riskScore":
        return "Risk Score";
      case "hemoglobin":
        return "Hemoglobin (g/dL)";
      case "albumin":
        return "Albumin (g/dL)";
      default:
        return key;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
              labelStyle={{ color: "hsl(var(--popover-foreground))" }}
            />
            <Legend wrapperStyle={{ color: "hsl(var(--foreground))" }} />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              dot={{ fill: color, r: 4 }}
              name={getLabel(dataKey)}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
