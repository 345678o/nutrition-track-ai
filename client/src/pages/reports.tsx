import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Download, 
  TrendingUp, 
  TrendingDown,
  Users,
  Activity,
  AlertTriangle,
  Calendar
} from "lucide-react";

export default function Reports() {
  const [timeRange, setTimeRange] = useState("30");
  const [isExporting, setIsExporting] = useState(false);

  const handleExportReport = async () => {
    setIsExporting(true);
    try {
      // Fetch patient data for the report
      const response = await fetch("/api/patients");
      const patients = await response.json();
      
      // Create CSV content
      const headers = ["Name", "Age", "Gender", "Weight", "Height", "BMI", "Risk Score", "Status", "Last Assessment"];
      const csvContent = [
        headers.join(","),
        ...patients.map((patient: any) => [
          patient.name,
          patient.age,
          patient.gender,
          patient.weight || "N/A",
          patient.height || "N/A", 
          patient.bmi || "N/A",
          patient.riskScore || "N/A",
          patient.status,
          patient.lastAssessment ? new Date(patient.lastAssessment).toLocaleDateString() : "N/A"
        ].join(","))
      ].join("\n");
      
      // Create and download CSV file
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `patient-report-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error("Error exporting report:", error);
      alert("Failed to export report");
    } finally {
      setIsExporting(false);
    }
  };

  const summaryStats = [
    {
      title: "Total Assessments",
      value: "1,247",
      change: "+12.5%",
      trend: "up" as const,
      icon: Activity,
    },
    {
      title: "At-Risk Patients",
      value: "89",
      change: "-8.3%",
      trend: "down" as const,
      icon: AlertTriangle,
    },
    {
      title: "Active Interventions",
      value: "156",
      change: "+5.2%",
      trend: "up" as const,
      icon: Users,
    },
    {
      title: "Recovery Rate",
      value: "74%",
      change: "+3.1%",
      trend: "up" as const,
      icon: TrendingUp,
    },
  ];

  const malnutritionStats = [
    { category: "Protein-Energy Malnutrition", count: 45, percentage: 34 },
    { category: "Vitamin D Deficiency", count: 38, percentage: 29 },
    { category: "Iron Deficiency Anemia", count: 32, percentage: 24 },
    { category: "Calcium Deficiency", count: 17, percentage: 13 },
  ];

  const ageDistribution = [
    { range: "0-18 years", count: 23, percentage: 18 },
    { range: "19-35 years", count: 31, percentage: 24 },
    { range: "36-50 years", count: 42, percentage: 32 },
    { range: "51-65 years", count: 28, percentage: 21 },
    { range: "65+ years", count: 8, percentage: 6 },
  ];

  const riskCategories = [
    { level: "Critical", count: 12, color: "bg-red-500" },
    { level: "Severe", count: 28, color: "bg-red-400" },
    { level: "Moderate", count: 49, color: "bg-amber-500" },
    { level: "Mild", count: 43, color: "bg-yellow-500" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-2">
            Comprehensive insights and statistical analysis
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]" data-testid="select-time-range">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            data-testid="button-export-report"
            onClick={handleExportReport}
            disabled={isExporting}
          >
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? "Exporting..." : "Export Report"}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {summaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs mt-1">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                  )}
                  <span className="text-green-500">{stat.change}</span>
                  <span className="text-muted-foreground ml-1">from last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="malnutrition" data-testid="tab-malnutrition">Malnutrition Types</TabsTrigger>
          <TabsTrigger value="demographics" data-testid="tab-demographics">Demographics</TabsTrigger>
          <TabsTrigger value="trends" data-testid="tab-trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>Current patient risk levels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {riskCategories.map((category) => (
                  <div key={category.level} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>{category.level}</span>
                      <span className="font-medium">{category.count} patients</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`${category.color} h-2 rounded-full`}
                        style={{ width: `${(category.count / 132) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assessment Status</CardTitle>
                <CardDescription>Completion and follow-up metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Assessments Completed</span>
                  <Badge variant="secondary">94%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Follow-ups Due</span>
                  <Badge variant="secondary">23</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Pending Reviews</span>
                  <Badge variant="secondary">8</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Interventions Active</span>
                  <Badge variant="secondary">156</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="malnutrition" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Malnutrition Type Distribution</CardTitle>
              <CardDescription>
                Breakdown of detected malnutrition conditions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {malnutritionStats.map((stat) => (
                <div key={stat.category} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{stat.category}</span>
                    <span className="font-medium">
                      {stat.count} cases ({stat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Age Distribution</CardTitle>
              <CardDescription>Patient demographics by age group</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {ageDistribution.map((demo) => (
                <div key={demo.range} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{demo.range}</span>
                    <span className="font-medium">
                      {demo.count} patients ({demo.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${demo.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Trend Analysis</CardTitle>
              <CardDescription>Key performance trends over time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Detection Rate</div>
                  <div className="text-2xl font-bold">+18.5%</div>
                  <p className="text-xs text-muted-foreground">
                    Improvement in early malnutrition detection
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Intervention Success</div>
                  <div className="text-2xl font-bold">74.2%</div>
                  <p className="text-xs text-muted-foreground">
                    Patients showing improvement after intervention
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Average Response Time</div>
                  <div className="text-2xl font-bold">2.3 days</div>
                  <p className="text-xs text-muted-foreground">
                    Time from detection to intervention
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Readmission Rate</div>
                  <div className="text-2xl font-bold">-12.4%</div>
                  <p className="text-xs text-muted-foreground">
                    Reduction in patient readmissions
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
