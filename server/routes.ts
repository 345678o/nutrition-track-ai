import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPatientSchema, insertHealthRecordSchema } from "@shared/schema";
import { randomUUID } from "crypto";
import { analyzeImageForMalnutrition, analyzeHealthDataForMalnutrition, combineAnalysisResults } from "./analysis-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/patient-login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Mock patient authentication
      if (email === "john.doe@example.com" && password === "patient123") {
        // Get the first patient as the logged-in patient
        const patients = await storage.getAllPatients();
        const patient = patients[0];
        
        if (!patient) {
          return res.status(404).json({ message: "Patient not found" });
        }

        const token = randomUUID();
        res.json({
          patient: {
            id: patient.id,
            name: patient.name,
            email: email,
            type: "patient"
          },
          token
        });
      } else {
        res.status(401).json({ message: "Invalid credentials" });
      }
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post("/api/auth/doctor-login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Mock doctor authentication
      if (email === "dr.smith@example.com" && password === "doctor123") {
        const token = randomUUID();
        res.json({
          doctor: {
            id: randomUUID(),
            name: "Dr. Smith",
            email: email,
            type: "doctor"
          },
          token
        });
      } else {
        res.status(401).json({ message: "Invalid credentials" });
      }
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });
  // Patient routes
  app.get("/api/patients", async (req, res) => {
    try {
      const patients = await storage.getAllPatients();
      res.json(patients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patients" });
    }
  });

  app.get("/api/patients/:id", async (req, res) => {
    try {
      const patient = await storage.getPatient(req.params.id);
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }
      res.json(patient);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patient" });
    }
  });

  app.post("/api/patients", async (req, res) => {
    try {
      console.log("Creating patient with data:", req.body);
      const patientData = insertPatientSchema.parse(req.body);
      console.log("Parsed patient data:", patientData);
      const patient = await storage.createPatient(patientData);
      console.log("Created patient:", patient);
      res.status(201).json(patient);
    } catch (error) {
      console.error("Error creating patient:", error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid patient data", details: error });
      }
      res.status(400).json({ message: "Failed to create patient", error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.put("/api/patients/:id", async (req, res) => {
    try {
      const patientData = insertPatientSchema.partial().parse(req.body);
      const patient = await storage.updatePatient(req.params.id, patientData);
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }
      res.json(patient);
    } catch (error) {
      res.status(400).json({ message: "Failed to update patient" });
    }
  });

  // Health records routes
  app.get("/api/patients/:id/health-records", async (req, res) => {
    try {
      const records = await storage.getHealthRecords(req.params.id);
      res.json(records);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch health records" });
    }
  });

  app.post("/api/patients/:id/health-records", async (req, res) => {
    try {
      const recordData = insertHealthRecordSchema.parse({
        ...req.body,
        patientId: req.params.id,
      });
      const record = await storage.createHealthRecord(recordData);
      res.status(201).json(record);
    } catch (error) {
      res.status(400).json({ message: "Failed to create health record" });
    }
  });

  // AI Analysis endpoints
  app.post("/api/analyze/image", async (req, res) => {
    try {
      const { imageData, patientId } = req.body;
      
      // Enhanced image analysis algorithm
      const analysisResult = analyzeImageForMalnutrition(imageData, patientId);
      
      res.json(analysisResult);
    } catch (error) {
      console.error("Image analysis error:", error);
      res.status(500).json({ message: "Failed to analyze image" });
    }
  });

  app.post("/api/analyze/health-data", async (req, res) => {
    try {
      const { healthData, patientId } = req.body;
      
      // Enhanced health data analysis
      const analysisResult = analyzeHealthDataForMalnutrition(healthData, patientId);
      
      res.json(analysisResult);
    } catch (error) {
      console.error("Health data analysis error:", error);
      res.status(500).json({ message: "Failed to analyze health data" });
    }
  });

  app.post("/api/analyze/comprehensive", async (req, res) => {
    try {
      const { imageData, healthData, patientId } = req.body;
      
      // Comprehensive analysis combining image and health data
      const imageAnalysis = analyzeImageForMalnutrition(imageData, patientId);
      const healthAnalysis = analyzeHealthDataForMalnutrition(healthData, patientId);
      
      // Weighted combination of both analyses
      const comprehensiveResult = combineAnalysisResults(imageAnalysis, healthAnalysis);
      
      res.json(comprehensiveResult);
    } catch (error) {
      console.error("Comprehensive analysis error:", error);
      res.status(500).json({ message: "Failed to perform comprehensive analysis" });
    }
  });

  // Assessment endpoints
app.get("/api/assessments", async (req, res) => {
  try {
    const assessments = Array.from(storage.assessments.values());
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch assessments" });
  }
});

app.post("/api/assessments", async (req, res) => {
  try {
    const assessment = await storage.createAssessment(req.body);
    res.status(201).json(assessment);
  } catch (error) {
    res.status(400).json({ message: "Failed to create assessment" });
  }
});

app.get("/api/assessments/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;
    const assessments = Array.from(storage.assessments.values())
      .filter(assessment => assessment.patientId === patientId);
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch patient assessments" });
  }
});

const httpServer = createServer(app);

  return httpServer;
}
