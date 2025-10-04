import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Eye, Stethoscope } from "lucide-react";
import { RiskScoreDisplay } from "./risk-score-display";

type AnalysisResultProps = {
  malnutritionType: string;
  severity: "normal" | "mild" | "moderate" | "severe" | "critical";
  confidence: number;
  deficiencies: string[];
  physicalIndicators: string[];
  riskScore: number;
};

const severityConfig = {
  normal: { label: "Normal", className: "bg-severity-healthy/10 text-severity-healthy border-severity-healthy/20" },
  mild: { label: "Mild", className: "bg-severity-caution/10 text-severity-caution border-severity-caution/20" },
  moderate: { label: "Moderate", className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20" },
  severe: { label: "Severe", className: "bg-severity-critical/10 text-severity-critical border-severity-critical/20" },
  critical: { label: "Critical", className: "bg-severity-critical/20 text-severity-critical border-severity-critical" },
};

export function AnalysisResult({
  malnutritionType,
  severity,
  confidence,
  deficiencies,
  physicalIndicators,
  riskScore,
}: AnalysisResultProps) {
  const severityInfo = severityConfig[severity];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">AI Analysis Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Diagnosis</p>
                  <p className="text-lg font-semibold" data-testid="text-diagnosis">
                    {malnutritionType}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Severity Level</p>
                  <Badge variant="outline" className={severityInfo.className} data-testid="badge-severity">
                    {severityInfo.label}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">AI Confidence</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${confidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono font-semibold" data-testid="text-confidence">
                      {confidence}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <RiskScoreDisplay score={riskScore} size="md" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <AlertCircle className="h-5 w-5 text-severity-warning" />
            <CardTitle className="text-base">Detected Deficiencies</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {deficiencies.map((deficiency, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-severity-warning" />
                  <span data-testid={`deficiency-${index}`}>{deficiency}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <Eye className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Physical Indicators</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {physicalIndicators.map((indicator, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span data-testid={`indicator-${index}`}>{indicator}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
