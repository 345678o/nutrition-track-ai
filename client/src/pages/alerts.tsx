import { useState } from "react";
import { AlertCard } from "@/components/alert-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export default function Alerts() {
  const [, setLocation] = useLocation();
  
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      patientName: "Michael Chen",
      severity: "critical" as const,
      message: "Severe protein-energy malnutrition detected. BMI dropped to 16.2. Immediate intervention required.",
      timestamp: "5 minutes ago",
    },
    {
      id: "2",
      patientName: "Sarah Johnson",
      severity: "warning" as const,
      message: "Risk score increased to 72. Monitor weight and nutritional intake closely.",
      timestamp: "2 hours ago",
    },
    {
      id: "3",
      patientName: "John Martinez",
      severity: "critical" as const,
      message: "Critical vitamin D deficiency detected. Calcium levels below normal range.",
      timestamp: "3 hours ago",
    },
    {
      id: "4",
      patientName: "Emma Wilson",
      severity: "info" as const,
      message: "BMI improvement noted. Weight gain of 2.3kg in last 2 weeks.",
      timestamp: "1 day ago",
    },
    {
      id: "5",
      patientName: "Robert Taylor",
      severity: "warning" as const,
      message: "Hemoglobin levels declining. Recommend iron supplementation.",
      timestamp: "1 day ago",
    },
  ]);

  const handleDismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const criticalAlerts = alerts.filter(a => a.severity === "critical");
  const warningAlerts = alerts.filter(a => a.severity === "warning");
  const infoAlerts = alerts.filter(a => a.severity === "info");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Alert Management</h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage all patient alerts and notifications
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <Badge variant="destructive" data-testid="badge-critical-count">
              {criticalAlerts.length}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{criticalAlerts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Requires immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <Badge className="bg-amber-500 hover:bg-amber-600" data-testid="badge-warning-count">
              {warningAlerts.length}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{warningAlerts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Monitor closely
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Info</CardTitle>
            <Badge variant="secondary" data-testid="badge-info-count">
              {infoAlerts.length}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{infoAlerts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              General updates
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" data-testid="tab-all">
            All ({alerts.length})
          </TabsTrigger>
          <TabsTrigger value="critical" data-testid="tab-critical">
            Critical ({criticalAlerts.length})
          </TabsTrigger>
          <TabsTrigger value="warning" data-testid="tab-warning">
            Warning ({warningAlerts.length})
          </TabsTrigger>
          <TabsTrigger value="info" data-testid="tab-info">
            Info ({infoAlerts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-6">
          {alerts.length > 0 ? (
            alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                {...alert}
                onDismiss={() => handleDismissAlert(alert.id)}
                onView={() => setLocation('/patients')}
              />
            ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No alerts to display</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="critical" className="space-y-3 mt-6">
          {criticalAlerts.length > 0 ? (
            criticalAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                {...alert}
                onDismiss={() => handleDismissAlert(alert.id)}
                onView={() => setLocation('/patients')}
              />
            ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No critical alerts</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="warning" className="space-y-3 mt-6">
          {warningAlerts.length > 0 ? (
            warningAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                {...alert}
                onDismiss={() => handleDismissAlert(alert.id)}
                onView={() => setLocation('/patients')}
              />
            ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No warning alerts</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="info" className="space-y-3 mt-6">
          {infoAlerts.length > 0 ? (
            infoAlerts.map((alert) => (
              <AlertCard
                key={alert.id}
                {...alert}
                onDismiss={() => handleDismissAlert(alert.id)}
                onView={() => setLocation('/patients')}
              />
            ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">No info alerts</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
