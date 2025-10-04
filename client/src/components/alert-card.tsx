import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, X, Eye } from "lucide-react";

type AlertCardProps = {
  id: string;
  patientName: string;
  severity: "critical" | "warning" | "info";
  message: string;
  timestamp: string;
  onDismiss?: () => void;
  onView?: () => void;
};

const severityConfig = {
  critical: {
    label: "Critical",
    className: "bg-severity-critical/10 text-severity-critical border-severity-critical/20",
    iconColor: "text-severity-critical",
  },
  warning: {
    label: "Warning",
    className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20",
    iconColor: "text-severity-warning",
  },
  info: {
    label: "Info",
    className: "bg-severity-info/10 text-severity-info border-severity-info/20",
    iconColor: "text-severity-info",
  },
};

export function AlertCard({
  id,
  patientName,
  severity,
  message,
  timestamp,
  onDismiss,
  onView,
}: AlertCardProps) {
  const config = severityConfig[severity];

  return (
    <Card
      className={severity === "critical" ? "border-severity-critical" : ""}
      data-testid={`card-alert-${id}`}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <AlertCircle className={`h-5 w-5 mt-0.5 flex-shrink-0 ${config.iconColor}`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="font-semibold text-base" data-testid={`text-patient-${id}`}>
                {patientName}
              </h3>
              <Badge variant="outline" className={config.className}>
                {config.label}
              </Badge>
            </div>
            <p className="text-sm text-foreground" data-testid={`text-message-${id}`}>
              {message}
            </p>
            <p className="text-xs text-muted-foreground mt-2">{timestamp}</p>
          </div>
        </div>
        {onDismiss && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onDismiss}
            data-testid={`button-dismiss-${id}`}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      {onView && (
        <CardContent className="pt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onView}
            data-testid={`button-view-${id}`}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Patient
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
