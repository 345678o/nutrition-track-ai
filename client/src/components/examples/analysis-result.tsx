import { AnalysisResult } from "../analysis-result";

export default function AnalysisResultExample() {
  return (
    <div className="p-6">
      <AnalysisResult
        malnutritionType="Protein-Energy Malnutrition (PEM)"
        severity="severe"
        confidence={87}
        deficiencies={[
          "Protein deficiency",
          "Iron deficiency",
          "Vitamin B12 deficiency",
          "Low hemoglobin levels",
        ]}
        physicalIndicators={[
          "Visible muscle wasting",
          "Pale conjunctiva",
          "Dry, flaky skin",
          "Brittle hair and nails",
          "Sunken eyes",
        ]}
        riskScore={78}
      />
    </div>
  );
}
