import { PatientCard } from "../patient-card";

export default function PatientCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <PatientCard
        id="1"
        name="Sarah Johnson"
        age={45}
        gender="Female"
        riskScore={72}
        status="moderate"
        lastAssessment="2 days ago"
        bmi={17.5}
        trend="up"
        onClick={() => console.log("Patient card clicked")}
      />
    </div>
  );
}
