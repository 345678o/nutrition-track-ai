import { useState } from "react";
import { ImageUpload } from "@/components/image-upload";
import { AnalysisResult } from "@/components/analysis-result";
import { NutritionRecommendations } from "@/components/nutrition-recommendations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Analysis() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [healthData, setHealthData] = useState({
    weight: "",
    height: "",
    hemoglobin: "",
    albumin: "",
  });

  //todo: remove mock functionality
  const mockAnalysisResult = {
    malnutritionType: "Protein-Energy Malnutrition (PEM)",
    severity: "severe" as const,
    confidence: 87,
    deficiencies: [
      "Protein deficiency",
      "Iron deficiency",
      "Vitamin B12 deficiency",
      "Low hemoglobin levels",
    ],
    physicalIndicators: [
      "Visible muscle wasting",
      "Pale conjunctiva",
      "Dry, flaky skin",
      "Brittle hair and nails",
      "Sunken eyes",
    ],
    riskScore: 78,
  };

  const mockRecommendations = [
    {
      category: "diet" as const,
      text: "Increase protein intake to 1.2g/kg body weight daily. Include lean meats, fish, eggs, and legumes.",
    },
    {
      category: "supplement" as const,
      text: "Iron supplement: 325mg ferrous sulfate once daily with vitamin C for better absorption.",
    },
    {
      category: "supplement" as const,
      text: "Vitamin B12: 1000mcg sublingual tablet daily for 2 weeks, then weekly maintenance.",
    },
    {
      category: "caution" as const,
      text: "Monitor for signs of refeeding syndrome during nutritional rehabilitation.",
    },
  ];

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    //todo: remove mock functionality - replace with actual API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  const handleHealthDataAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    //todo: remove mock functionality - replace with actual API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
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
              onAnalyze={handleAnalyze}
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

          {showResults && (
            <div className="space-y-6">
              <AnalysisResult {...mockAnalysisResult} />
              <NutritionRecommendations
                deficiencies={mockAnalysisResult.deficiencies}
                recommendations={mockRecommendations}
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
              <form onSubmit={handleHealthDataAnalyze} className="space-y-4">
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

          {showResults && (
            <div className="space-y-6">
              <AnalysisResult {...mockAnalysisResult} />
              <NutritionRecommendations
                deficiencies={mockAnalysisResult.deficiencies}
                recommendations={mockRecommendations}
              />
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
