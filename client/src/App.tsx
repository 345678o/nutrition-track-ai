import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthProvider, useAuth } from "@/contexts/auth-context";
import { useLocation } from "wouter";
import { useEffect } from "react";
import Dashboard from "@/pages/dashboard";
import Patients from "@/pages/patients";
import PatientDetail from "@/pages/patient-detail";
import PatientDashboard from "@/pages/patient-dashboard";
import PatientPortal from "@/pages/patient-portal";
import Login from "@/pages/login";
import Analysis from "@/pages/analysis";
import Alerts from "@/pages/alerts";
import Reports from "@/pages/reports";
import RiskAssessmentPage from "@/pages/risk-assessment";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

// Protected route component for doctor-only routes
function DoctorRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, userType } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated || userType !== "doctor") {
      setLocation("/login");
    }
  }, [isAuthenticated, userType, setLocation]);

  if (!isAuthenticated || userType !== "doctor") {
    return null;
  }

  return <Component />;
}

// Protected route component for patient-only routes
function PatientRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, userType } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated || userType !== "patient") {
      setLocation("/login");
    }
  }, [isAuthenticated, userType, setLocation]);

  if (!isAuthenticated || userType !== "patient") {
    return null;
  }

  return <Component />;
}

// Public route that redirects if already authenticated
function PublicRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated, userType } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      if (userType === "doctor") {
        setLocation("/");
      } else {
        setLocation("/portal");
      }
    }
  }, [isAuthenticated, userType, setLocation]);

  if (isAuthenticated) {
    return null;
  }

  return <Component />;
}

function Router() {
  const { isAuthenticated, userType } = useAuth();

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" component={() => <PublicRoute component={Login} />} />
      
      {/* Doctor-only routes */}
      <Route path="/" component={() => <DoctorRoute component={Dashboard} />} />
      <Route path="/patients" component={() => <DoctorRoute component={Patients} />} />
      <Route path="/patient/:id" component={() => <DoctorRoute component={PatientDetail} />} />
      <Route path="/analysis" component={() => <DoctorRoute component={Analysis} />} />
      <Route path="/alerts" component={() => <DoctorRoute component={Alerts} />} />
      <Route path="/reports" component={() => <DoctorRoute component={Reports} />} />
      <Route path="/risk-assessment" component={() => <DoctorRoute component={RiskAssessmentPage} />} />
      <Route path="/settings" component={() => <DoctorRoute component={Settings} />} />
      
      {/* Patient-only routes */}
      <Route path="/portal" component={() => <PatientRoute component={PatientDashboard} />} />
      <Route path="/portal/analysis" component={() => <PatientRoute component={Analysis} />} />
      <Route path="/portal/risk-assessment" component={() => <PatientRoute component={RiskAssessmentPage} />} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

// Logout button component
function LogoutButton() {
  const { logout, user } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    logout();
    setLocation("/login");
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleLogout}
      className="flex items-center gap-2"
    >
      <LogOut className="h-4 w-4" />
      Logout
    </Button>
  );
}

function AppContent() {
  const { isAuthenticated, userType } = useAuth();
  const [location, setLocation] = useLocation();
  const isLoginPage = location === "/login";

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated && !isLoginPage) {
      setLocation("/login");
    }
  }, [isAuthenticated, isLoginPage, setLocation]);

  // Don't show sidebar and header on login page
  if (isLoginPage || !isAuthenticated) {
    return <Router />;
  }

  // Only wrap with SidebarProvider for doctors
  if (userType === "doctor") {
    return (
      <SidebarProvider>
        <AppSidebar />
        <div className="flex min-h-screen w-full" style={{
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "3rem",
        } as React.CSSProperties}>
          <main className="flex-1 overflow-auto">
            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger />
              <div className="flex items-center gap-2 ml-auto">
                <ThemeToggle />
                <LogoutButton />
              </div>
            </header>
            <div className="p-4">
              <Router />
            </div>
          </main>
        </div>
      </SidebarProvider>
    );
  }

  // For patients, just return the router without sidebar
  return <Router />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <AuthProvider>
            <AppContent />
            <Toaster />
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
