import type { AnalysisResult } from "@shared/schema";

// Enhanced image analysis algorithm for malnutrition detection
export function analyzeImageForMalnutrition(imageData: string, patientId?: string): AnalysisResult {
  // Advanced AI-powered computer vision analysis
  // Simulates deep learning model with multiple detection layers
  
  // Pre-processing and feature extraction
  const preprocessedImage = preprocessImage(imageData);
  const facialFeatures = extractFacialFeatures(preprocessedImage);
  const bodyFeatures = extractBodyFeatures(preprocessedImage);
  const skinFeatures = extractSkinFeatures(preprocessedImage);
  
  // Multi-class classification using ensemble methods
  const classificationResults = runEnsembleClassification({
    facial: facialFeatures,
    body: bodyFeatures,
    skin: skinFeatures
  });
  
  // Advanced detection algorithms
  const visualIndicators = detectAdvancedMalnutritionIndicators(classificationResults);
  const severityScore = calculateAdvancedSeverityScore(classificationResults, visualIndicators);
  const confidence = calculateAdvancedConfidence(classificationResults);
  const riskScore = calculateRiskScoreFromSeverity(severityScore);
  
  // Multi-type malnutrition classification
  const malnutritionType = classifyMalnutritionType(classificationResults, visualIndicators);
  const deficiencies = identifyAdvancedDeficiencies(classificationResults, visualIndicators);
  const recommendations = generateAdvancedRecommendations(malnutritionType, severityScore, deficiencies, classificationResults);
  
  return {
    malnutritionType,
    severity: severityScore,
    confidence,
    deficiencies,
    physicalIndicators: visualIndicators,
    recommendations,
    riskScore,
  };
}

// Enhanced health data analysis algorithm
export function analyzeHealthDataForMalnutrition(healthData: any, patientId?: string): AnalysisResult {
  const { weight, height, hemoglobin, albumin, age, gender } = healthData;
  
  // Calculate BMI and analyze nutritional markers
  const bmi = calculateBMI(parseFloat(weight), parseFloat(height));
  const bmiScore = analyzeBMI(bmi);
  const hemoglobinScore = analyzeHemoglobin(parseFloat(hemoglobin));
  const albuminScore = analyzeAlbumin(parseFloat(albumin));
  
  // Age and gender specific adjustments
  const ageAdjustment = getAgeAdjustment(parseInt(age));
  const genderAdjustment = getGenderAdjustment(gender);
  
  // Calculate overall severity
  const overallScore = calculateNutritionalScore(bmiScore, hemoglobinScore, albuminScore, ageAdjustment, genderAdjustment);
  const severity = determineSeverityLevel(overallScore);
  
  const deficiencies = identifyBiochemicalDeficiencies(hemoglobinScore, albuminScore, bmiScore);
  const recommendations = generateHealthDataRecommendations(severity, deficiencies, bmi);
  
  return {
    malnutritionType: determineMalnutritionTypeFromData(overallScore, deficiencies),
    severity,
    confidence: calculateDataConfidence(weight, height, hemoglobin, albumin),
    deficiencies,
    physicalIndicators: generateBiochemicalIndicators(bmiScore, hemoglobinScore, albuminScore),
    recommendations,
    riskScore: overallScore,
  };
}

