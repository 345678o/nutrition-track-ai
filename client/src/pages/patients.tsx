import { useState } from "react";
import { PatientCard } from "@/components/patient-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import { useLocation } from "wouter";

export default function Patients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  //todo: remove mock functionality
  const patients = [
    {
      id: "1",
      name: "Sarah Johnson",
      age: 45,
      gender: "Female",
      riskScore: 72,
      status: "moderate" as const,
      lastAssessment: "2 days ago",
      bmi: 17.5,
      trend: "up" as const,
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 38,
      gender: "Male",
      riskScore: 85,
      status: "severe" as const,
      lastAssessment: "1 day ago",
      bmi: 16.2,
      trend: "up" as const,
    },
    {
      id: "3",
      name: "Emma Wilson",
      age: 52,
      gender: "Female",
      riskScore: 42,
      status: "mild" as const,
      lastAssessment: "3 days ago",
      bmi: 18.9,
      trend: "down" as const,
    },
    {
      id: "4",
      name: "James Smith",
      age: 29,
      gender: "Male",
      riskScore: 25,
      status: "normal" as const,
      lastAssessment: "1 week ago",
      bmi: 20.5,
      trend: "stable" as const,
    },
    {
      id: "5",
      name: "Lisa Anderson",
      age: 61,
      gender: "Female",
      riskScore: 68,
      status: "moderate" as const,
      lastAssessment: "3 days ago",
      bmi: 18.1,
      trend: "up" as const,
    },
    {
      id: "6",
      name: "David Martinez",
      age: 43,
      gender: "Male",
      riskScore: 55,
      status: "mild" as const,
      lastAssessment: "5 days ago",
      bmi: 19.2,
      trend: "down" as const,
    },
  ];

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-patients-title">
            Patients
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all patients
          </p>
        </div>
        <Button data-testid="button-add-patient">
          <Plus className="h-4 w-4 mr-2" />
          Add Patient
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search patients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            {...patient}
            onClick={() => setLocation(`/patient/${patient.id}`)}
          />
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No patients found</p>
        </div>
      )}
    </div>
  );
}
