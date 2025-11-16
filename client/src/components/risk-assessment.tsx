import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calculator, TrendingUp, AlertTriangle, CheckCircle, Info } from "lucide-react";
import type { Patient } from "@shared/schema";

interface AssessmentData {
  weight: string;
  height: string;
  age: string;
  gender: string;
  recentWeightLoss: string;
  appetiteLoss: string;
  mobility: string;
  stress: string;
  neuropsychological: string;
  acuteIllness: string;
  bmi: number | null;
  riskScore: number;
  riskCategory: "low" | "medium" | "high" | "critical";
  recommendations: string[];
}

interface RiskAssessmentProps {
  patient?: Patient;
  onSaveAssessment?: (assessment: AssessmentData) => void;
}

export function RiskAssessment({ patient, onSaveAssessment }: RiskAssessmentProps) {
  const [assessment, setAssessment] = useState<AssessmentData>({
    weight: patient?.weight?.toString() || "",
    height: patient?.height?.toString() || "",
    age: patient?.age?.toString() || "",
    gender: patient?.gender || "",
    recentWeightLoss: "",
    appetiteLoss: "",
    mobility: "",
    stress: "",
    neuropsychological: "",
    acuteIllness: "",
    bmi: null,
    riskScore: 0,
    riskCategory: "low",
    recommendations: [],
  });

  const [isCalculating, setIsCalculating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Calculate BMI
  const calculateBMI = (weight: number, height: number): number => {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  };

  // Calculate malnutrition risk score based on MUST (Malnutrition Universal Screening Tool)
  const calculateRiskScore = (data: Partial<AssessmentData>): {
    score: number;
    category: "low" | "medium" | "high" | "critical";
    recommendations: string[];
  } => {
    let score = 0;
    const recommendations: string[] = [];

    // BMI Score
    if (data.bmi) {
      if (data.bmi < 18.5) {
        score += 2;
        recommendations.push("BMI indicates underweight status - consider nutritional support");
      } else if (data.bmi >= 18.5 && data.bmi < 20) {
        score += 1;
        recommendations.push("BMI is on lower end - monitor weight regularly");
      }
    }

    // Weight Loss Score
    const weightLoss = parseFloat(data.recentWeightLoss || "0");
    if (weightLoss > 10) {
      score += 2;
      recommendations.push("Significant weight loss detected - immediate intervention required");
    } else if (weightLoss > 5) {
      score += 1;
      recommendations.push("Moderate weight loss - increase monitoring frequency");
    }

    // Acute Illness Score
    if (data.acuteIllness === "yes") {
      score += 2;
      recommendations.push("Acute illness affecting nutritional intake");
    }

    // Additional factors
    if (data.appetiteLoss === "severe") {
      score += 1;
      recommendations.push("Severe appetite loss - consider appetite stimulants");
    }
    if (data.mobility === "immobile") {
      score += 1;
      recommendations.push("Limited mobility affects nutritional access");
    }
    if (data.stress === "high") {
      score += 1;
      recommendations.push("High stress levels impacting nutrition");
    }

    let category: "low" | "medium" | "high" | "critical" = "low";
    if (score >= 2) category = "critical";
    else if (score >= 1) category = "high";
    else if (score >= 0) category = "medium";

    // Add general recommendations
    if (score > 0) {
      recommendations.push("Schedule follow-up assessment in 1 week");
      recommendations.push("Consider referral to dietitian");
    }

    return { score, category, recommendations };
  };

  const handleInputChange = (field: keyof AssessmentData, value: string) => {
    setAssessment(prev => ({ ...prev, [field]: value }));
  };

  const calculateAssessment = () => {
    setIsCalculating(true);
    
    // Calculate BMI
    const weight = parseFloat(assessment.weight);
    const height = parseFloat(assessment.height);
    const bmi = weight && height ? calculateBMI(weight, height) : null;

    // Calculate risk score
    const riskData = calculateRiskScore({
      ...assessment,
      bmi,
    });

    setAssessment(prev => ({
      ...prev,
      bmi,
      riskScore: riskData.score,
      riskCategory: riskData.category,
      recommendations: riskData.recommendations,
    }));

    setShowResults(true);
    setIsCalculating(false);
  };

  const saveAssessment = () => {
    if (onSaveAssessment) {
      onSaveAssessment(assessment);
    }
  };

  const getRiskColor = (category: string) => {
    switch (category) {
      case "low": return "bg-green-500";
      case "medium": return "bg-yellow-500";
      case "high": return "bg-orange-500";
      case "critical": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getRiskBadgeVariant = (category: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (category) {
      case "low": return "secondary";
      case "medium": return "outline";
      case "high": return "destructive";
      case "critical": return "destructive";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Patient Risk Assessment Tool
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Measurements */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                value={assessment.weight}
                onChange={(e) => handleInputChange("weight", e.target.value)}
                placeholder="70.5"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                step="0.1"
                value={assessment.height}
                onChange={(e) => handleInputChange("height", e.target.value)}
                placeholder="175"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={assessment.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                placeholder="45"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select value={assessment.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* MUST Assessment Questions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Malnutrition Screening (MUST)</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Recent Weight Loss (%)</Label>
                <Select value={assessment.recentWeightLoss} onValueChange={(value) => handleInputChange("recentWeightLoss", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select weight loss" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No weight loss</SelectItem>
                    <SelectItem value="5">5-10% weight loss</SelectItem>
                    <SelectItem value="10">&gt;10% weight loss</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Appetite Loss</Label>
                <Select value={assessment.appetiteLoss} onValueChange={(value) => handleInputChange("appetiteLoss", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select appetite level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No appetite loss</SelectItem>
                    <SelectItem value="moderate">Moderate appetite loss</SelectItem>
                    <SelectItem value="severe">Severe appetite loss</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Mobility</Label>
                <Select value={assessment.mobility} onValueChange={(value) => handleInputChange("mobility", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select mobility level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mobile">Fully mobile</SelectItem>
                    <SelectItem value="limited">Limited mobility</SelectItem>
                    <SelectItem value="immobile">Immobile</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Stress Level</Label>
                <Select value={assessment.stress} onValueChange={(value) => handleInputChange("stress", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select stress level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low stress</SelectItem>
                    <SelectItem value="moderate">Moderate stress</SelectItem>
                    <SelectItem value="high">High stress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Acute Illness</Label>
                <Select value={assessment.acuteIllness} onValueChange={(value) => handleInputChange("acuteIllness", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select illness status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no">No acute illness</SelectItem>
                    <SelectItem value="yes">Acute illness present</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <Button 
            onClick={calculateAssessment} 
            disabled={isCalculating || !assessment.weight || !assessment.height}
            className="w-full"
          >
            {isCalculating ? "Calculating..." : "Calculate Risk Assessment"}
          </Button>
        </CardContent>
      </Card>

      {/* Results Section */}
      {showResults && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Assessment Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* BMI Display */}
            {assessment.bmi && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>BMI</Label>
                  <Badge variant="outline">{assessment.bmi.toFixed(1)}</Badge>
                </div>
                <Progress value={Math.min((assessment.bmi / 30) * 100, 100)} className="h-2" />
                <div className="text-xs text-gray-500">
                  BMI Categories: Underweight (&lt;18.5) | Normal (18.5-24.9) | Overweight (25-29.9) | Obese (&ge;30)
                </div>
              </div>
            )}

            {/* Risk Score */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Risk Score</Label>
                <Badge variant={getRiskBadgeVariant(assessment.riskCategory)}>
                  {assessment.riskCategory.toUpperCase()} ({assessment.riskScore})
                </Badge>
              </div>
              <Progress value={(assessment.riskScore / 4) * 100} className={`h-3 ${getRiskColor(assessment.riskCategory)}`} />
            </div>

            {/* Risk Category Alert */}
            <Alert>
              {assessment.riskCategory === "critical" && <AlertTriangle className="h-4 w-4" />}
              {assessment.riskCategory === "high" && <AlertTriangle className="h-4 w-4" />}
              {assessment.riskCategory === "medium" && <Info className="h-4 w-4" />}
              {assessment.riskCategory === "low" && <CheckCircle className="h-4 w-4" />}
              <AlertDescription>
                <strong>Risk Category: {assessment.riskCategory.toUpperCase()}</strong>
                <br />
                {assessment.riskCategory === "critical" && "Immediate intervention required. High risk of malnutrition."}
                {assessment.riskCategory === "high" && "High risk of malnutrition. Prompt intervention needed."}
                {assessment.riskCategory === "medium" && "Medium risk. Regular monitoring recommended."}
                {assessment.riskCategory === "low" && "Low risk. Continue routine monitoring."}
              </AlertDescription>
            </Alert>

            {/* Recommendations */}
            {assessment.recommendations.length > 0 && (
              <div className="space-y-2">
                <Label>Recommendations</Label>
                <div className="space-y-2">
                  {assessment.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={saveAssessment} className="flex-1">
                Save Assessment
              </Button>
              <Button variant="outline" onClick={() => setShowResults(false)}>
                New Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
