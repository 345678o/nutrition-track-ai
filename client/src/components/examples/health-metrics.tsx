import { HealthMetrics } from "../health-metrics";

export default function HealthMetricsExample() {
  return (
    <div className="p-6">
      <HealthMetrics
        weight={52.5}
        height={165}
        bmi={19.3}
        hemoglobin={11.2}
        weightChange={-5}
        bmiChange={-3}
      />
    </div>
  );
}
