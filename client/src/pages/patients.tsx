import { useState, useEffect } from "react";
import { PatientCard } from "@/components/patient-card";
import { AddPatientDialog } from "@/components/add-patient-dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useLocation } from "wouter";
import type { Patient } from "@shared/schema";

export default function Patients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  const fetchPatients = async () => {
    try {
      const response = await fetch("/api/patients");
      if (response.ok) {
        const data = await response.json();
        setPatients(data);
      }
    } catch (error) {
      console.error("Failed to fetch patients:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const transformedPatients = filteredPatients.map((patient) => ({
    id: patient.id,
    name: patient.name,
    age: patient.age,
    gender: patient.gender,
    riskScore: patient.riskScore || 0,
    status: (patient.status as any) || "normal",
    lastAssessment: patient.lastAssessment 
      ? `${Math.floor((Date.now() - new Date(patient.lastAssessment).getTime()) / (1000 * 60 * 60 * 24))} days ago`
      : "Never",
    bmi: patient.bmi ? parseFloat(patient.bmi.toString()) : 0,
    trend: "stable" as const,
  }));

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
        <AddPatientDialog onPatientAdded={fetchPatients} />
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

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading patients...</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {transformedPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              {...patient}
              onClick={() => setLocation(`/patient/${patient.id}`)}
            />
          ))}
        </div>
      )}

      {!isLoading && transformedPatients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {searchQuery ? "No patients found" : "No patients registered yet"}
          </p>
        </div>
      )}
    </div>
  );
}
