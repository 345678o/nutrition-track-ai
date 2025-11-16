import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { RiskAssessment } from "@/components/risk-assessment";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calculator, History } from "lucide-react";
import type { Patient } from "@shared/schema";

interface SavedAssessment {
  id: string;
  patientId: string;
  date: Date;
  bmi: number;
  riskScore: number;
  riskCategory: string;
  recommendations: string[];
}

export default function RiskAssessmentPage() {
  const [location, setLocation] = useLocation();
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [savedAssessments, setSavedAssessments] = useState<SavedAssessment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Extract patient ID from URL if present
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1]);
    const patientId = params.get('patientId');
    
    if (patientId) {
      // Fetch patient data
      fetch(`/api/patients/${patientId}`)
        .then(res => res.json())
        .then(patient => {
          setSelectedPatient(patient);
        })
        .catch(console.error);
    }

    // Fetch saved assessments
    fetchSavedAssessments();
  }, [location]);

  const fetchSavedAssessments = async () => {
    try {
      const response = await fetch('/api/assessments');
      if (response.ok) {
        const assessments = await response.json();
        setSavedAssessments(assessments);
      }
    } catch (error) {
      console.error('Failed to fetch assessments:', error);
    }
  };

  const handleSaveAssessment = async (assessment: any) => {
    setIsLoading(true);
    try {
      const assessmentData = {
        patientId: selectedPatient?.id || 'general',
        ...assessment,
        date: new Date(),
      };

      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessmentData),
      });

      if (response.ok) {
        await fetchSavedAssessments();
        alert('Assessment saved successfully!');
      } else {
        throw new Error('Failed to save assessment');
      }
    } catch (error) {
      console.error('Error saving assessment:', error);
      alert('Failed to save assessment');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => history.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Risk Assessment</h1>
            <p className="text-muted-foreground">
              Comprehensive malnutrition risk assessment tool
            </p>
          </div>
        </div>
      </div>

      {/* Patient Info */}
      {selectedPatient && (
        <Card>
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Name</label>
                <p className="font-semibold">{selectedPatient.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Age</label>
                <p className="font-semibold">{selectedPatient.age}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Gender</label>
                <p className="font-semibold">{selectedPatient.gender}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Current Status</label>
                <p className="font-semibold capitalize">{selectedPatient.status}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Assessment Component */}
      <RiskAssessment 
        patient={selectedPatient || undefined}
        onSaveAssessment={handleSaveAssessment}
      />

      {/* Assessment History */}
      {savedAssessments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Assessment History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {savedAssessments.map((assessment) => (
                <div key={assessment.id} className="border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">
                        {new Date(assessment.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-500">
                        BMI: {assessment.bmi?.toFixed(1)} | Risk Score: {assessment.riskScore}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      assessment.riskCategory === 'critical' ? 'bg-red-100 text-red-800' :
                      assessment.riskCategory === 'high' ? 'bg-orange-100 text-orange-800' :
                      assessment.riskCategory === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {assessment.riskCategory.toUpperCase()}
                    </span>
                  </div>
                  {assessment.recommendations.length > 0 && (
                    <div className="text-sm">
                      <p className="font-medium mb-1">Recommendations:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {assessment.recommendations.slice(0, 3).map((rec, index) => (
                          <li key={index} className="text-gray-600">{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
