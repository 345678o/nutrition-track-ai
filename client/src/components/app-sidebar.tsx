import { useAuth } from "@/contexts/auth-context";
import { useLocation } from "wouter";
import { Link } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Calculator,
  TrendingUp,
  AlertCircle,
  FileText,
  Settings,
  User,
  Activity,
  Heart,
  Calendar,
  Pill,
} from "lucide-react";

const doctorMenuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Patients",
    url: "/patients",
    icon: Users,
  },
  {
    title: "Risk Assessment",
    url: "/risk-assessment",
    icon: Calculator,
  },
  {
    title: "Analysis",
    url: "/analysis",
    icon: TrendingUp,
  },
  {
    title: "Alerts",
    url: "/alerts",
    icon: AlertCircle,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

const patientMenuItems = [
  {
    title: "Overview",
    url: "/portal",
    icon: User,
  },
  {
    title: "AI Analysis",
    url: "/portal/analysis",
    icon: TrendingUp,
  },
  {
    title: "Risk Assessment",
    url: "/portal/risk-assessment",
    icon: Calculator,
  },
  {
    title: "Health Metrics",
    url: "/portal#metrics",
    icon: Activity,
  },
  {
    title: "Medications",
    url: "/portal#medications",
    icon: Pill,
  },
  {
    title: "Appointments",
    url: "/portal#appointments",
    icon: Calendar,
  },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { userType } = useAuth();

  const menuItems = userType === "doctor" ? doctorMenuItems : patientMenuItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-sidebar-foreground">NutriGuard AI</h2>
            <p className="text-xs text-muted-foreground">Health Monitoring</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item: any) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase()}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
