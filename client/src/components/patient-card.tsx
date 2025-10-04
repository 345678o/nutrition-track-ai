import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TrendingDown, TrendingUp, Activity } from "lucide-react";

type PatientCardProps = {
  id: string;
  name: string;
  age: number;
  gender: string;
  riskScore: number;
  status: "normal" | "mild" | "moderate" | "severe" | "critical";
  lastAssessment: string;
  bmi?: number;
  trend?: "up" | "down" | "stable";
  onClick?: () => void;
};

const statusConfig = {
  normal: { label: "Normal", className: "bg-severity-healthy/10 text-severity-healthy border-severity-healthy/20" },
  mild: { label: "Mild", className: "bg-severity-caution/10 text-severity-caution border-severity-caution/20" },
  moderate: { label: "Moderate", className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20" },
  severe: { label: "Severe", className: "bg-severity-critical/10 text-severity-critical border-severity-critical/20" },
  critical: { label: "Critical", className: "bg-severity-critical/20 text-severity-critical border-severity-critical" },
};

export function PatientCard({
  id,
  name,
  age,
  gender,
  riskScore,
  status,
  lastAssessment,
  bmi,
  trend,
  onClick,
}: PatientCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const statusInfo = statusConfig[status];

  return (
    <Card className="hover-elevate cursor-pointer" onClick={onClick} data-testid={`card-patient-${id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary font-medium">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="text-base font-semibold truncate" data-testid={`text-patient-name-${id}`}>
              {name}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {age}y, {gender}
            </p>
          </div>
        </div>
        <Badge variant="outline" className={statusInfo.className} data-testid={`badge-status-${id}`}>
          {statusInfo.label}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Risk Score</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-mono font-bold" data-testid={`text-risk-score-${id}`}>
                {riskScore}
              </p>
              {trend && (
                <span className="text-muted-foreground">
                  {trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-severity-critical" />
                  ) : trend === "down" ? (
                    <TrendingDown className="h-4 w-4 text-severity-healthy" />
                  ) : (
                    <Activity className="h-4 w-4" />
                  )}
                </span>
              )}
            </div>
          </div>
          {bmi && (
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">BMI</p>
              <p className="text-2xl font-mono font-bold" data-testid={`text-bmi-${id}`}>
                {bmi}
              </p>
            </div>
          )}
        </div>
        <div className="pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground">Last Assessment: {lastAssessment}</p>
        </div>
        <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-details-${id}`}>
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