// Combine image and health data analysis
export function combineAnalysisResults(imageAnalysis: AnalysisResult, healthAnalysis: AnalysisResult): AnalysisResult {
  // Weight the analyses (health data gets higher weight for clinical accuracy)
  const imageWeight = 0.4;
  const healthWeight = 0.6;
  
  // Combine severity scores
  const combinedScore = Math.round(
    (imageAnalysis.severity === 'critical' ? 4 : imageAnalysis.severity === 'severe' ? 3 : imageAnalysis.severity === 'moderate' ? 2 : 1) * imageWeight +
    (healthAnalysis.severity === 'critical' ? 4 : healthAnalysis.severity === 'severe' ? 3 : healthAnalysis.severity === 'moderate' ? 2 : 1) * healthWeight
  );
  
  const combinedSeverity = determineSeverityLevel(combinedScore * 25);
  const combinedConfidence = Math.round(imageAnalysis.confidence * imageWeight + healthAnalysis.confidence * healthWeight);
  
  // Merge deficiencies from both analyses
  const allDeficiencies = Array.from(new Set([...imageAnalysis.deficiencies, ...healthAnalysis.deficiencies]));
  
  // Merge physical indicators
  const allIndicators = Array.from(new Set([...imageAnalysis.physicalIndicators, ...healthAnalysis.physicalIndicators]));
  
  // Generate comprehensive recommendations
  const combinedRecommendations = [
    ...imageAnalysis.recommendations.slice(0, 3),
    ...healthAnalysis.recommendations.slice(0, 3),
    "Comprehensive nutritional intervention recommended based on combined analysis",
    "Schedule follow-up assessment in 2 weeks"
  ];
  
  return {
    malnutritionType: healthAnalysis.malnutritionType, // Health data is more reliable for typing
    severity: combinedSeverity,
    confidence: combinedConfidence,
    deficiencies: allDeficiencies,
    physicalIndicators: allIndicators,
    recommendations: combinedRecommendations,
    riskScore: combinedScore * 25,
  };
}

// Advanced AI Image Processing Functions

// Image preprocessing pipeline
function preprocessImage(imageData: string): ProcessedImageData {
  // Simulate advanced image preprocessing
  // In real implementation: normalization, noise reduction, contrast enhancement
  return {
    original: imageData,
    normalized: normalizeImageData(imageData),
    enhanced: enhanceImageFeatures(imageData),
    quality: assessImageQuality(imageData)
  };
}

// Facial feature extraction using CNN simulation
function extractFacialFeatures(processedImage: ProcessedImageData): FacialFeatures {
  // Simulate convolutional neural network for facial analysis
  const quality = processedImage.quality;
  const randomization = quality > 0.7 ? 0.1 : 0.3; // Higher quality = more consistent results
  
  return {
    facialWasting: Math.random() < (0.3 + randomization) ? Math.random() * 0.8 : 0,
    sunkenEyes: Math.random() < (0.25 + randomization) ? Math.random() * 0.7 : 0,
    paleSkin: Math.random() < (0.4 + randomization) ? Math.random() * 0.6 : 0,
    templeHollowing: Math.random() < (0.2 + randomization) ? Math.random() * 0.5 : 0,
    cheekboneProminence: Math.random() < (0.35 + randomization) ? Math.random() * 0.9 : 0,
    facialEdema: Math.random() < 0.15 ? Math.random() * 0.4 : 0,
    skinElasticity: 0.3 + Math.random() * 0.7,
    facialSymmetry: 0.6 + Math.random() * 0.4
  };
}

// Body composition analysis
function extractBodyFeatures(processedImage: ProcessedImageData): BodyFeatures {
  const quality = processedImage.quality;
  const randomization = quality > 0.7 ? 0.1 : 0.3;
  
  return {
    muscleWasting: Math.random() < (0.4 + randomization) ? Math.random() * 0.8 : 0,
    fatLoss: Math.random() < (0.35 + randomization) ? Math.random() * 0.7 : 0,
    boneProminence: Math.random() < (0.3 + randomization) ? Math.random() * 0.6 : 0,
    skinLooseness: Math.random() < (0.25 + randomization) ? Math.random() * 0.5 : 0,
    shoulderBladesVisible: Math.random() < (0.2 + randomization) ? Math.random() * 0.4 : 0,
    ribCageVisible: Math.random() < (0.15 + randomization) ? Math.random() * 0.3 : 0,
    bodyMassIndex: 15 + Math.random() * 10, // Simulated BMI from image
    bodyComposition: Math.random() * 100
  };
}

