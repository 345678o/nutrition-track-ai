import { useState, useEffect } from "react";
import { PatientCard } from "@/components/patient-card";
import { AlertCard } from "@/components/alert-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, AlertTriangle, Activity } from "lucide-react";
import { useLocation } from "wouter";
import type { Patient } from "@shared/schema";

type Alert = {
  id: string;
  patientName: string;
  severity: "critical" | "warning" | "info";
  message: string;
  timestamp: string;
};

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await fetch("/api/patients");
        if (response.ok) {
          const data = await response.json();
          setPatients(data);
        }
      } catch (error) {
        console.error("Failed to fetch patients:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatients();
  }, []);

  // Generate alerts based on patient data
  const generateAlerts = (): Alert[] => {
    const alerts: Alert[] = [];
    
    patients.forEach(patient => {
      if (patient.riskScore && patient.riskScore >= 80) {
        alerts.push({
          id: `critical-${patient.id}`,
          patientName: patient.name,
          severity: "critical",
          message: `Severe malnutrition risk detected. Risk score: ${patient.riskScore}. Immediate intervention required.`,
          timestamp: "5 minutes ago",
        });
      } else if (patient.riskScore && patient.riskScore >= 60) {
        alerts.push({
          id: `warning-${patient.id}`,
          patientName: patient.name,
          severity: "warning",
          message: `Risk score increased to ${patient.riskScore}. Monitor weight and nutritional intake closely.`,
          timestamp: "2 hours ago",
        });
      }
    });

    return alerts;
  };

  const alerts = generateAlerts();

  const handleDismissAlert = (alertId: string) => {
    // In a real app, this would update the backend
    console.log("Dismiss alert:", alertId);
  };

  // Calculate stats from real patient data
  const totalPatients = patients.length;
  const highRiskPatients = patients.filter(p => p.riskScore && p.riskScore >= 60).length;
  const activeCases = patients.filter(p => p.status !== "normal").length;
  const avgRiskScore = patients.length > 0 
    ? Math.round(patients.reduce((sum, p) => sum + (p.riskScore || 0), 0) / patients.length)
    : 0;

  const stats = [
    {
      title: "Total Patients",
      value: totalPatients.toString(),
      icon: Users,
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "High Risk",
      value: highRiskPatients.toString(),
      icon: AlertTriangle,
      trend: "+8%",
      trendUp: true,
      color: "text-severity-critical",
    },
    {
      title: "Active Cases",
      value: activeCases.toString(),
      icon: Activity,
      trend: "-5%",
      trendUp: false,
    },
    {
      title: "Avg Risk Score",
      value: avgRiskScore.toString(),
      icon: TrendingUp,
      trend: "+3%",
      trendUp: true,
    },
  ];

  // Prepare patient data for PatientCard
  const preparePatientData = (patient: Patient) => {
    const daysAgo = patient.lastAssessment 
      ? Math.floor((Date.now() - new Date(patient.lastAssessment).getTime()) / (1000 * 60 * 60 * 24))
      : null;
    
    return {
      id: patient.id,
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      riskScore: patient.riskScore || 0,
      status: patient.status as any,
      lastAssessment: daysAgo ? `${daysAgo} days ago` : "Never",
      bmi: patient.bmi ? parseFloat(patient.bmi) : 0,
      trend: "stable" as const, // Could be calculated from historical data
    };
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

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
              .filter((p) => p.riskScore && p.riskScore >= 60)
              .map((patient) => (
                <PatientCard
                  key={patient.id}
                  {...preparePatientData(patient)}
                  onClick={() => setLocation(`/patient/${patient.id}`)}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
