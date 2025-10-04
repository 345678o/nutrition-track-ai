import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type RiskScoreDisplayProps = {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
};

export function RiskScoreDisplay({ score, size = "md", showLabel = true }: RiskScoreDisplayProps) {
  const getColor = (score: number) => {
    if (score >= 80) return "text-severity-critical";
    if (score >= 60) return "text-severity-warning";
    if (score >= 40) return "text-severity-caution";
    return "text-severity-healthy";
  };

  const getStatus = (score: number) => {
    if (score >= 80) return "Critical Risk";
    if (score >= 60) return "High Risk";
    if (score >= 40) return "Moderate Risk";
    return "Low Risk";
  };

  const sizeConfig = {
    sm: {
      circle: 80,
      stroke: 6,
      text: "text-2xl",
      label: "text-xs",
    },
    md: {
      circle: 120,
      stroke: 8,
      text: "text-4xl",
      label: "text-sm",
    },
    lg: {
      circle: 160,
      stroke: 10,
      text: "text-5xl",
      label: "text-base",
    },
  };

  const config = sizeConfig[size];
  const radius = (config.circle - config.stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: config.circle, height: config.circle }}>
        <svg width={config.circle} height={config.circle} className="transform -rotate-90">
          <circle
            cx={config.circle / 2}
            cy={config.circle / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={config.stroke}
            fill="none"
            className="text-muted"
          />
          <circle
            cx={config.circle / 2}
            cy={config.circle / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={config.stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={`${getColor(score)} transition-all duration-500`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className={`font-mono font-bold ${config.text} ${getColor(score)}`} data-testid="text-risk-score">
              {score}
            </p>
            {showLabel && (
              <p className={`${config.label} text-muted-foreground font-medium`}>Risk Score</p>
            )}
          </div>
        </div>
      </div>
      {showLabel && (
        <p className={`font-medium ${getColor(score)}`} data-testid="text-risk-status">
          {getStatus(score)}
        </p>
      )}
    </div>
  );
}
