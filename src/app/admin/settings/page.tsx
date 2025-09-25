"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Settings,
  Bell,
  Shield,
  Database,
  Mail,
  Globe,
  Save,
  RefreshCw,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle
} from "lucide-react"
import { toast } from "sonner"

interface SystemSettings {
  maintenance: {
    enabled: boolean
    message: string
  }
  notifications: {
    email_enabled: boolean
    sms_enabled: boolean
    push_enabled: boolean
  }
  security: {
    require_kyc: boolean
    max_failed_logins: number
    session_timeout: number
  }
  business: {
    commission_rate: number
    min_booking_value: number
    max_booking_value: number
  }
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SystemSettings>({
    maintenance: {
      enabled: false,
      message: "System is under maintenance. Please try again later.",
    },
    notifications: {
      email_enabled: true,
      sms_enabled: true,
      push_enabled: false,
    },
    security: {
      require_kyc: true,
      max_failed_logins: 5,
      session_timeout: 30,
    },
    business: {
      commission_rate: 10,
      min_booking_value: 100,
      max_booking_value: 5000,
    },
  })

  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    setLoading(true)
    try {
      // In a real app, this would save to the database
      await new Promise(resolve => setTimeout(resolve, 1000))

      toast.success("Settings saved successfully", {
        description: "All system settings have been updated."
      })
    } catch (error) {
      toast.error("Failed to save settings")
    } finally {
      setLoading(false)
    }
  }

  const handleMaintenanceToggle = (enabled: boolean) => {
    setSettings(prev => ({
      ...prev,
      maintenance: {
        ...prev.maintenance,
        enabled,
      },
    }))
  }

  const handleNotificationToggle = (key: keyof SystemSettings["notifications"], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }))
  }

  const handleSecurityChange = (key: keyof SystemSettings["security"], value: number) => {
    setSettings(prev => ({
      ...prev,
      security: {
        ...prev.security,
        [key]: value,
      },
    }))
  }

  const handleBusinessChange = (key: keyof SystemSettings["business"], value: number) => {
    setSettings(prev => ({
      ...prev,
      business: {
        ...prev.business,
        [key]: value,
      },
    }))
  }

  const handleExportData = async () => {
    try {
      // In a real app, this would export system data
      toast.success("Data export initiated", {
        description: "Your data export will be ready shortly."
      })
    } catch (error) {
      toast.error("Failed to export data")
    }
  }

  const handleImportData = async () => {
    try {
      // In a real app, this would import system data
      toast.success("Data import completed", {
        description: "System data has been imported successfully."
      })
    } catch (error) {
      toast.error("Failed to import data")
    }
  }

  return (
    <DashboardLayout title="System Settings">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
            <p className="text-gray-600">Configure and manage system-wide settings</p>
          </div>
          <Button onClick={handleSave} disabled={loading}>
            {loading ? (
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  General Settings
                </CardTitle>
                <CardDescription>
                  Basic system configuration and maintenance settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Maintenance Mode</Label>
                    <p className="text-sm text-gray-500">
                      Enable maintenance mode to prevent user access
                    </p>
                  </div>
                  <Switch
                    checked={settings.maintenance.enabled}
                    onCheckedChange={handleMaintenanceToggle}
                  />
                </div>

                {settings.maintenance.enabled && (
                  <div className="space-y-2">
                    <Label htmlFor="maintenance-message">Maintenance Message</Label>
                    <Input
                      id="maintenance-message"
                      value={settings.maintenance.message}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        maintenance: {
                          ...prev.maintenance,
                          message: e.target.value,
                        },
                      }))}
                      placeholder="Enter maintenance message..."
                    />
                  </div>
                )}

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">System Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-600">System Version</Label>
                      <p className="text-sm font-medium">v1.0.0</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Database Status</Label>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium">Healthy</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Last Backup</Label>
                      <p className="text-sm font-medium">2024-01-15 14:30 UTC</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Uptime</Label>
                      <p className="text-sm font-medium">99.9%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Configure how notifications are sent to users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Email Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Send notifications via email
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.email_enabled}
                    onCheckedChange={(value) => handleNotificationToggle("email_enabled", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">SMS Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Send notifications via SMS
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.sms_enabled}
                    onCheckedChange={(value) => handleNotificationToggle("sms_enabled", value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Push Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Send push notifications to mobile devices
                    </p>
                  </div>
                  <Switch
                    checked={settings.notifications.push_enabled}
                    onCheckedChange={(value) => handleNotificationToggle("push_enabled", value)}
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Notification Templates</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Booking Confirmation Template
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Technician Verification Template
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Payment Reminder Template
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Configure security policies and access controls
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Require KYC Verification</Label>
                    <p className="text-sm text-gray-500">
                      All technicians must complete KYC verification
                    </p>
                  </div>
                  <Switch
                    checked={settings.security.require_kyc}
                    onCheckedChange={(value) => setSettings(prev => ({
                      ...prev,
                      security: {
                        ...prev.security,
                        require_kyc: value,
                      },
                    }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max-failed-logins">Maximum Failed Login Attempts</Label>
                  <Input
                    id="max-failed-logins"
                    type="number"
                    value={settings.security.max_failed_logins}
                    onChange={(e) => handleSecurityChange("max_failed_logins", parseInt(e.target.value))}
                    min="1"
                    max="10"
                  />
                  <p className="text-sm text-gray-500">
                    Number of failed login attempts before account lockout
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                  <Input
                    id="session-timeout"
                    type="number"
                    value={settings.security.session_timeout}
                    onChange={(e) => handleSecurityChange("session_timeout", parseInt(e.target.value))}
                    min="15"
                    max="480"
                  />
                  <p className="text-sm text-gray-500">
                    Automatic logout after period of inactivity
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Security Actions</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      View Security Logs
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Manage Blocked IPs
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Run Security Audit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="business" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Business Settings
                </CardTitle>
                <CardDescription>
                  Configure business rules and commission settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="commission-rate">Commission Rate (%)</Label>
                  <Input
                    id="commission-rate"
                    type="number"
                    value={settings.business.commission_rate}
                    onChange={(e) => handleBusinessChange("commission_rate", parseFloat(e.target.value))}
                    min="0"
                    max="50"
                    step="0.1"
                  />
                  <p className="text-sm text-gray-500">
                    Platform commission percentage from each booking
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-booking">Minimum Booking Value (₹)</Label>
                  <Input
                    id="min-booking"
                    type="number"
                    value={settings.business.min_booking_value}
                    onChange={(e) => handleBusinessChange("min_booking_value", parseInt(e.target.value))}
                    min="50"
                    max="1000"
                  />
                  <p className="text-sm text-gray-500">
                    Minimum allowed booking amount
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max-booking">Maximum Booking Value (₹)</Label>
                  <Input
                    id="max-booking"
                    type="number"
                    value={settings.business.max_booking_value}
                    onChange={(e) => handleBusinessChange("max_booking_value", parseInt(e.target.value))}
                    min="1000"
                    max="10000"
                  />
                  <p className="text-sm text-gray-500">
                    Maximum allowed booking amount
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Business Rules</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Auto-approve bookings under ₹500</p>
                        <p className="text-sm text-gray-500">Automatically approve small bookings</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Require customer verification</p>
                        <p className="text-sm text-gray-500">Verify customer identity for bookings</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Allow same-day bookings</p>
                        <p className="text-sm text-gray-500">Enable bookings for the same day</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-5 w-5 mr-2" />
                  Data Management
                </CardTitle>
                <CardDescription>
                  Import, export, and manage system data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Data Export</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" onClick={handleExportData}>
                      <Download className="h-4 w-4 mr-2" />
                      Export All Data
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export User Data
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export Booking Reports
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Data Import</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" onClick={handleImportData}>
                      <Upload className="h-4 w-4 mr-2" />
                      Import User Data
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Technician Data
                    </Button>
                    <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">
                        Drop CSV files here or click to browse
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">Database Operations</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="h-4 w-4 mr-2" />
                      Backup Database
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Optimize Database
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Clear Cache
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}