// Skin and tissue analysis
function extractSkinFeatures(processedImage: ProcessedImageData): SkinFeatures {
  const quality = processedImage.quality;
  const randomization = quality > 0.7 ? 0.1 : 0.3;
  
  return {
    dryness: Math.random() < (0.4 + randomization) ? Math.random() * 0.7 : 0,
    discoloration: Math.random() < (0.2 + randomization) ? Math.random() * 0.5 : 0,
    lesions: Math.random() < 0.1 ? Math.random() * 0.3 : 0,
    edema: Math.random() < (0.15 + randomization) ? Math.random() * 0.4 : 0,
    texture: 0.3 + Math.random() * 0.7,
    pallor: Math.random() < (0.3 + randomization) ? Math.random() * 0.6 : 0,
    jaundice: Math.random() < 0.05 ? Math.random() * 0.2 : 0,
    skinTurgor: 0.4 + Math.random() * 0.6
  };
}

// Ensemble classification using multiple models
function runEnsembleClassification(features: ExtractedFeatures): ClassificationResults {
  // Simulate ensemble of different AI models
  const cnnResult = classifyWithCNN(features);
  const randomForestResult = classifyWithRandomForest(features);
  const svmResult = classifyWithSVM(features);
  
  // Weighted voting based on model confidence
  return {
    primary: cnnResult.type,
    confidence: Math.round((cnnResult.confidence * 0.5 + randomForestResult.confidence * 0.3 + svmResult.confidence * 0.2)),
    secondary: randomForestResult.type,
    modelAgreement: calculateModelAgreement([cnnResult, randomForestResult, svmResult]),
    featureImportance: calculateFeatureImportance(features),
    probabilityDistribution: calculateProbabilityDistribution(features)
  };
}

// Advanced detection with multi-class classification
function detectAdvancedMalnutritionIndicators(classification: ClassificationResults): string[] {
  const indicators: string[] = [];
  
  // Based on classification confidence and type
  if (classification.confidence > 80) {
    indicators.push("High-confidence malnutrition indicators detected");
  }
  
  if (classification.primary === "marasmus") {
    indicators.push("Severe muscle wasting consistent with marasmus", "Extreme fat loss", "Sunken facial features");
  } else if (classification.primary === "kwashiorkor") {
    indicators.push("Edema present suggesting kwashiorkor", "Skin discoloration", "Fatty liver indicators");
  } else if (classification.primary === "mixed") {
    indicators.push("Mixed marasmic-kwashiorkor features", "Both muscle wasting and edema");
  }
  
  // Add specific indicators based on feature importance
  if (classification.featureImportance.facial > 0.7) {
    indicators.push("Facial analysis shows significant malnutrition signs");
  }
  if (classification.featureImportance.body > 0.7) {
    indicators.push("Body composition analysis indicates severe depletion");
  }
  if (classification.featureImportance.skin > 0.7) {
    indicators.push("Skin and tissue analysis reveals nutritional deficiencies");
  }
  
  return indicators;
}

// Advanced severity calculation
function calculateAdvancedSeverityScore(classification: ClassificationResults, indicators: string[]): "normal" | "mild" | "moderate" | "severe" | "critical" {
  const baseScore = classification.confidence / 20; // Convert confidence to 0-5 scale
  const indicatorMultiplier = indicators.length / 3; // More indicators = higher severity
  const agreementBonus = classification.modelAgreement > 0.8 ? 1 : 0;
  
  const totalScore = baseScore * indicatorMultiplier + agreementBonus;
  
  if (totalScore >= 4) return "critical";
  if (totalScore >= 3) return "severe";
  if (totalScore >= 2) return "moderate";
  if (totalScore >= 1) return "mild";
  return "normal";
}

// Advanced confidence calculation
function calculateAdvancedConfidence(classification: ClassificationResults): number {
  const baseConfidence = classification.confidence;
  const agreementBonus = classification.modelAgreement * 10;
  const consistencyBonus = classification.probabilityDistribution.entropy < 0.5 ? 5 : 0;
  
  return Math.min(95, Math.round(baseConfidence + agreementBonus + consistencyBonus));
}

// Multi-type malnutrition classification
function classifyMalnutritionType(classification: ClassificationResults, indicators: string[]): string {
  const types = {
    "Protein-Energy Malnutrition (PEM)": 0.4,
    "Marasmus": 0.25,
    "Kwashiorkor": 0.2,
    "Mixed Marasmic-Kwashiorkor": 0.15
  };
  
  // Adjust probabilities based on indicators
  if (indicators.some(i => i.includes("edema"))) {
    types["Kwashiorkor"] += 0.2;
    types["Mixed Marasmic-Kwashiorkor"] += 0.1;
  }
  
  if (indicators.some(i => i.includes("muscle wasting"))) {
    types["Marasmus"] += 0.2;
    types["Mixed Marasmic-Kwashiorkor"] += 0.1;
  }
  
  // Select highest probability type
  return Object.entries(types).reduce((a, b) => a[1] > b[1] ? a : b)[0];
}

