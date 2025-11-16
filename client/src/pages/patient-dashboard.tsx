import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  User, Calendar, TrendingUp, AlertTriangle, LogOut, Bell, Settings,
  Activity, Heart, Droplet, Weight, Pill, Clock, BookOpen, Phone,
  ChevronRight, Plus, Edit2, Check, X, Star, Info, Camera, FileText
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useLocation } from "wouter";
import type { Patient, HealthRecord } from "@shared/schema";
import Analysis from "@/pages/analysis";
import { RiskAssessment } from "@/components/risk-assessment";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
  taken: boolean;
}

interface MealLog {
  id: string;
  type: "breakfast" | "lunch" | "dinner" | "snack";
  food: string;
  calories: number;
  time: string;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  type: string;
  doctor: string;
  status: "upcoming" | "completed" | "cancelled";
}

export default function PatientDashboard() {
  const { user, logout } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [, setLocation] = useLocation();

  // Mock data for enhanced features
  const [medications, setMedications] = useState<Medication[]>([
    { id: "1", name: "Vitamin D", dosage: "1000 IU", frequency: "Daily", time: "08:00 AM", taken: true },
    { id: "2", name: "Iron Supplement", dosage: "325 mg", frequency: "Twice daily", time: "09:00 AM", taken: false },
    { id: "3", name: "Calcium", dosage: "500 mg", frequency: "Daily", time: "08:00 PM", taken: false },
  ]);

  const [mealLogs, setMealLogs] = useState<MealLog[]>([
    { id: "1", type: "breakfast", food: "Oatmeal with berries", calories: 320, time: "08:30 AM" },
    { id: "2", type: "lunch", food: "Grilled chicken salad", calories: 450, time: "01:00 PM" },
    { id: "3", type: "snack", food: "Apple with almond butter", calories: 180, time: "03:30 PM" },
  ]);

  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: "1", date: "2024-11-20", time: "10:00 AM", type: "Follow-up", doctor: "Dr. Smith", status: "upcoming" },
    { id: "2", date: "2024-11-15", time: "02:00 PM", type: "Consultation", doctor: "Dr. Johnson", status: "completed" },
  ]);

  const [newMeal, setNewMeal] = useState({ type: "", food: "", calories: "" });
  const [showAddMeal, setShowAddMeal] = useState(false);

  useEffect(() => {
    const fetchPatientData = async () => {
      if (!user) return;
      
      try {
        const patientsResponse = await fetch("/api/patients");
        if (patientsResponse.ok) {
          const patients = await patientsResponse.json();
          const matchedPatient = patients.find((p: Patient) => 
            p.name.toLowerCase().includes(user.name.toLowerCase().split(' ')[0])
          );
          
          if (matchedPatient) {
            setPatient(matchedPatient);

            const recordsResponse = await fetch(`/api/patients/${matchedPatient.id}/health-records`);
            if (recordsResponse.ok) {
              const recordsData = await recordsResponse.json();
              setHealthRecords(recordsData);
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch patient data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatientData();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "bg-green-100 text-green-800";
      case "mild": return "bg-yellow-100 text-yellow-800";
      case "moderate": return "bg-orange-100 text-orange-800";
      case "severe": return "bg-red-100 text-red-800";
      case "critical": return "bg-red-200 text-red-900";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getLatestRecord = () => {
    if (healthRecords.length === 0) return null;
    return healthRecords.sort((a, b) => 
      new Date(b.recordDate || 0).getTime() - new Date(a.recordDate || 0).getTime()
    )[0];
  };

  const latestRecord = getLatestRecord();

  const handleMedicationToggle = (id: string) => {
    setMedications(prev => prev.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ));
  };

  const handleAddMeal = () => {
    if (newMeal.type && newMeal.food && newMeal.calories) {
      const meal: MealLog = {
        id: Date.now().toString(),
        type: newMeal.type as any,
        food: newMeal.food,
        calories: parseInt(newMeal.calories),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMealLogs(prev => [...prev, meal]);
      setNewMeal({ type: "", food: "", calories: "" });
      setShowAddMeal(false);
    }
  };

  const handleLogout = () => {
    logout();
    setLocation("/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading your health data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Patient data not found</p>
            <Button onClick={handleLogout} className="mt-4">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const todayCalories = mealLogs.reduce((sum, meal) => sum + meal.calories, 0);
  const medicationsTaken = medications.filter(m => m.taken).length;
  const medicationProgress = (medicationsTaken / medications.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">Patient Portal</h1>
              <Badge variant="outline">Patient View</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{user?.name}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Welcome Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">
                    {patient.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Welcome back, {patient.name}!</h2>
                  <p className="text-gray-600">Here's your health overview</p>
                </div>
              </div>
              <Badge className={getStatusColor(patient.status)}>
                {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="risk-assessment">Risk Assessment</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-600">Age</p>
                      <p className="text-lg font-semibold">{patient.age}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-600">BMI</p>
                      <p className="text-lg font-semibold">{patient.bmi ? parseFloat(patient.bmi).toFixed(1) : 'N/A'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-orange-500" />
                    <div>
                      <p className="text-sm text-gray-600">Risk Score</p>
                      <p className="text-lg font-semibold">{patient.riskScore || 0}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-600">Last Visit</p>
                      <p className="text-sm font-semibold">
                        {patient.lastAssessment 
                          ? new Date(patient.lastAssessment).toLocaleDateString()
                          : 'No visits'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Progress */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="h-5 w-5" />
                    Today's Medications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{medicationsTaken}/{medications.length} taken</span>
                    </div>
                    <Progress value={medicationProgress} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Today's Calories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Calories</span>
                      <span>{todayCalories} / 2000 kcal</span>
                    </div>
                    <Progress value={(todayCalories / 2000) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Assessment */}
            {latestRecord?.analysisResults && (
              <Card>
                <CardHeader>
                  <CardTitle>Latest Assessment Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Nutrition Status</p>
                    <Badge className={
                      (latestRecord.analysisResults as any).severity === 'normal' ? 'bg-green-100 text-green-800' :
                      (latestRecord.analysisResults as any).severity === 'mild' ? 'bg-yellow-100 text-yellow-800' :
                      (latestRecord.analysisResults as any).severity === 'moderate' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {(latestRecord.analysisResults as any).severity.charAt(0).toUpperCase() + 
                       (latestRecord.analysisResults as any).severity.slice(1)}
                    </Badge>
                  </div>
                  
                  {latestRecord.symptoms && latestRecord.symptoms.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Reported Symptoms</p>
                      <div className="flex flex-wrap gap-2">
                        {latestRecord.symptoms.map((symptom: string, index: number) => (
                          <Badge key={index} variant="outline">{symptom}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics" className="space-y-6">
            {latestRecord && (
              <Card>
                <CardHeader>
                  <CardTitle>Latest Health Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Weight className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Weight</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {latestRecord.weight ? parseFloat(latestRecord.weight).toFixed(1) : 'N/A'} kg
                      </p>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <Droplet className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Hemoglobin</p>
                      <p className="text-2xl font-bold text-red-600">
                        {latestRecord.hemoglobin ? parseFloat(latestRecord.hemoglobin).toFixed(1) : 'N/A'} g/dL
                      </p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Heart className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Albumin</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {latestRecord.albumin ? parseFloat(latestRecord.albumin).toFixed(1) : 'N/A'} g/dL
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Health Records Timeline */}
            {healthRecords.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Health Records Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {healthRecords
                      .sort((a, b) => new Date(b.recordDate || 0).getTime() - new Date(a.recordDate || 0).getTime())
                      .slice(0, 10)
                      .map((record, index) => (
                        <div key={record.id} className="flex items-start space-x-3 pb-3 border-b last:border-0">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              {record.recordDate ? new Date(record.recordDate).toLocaleDateString() : 'Unknown date'}
                            </p>
                            <p className="text-sm text-gray-600">
                              Weight: {record.weight ? parseFloat(record.weight).toFixed(1) : 'N/A'} kg
                              {record.hemoglobin && ` | Hemoglobin: ${parseFloat(record.hemoglobin).toFixed(1)} g/dL`}
                              {record.albumin && ` | Albumin: ${parseFloat(record.albumin).toFixed(1)} g/dL`}
                            </p>
                            {record.dietaryIntake && (
                              <p className="text-sm text-gray-500 mt-1">Diet: {record.dietaryIntake}</p>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Analysis />
          </TabsContent>

          {/* Risk Assessment Tab */}
          <TabsContent value="risk-assessment" className="space-y-6">
            <RiskAssessment 
              patient={patient}
              onSaveAssessment={(assessment) => {
                console.log("Risk assessment saved:", assessment);
                // You can add API call here to save assessment
              }}
            />
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Pill className="h-5 w-5" />
                    Your Medications
                  </span>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Medication
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medications.map((medication) => (
                    <div key={medication.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-4 h-4 rounded-full ${medication.taken ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                        <div>
                          <p className="font-medium">{medication.name}</p>
                          <p className="text-sm text-gray-600">{medication.dosage} - {medication.frequency}</p>
                          <p className="text-sm text-gray-500">{medication.time}</p>
                        </div>
                      </div>
                      <Button
                        variant={medication.taken ? "outline" : "default"}
                        size="sm"
                        onClick={() => handleMedicationToggle(medication.id)}
                      >
                        {medication.taken ? (
                          <>
                            <Check className="h-4 w-4 mr-2" />
                            Taken
                          </>
                        ) : (
                          <>
                            <Clock className="h-4 w-4 mr-2" />
                            Mark as Taken
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Nutrition Tab */}
          <TabsContent value="nutrition" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Today's Meals
                  </span>
                  <Button size="sm" onClick={() => setShowAddMeal(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Meal
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {showAddMeal && (
                  <div className="mb-4 p-4 border rounded-lg bg-gray-50">
                    <div className="grid gap-4 md:grid-cols-4">
                      <Select value={newMeal.type} onValueChange={(value) => setNewMeal({...newMeal, type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Meal type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="breakfast">Breakfast</SelectItem>
                          <SelectItem value="lunch">Lunch</SelectItem>
                          <SelectItem value="dinner">Dinner</SelectItem>
                          <SelectItem value="snack">Snack</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Food description"
                        value={newMeal.food}
                        onChange={(e) => setNewMeal({...newMeal, food: e.target.value})}
                      />
                      <Input
                        type="number"
                        placeholder="Calories"
                        value={newMeal.calories}
                        onChange={(e) => setNewMeal({...newMeal, calories: e.target.value})}
                      />
                      <div className="flex gap-2">
                        <Button onClick={handleAddMeal}>Add</Button>
                        <Button variant="outline" onClick={() => setShowAddMeal(false)}>Cancel</Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {mealLogs.map((meal) => (
                    <div key={meal.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                        <div>
                          <p className="font-medium capitalize">{meal.type}</p>
                          <p className="text-sm text-gray-600">{meal.food}</p>
                          <p className="text-sm text-gray-500">{meal.time} • {meal.calories} kcal</p>
                        </div>
                      </div>
                      <Badge variant="outline">{meal.calories} kcal</Badge>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">Today's Total</p>
                      <p className="text-sm text-gray-600">Recommended: 2000 kcal</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">{todayCalories}</p>
                      <p className="text-sm text-gray-600">kcal consumed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Your Appointments
                  </span>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Appointment
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-4 h-4 rounded-full ${
                          appointment.status === 'completed' ? 'bg-green-500' :
                          appointment.status === 'cancelled' ? 'bg-red-500' :
                          'bg-blue-500'
                        }`}></div>
                        <div>
                          <p className="font-medium">{appointment.type}</p>
                          <p className="text-sm text-gray-600">Dr. {appointment.doctor}</p>
                          <p className="text-sm text-gray-500">{appointment.date} at {appointment.time}</p>
                        </div>
                      </div>
                      <Badge className={
                        appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <p className="font-medium text-red-800">Emergency Services</p>
                    <p className="text-2xl font-bold text-red-600">911</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="font-medium text-blue-800">Doctor's Office</p>
                    <p className="text-lg font-semibold text-blue-600">(555) 123-4567</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
