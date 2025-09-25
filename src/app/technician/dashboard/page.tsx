"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClientComponentClient } from "@/lib/supabase"
import { Booking, Review } from "@/lib/types"
import {
  Calendar,
  Clock,
  IndianRupee,
  Star,
  TrendingUp,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Settings,
  MapPin,
  Phone,
  Wrench
} from "lucide-react"
import { toast } from "sonner"
import { format } from "date-fns"

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock,
  },
  accepted: {
    label: "Accepted",
    color: "bg-blue-100 text-blue-800",
    icon: CheckCircle,
  },
  rejected: {
    label: "Rejected",
    color: "bg-red-100 text-red-800",
    icon: XCircle,
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-gray-100 text-gray-800",
    icon: XCircle,
  },
}

export default function TechnicianDashboardPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState("overview")

  useEffect(() => {
    const fetchTechnicianData = async () => {
      try {
        // For demo purposes, we'll use mock data
        // In a real app, this would fetch from the database based on the authenticated technician
        const mockBookings: Booking[] = [
          {
            id: "1",
            customer_id: "customer1",
            technician_id: "tech1",
            device_type: "AC",
            status: "pending",
            scheduled_date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
            customer_address: "123 Main St, Delhi, India",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC not cooling properly, making strange noise",
            notes: "Please call before arriving",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          {
            id: "2",
            customer_id: "customer2",
            technician_id: "tech1",
            device_type: "refrigerator",
            status: "accepted",
            scheduled_date: new Date(Date.now() + 172800000).toISOString(), // 2 days from now
            customer_address: "456 Oak Ave, Delhi, India",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Refrigerator not cooling, freezer working fine",
            notes: null,
            created_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
            updated_at: new Date().toISOString(),
          },
          {
            id: "3",
            customer_id: "customer3",
            technician_id: "tech1",
            device_type: "washing_machine",
            status: "completed",
            scheduled_date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
            customer_address: "789 Pine St, Delhi, India",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Washing machine not spinning, water not draining",
            notes: "Urgent repair needed",
            created_at: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
            updated_at: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          },
        ]

        setBookings(mockBookings)
      } catch (error) {
        console.error("Error fetching technician data:", error)
        toast.error("Failed to load dashboard data")
      } finally {
        setLoading(false)
      }
    }

    fetchTechnicianData()
  }, [supabase])

  const handleBookingAction = async (bookingId: string, action: "accept" | "reject") => {
    try {
      // In a real app, this would update the booking status in the database
      setBookings(prev =>
        prev.map(booking =>
          booking.id === bookingId
            ? {
                ...booking,
                status: action === "accept" ? "accepted" : "rejected"
              }
            : booking
        )
      )

      toast.success(
        action === "accept" ? "Booking accepted!" : "Booking rejected",
        {
          description: action === "accept"
            ? "The customer has been notified of your acceptance."
            : "The customer has been notified of your decision."
        }
      )
    } catch (error) {
      toast.error("Failed to update booking status")
    }
  }

  const handleMarkComplete = async (bookingId: string) => {
    try {
      // In a real app, this would update the booking status and potentially trigger payment
      setBookings(prev =>
        prev.map(booking =>
          booking.id === bookingId
            ? { ...booking, status: "completed" }
            : booking
        )
      )

      toast.success("Job marked as completed!", {
        description: "Great work! The customer can now leave a review."
      })
    } catch (error) {
      toast.error("Failed to mark job as complete")
    }
  }

  const getStatusBadge = (status: Booking["status"]) => {
    const config = statusConfig[status]
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    )
  }

  // Calculate stats
  const stats = {
    totalBookings: bookings.length,
    pendingBookings: bookings.filter(b => b.status === "pending").length,
    acceptedBookings: bookings.filter(b => b.status === "accepted").length,
    completedBookings: bookings.filter(b => b.status === "completed").length,
    totalEarnings: bookings
      .filter(b => b.status === "completed")
      .reduce((sum, booking) => sum + 500, 0), // Mock pricing
    averageRating: 4.8, // Mock rating
    totalReviews: 127, // Mock reviews
  }

  if (loading) {
    return (
      <DashboardLayout title="Technician Dashboard">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Technician Dashboard">
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pendingBookings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <IndianRupee className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Earnings</p>
                  <p className="text-2xl font-bold text-gray-900">₹{stats.totalEarnings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.averageRating}</p>
                  <p className="text-xs text-gray-500">({stats.totalReviews} reviews)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest bookings and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.slice(0, 5).map((booking) => (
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
                          <p className="text-sm text-gray-500">
                            {format(new Date(booking.scheduled_date), "PPP")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(booking.status)}
                        {booking.status === "pending" && (
                          <div className="flex space-x-1">
                            <Button
                              size="sm"
                              onClick={() => handleBookingAction(booking.id, "accept")}
                            >
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleBookingAction(booking.id, "reject")}
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your technician profile and services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col"
                    onClick={() => router.push("/technician/profile")}
                  >
                    <Settings className="h-6 w-6 mb-2" />
                    Edit Profile
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col"
                    onClick={() => router.push("/technician/availability")}
                  >
                    <Calendar className="h-6 w-6 mb-2" />
                    Set Availability
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col"
                    onClick={() => router.push("/technician/earnings")}
                  >
                    <TrendingUp className="h-6 w-6 mb-2" />
                    View Earnings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            {/* All Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>Manage your service requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            {booking.device_type === "AC" && <span className="text-blue-600 font-bold">AC</span>}
                            {booking.device_type === "refrigerator" && <span className="text-green-600 font-bold">FR</span>}
                            {booking.device_type === "washing_machine" && <span className="text-purple-600 font-bold">WM</span>}
                          </div>
                          <div>
                            <h3 className="font-medium">
                              {booking.device_type === "AC" ? "Air Conditioner" :
                               booking.device_type === "refrigerator" ? "Refrigerator" :
                               "Washing Machine"} Repair
                            </h3>
                            <p className="text-sm text-gray-500">
                              {format(new Date(booking.scheduled_date), "PPP 'at' p")}
                            </p>
                            <p className="text-sm text-gray-600">{booking.customer_address}</p>
                          </div>
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>

                      <p className="text-sm text-gray-600 mb-3">{booking.issue_description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {booking.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleBookingAction(booking.id, "accept")}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleBookingAction(booking.id, "reject")}
                              >
                                <XCircle className="h-3 w-3 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}

                          {booking.status === "accepted" && (
                            <Button
                              size="sm"
                              onClick={() => handleMarkComplete(booking.id)}
                            >
                              Mark Complete
                            </Button>
                          )}

                          {booking.status === "completed" && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>

                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            {/* Profile Management */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Management</CardTitle>
                <CardDescription>Update your profile and service information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-16 flex-col"
                      onClick={() => router.push("/technician/profile")}
                    >
                      <Settings className="h-5 w-5 mb-2" />
                      Edit Profile & Specialties
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col"
                      onClick={() => router.push("/technician/availability")}
                    >
                      <Calendar className="h-5 w-5 mb-2" />
                      Manage Availability
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="h-16 flex-col"
                      onClick={() => router.push("/technician/pricing")}
                    >
                      <IndianRupee className="h-5 w-5 mb-2" />
                      Update Pricing
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col"
                      onClick={() => router.push("/technician/reviews")}
                    >
                      <Star className="h-5 w-5 mb-2" />
                      View Reviews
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