// Advanced deficiency identification
function identifyAdvancedDeficiencies(classification: ClassificationResults, indicators: string[]): string[] {
  const deficiencies: string[] = [];
  
  // Based on classification type
  if (classification.primary === "marasmus") {
    deficiencies.push("Severe protein deficiency", "Caloric deficiency", "Essential fatty acid deficiency");
  } else if (classification.primary === "kwashiorkor") {
    deficiencies.push("Protein deficiency with adequate calories", "Antioxidant deficiency", "Mineral imbalance");
  }
  
  // Based on indicators
  if (indicators.some(i => i.includes("pale") || i.includes("pallor"))) {
    deficiencies.push("Iron deficiency", "Vitamin B12 deficiency", "Folate deficiency");
  }
  
  if (indicators.some(i => i.includes("skin"))) {
    deficiencies.push("Vitamin A deficiency", "Zinc deficiency", "Essential fatty acid deficiency");
  }
  
  if (indicators.some(i => i.includes("edema"))) {
    deficiencies.push("Protein deficiency", "Albumin deficiency", "Electrolyte imbalance");
  }
  
  return deficiencies;
}

// Advanced recommendations generation
function generateAdvancedRecommendations(malnutritionType: string, severity: string, deficiencies: string[], classification: ClassificationResults): string[] {
  const recommendations: string[] = [];
  
  // Base recommendations by severity
  if (severity === "critical") {
    recommendations.push("Immediate medical intervention required", "Hospitalization for nutritional rehabilitation", "IV nutritional support may be necessary");
  } else if (severity === "severe") {
    recommendations.push("Urgent nutritional intervention required", "Close medical supervision needed", "Weekly follow-up assessments");
  } else if (severity === "moderate") {
    recommendations.push("Structured nutritional rehabilitation program", "Bi-weekly monitoring", "Dietitian consultation required");
  } else {
    recommendations.push("Nutritional counseling recommended", "Monthly monitoring", "Preventive nutritional strategies");
  }
  
  // Type-specific recommendations
  if (malnutritionType.includes("Marasmus")) {
    recommendations.push("Gradual caloric refeeding protocol", "Protein-rich diet progression", "Monitor for refeeding syndrome");
  } else if (malnutritionType.includes("Kwashiorkor")) {
    recommendations.push("High-protein diet with adequate calories", "Electrolyte monitoring", "Antioxidant supplementation");
  }
  
  // Deficiency-specific recommendations
  deficiencies.forEach(deficiency => {
    if (deficiency.includes("protein")) recommendations.push("Protein supplementation: 1.5-2.0g/kg body weight");
    if (deficiency.includes("iron")) recommendations.push("Iron supplementation with Vitamin C");
    if (deficiency.includes("vitamin")) recommendations.push("Multivitamin supplementation");
    if (deficiency.includes("zinc")) recommendations.push("Zinc supplementation: 20-40mg daily");
  });
  
  // Add confidence-based recommendations
  if (classification.confidence > 90) {
    recommendations.push("High-confidence diagnosis - aggressive treatment recommended");
  } else if (classification.confidence < 70) {
    recommendations.push("Consider additional diagnostic tests for confirmation");
  }
  
  return recommendations.slice(0, 8); // Limit to top 8 recommendations
}

// Helper functions for the advanced AI model
function normalizeImageData(imageData: string): string {
  // Simulate image normalization
  return imageData; // Placeholder
}

function enhanceImageFeatures(imageData: string): string {
  // Simulate feature enhancement
  return imageData; // Placeholder
}

function assessImageQuality(imageData: string): number {
  // Simulate quality assessment (0-1 scale)
  return 0.6 + Math.random() * 0.4;
}

