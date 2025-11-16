import { type Patient, type InsertPatient, type HealthRecord, type InsertHealthRecord, type Assessment, type InsertAssessment } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getPatient(id: string): Promise<Patient | undefined>;
  getAllPatients(): Promise<Patient[]>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient | undefined>;
  
  getHealthRecords(patientId: string): Promise<HealthRecord[]>;
  createHealthRecord(record: InsertHealthRecord): Promise<HealthRecord>;
  
  getAssessments(): Promise<Assessment[]>;
  getAssessmentsByPatientId(patientId: string): Promise<Assessment[]>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
}

export class MemStorage implements IStorage {
  private patients: Map<string, Patient>;
  private healthRecords: Map<string, HealthRecord>;
  public assessments: Map<string, Assessment>;

  constructor() {
    this.patients = new Map();
    this.healthRecords = new Map();
    this.assessments = new Map();
    
    // Seed with sample data
    this.seedSampleData();
  }

  private async seedSampleData() {
    const samplePatients: InsertPatient[] = [
      {
        name: "Sarah Johnson",
        age: 45,
        gender: "Female",
        weight: "52.50",
        height: "165.00",
        bmi: "19.30",
        riskScore: 72,
        status: "moderate",
        lastAssessment: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        name: "Michael Chen",
        age: 38,
        gender: "Male",
        weight: "58.00",
        height: "175.00",
        bmi: "18.90",
        riskScore: 85,
        status: "severe",
        lastAssessment: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
      {
        name: "Emma Wilson",
        age: 52,
        gender: "Female",
        weight: "65.00",
        height: "160.00",
        bmi: "25.40",
        riskScore: 42,
        status: "mild",
        lastAssessment: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
      {
        name: "James Smith",
        age: 29,
        gender: "Male",
        weight: "75.00",
        height: "180.00",
        bmi: "23.10",
        riskScore: 25,
        status: "normal",
        lastAssessment: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      },
      {
        name: "Lisa Anderson",
        age: 61,
        gender: "Female",
        weight: "55.00",
        height: "162.00",
        bmi: "20.90",
        riskScore: 68,
        status: "moderate",
        lastAssessment: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
      {
        name: "David Martinez",
        age: 43,
        gender: "Male",
        weight: "70.00",
        height: "172.00",
        bmi: "23.70",
        riskScore: 55,
        status: "mild",
        lastAssessment: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      },
    ];

    // Add sample patients
    for (const patientData of samplePatients) {
      const patient: Patient = {
        name: patientData.name,
        age: patientData.age,
        gender: patientData.gender,
        weight: patientData.weight ?? null,
        height: patientData.height ?? null,
        bmi: patientData.bmi ?? null,
        riskScore: patientData.riskScore ?? null,
        status: patientData.status ?? "normal",
        lastAssessment: patientData.lastAssessment ?? null,
        imageUrl: patientData.imageUrl ?? null,
        id: randomUUID(),
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random time in last 30 days
      };
      this.patients.set(patient.id, patient);
    }

    // Add some sample health records with weekly data
    const patientIds = Array.from(this.patients.keys());
    const sampleHealthRecords: InsertHealthRecord[] = [];
    
    // Generate weekly health records for each patient
    patientIds.forEach((patientId, patientIndex) => {
      const baseWeight = samplePatients[patientIndex].weight ? parseFloat(samplePatients[patientIndex].weight) : 70;
      const baseHemoglobin = 12 + Math.random() * 3; // 12-15
      const baseAlbumin = 3.5 + Math.random() * 1; // 3.5-4.5
      
      // Create 6 weeks of data for each patient
      for (let week = 0; week < 6; week++) {
        const weightChange = (Math.random() - 0.7) * 2; // Slight weight loss trend
        const currentWeight = baseWeight + (weightChange * week);
        const currentHemoglobin = baseHemoglobin - (week * 0.1); // Slight decline
        const currentAlbumin = baseAlbumin - (week * 0.05); // Slight decline
        
        sampleHealthRecords.push({
          patientId,
          weight: currentWeight.toFixed(2),
          hemoglobin: currentHemoglobin.toFixed(2),
          albumin: currentAlbumin.toFixed(2),
          symptoms: week > 2 ? ["fatigue", "loss of appetite"] : week > 4 ? ["weight loss", "weakness", "edema"] : [],
          dietaryIntake: week < 2 ? "Normal intake" : week < 4 ? "Reduced intake, skipping meals" : "Very poor intake, nutritional supplements needed",
          analysisResults: {
            malnutritionType: week < 2 ? "normal" : week < 4 ? "moderate" : "severe protein-energy",
            severity: week < 2 ? "normal" : week < 4 ? "moderate" : "severe",
            confidence: 0.7 + (week * 0.05),
            deficiencies: week < 2 ? [] : week < 4 ? ["protein", "iron"] : ["protein", "vitamins", "minerals"],
            recommendations: week < 2 ? ["maintain current diet"] : week < 4 ? ["increase protein intake", "iron supplements"] : ["immediate nutritional support", "vitamin supplements"],
            physicalIndicators: week < 2 ? [] : week < 4 ? ["mild muscle wasting", "reduced energy"] : ["significant muscle wasting", "edema", "fatigue"]
          }
        });
      }
    });

    for (const recordData of sampleHealthRecords) {
      const record: HealthRecord = {
        patientId: recordData.patientId,
        weight: recordData.weight ?? null,
        hemoglobin: recordData.hemoglobin ?? null,
        albumin: recordData.albumin ?? null,
        symptoms: recordData.symptoms ?? null,
        dietaryIntake: recordData.dietaryIntake ?? null,
        analysisResults: recordData.analysisResults ?? null,
        id: randomUUID(),
        recordDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random time in last 7 days
      };
      this.healthRecords.set(record.id, record);
    }
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async getAllPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values());
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const id = randomUUID();
    const patient: Patient = {
      name: insertPatient.name,
      age: insertPatient.age,
      gender: insertPatient.gender,
      weight: insertPatient.weight ?? null,
      height: insertPatient.height ?? null,
      bmi: insertPatient.bmi ?? null,
      riskScore: insertPatient.riskScore ?? null,
      status: insertPatient.status ?? "normal",
      lastAssessment: insertPatient.lastAssessment ?? null,
      imageUrl: insertPatient.imageUrl ?? null,
      id,
      createdAt: new Date(),
    };
    this.patients.set(id, patient);
    return patient;
  }

  async updatePatient(id: string, updates: Partial<InsertPatient>): Promise<Patient | undefined> {
    const patient = this.patients.get(id);
    if (!patient) return undefined;
    
    const updated = { ...patient, ...updates };
    this.patients.set(id, updated);
    return updated;
  }

  async getHealthRecords(patientId: string): Promise<HealthRecord[]> {
    return Array.from(this.healthRecords.values()).filter(
      (record) => record.patientId === patientId
    );
  }

  async createHealthRecord(insertRecord: InsertHealthRecord): Promise<HealthRecord> {
    const id = randomUUID();
    const record: HealthRecord = {
      patientId: insertRecord.patientId,
      recordDate: insertRecord.recordDate ?? null,
      weight: insertRecord.weight ?? null,
      hemoglobin: insertRecord.hemoglobin ?? null,
      albumin: insertRecord.albumin ?? null,
      symptoms: insertRecord.symptoms ?? null,
      dietaryIntake: insertRecord.dietaryIntake ?? null,
      analysisResults: insertRecord.analysisResults ?? null,
      id,
    };
    this.healthRecords.set(id, record);
    return record;
  }

  async getAssessments(): Promise<Assessment[]> {
    return Array.from(this.assessments.values());
  }

  async getAssessmentsByPatientId(patientId: string): Promise<Assessment[]> {
    return Array.from(this.assessments.values()).filter(
      (assessment) => assessment.patientId === patientId
    );
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const id = randomUUID();
    const assessment: Assessment = {
      id,
      patientId: insertAssessment.patientId,
      date: insertAssessment.date ?? new Date(),
      weight: insertAssessment.weight ?? null,
      height: insertAssessment.height ?? null,
      age: insertAssessment.age,
      gender: insertAssessment.gender,
      recentWeightLoss: insertAssessment.recentWeightLoss ?? null,
      appetiteLoss: insertAssessment.appetiteLoss ?? null,
      mobility: insertAssessment.mobility ?? null,
      stress: insertAssessment.stress ?? null,
      neuropsychological: insertAssessment.neuropsychological ?? null,
      acuteIllness: insertAssessment.acuteIllness ?? null,
      bmi: insertAssessment.bmi ?? null,
      riskScore: insertAssessment.riskScore ?? 0,
      riskCategory: insertAssessment.riskCategory,
      recommendations: insertAssessment.recommendations ?? null,
    };
    this.assessments.set(id, assessment);
    return assessment;
  }
}

export const storage = new MemStorage();
