import { NutritionRecommendations } from "../nutrition-recommendations";

export default function NutritionRecommendationsExample() {
  const deficiencies = ["Protein", "Iron", "Vitamin B12", "Calcium"];
  
  const recommendations = [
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
      category: "diet" as const,
      text: "Include calcium-rich foods: dairy products, fortified plant milk, leafy greens (3-4 servings daily).",
    },
    {
      category: "caution" as const,
      text: "Monitor for signs of refeeding syndrome during nutritional rehabilitation.",
    },
    {
      category: "monitor" as const,
      text: "Weekly weight checks and monthly blood work to track hemoglobin and albumin levels.",
    },
  ];

  return (
    <div className="p-6 max-w-3xl">
      <NutritionRecommendations
        deficiencies={deficiencies}
        recommendations={recommendations}
      />
    </div>
  );
}