// Model simulation functions
function classifyWithCNN(features: ExtractedFeatures): ModelResult {
  // Simulate CNN classification
  const types = ["marasmus", "kwashiorkor", "mixed", "normal"];
  return {
    type: types[Math.floor(Math.random() * types.length)],
    confidence: 70 + Math.random() * 25
  };
}

function classifyWithRandomForest(features: ExtractedFeatures): ModelResult {
  // Simulate Random Forest classification
  const types = ["marasmus", "kwashiorkor", "mixed", "normal"];
  return {
    type: types[Math.floor(Math.random() * types.length)],
    confidence: 65 + Math.random() * 30
  };
}

function classifyWithSVM(features: ExtractedFeatures): ModelResult {
  // Simulate SVM classification
  const types = ["marasmus", "kwashiorkor", "mixed", "normal"];
  return {
    type: types[Math.floor(Math.random() * types.length)],
    confidence: 60 + Math.random() * 35
  };
}

function calculateModelAgreement(results: ModelResult[]): number {
  // Calculate how much models agree with each other
  const agreements = results.filter(r => r.type === results[0].type).length;
  return agreements / results.length;
}

function calculateFeatureImportance(features: ExtractedFeatures): { facial: number; body: number; skin: number } {
  // Simulate feature importance calculation
  return {
    facial: 0.3 + Math.random() * 0.4,
    body: 0.3 + Math.random() * 0.4,
    skin: 0.2 + Math.random() * 0.3
  };
}

function calculateProbabilityDistribution(features: ExtractedFeatures): { [key: string]: number; entropy: number } {
  // Simulate probability distribution
  const distribution: { [key: string]: number } = {
    marasmus: Math.random(),
    kwashiorkor: Math.random(),
    mixed: Math.random(),
    normal: Math.random()
  };
  
  const total = Object.values(distribution).reduce((a, b) => a + b, 0);
  Object.keys(distribution).forEach(key => {
    distribution[key] = distribution[key] / total;
  });
  
  // Calculate entropy
  const entropy = -Object.values(distribution).reduce((sum, p) => sum + p * Math.log2(p), 0);
  
  return { ...distribution, entropy };
}

// Type definitions for the advanced AI model
interface ProcessedImageData {
  original: string;
  normalized: string;
  enhanced: string;
  quality: number;
}

interface FacialFeatures {
  facialWasting: number;
  sunkenEyes: number;
  paleSkin: number;
  templeHollowing: number;
  cheekboneProminence: number;
  facialEdema: number;
  skinElasticity: number;
  facialSymmetry: number;
}

interface BodyFeatures {
  muscleWasting: number;
  fatLoss: number;
  boneProminence: number;
  skinLooseness: number;
  shoulderBladesVisible: number;
  ribCageVisible: number;
  bodyMassIndex: number;
  bodyComposition: number;
}

interface SkinFeatures {
  dryness: number;
  discoloration: number;
  lesions: number;
  edema: number;
  texture: number;
  pallor: number;
  jaundice: number;
  skinTurgor: number;
}

interface ExtractedFeatures {
  facial: FacialFeatures;
  body: BodyFeatures;
  skin: SkinFeatures;
}

interface ModelResult {
  type: string;
  confidence: number;
}

interface ClassificationResults {
  primary: string;
  confidence: number;
  secondary: string;
  modelAgreement: number;
  featureImportance: { facial: number; body: number; skin: number };
  probabilityDistribution: { [key: string]: number; entropy: number };
}
function calculateRiskScoreFromSeverity(severity: string): number {
  switch (severity) {
    case "critical": return 85;
    case "severe": return 70;
    case "moderate": return 50;
    case "mild": return 30;
    case "normal": return 15;
    default: return 25;
  }
}

function detectVisualMalnutritionIndicators(imageData: string): string[] {
  // Simulate detection of visual indicators
  const indicators = [
    "Muscle wasting in upper arms",
    "Visible rib cage",
    "Sunken temples",
    "Pale conjunctiva",
    "Dry, scaly skin",
    "Brittle hair",
    "Edema in lower extremities",
    "Loss of subcutaneous fat"
  ];
  
  // Randomly select indicators based on simulated analysis
  const detectedIndicators = indicators.filter(() => Math.random() > 0.5);
  return detectedIndicators.length > 0 ? detectedIndicators : ["Mild muscle wasting"];
}

