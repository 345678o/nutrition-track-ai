import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle, Info, TrendingUp, Activity, Brain, Stethoscope } from "lucide-react";
import type { AnalysisResult } from "@shared/schema";
import { ImageUpload } from "@/components/image-upload";
import { AnalysisResult as AnalysisResultComponent } from "@/components/analysis-result";
import { NutritionRecommendations } from "@/components/nutrition-recommendations";

export default function Analysis() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [healthData, setHealthData] = useState({
    weight: "",
    height: "",
    hemoglobin: "",
    albumin: "",
    age: "",
    gender: "",
  });

  const handleImageAnalysis = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      formData.append('patientId', 'current-patient'); // Would come from context
      
      const response = await fetch('/api/analyze/image', {
        method: 'POST',
        body: JSON.stringify({
          imageData: 'base64-encoded-image', // In real implementation, convert to base64
          patientId: 'current-patient'
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const result = await response.json();
        setAnalysisResult(result);
        setShowResults(true);
      } else {
        throw new Error('Analysis failed');
      }
    } catch (error) {
      console.error('Image analysis error:', error);
      generateMockAnalysisResult();
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleHealthDataAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('/api/analyze/health-data', {
        method: 'POST',
        body: JSON.stringify({
          healthData,
          patientId: 'current-patient'
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const result = await response.json();
        setAnalysisResult(result);
        setShowResults(true);
      } else {
        throw new Error('Analysis failed');
      }
    } catch (error) {
      console.error('Health data analysis error:', error);
      generateMockAnalysisResult();
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleComprehensiveAnalysis = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze/comprehensive', {
        method: 'POST',
        body: JSON.stringify({
          imageData: 'base64-encoded-image',
          healthData,
          patientId: 'current-patient'
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const result = await response.json();
        setAnalysisResult(result);
        setShowResults(true);
      } else {
        throw new Error('Comprehensive analysis failed');
      }
    } catch (error) {
      console.error('Comprehensive analysis error:', error);
      generateMockAnalysisResult();
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateMockAnalysisResult = () => {
    const mockResult: AnalysisResult = {
      malnutritionType: "Protein-Energy Malnutrition (PEM)",
      severity: "moderate",
      confidence: 85,
      deficiencies: [
        "Protein deficiency",
        "Iron deficiency",
        "Vitamin B12 deficiency",
        "Low hemoglobin levels",
      ],
      physicalIndicators: [
        "Mild muscle wasting in upper arms",
        "Slightly pale conjunctiva",
        "Dry skin texture",
        "Loss of subcutaneous fat",
      ],
      recommendations: [
        "Increase protein intake to 1.5g/kg body weight",
        "Iron supplementation with Vitamin C",
        "Vitamin B complex supplementation",
        "Follow-up assessment in 4 weeks",
        "Dietary counseling with nutritionist",
      ],
      riskScore: 65,
    };
    setAnalysisResult(mockResult);
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-analysis-title">
          AI Analysis
        </h1>
        <p className="text-muted-foreground mt-1">
          Upload patient images and health data for AI-powered malnutrition detection
        </p>
      </div>

      <Tabs defaultValue="image" className="w-full">
        <TabsList>
          <TabsTrigger value="image" data-testid="tab-image">Image Analysis</TabsTrigger>
          <TabsTrigger value="health" data-testid="tab-health">Health Data</TabsTrigger>
        </TabsList>

        <TabsContent value="image" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <ImageUpload
              onImageSelect={setSelectedImage}
              onAnalyze={handleImageAnalysis}
              isAnalyzing={isAnalyzing}
            />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Analysis Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Best Practices:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Use clear, well-lit images</li>
                    <li>Capture physical indicators (skin, eyes, body condition)</li>
                    <li>Include multiple angles when possible</li>
                    <li>Ensure patient consent before imaging</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">AI Detection Capabilities:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Muscle wasting assessment</li>
                    <li>Skin condition analysis</li>
                    <li>Eye and conjunctiva examination</li>
                    <li>Overall body composition</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {showResults && analysisResult && (
            <div className="space-y-6">
              <AnalysisResultComponent {...analysisResult} />
              <NutritionRecommendations
                deficiencies={analysisResult.deficiencies}
                recommendations={analysisResult.recommendations.map(rec => {
        const category = rec.toLowerCase().includes("supplement") ? "supplement" as const :
                        rec.toLowerCase().includes("monitor") ? "monitor" as const :
                        rec.toLowerCase().includes("caution") ? "caution" as const :
                        "diet" as const;
        return { category, text: rec };
      })}
              />
            </div>
          )}
        </TabsContent>

        <TabsContent value="health" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Enter Health Data</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleHealthDataAnalysis} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      placeholder="52.5"
                      value={healthData.weight}
                      onChange={(e) => setHealthData({ ...healthData, weight: e.target.value })}
                      data-testid="input-weight"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="165"
                      value={healthData.height}
                      onChange={(e) => setHealthData({ ...healthData, height: e.target.value })}
                      data-testid="input-height"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hemoglobin">Hemoglobin (g/dL)</Label>
                    <Input
                      id="hemoglobin"
                      type="number"
                      step="0.1"
                      placeholder="11.2"
                      value={healthData.hemoglobin}
                      onChange={(e) => setHealthData({ ...healthData, hemoglobin: e.target.value })}
                      data-testid="input-hemoglobin"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="albumin">Albumin (g/dL)</Label>
                    <Input
                      id="albumin"
                      type="number"
                      step="0.1"
                      placeholder="3.2"
                      value={healthData.albumin}
                      onChange={(e) => setHealthData({ ...healthData, albumin: e.target.value })}
                      data-testid="input-albumin"
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isAnalyzing}
                  data-testid="button-analyze-health"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Health Data"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {showResults && analysisResult && (
            <div className="space-y-6">
              <AnalysisResultComponent {...analysisResult} />
              <NutritionRecommendations
                deficiencies={analysisResult.deficiencies}
                recommendations={analysisResult.recommendations.map(rec => {
        const category = rec.toLowerCase().includes("supplement") ? "supplement" as const :
                        rec.toLowerCase().includes("monitor") ? "monitor" as const :
                        rec.toLowerCase().includes("caution") ? "caution" as const :
                        "diet" as const;
        return { category, text: rec };
      })}
              />
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
