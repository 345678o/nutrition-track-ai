import { useState, useEffect } from "react";
import { HealthMetrics } from "@/components/health-metrics";
import { TrendChart } from "@/components/trend-chart";
import { RiskScoreDisplay } from "@/components/risk-score-display";
import { NutritionRecommendations } from "@/components/nutrition-recommendations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Link, useParams } from "wouter";
import type { Patient, HealthRecord } from "@shared/schema";

type Recommendation = {
  category: "diet" | "supplement" | "monitor";
  text: string;
};

export default function PatientDetail() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams<{ id: string }>();

  useEffect(() => {
    const fetchPatientData = async () => {
      if (!params?.id) return;

      try {
        // Fetch patient details
        const patientResponse = await fetch(`/api/patients/${params.id}`);
        if (patientResponse.ok) {
          const patientData = await patientResponse.json();
          setPatient(patientData);
        }

        // Fetch health records
        const recordsResponse = await fetch(`/api/patients/${params.id}/health-records`);
        if (recordsResponse.ok) {
          const recordsData = await recordsResponse.json();
          setHealthRecords(recordsData);
        }
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatientData();
  }, [params?.id]);

  // Generate trend data from health records
  const generateTrendData = () => {
    if (healthRecords.length === 0) return [];

    return healthRecords
      .sort((a, b) => new Date(a.recordDate || 0).getTime() - new Date(b.recordDate || 0).getTime())
      .map((record, index) => {
        const weight = record.weight ? parseFloat(record.weight) : 0;
        const height = patient?.height ? parseFloat(patient.height) : 0;
        const bmi = weight && height ? Number((weight / Math.pow(height / 100, 2)).toFixed(1)) : (patient?.bmi ? parseFloat(patient.bmi) : 0);
        
        return {
          date: `Week ${index + 1}`,
          weight,
          bmi,
          hemoglobin: record.hemoglobin ? parseFloat(record.hemoglobin) : 0,
          albumin: record.albumin ? parseFloat(record.albumin) : 0,
          riskScore: (record.analysisResults as any)?.severity === 'severe' ? 85 : 
                     (record.analysisResults as any)?.severity === 'moderate' ? 60 : 
                     (record.analysisResults as any)?.severity === 'mild' ? 40 : 25,
        };
      });
  };

  // Generate recommendations from health records
  const generateRecommendations = (): Recommendation[] => {
    if (healthRecords.length === 0) return [];

    const latestRecord = healthRecords[healthRecords.length - 1];
    const analysisResults = latestRecord?.analysisResults as any;
    
    if (!analysisResults) return [];

    const recommendations: Recommendation[] = [];
    
    if (analysisResults.recommendations) {
      analysisResults.recommendations.forEach((rec: string, index: number) => {
        let category: "diet" | "supplement" | "monitor" = "monitor";
        if (rec.toLowerCase().includes("protein") || rec.toLowerCase().includes("intake")) {
          category = "diet";
        } else if (rec.toLowerCase().includes("supplement") || rec.toLowerCase().includes("vitamin")) {
          category = "supplement";
        }
        
        recommendations.push({ category, text: rec });
      });
    }

    return recommendations;
  };

  const statusConfig = {
    normal: { label: "Normal", className: "bg-severity-healthy/10 text-severity-healthy border-severity-healthy/20" },
    mild: { label: "Mild", className: "bg-severity-caution/10 text-severity-caution border-severity-caution/20" },
    moderate: { label: "Moderate", className: "bg-severity-warning/10 text-severity-warning border-severity-warning/20" },
    severe: { label: "Severe", className: "bg-severity-critical/10 text-severity-critical border-severity-critical/20" },
    critical: { label: "Critical", className: "bg-severity-critical/20 text-severity-critical border-severity-critical" },
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading patient details...</p>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-muted-foreground">Patient not found</p>
          <Link href="/patients">
            <Button className="mt-4">Back to Patients</Button>
          </Link>
        </div>
      </div>
    );
  }

  const weightData = generateTrendData();
  const recommendations = generateRecommendations();
  const latestRecord = healthRecords[healthRecords.length - 1];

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
              Last visit: {patient.lastAssessment 
                ? `${Math.floor((Date.now() - new Date(patient.lastAssessment).getTime()) / (1000 * 60 * 60 * 24))} days ago`
                : "Never"
              }
            </span>
          </div>
        </div>
        <Badge variant="outline" className={statusConfig[patient.status as keyof typeof statusConfig]?.className}>
          {statusConfig[patient.status as keyof typeof statusConfig]?.label || "Unknown"}
        </Badge>
      </div>

      <HealthMetrics
        weight={patient.weight ? parseFloat(patient.weight) : 0}
        height={patient.height ? parseFloat(patient.height) : 0}
        bmi={patient.bmi ? parseFloat(patient.bmi) : 0}
        hemoglobin={latestRecord?.hemoglobin ? parseFloat(latestRecord.hemoglobin) : 0}
        albumin={latestRecord?.albumin ? parseFloat(latestRecord.albumin) : 0}
        weightChange={weightData.length > 1 ? weightData[weightData.length - 1].weight - weightData[0].weight : 0}
        bmiChange={weightData.length > 1 ? weightData[weightData.length - 1].bmi - weightData[0].bmi : 0}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex items-center justify-center p-6">
          <RiskScoreDisplay score={patient.riskScore || 0} size="md" />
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

      <div className="grid gap-6 lg:grid-cols-2">
        <TrendChart
          data={weightData}
          title="BMI Progression"
          dataKey="bmi"
          color="hsl(var(--chart-2))"
        />
        <TrendChart
          data={weightData}
          title="Risk Score Progression"
          dataKey="riskScore"
          color="hsl(var(--chart-4))"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TrendChart
          data={weightData}
          title="Hemoglobin Levels"
          dataKey="hemoglobin"
          color="hsl(var(--chart-3))"
        />
        <TrendChart
          data={weightData}
          title="Albumin Levels"
          dataKey="albumin"
          color="hsl(var(--chart-5))"
        />
      </div>

      <NutritionRecommendations
        deficiencies={(latestRecord?.analysisResults as any)?.deficiencies || []}
        recommendations={recommendations}
      />
    </div>
  );
}
