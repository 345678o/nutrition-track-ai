import { RiskScoreDisplay } from "../risk-score-display";

export default function RiskScoreDisplayExample() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center">
        <RiskScoreDisplay score={25} size="sm" />
        <RiskScoreDisplay score={65} size="md" />
        <RiskScoreDisplay score={85} size="lg" />
      </div>
    </div>
  );
}
