"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClientComponentClient } from "@/lib/supabase"
import { Technician, Profile, Booking } from "@/lib/types"
import {
  Users,
  Shield,
  AlertTriangle,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  IndianRupee,
  Activity,
  UserCheck,
  UserX,
  Eye,
  Settings
} from "lucide-react"
import { toast } from "sonner"

interface AdminStats {
  totalUsers: number
  totalTechnicians: number
  pendingVerifications: number
  totalBookings: number
  completedBookings: number
  totalRevenue: number
  activeIssues: number
}

export default function AdminDashboardPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalTechnicians: 0,
    pendingVerifications: 0,
    totalBookings: 0,
    completedBookings: 0,
    totalRevenue: 0,
    activeIssues: 0,
  })
  const [pendingTechnicians, setPendingTechnicians] = useState<(Technician & { profile: Profile })[]>([])
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        // For demo purposes, we'll use mock data
        // In a real app, this would fetch from the database with admin permissions
        const mockStats: AdminStats = {
          totalUsers: 1247,
          totalTechnicians: 89,
          pendingVerifications: 12,
          totalBookings: 456,
          completedBookings: 389,
          totalRevenue: 125000,
          activeIssues: 3,
        }

        const mockPendingTechnicians = [
          {
            id: "1",
            user_id: "tech_pending_1",
            specialties: ["AC", "refrigerator"],
            service_areas: ["Delhi"],
            pricing: { AC: 500, refrigerator: 400, washing_machine: 300 },
            availability: {
              monday: ["09:00-17:00"],
              tuesday: ["09:00-17:00"],
              wednesday: ["09:00-17:00"],
              thursday: ["09:00-17:00"],
              friday: ["09:00-17:00"],
            },
            kyc_status: "pending",
            rating: 0,
            total_reviews: 0,
            is_active: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            profile: {
              id: "1",
              user_id: "tech_pending_1",
              role: "technician",
              full_name: "Amit Kumar",
              phone: "+91 9876543210",
              address: "Delhi, India",
              location: {
                type: "Point",
                coordinates: [77.2090, 28.6139],
              },
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          },
          {
            id: "2",
            user_id: "tech_pending_2",
            specialties: ["washing_machine"],
            service_areas: ["Noida"],
            pricing: { AC: 600, refrigerator: 350, washing_machine: 250 },
            availability: {
              monday: ["10:00-18:00"],
              tuesday: ["10:00-18:00"],
              wednesday: ["10:00-18:00"],
              thursday: ["10:00-18:00"],
              friday: ["10:00-18:00"],
            },
            kyc_status: "pending" as const,
            rating: 0,
            total_reviews: 0,
            is_active: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            profile: {
              id: "2",
              user_id: "tech_pending_2",
              role: "technician",
              full_name: "Rajesh Singh",
              phone: "+91 9876543211",
              address: "Noida, India",
              location: {
                type: "Point",
                coordinates: [77.2090, 28.6139],
              },
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          },
        ]

        const mockRecentBookings = [
          {
            id: "1",
            customer_id: "customer1",
            technician_id: "tech1",
            device_type: "AC" as const,
            status: "completed" as const,
            scheduled_date: new Date(Date.now() - 86400000).toISOString(),
            customer_address: "123 Main St, Delhi",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC not cooling properly",
            notes: null,
            created_at: new Date(Date.now() - 172800000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: "2",
            customer_id: "customer2",
            technician_id: "tech2",
            device_type: "refrigerator" as const,
            status: "pending" as const,
            scheduled_date: new Date(Date.now() + 86400000).toISOString(),
            customer_address: "456 Oak Ave, Delhi",
            customer_location: {
              type: "Point" as const,
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Refrigerator making noise",
            notes: "Urgent repair needed",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ]

        setStats(mockStats)
        setPendingTechnicians(mockPendingTechnicians)
        setRecentBookings(mockRecentBookings)
      } catch (error) {
        console.error("Error fetching admin data:", error)
        toast.error("Failed to load admin dashboard")
      } finally {
        setLoading(false)
      }
    }

    fetchAdminData()
  }, [supabase])

  const handleVerificationAction = async (technicianId: string, action: "approve" | "reject") => {
    try {
      // In a real app, this would update the technician's KYC status
      setPendingTechnicians(prev =>
        prev.filter(tech => tech.id !== technicianId)
      )

      toast.success(
        action === "approve" ? "Technician approved!" : "Technician rejected",
        {
          description: action === "approve"
            ? "The technician has been verified and can now accept bookings."
            : "The technician application has been rejected."
        }
      )
    } catch (error) {
      toast.error("Failed to update verification status")
    }
  }

  const handleViewDetails = (type: "technician" | "booking", id: string) => {
    if (type === "technician") {
      router.push(`/admin/technician/${id}`)
    } else {
      router.push(`/admin/booking/${id}`)
    }
  }

  if (loading) {
    return (
      <DashboardLayout title="Admin Dashboard">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Shield className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Verified Technicians</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalTechnicians}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Verifications</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pendingVerifications}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <IndianRupee className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">₹{stats.totalRevenue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>Latest booking activity across the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          {booking.device_type === "AC" && <span className="text-blue-600 font-bold">AC</span>}
                          {booking.device_type === "refrigerator" && <span className="text-green-600 font-bold">FR</span>}
                          {booking.device_type === "washing_machine" && <span className="text-purple-600 font-bold">WM</span>}
                        </div>
                        <div>
                          <p className="font-medium">
                            {booking.device_type === "AC" ? "Air Conditioner" :
                             booking.device_type === "refrigerator" ? "Refrigerator" :
                             "Washing Machine"} Repair
                          </p>
                          <p className="text-sm text-gray-500">{booking.customer_address}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={
                          booking.status === "completed" ? "bg-green-100 text-green-800" :
                          booking.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                          "bg-blue-100 text-blue-800"
                        }>
                          {booking.status}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails("booking", booking.id)}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Health */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Database Status</span>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Healthy
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">API Response Time</span>
                      <span className="text-sm font-medium">120ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active Users</span>
                      <span className="text-sm font-medium">47</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => router.push("/admin/verification")}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Review Pending Verifications
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => router.push("/admin/bookings")}
                    >
                      <Activity className="h-4 w-4 mr-2" />
                      Monitor Bookings
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => router.push("/admin/users")}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Manage Users
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => router.push("/admin/settings")}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      System Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="verification" className="space-y-6">
            {/* Pending Verifications */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Technician Verifications</CardTitle>
                <CardDescription>
                  Review and approve technician applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingTechnicians.map((technician) => (
                    <div key={technician.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src="" alt={technician.profile.full_name || ""} />
                            <AvatarFallback className="bg-blue-100 text-blue-600">
                              {(technician.profile.full_name || "T").substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium">{technician.profile.full_name}</h3>
                            <p className="text-sm text-gray-500">{technician.profile.phone}</p>
                            <p className="text-sm text-gray-500">{technician.profile.address}</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {technician.specialties.map((specialty) => (
                                <Badge key={specialty} variant="secondary" className="text-xs">
                                  {specialty === "AC" ? "Air Conditioner" :
                                   specialty === "refrigerator" ? "Refrigerator" :
                                   "Washing Machine"}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            onClick={() => handleVerificationAction(technician.id, "approve")}
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleVerificationAction(technician.id, "reject")}
                          >
                            <XCircle className="h-3 w-3 mr-1" />
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewDetails("technician", technician.id)}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {pendingTechnicians.length === 0 && (
                    <div className="text-center py-8">
                      <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        All caught up!
                      </h3>
                      <p className="text-gray-500">
                        No pending technician verifications at the moment.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            {/* Booking Monitoring */}
            <Card>
              <CardHeader>
                <CardTitle>Booking Activity</CardTitle>
                <CardDescription>Monitor booking status and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{stats.totalBookings}</div>
                      <div className="text-sm text-blue-800">Total Bookings</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{stats.completedBookings}</div>
                      <div className="text-sm text-green-800">Completed</div>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-600">
                        {stats.totalBookings - stats.completedBookings}
                      </div>
                      <div className="text-sm text-yellow-800">In Progress</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Recent Bookings</h4>
                    {recentBookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <p className="font-medium">
                            {booking.device_type === "AC" ? "Air Conditioner" :
                             booking.device_type === "refrigerator" ? "Refrigerator" :
                             "Washing Machine"} Repair
                          </p>
                          <p className="text-sm text-gray-500">{booking.customer_address}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={
                            booking.status === "completed" ? "bg-green-100 text-green-800" :
                            booking.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                            "bg-blue-100 text-blue-800"
                          }>
                            {booking.status}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewDetails("booking", booking.id)}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            {/* System Monitoring */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stats.activeIssues > 0 ? (
                      <>
                        <div className="flex items-center space-x-2 p-2 bg-red-50 rounded">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-sm text-red-700">
                            {stats.activeIssues} system issue{stats.activeIssues > 1 ? 's' : ''} require attention
                          </span>
                        </div>
                        <Button variant="outline" size="sm">
                          View Issues
                        </Button>
                      </>
                    ) : (
                      <div className="flex items-center space-x-2 p-2 bg-green-50 rounded">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-700">All systems operational</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Server Uptime</span>
                      <span className="text-sm font-medium">99.9%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Response Time</span>
                      <span className="text-sm font-medium">120ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Error Rate</span>
                      <span className="text-sm font-medium">0.1%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active Sessions</span>
                      <span className="text-sm font-medium">47</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}