import { type Patient, type InsertPatient, type HealthRecord, type InsertHealthRecord } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getPatient(id: string): Promise<Patient | undefined>;
  getAllPatients(): Promise<Patient[]>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient | undefined>;
  
  getHealthRecords(patientId: string): Promise<HealthRecord[]>;
  createHealthRecord(record: InsertHealthRecord): Promise<HealthRecord>;
}

export class MemStorage implements IStorage {
  private patients: Map<string, Patient>;
  private healthRecords: Map<string, HealthRecord>;

  constructor() {
    this.patients = new Map();
    this.healthRecords = new Map();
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
}

export const storage = new MemStorage();
