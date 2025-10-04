import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, Weight, Ruler, Droplet } from "lucide-react";

type MetricCardProps = {
  title: string;
  value: string;
  unit?: string;
  change?: number;
  status?: "good" | "warning" | "critical";
  icon: React.ReactNode;
};

function MetricCard({ title, value, unit, change, status, icon }: MetricCardProps) {
  const getTrendIcon = () => {
    if (!change) return null;
    if (change > 0)
      return <TrendingUp className="h-4 w-4 text-severity-critical" />;
    if (change < 0)
      return <TrendingDown className="h-4 w-4 text-severity-healthy" />;
    return <Activity className="h-4 w-4 text-muted-foreground" />;
  };

  const getStatusColor = () => {
    if (status === "critical") return "text-severity-critical";
    if (status === "warning") return "text-severity-warning";
    return "text-foreground";
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className={`text-2xl font-mono font-bold ${getStatusColor()}`}>
              {value}
              {unit && <span className="text-sm font-normal ml-1">{unit}</span>}
            </p>
          </div>
          {change !== undefined && (
            <div className="flex items-center gap-1 text-sm">
              {getTrendIcon()}
              <span className="text-muted-foreground">
                {Math.abs(change)}%
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

type HealthMetricsProps = {
  weight?: number;
  height?: number;
  bmi?: number;
  hemoglobin?: number;
  albumin?: number;
  weightChange?: number;
  bmiChange?: number;
};

export function HealthMetrics({
  weight,
  height,
  bmi,
  hemoglobin,
  albumin,
  weightChange,
  bmiChange,
}: HealthMetricsProps) {
  const getBmiStatus = (bmi?: number) => {
    if (!bmi) return undefined;
    if (bmi < 18.5) return "critical";
    if (bmi < 25) return "good";
    if (bmi < 30) return "warning";
    return "critical";
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {weight && (
        <MetricCard
          title="Weight"
          value={weight.toFixed(1)}
          unit="kg"
          change={weightChange}
          icon={<Weight className="h-4 w-4" />}
        />
      )}
      {height && (
        <MetricCard
          title="Height"
          value={height.toFixed(0)}
          unit="cm"
          icon={<Ruler className="h-4 w-4" />}
        />
      )}
      {bmi && (
        <MetricCard
          title="BMI"
          value={bmi.toFixed(1)}
          change={bmiChange}
          status={getBmiStatus(bmi)}
          icon={<Activity className="h-4 w-4" />}
        />
      )}
      {hemoglobin && (
        <MetricCard
          title="Hemoglobin"
          value={hemoglobin.toFixed(1)}
          unit="g/dL"
          status={hemoglobin < 12 ? "critical" : "good"}
          icon={<Droplet className="h-4 w-4" />}
        />
      )}
    </div>
  );
}
