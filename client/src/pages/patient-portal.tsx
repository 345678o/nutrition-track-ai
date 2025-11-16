import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Calendar, TrendingUp, AlertTriangle } from "lucide-react";
import type { Patient, HealthRecord } from "@shared/schema";

export default function PatientPortal() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // In a real app, this would come from authentication
  // For demo, we'll use the first patient
  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        // Fetch all patients and get the first one for demo
        const patientsResponse = await fetch("/api/patients");
        if (patientsResponse.ok) {
          const patients = await patientsResponse.json();
          if (patients.length > 0) {
            const demoPatient = patients[0];
            setPatient(demoPatient);

            // Fetch health records for this patient
            const recordsResponse = await fetch(`/api/patients/${demoPatient.id}/health-records`);
            if (recordsResponse.ok) {
              const recordsData = await recordsResponse.json();
              setHealthRecords(recordsData);
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatientData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "bg-green-100 text-green-800";
      case "mild": return "bg-yellow-100 text-yellow-800";
      case "moderate": return "bg-orange-100 text-orange-800";
      case "severe": return "bg-red-100 text-red-800";
      case "critical": return "bg-red-200 text-red-900";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLatestRecord = () => {
    if (healthRecords.length === 0) return null;
    return healthRecords.sort((a, b) => 
      new Date(b.recordDate || 0).getTime() - new Date(a.recordDate || 0).getTime()
    )[0];
  };

  const latestRecord = getLatestRecord();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading your health data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Patient data not found</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="text-lg">
                {patient.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
              <p className="text-gray-600">Patient Portal</p>
            </div>
            <Badge className={getStatusColor(patient.status)}>
              {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Age</p>
                  <p className="text-lg font-semibold">{patient.age}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">BMI</p>
                  <p className="text-lg font-semibold">{patient.bmi ? parseFloat(patient.bmi).toFixed(1) : 'N/A'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm text-gray-600">Risk Score</p>
                  <p className="text-lg font-semibold">{patient.riskScore || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Last Visit</p>
                  <p className="text-sm font-semibold">
                    {patient.lastAssessment 
                      ? new Date(patient.lastAssessment).toLocaleDateString()
                      : 'No visits'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Latest Health Metrics */}
        {latestRecord && (
          <Card>
            <CardHeader>
              <CardTitle>Latest Health Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Weight</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {latestRecord.weight ? parseFloat(latestRecord.weight).toFixed(1) : 'N/A'} kg
                  </p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Hemoglobin</p>
                  <p className="text-2xl font-bold text-green-600">
                    {latestRecord.hemoglobin ? parseFloat(latestRecord.hemoglobin).toFixed(1) : 'N/A'} g/dL
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Albumin</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {latestRecord.albumin ? parseFloat(latestRecord.albumin).toFixed(1) : 'N/A'} g/dL
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Assessment */}
        {latestRecord?.analysisResults && (
          <Card>
            <CardHeader>
              <CardTitle>Latest Assessment Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Nutrition Status</p>
                <Badge className={
                  (latestRecord.analysisResults as any).severity === 'normal' ? 'bg-green-100 text-green-800' :
                  (latestRecord.analysisResults as any).severity === 'mild' ? 'bg-yellow-100 text-yellow-800' :
                  (latestRecord.analysisResults as any).severity === 'moderate' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }>
                  {(latestRecord.analysisResults as any).severity.charAt(0).toUpperCase() + 
                   (latestRecord.analysisResults as any).severity.slice(1)}
                </Badge>
              </div>
              
              {latestRecord.symptoms && latestRecord.symptoms.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Reported Symptoms</p>
                  <div className="flex flex-wrap gap-2">
                    {latestRecord.symptoms.map((symptom: string, index: number) => (
                      <Badge key={index} variant="outline">{symptom}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {(latestRecord.analysisResults as any).recommendations && (latestRecord.analysisResults as any).recommendations.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 mb-2">Recommendations</p>
                  <ul className="space-y-1">
                    {(latestRecord.analysisResults as any).recommendations.map((rec: string, index: number) => (
                      <li key={index} className="text-sm flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Health Records Timeline */}
        {healthRecords.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Health Records Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {healthRecords
                  .sort((a, b) => new Date(b.recordDate || 0).getTime() - new Date(a.recordDate || 0).getTime())
                  .slice(0, 5)
                  .map((record, index) => (
                    <div key={record.id} className="flex items-start space-x-3 pb-3 border-b last:border-0">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {record.recordDate ? new Date(record.recordDate).toLocaleDateString() : 'Unknown date'}
                        </p>
                        <p className="text-sm text-gray-600">
                          Weight: {record.weight ? parseFloat(record.weight).toFixed(1) : 'N/A'} kg
                          {record.hemoglobin && ` | Hemoglobin: ${parseFloat(record.hemoglobin).toFixed(1)} g/dL`}
                          {record.albumin && ` | Albumin: ${parseFloat(record.albumin).toFixed(1)} g/dL`}
                        </p>
                        {record.dietaryIntake && (
                          <p className="text-sm text-gray-500 mt-1">Diet: {record.dietaryIntake}</p>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
