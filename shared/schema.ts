import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const patients = pgTable("patients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  weight: decimal("weight", { precision: 5, scale: 2 }),
  height: decimal("height", { precision: 5, scale: 2 }),
  bmi: decimal("bmi", { precision: 4, scale: 2 }),
  riskScore: integer("risk_score").default(0),
  status: text("status").notNull().default("normal"),
  lastAssessment: timestamp("last_assessment").defaultNow(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const healthRecords = pgTable("health_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  patientId: varchar("patient_id").notNull(),
  recordDate: timestamp("record_date").defaultNow(),
  weight: decimal("weight", { precision: 5, scale: 2 }),
  hemoglobin: decimal("hemoglobin", { precision: 4, scale: 2 }),
  albumin: decimal("albumin", { precision: 4, scale: 2 }),
  symptoms: text("symptoms").array(),
  dietaryIntake: text("dietary_intake"),
  analysisResults: jsonb("analysis_results"),
});

export const insertPatientSchema = createInsertSchema(patients).omit({
  id: true,
  createdAt: true,
});

export const insertHealthRecordSchema = createInsertSchema(healthRecords).omit({
  id: true,
});

export type InsertPatient = z.infer<typeof insertPatientSchema>;
export type Patient = typeof patients.$inferSelect;
export type InsertHealthRecord = z.infer<typeof insertHealthRecordSchema>;
export type HealthRecord = typeof healthRecords.$inferSelect;

export type AnalysisResult = {
  malnutritionType: string;
  severity: "normal" | "mild" | "moderate" | "severe" | "critical";
  confidence: number;
  deficiencies: string[];
  recommendations: string[];
  physicalIndicators: string[];
};