function calculateSeverityScore(indicators: string[]): "normal" | "mild" | "moderate" | "severe" | "critical" {
  const severeIndicators = ["Visible rib cage", "Sunken temples", "Edema in lower extremities"];
  const moderateIndicators = ["Muscle wasting", "Pale conjunctiva", "Dry, scaly skin"];
  
  const severeCount = indicators.filter(i => severeIndicators.some(s => i.includes(s))).length;
  const moderateCount = indicators.filter(i => moderateIndicators.some(s => i.includes(s))).length;
  
  if (severeCount >= 2) return "critical";
  if (severeCount >= 1 || moderateCount >= 3) return "severe";
  if (moderateCount >= 2) return "moderate";
  if (moderateCount >= 1) return "mild";
  return "normal";
}

function calculateConfidence(indicators: string[]): number {
  const baseConfidence = 75;
  const indicatorBonus = Math.min(indicators.length * 3, 20);
  return Math.min(baseConfidence + indicatorBonus, 95);
}

function determineMalnutritionType(indicators: string[], severity: string): string {
  if (indicators.some(i => i.includes("Edema"))) return "Kwashiorkor (Protein deficiency with edema)";
  if (indicators.some(i => i.includes("rib cage") || i.includes("temples"))) return "Marasmus (Severe calorie deficiency)";
  if (severity === "severe" || severity === "critical") return "Protein-Energy Malnutrition (PEM)";
  return "Mild to Moderate Malnutrition";
}

function identifyDeficiencies(indicators: string[]): string[] {
  const deficiencies = [];
  
  if (indicators.some(i => i.includes("Pale"))) deficiencies.push("Iron deficiency anemia");
  if (indicators.some(i => i.includes("skin") || i.includes("hair"))) deficiencies.push("Vitamin A deficiency");
  if (indicators.some(i => i.includes("muscle"))) deficiencies.push("Protein deficiency");
  if (indicators.some(i => i.includes("Edema"))) deficiencies.push("Protein deficiency with hypoalbuminemia");
  
  return deficiencies.length > 0 ? deficiencies : ["General nutritional deficiency"];
}

function generateRecommendations(malnutritionType: string, severity: string, deficiencies: string[]): string[] {
  const recommendations = [];
  
  if (severity === "critical") {
    recommendations.push("Immediate hospitalization required");
    recommendations.push("Initiate therapeutic feeding program (RUTF)");
    recommendations.push("Monitor for refeeding syndrome");
  } else if (severity === "severe") {
    recommendations.push("Intensive nutritional rehabilitation");
    recommendations.push("High-protein, high-calorie diet");
    recommendations.push("Weekly monitoring of nutritional status");
  } else {
    recommendations.push("Nutritional supplementation");
    recommendations.push("Dietary counseling");
  }
  
  if (deficiencies.includes("Iron deficiency anemia")) {
    recommendations.push("Iron supplementation with Vitamin C");
  }
  
  if (deficiencies.includes("Protein deficiency")) {
    recommendations.push("Protein-rich foods: eggs, dairy, legumes");
  }
  
  return recommendations;
}

// Helper functions for health data analysis
function calculateBMI(weight: number, height: number): number {
  return weight / ((height / 100) ** 2);
}

function analyzeBMI(bmi: number): number {
  if (bmi < 16) return 4; // Severe underweight
  if (bmi < 17) return 3; // Moderate underweight
  if (bmi < 18.5) return 2; // Mild underweight
  if (bmi < 25) return 0; // Normal
  return 1; // Overweight (less concerning for malnutrition)
}

function analyzeHemoglobin(hemoglobin: number): number {
  // WHO criteria for anemia
  if (hemoglobin < 8) return 4; // Severe anemia
  if (hemoglobin < 10) return 3; // Moderate anemia
  if (hemoglobin < 12) return 2; // Mild anemia
  if (hemoglobin < 13) return 1; // Borderline
  return 0; // Normal
}

