import { useState } from "react";
import { PatientCard } from "@/components/patient-card";
import { AlertCard } from "@/components/alert-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, AlertTriangle, Activity } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  //todo: remove mock functionality
  const [patients] = useState([
    {
      id: "1",
      name: "Sarah Johnson",
      age: 45,
      gender: "Female",
      riskScore: 72,
      status: "moderate" as const,
      lastAssessment: "2 days ago",
      bmi: 17.5,
      trend: "up" as const,
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 38,
      gender: "Male",
      riskScore: 85,
      status: "severe" as const,
      lastAssessment: "1 day ago",
      bmi: 16.2,
      trend: "up" as const,
    },
    {
      id: "3",
      name: "Emma Wilson",
      age: 52,
      gender: "Female",
      riskScore: 42,
      status: "mild" as const,
      lastAssessment: "3 days ago",
      bmi: 18.9,
      trend: "down" as const,
    },
  ]);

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
  ]);

  const [, setLocation] = useLocation();

  const handleDismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const stats = [
    {
      title: "Total Patients",
      value: "124",
      icon: Users,
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "High Risk",
      value: "23",
      icon: AlertTriangle,
      trend: "+8%",
      trendUp: true,
      color: "text-severity-critical",
    },
    {
      title: "Active Cases",
      value: "47",
      icon: Activity,
      trend: "-5%",
      trendUp: false,
    },
    {
      title: "Avg Risk Score",
      value: "58",
      icon: TrendingUp,
      trend: "+3%",
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-dashboard-title">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Monitor patient health and nutritional status
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color || "text-muted-foreground"}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <p className={`text-2xl font-mono font-bold ${stat.color || ""}`} data-testid={`stat-value-${index}`}>
                  {stat.value}
                </p>
                <span
                  className={`text-sm ${
                    stat.trendUp ? "text-severity-critical" : "text-severity-healthy"
                  }`}
                >
                  {stat.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
            <div className="space-y-3">
              {alerts.length > 0 ? (
                alerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    {...alert}
                    onDismiss={() => handleDismissAlert(alert.id)}
                    onView={() => {
                      const patient = patients.find(p => p.name === alert.patientName);
                      if (patient) setLocation(`/patient/${patient.id}`);
                    }}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No active alerts
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">High Risk Patients</h2>
          <div className="space-y-3">
            {patients
              .filter((p) => p.riskScore >= 60)
              .map((patient) => (
                <PatientCard
                  key={patient.id}
                  {...patient}
                  onClick={() => setLocation(`/patient/${patient.id}`)}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
