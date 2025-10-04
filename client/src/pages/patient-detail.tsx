import { HealthMetrics } from "@/components/health-metrics";
import { TrendChart } from "@/components/trend-chart";
import { RiskScoreDisplay } from "@/components/risk-score-display";
import { NutritionRecommendations } from "@/components/nutrition-recommendations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Link } from "wouter";

export default function PatientDetail() {
  //todo: remove mock functionality
  const patient = {
    id: "1",
    name: "Sarah Johnson",
    age: 45,
    gender: "Female",
    status: "moderate" as const,
  };

  const weightData = [
    { date: "Week 1", weight: 58.5, bmi: 21.2, riskScore: 35 },
    { date: "Week 2", weight: 57.2, bmi: 20.7, riskScore: 42 },
    { date: "Week 3", weight: 55.8, bmi: 20.2, riskScore: 50 },
    { date: "Week 4", weight: 54.1, bmi: 19.6, riskScore: 58 },
    { date: "Week 5", weight: 52.5, bmi: 19.0, riskScore: 65 },
    { date: "Week 6", weight: 51.2, bmi: 18.5, riskScore: 72 },
  ];

  const recommendations = [
    {
      category: "diet" as const,
      text: "Increase protein intake to 1.2g/kg body weight daily. Include lean meats, fish, eggs, and legumes.",
    },
    {
      category: "supplement" as const,
      text: "Iron supplement: 325mg ferrous sulfate once daily with vitamin C for better absorption.",
    },
    {
      category: "monitor" as const,
      text: "Weekly weight checks and monthly blood work to track hemoglobin and albumin levels.",
    },
  ];

  const statusConfig = {
    normal: { label: "Normal", className: "bg-severity-healthy/10 text-severity-healthy border-severity-healthy/20" },
    mild: { label: "Mild", className: "bg-severity-caution/10 text-severity-caution border-severity-caution/20" },
    moderate: { label: "Moderate", className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20" },
    severe: { label: "Severe", className: "bg-severity-critical/10 text-severity-critical border-severity-critical/20" },
    critical: { label: "Critical", className: "bg-severity-critical/20 text-severity-critical border-severity-critical" },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/patients">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold" data-testid="text-patient-name">
            {patient.name}
          </h1>
          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {patient.age}y, {patient.gender}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Last visit: 2 days ago
            </span>
          </div>
        </div>
        <Badge variant="outline" className={statusConfig[patient.status].className}>
          {statusConfig[patient.status].label}
        </Badge>
      </div>

      <HealthMetrics
        weight={52.5}
        height={165}
        bmi={19.3}
        hemoglobin={11.2}
        weightChange={-5}
        bmiChange={-3}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex items-center justify-center p-6">
          <RiskScoreDisplay score={72} size="md" />
        </Card>

        <div className="lg:col-span-2">
          <TrendChart
            data={weightData}
            title="Weight & BMI Trend"
            dataKey="weight"
            color="hsl(var(--chart-1))"
          />
        </div>
      </div>

      <TrendChart
        data={weightData}
        title="Risk Score Progression"
        dataKey="riskScore"
        color="hsl(var(--chart-4))"
      />

      <NutritionRecommendations
        deficiencies={["Protein", "Iron", "Vitamin B12"]}
        recommendations={recommendations}
      />
    </div>
  );
}
