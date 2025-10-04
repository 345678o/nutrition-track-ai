import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertTriangle, Pill, Apple } from "lucide-react";

type Recommendation = {
  category: "diet" | "supplement" | "caution" | "monitor";
  text: string;
};

type NutritionRecommendationsProps = {
  deficiencies: string[];
  recommendations: Recommendation[];
};

const categoryConfig = {
  diet: {
    icon: Apple,
    label: "Dietary",
    className: "bg-severity-healthy/10 text-severity-healthy border-severity-healthy/20",
  },
  supplement: {
    icon: Pill,
    label: "Supplement",
    className: "bg-severity-info/10 text-severity-info border-severity-info/20",
  },
  caution: {
    icon: AlertTriangle,
    label: "Caution",
    className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20",
  },
  monitor: {
    icon: CheckCircle2,
    label: "Monitor",
    className: "bg-primary/10 text-primary border-primary/20",
  },
};

export function NutritionRecommendations({
  deficiencies,
  recommendations,
}: NutritionRecommendationsProps) {
  return (
    <div className="space-y-4">
      {deficiencies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Detected Deficiencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {deficiencies.map((deficiency, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="bg-severity-warning/10 text-severity-warning border-severity-warning/20"
                  data-testid={`badge-deficiency-${index}`}
                >
                  {deficiency}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Personalized Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recommendations.map((rec, index) => {
              const config = categoryConfig[rec.category];
              const Icon = config.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg border border-border"
                  data-testid={`recommendation-${index}`}
                >
                  <div className="mt-0.5">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={config.className}>
                        {config.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground">{rec.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