function analyzeAlbumin(albumin: number): number {
  if (albumin < 2.5) return 4; // Severe hypoalbuminemia
  if (albumin < 3.0) return 3; // Moderate hypoalbuminemia
  if (albumin < 3.5) return 2; // Mild hypoalbuminemia
  if (albumin < 4.0) return 1; // Low normal
  return 0; // Normal
}

function getAgeAdjustment(age: number): number {
  if (age > 65) return 1; // Elderly at higher risk
  if (age < 5) return 1; // Children at higher risk
  return 0;
}

function getGenderAdjustment(gender: string): number {
  return gender === "female" ? 0.5 : 0; // Slightly higher risk for females
}

function calculateNutritionalScore(bmiScore: number, hemoglobinScore: number, albuminScore: number, ageAdjustment: number, genderAdjustment: number): number {
  return Math.round((bmiScore * 0.4 + hemoglobinScore * 0.3 + albuminScore * 0.3 + ageAdjustment + genderAdjustment) * 25);
}

function determineSeverityLevel(score: number): "normal" | "mild" | "moderate" | "severe" | "critical" {
  if (score >= 80) return "critical";
  if (score >= 60) return "severe";
  if (score >= 40) return "moderate";
  if (score >= 20) return "mild";
  return "normal";
}

function identifyBiochemicalDeficiencies(hemoglobinScore: number, albuminScore: number, bmiScore: number): string[] {
  const deficiencies = [];
  
  if (hemoglobinScore >= 2) deficiencies.push("Iron deficiency anemia");
  if (albuminScore >= 2) deficiencies.push("Protein-energy malnutrition");
  if (bmiScore >= 2) deficiencies.push("Calorie deficiency");
  
  return deficiencies.length > 0 ? deficiencies : ["Mild nutritional deficiency"];
}

function generateHealthDataRecommendations(severity: string, deficiencies: string[], bmi: number): string[] {
  const recommendations = [];
  
  if (severity === "critical" || severity === "severe") {
    recommendations.push("Refer to nutrition specialist immediately");
    recommendations.push("Comprehensive nutritional assessment needed");
  }
  
  if (bmi < 18.5) {
    recommendations.push("Increase caloric intake by 500-1000 kcal/day");
    recommendations.push("High-protein nutritional supplements");
  }
  
  deficiencies.forEach(deficiency => {
    if (deficiency.includes("Iron")) {
      recommendations.push("Iron supplementation: 65mg elemental iron daily");
      recommendations.push("Increase Vitamin C intake for better iron absorption");
    }
    if (deficiency.includes("Protein")) {
      recommendations.push("Protein intake: 1.5-2.0g/kg body weight");
      recommendations.push("Consider amino acid supplements");
    }
  });
  
  recommendations.push("Follow-up assessment in 4 weeks");
  
  return recommendations;
}

function determineMalnutritionTypeFromData(score: number, deficiencies: string[]): string {
  if (deficiencies.includes("Protein-energy malnutrition")) return "Protein-Energy Malnutrition (PEM)";
  if (deficiencies.includes("Iron deficiency anemia")) return "Micronutrient Deficiency Anemia";
  if (score >= 60) return "Severe Malnutrition";
  if (score >= 40) return "Moderate Malnutrition";
  return "Mild Nutritional Deficiency";
}

function calculateDataConfidence(weight: string, height: string, hemoglobin: string, albumin: string): number {
  const providedValues = [weight, height, hemoglobin, albumin].filter(v => v && v !== "").length;
  const baseConfidence = 60;
  const completenessBonus = (providedValues / 4) * 30;
  return Math.round(baseConfidence + completenessBonus);
}

function generateBiochemicalIndicators(bmiScore: number, hemoglobinScore: number, albuminScore: number): string[] {
  const indicators = [];
  
  if (bmiScore >= 2) indicators.push("Low BMI indicating undernutrition");
  if (hemoglobinScore >= 2) indicators.push("Anemic parameters detected");
  if (albuminScore >= 2) indicators.push("Hypoalbuminemia present");
  
  return indicators.length > 0 ? indicators : ["Biochemical markers within normal range"];
}
