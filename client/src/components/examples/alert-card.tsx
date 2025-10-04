import { AlertCard } from "../alert-card";

export default function AlertCardExample() {
  return (
    <div className="p-6 max-w-2xl space-y-4">
      <AlertCard
        id="1"
        patientName="John Smith"
        severity="critical"
        message="Severe protein-energy malnutrition detected. BMI dropped to 15.2. Immediate intervention required."
        timestamp="5 minutes ago"
        onDismiss={() => console.log("Alert dismissed")}
        onView={() => console.log("View patient clicked")}
      />
      <AlertCard
        id="2"
        patientName="Maria Garcia"
        severity="warning"
        message="Risk score increased to 68. Monitor weight and nutritional intake closely."
        timestamp="2 hours ago"
        onView={() => console.log("View patient clicked")}
      />
    </div>
  );
}
