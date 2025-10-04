import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  User, 
  Shield, 
  Database,
  Save
} from "lucide-react";

export default function Settings() {
  const { toast } = useToast();
  
  const [profile, setProfile] = useState({
    name: "Dr. Sarah Anderson",
    email: "s.anderson@hospital.com",
    role: "Senior Nutritionist",
    organization: "City General Hospital",
  });

  const [notifications, setNotifications] = useState({
    criticalAlerts: true,
    warningAlerts: true,
    infoAlerts: false,
    emailNotifications: true,
    smsNotifications: false,
  });

  const [preferences, setPreferences] = useState({
    autoRefresh: true,
    refreshInterval: "30",
    defaultView: "dashboard",
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Profile Updated",
      description: "Your profile settings have been saved successfully.",
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: "Notification Settings Updated",
      description: "Your notification preferences have been saved.",
    });
  };

  const handleSavePreferences = () => {
    toast({
      title: "Preferences Updated",
      description: "Your application preferences have been saved.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account and application preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <CardTitle>Profile Information</CardTitle>
          </div>
          <CardDescription>
            Update your personal and professional details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  data-testid="input-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input
                  id="role"
                  value={profile.role}
                  onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                  data-testid="input-role"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="organization">Organization</Label>
                <Input
                  id="organization"
                  value={profile.organization}
                  onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                  data-testid="input-organization"
                />
              </div>
            </div>
            <Button type="submit" data-testid="button-save-profile">
              <Save className="h-4 w-4 mr-2" />
              Save Profile
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <CardTitle>Notification Settings</CardTitle>
          </div>
          <CardDescription>
            Configure how you receive alerts and notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="critical-alerts">Critical Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications for critical patient conditions
                </p>
              </div>
              <Switch
                id="critical-alerts"
                checked={notifications.criticalAlerts}
                onCheckedChange={(checked) => 
                  setNotifications({ ...notifications, criticalAlerts: checked })
                }
                data-testid="switch-critical-alerts"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="warning-alerts">Warning Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about warning-level patient alerts
                </p>
              </div>
              <Switch
                id="warning-alerts"
                checked={notifications.warningAlerts}
                onCheckedChange={(checked) => 
                  setNotifications({ ...notifications, warningAlerts: checked })
                }
                data-testid="switch-warning-alerts"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="info-alerts">Informational Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Receive general updates and information
                </p>
              </div>
              <Switch
                id="info-alerts"
                checked={notifications.infoAlerts}
                onCheckedChange={(checked) => 
                  setNotifications({ ...notifications, infoAlerts: checked })
                }
                data-testid="switch-info-alerts"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="email-notifications">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Send alerts to your email address
                </p>
              </div>
              <Switch
                id="email-notifications"
                checked={notifications.emailNotifications}
                onCheckedChange={(checked) => 
                  setNotifications({ ...notifications, emailNotifications: checked })
                }
                data-testid="switch-email-notifications"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sms-notifications">SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive text messages for urgent alerts
                </p>
              </div>
              <Switch
                id="sms-notifications"
                checked={notifications.smsNotifications}
                onCheckedChange={(checked) => 
                  setNotifications({ ...notifications, smsNotifications: checked })
                }
                data-testid="switch-sms-notifications"
              />
            </div>
          </div>

          <Button onClick={handleSaveNotifications} data-testid="button-save-notifications">
            <Save className="h-4 w-4 mr-2" />
            Save Notification Settings
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            <CardTitle>Application Preferences</CardTitle>
          </div>
          <CardDescription>
            Customize your application experience
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-refresh">Auto Refresh Data</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically refresh patient data and alerts
                </p>
              </div>
              <Switch
                id="auto-refresh"
                checked={preferences.autoRefresh}
                onCheckedChange={(checked) => 
                  setPreferences({ ...preferences, autoRefresh: checked })
                }
                data-testid="switch-auto-refresh"
              />
            </div>

            {preferences.autoRefresh && (
              <>
                <Separator />
                <div className="space-y-2">
                  <Label htmlFor="refresh-interval">Refresh Interval (seconds)</Label>
                  <Input
                    id="refresh-interval"
                    type="number"
                    value={preferences.refreshInterval}
                    onChange={(e) => 
                      setPreferences({ ...preferences, refreshInterval: e.target.value })
                    }
                    data-testid="input-refresh-interval"
                  />
                </div>
              </>
            )}
          </div>

          <Button onClick={handleSavePreferences} data-testid="button-save-preferences">
            <Save className="h-4 w-4 mr-2" />
            Save Preferences
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <CardTitle>Security</CardTitle>
          </div>
          <CardDescription>
            Manage your account security settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" data-testid="button-change-password">
            Change Password
          </Button>
          <Button variant="outline" data-testid="button-two-factor">
            Enable Two-Factor Authentication
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
