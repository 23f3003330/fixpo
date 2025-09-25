"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClientComponentClient } from "@/lib/supabase"
import { Booking } from "@/lib/types"
import {
  Search,
  Filter,
  Eye,
  Calendar,
  MapPin,
  Phone,
  IndianRupee,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  TrendingUp,
  Users,
  Activity
} from "lucide-react"
import { toast } from "sonner"

interface BookingWithDetails extends Booking {
  customer_profile?: {
    full_name: string
    phone: string
  }
  technician_profile?: {
    full_name: string
    phone: string
  }
}

export default function AdminBookingsPage() {
  const supabase = createClientComponentClient()

  const [bookings, setBookings] = useState<BookingWithDetails[]>([])
  const [filteredBookings, setFilteredBookings] = useState<BookingWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [deviceFilter, setDeviceFilter] = useState("all")

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Mock data for demonstration
        const mockBookings: BookingWithDetails[] = [
          {
            id: "1",
            customer_id: "customer1",
            technician_id: "tech1",
            device_type: "AC",
            status: "completed",
            scheduled_date: new Date(Date.now() - 86400000).toISOString(),
            customer_address: "123 Main Street, Delhi, India 110001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC not cooling properly, making strange noise",
            notes: "Customer mentioned it's an old AC unit",
            created_at: new Date(Date.now() - 172800000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
            customer_profile: {
              full_name: "Priya Sharma",
              phone: "+91 9876543210",
            },
            technician_profile: {
              full_name: "Amit Kumar",
              phone: "+91 9876543211",
            },
          },
          {
            id: "2",
            customer_id: "customer2",
            technician_id: "tech2",
            device_type: "refrigerator",
            status: "pending",
            scheduled_date: new Date(Date.now() + 86400000).toISOString(),
            customer_address: "456 Oak Avenue, Noida, India 201301",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Refrigerator making loud noise and not cooling properly",
            notes: "Urgent repair needed, customer is frustrated",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            customer_profile: {
              full_name: "Rajesh Singh",
              phone: "+91 9876543212",
            },
            technician_profile: {
              full_name: "Vikram Patel",
              phone: "+91 9876543213",
            },
          },
          {
            id: "3",
            customer_id: "customer3",
            technician_id: "tech3",
            device_type: "washing_machine",
            status: "accepted",
            scheduled_date: new Date(Date.now() + 172800000).toISOString(),
            customer_address: "789 Pine Road, Gurgaon, India 122001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Washing machine not spinning, water not draining",
            notes: "Customer has tried basic troubleshooting",
            created_at: new Date(Date.now() - 3600000).toISOString(),
            updated_at: new Date(Date.now() - 1800000).toISOString(),
            customer_profile: {
              full_name: "Anita Gupta",
              phone: "+91 9876543214",
            },
            technician_profile: {
              full_name: "Suresh Reddy",
              phone: "+91 9876543215",
            },
          },
          {
            id: "4",
            customer_id: "customer4",
            technician_id: "tech1",
            device_type: "AC",
            status: "cancelled",
            scheduled_date: new Date(Date.now() - 172800000).toISOString(),
            customer_address: "321 Elm Street, Delhi, India 110002",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC remote not working",
            notes: "Customer cancelled due to emergency",
            created_at: new Date(Date.now() - 259200000).toISOString(),
            updated_at: new Date(Date.now() - 172800000).toISOString(),
            customer_profile: {
              full_name: "Deepak Verma",
              phone: "+91 9876543216",
            },
            technician_profile: {
              full_name: "Amit Kumar",
              phone: "+91 9876543211",
            },
          },
        ]

        setBookings(mockBookings)
        setFilteredBookings(mockBookings)
      } catch (error) {
        console.error("Error fetching bookings:", error)
        toast.error("Failed to load bookings")
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [supabase])

  useEffect(() => {
    let filtered = bookings

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.customer_profile?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.technician_profile?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.customer_address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.issue_description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(booking => booking.status === statusFilter)
    }

    // Apply device filter
    if (deviceFilter !== "all") {
      filtered = filtered.filter(booking => booking.device_type === deviceFilter)
    }

    setFilteredBookings(filtered)
  }, [bookings, searchTerm, statusFilter, deviceFilter])

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
      accepted: { color: "bg-blue-100 text-blue-800", icon: CheckCircle },
      completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
      cancelled: { color: "bg-red-100 text-red-800", icon: XCircle },
      rejected: { color: "bg-gray-100 text-gray-800", icon: XCircle },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case "AC":
        return <span className="text-blue-600 font-bold">AC</span>
      case "refrigerator":
        return <span className="text-green-600 font-bold">FR</span>
      case "washing_machine":
        return <span className="text-purple-600 font-bold">WM</span>
      default:
        return <span className="text-gray-600 font-bold">??</span>
    }
  }

  const getBookingStats = () => {
    const total = bookings.length
    const completed = bookings.filter(b => b.status === "completed").length
    const pending = bookings.filter(b => b.status === "pending").length
    const cancelled = bookings.filter(b => b.status === "cancelled").length

    return { total, completed, pending, cancelled }
  }

  const stats = getBookingStats()

  if (loading) {
    return (
      <DashboardLayout title="Booking Management">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Booking Management">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Booking Management</h1>
            <p className="text-gray-600">Monitor and manage all booking activities</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <XCircle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Cancelled</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.cancelled}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search bookings by customer, technician, or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={deviceFilter} onValueChange={setDeviceFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by device" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Devices</SelectItem>
                  <SelectItem value="AC">Air Conditioner</SelectItem>
                  <SelectItem value="refrigerator">Refrigerator</SelectItem>
                  <SelectItem value="washing_machine">Washing Machine</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        <Card>
          <CardHeader>
            <CardTitle>Bookings ({filteredBookings.length})</CardTitle>
            <CardDescription>
              {searchTerm || statusFilter !== "all" || deviceFilter !== "all"
                ? "Filtered results"
                : "All bookings across the platform"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {getDeviceIcon(booking.device_type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-medium">
                            {booking.device_type === "AC" ? "Air Conditioner" :
                             booking.device_type === "refrigerator" ? "Refrigerator" :
                             "Washing Machine"} Repair
                          </h3>
                          {getStatusBadge(booking.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600 mb-1">Customer</p>
                            <p className="font-medium">{booking.customer_profile?.full_name}</p>
                            <p className="text-gray-500">{booking.customer_profile?.phone}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Technician</p>
                            <p className="font-medium">{booking.technician_profile?.full_name}</p>
                            <p className="text-gray-500">{booking.technician_profile?.phone}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Address</p>
                            <p className="font-medium">{booking.customer_address}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Scheduled Date</p>
                            <p className="font-medium">
                              {new Date(booking.scheduled_date).toLocaleDateString()} at{" "}
                              {new Date(booking.scheduled_date).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3">
                          <p className="text-gray-600 mb-1">Issue Description</p>
                          <p className="text-sm text-gray-900">{booking.issue_description}</p>
                          {booking.notes && (
                            <div className="mt-2">
                              <p className="text-gray-600 mb-1">Notes</p>
                              <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">
                                {booking.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      {booking.status === "pending" && (
                        <Button variant="outline" size="sm">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Escalate
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filteredBookings.length === 0 && (
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No bookings found
                  </h3>
                  <p className="text-gray-500">
                    {searchTerm || statusFilter !== "all" || deviceFilter !== "all"
                      ? "Try adjusting your filters to see more results"
                      : "No bookings have been created yet"
                    }
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}