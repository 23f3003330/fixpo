"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { createClientComponentClient } from "@/lib/supabase"
import { Booking } from "@/lib/types"
import {
  Calendar,
  MapPin,
  Phone,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  MessageSquare,
  Eye,
  Filter,
  Search,
  TrendingUp,
  Users,
  DollarSign,
  Activity
} from "lucide-react"
import { toast } from "sonner"

interface BookingWithDetails extends Booking {
  customer_profile?: {
    full_name: string
    phone: string
    address: string
  }
}

export default function TechnicianBookingsPage() {
  const supabase = createClientComponentClient()

  const [bookings, setBookings] = useState<BookingWithDetails[]>([])
  const [filteredBookings, setFilteredBookings] = useState<BookingWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [actionLoading, setActionLoading] = useState<string | null>(null)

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
            status: "pending",
            scheduled_date: new Date(Date.now() + 86400000).toISOString(),
            customer_address: "123 Main Street, Delhi, India 110001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC not cooling properly, making strange noise",
            notes: "Customer mentioned it's an old AC unit",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            customer_profile: {
              full_name: "Priya Sharma",
              phone: "+91 9876543210",
              address: "123 Main Street, Delhi, India 110001",
            },
          },
          {
            id: "2",
            customer_id: "customer2",
            technician_id: "tech1",
            device_type: "refrigerator",
            status: "accepted",
            scheduled_date: new Date(Date.now() + 172800000).toISOString(),
            customer_address: "456 Oak Avenue, Noida, India 201301",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Refrigerator making loud noise and not cooling properly",
            notes: "Urgent repair needed",
            created_at: new Date(Date.now() - 3600000).toISOString(),
            updated_at: new Date(Date.now() - 1800000).toISOString(),
            customer_profile: {
              full_name: "Rajesh Singh",
              phone: "+91 9876543211",
              address: "456 Oak Avenue, Noida, India 201301",
            },
          },
          {
            id: "3",
            customer_id: "customer3",
            technician_id: "tech1",
            device_type: "washing_machine",
            status: "completed",
            scheduled_date: new Date(Date.now() - 86400000).toISOString(),
            customer_address: "789 Pine Road, Gurgaon, India 122001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Washing machine not spinning, water not draining",
            notes: "Customer has tried basic troubleshooting",
            created_at: new Date(Date.now() - 172800000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
            customer_profile: {
              full_name: "Anita Gupta",
              phone: "+91 9876543212",
              address: "789 Pine Road, Gurgaon, India 122001",
            },
          },
          {
            id: "4",
            customer_id: "customer4",
            technician_id: "tech1",
            device_type: "AC",
            status: "rejected",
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
              phone: "+91 9876543213",
              address: "321 Elm Street, Delhi, India 110002",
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

    // Set up real-time subscription for new booking requests
    // In a real app, this would listen to Supabase real-time updates
    const interval = setInterval(() => {
      // Simulate new booking requests
      if (Math.random() < 0.3) {
        const newBooking: BookingWithDetails = {
          id: `new_${Date.now()}`,
          customer_id: `customer${Math.floor(Math.random() * 1000)}`,
          technician_id: "tech1",
          device_type: ["AC", "refrigerator", "washing_machine"][Math.floor(Math.random() * 3)] as "AC" | "refrigerator" | "washing_machine",
          status: "pending",
          scheduled_date: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
          customer_address: "New customer address, Delhi",
          customer_location: {
            type: "Point",
            coordinates: [77.2090, 28.6139],
          },
          issue_description: "New repair request - device needs immediate attention",
          notes: "New customer request",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          customer_profile: {
            full_name: `Customer ${Math.floor(Math.random() * 1000)}`,
            phone: `+91 98765${Math.floor(Math.random() * 10000)}`,
            address: "New customer address, Delhi",
          },
        }

        setBookings(prev => [newBooking, ...prev])
        toast.info("New booking request!", {
          description: "You have a new repair request to review."
        })
      }
    }, 15000)

    return () => clearInterval(interval)
  }, [supabase])

  useEffect(() => {
    let filtered = bookings

    // Apply tab filter
    if (activeTab !== "all") {
      filtered = filtered.filter(booking => booking.status === activeTab)
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.customer_profile?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.customer_profile?.phone.includes(searchTerm) ||
        booking.issue_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.customer_address.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredBookings(filtered)
  }, [bookings, activeTab, searchTerm])

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Pending" },
      accepted: { color: "bg-blue-100 text-blue-800", icon: CheckCircle, label: "Accepted" },
      completed: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Completed" },
      cancelled: { color: "bg-red-100 text-red-800", icon: XCircle, label: "Cancelled" },
      rejected: { color: "bg-gray-100 text-gray-800", icon: XCircle, label: "Rejected" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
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

  const handleBookingAction = async (bookingId: string, action: "accept" | "reject" | "complete" | "contact") => {
    setActionLoading(bookingId)

    try {
      // In a real app, this would update the booking status in the database
      setBookings(prev => prev.map(booking => {
        if (booking.id === bookingId) {
          switch (action) {
            case "accept":
              return { ...booking, status: "accepted" as const }
            case "reject":
              return { ...booking, status: "rejected" as const }
            case "complete":
              return { ...booking, status: "completed" as const }
            default:
              return booking
          }
        }
        return booking
      }))

      toast.success(
        action === "accept" ? "Booking accepted!" :
        action === "reject" ? "Booking rejected" :
        action === "complete" ? "Booking completed!" :
        "Action completed",
        {
          description:
            action === "accept" ? "The customer will be notified of your acceptance." :
            action === "reject" ? "The customer will be notified of your decision." :
            action === "complete" ? "Great job! The booking has been marked as completed." :
            "Action completed successfully"
        }
      )
    } catch (error) {
      toast.error("Failed to update booking status")
    } finally {
      setActionLoading(null)
    }
  }

  const getBookingStats = () => {
    const total = bookings.length
    const pending = bookings.filter(b => b.status === "pending").length
    const accepted = bookings.filter(b => b.status === "accepted").length
    const completed = bookings.filter(b => b.status === "completed").length
    const rejected = bookings.filter(b => b.status === "rejected").length

    return { total, pending, accepted, completed, rejected }
  }

  const stats = getBookingStats()

  if (loading) {
    return (
      <DashboardLayout title="Booking Requests">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Booking Requests">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Booking Requests</h1>
            <p className="text-gray-600">Manage your repair service bookings</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
              {stats.pending} pending
            </Badge>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-blue-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Total</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-yellow-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-xl font-bold text-gray-900">{stats.pending}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Accepted</p>
                  <p className="text-xl font-bold text-gray-900">{stats.accepted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-xl font-bold text-gray-900">{stats.completed}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <XCircle className="h-5 w-5 text-red-600" />
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Rejected</p>
                  <p className="text-xl font-bold text-gray-900">{stats.rejected}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search bookings by customer or issue..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
            <TabsTrigger value="accepted">Accepted ({stats.accepted})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({stats.completed})</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled (0)</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({stats.rejected})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredBookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-gray-100 rounded-lg">
                        {getDeviceIcon(booking.device_type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-medium text-lg">
                            {booking.device_type === "AC" ? "Air Conditioner" :
                             booking.device_type === "refrigerator" ? "Refrigerator" :
                             "Washing Machine"} Repair
                          </h3>
                          {getStatusBadge(booking.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-gray-600 mb-1">Customer</p>
                            <div className="flex items-center space-x-2">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src="" alt={booking.customer_profile?.full_name || ""} />
                                <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                                  {(booking.customer_profile?.full_name || "C").substring(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{booking.customer_profile?.full_name}</p>
                                <p className="text-gray-500">{booking.customer_profile?.phone}</p>
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Schedule</p>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span>{new Date(booking.scheduled_date).toLocaleDateString()}</span>
                              <Clock className="h-4 w-4 text-gray-400 ml-2" />
                              <span>{new Date(booking.scheduled_date).toLocaleTimeString()}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Address</p>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-4 w-4 text-gray-400" />
                              <span className="truncate">{booking.customer_address}</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Contact</p>
                            <div className="flex items-center space-x-2">
                              <Phone className="h-4 w-4 text-gray-400" />
                              <span>{booking.customer_profile?.phone}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mb-4">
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

                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>Created: {new Date(booking.created_at).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>Updated: {new Date(booking.updated_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>

                      {booking.status === "pending" && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "accept")}
                            disabled={actionLoading === booking.id}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            {actionLoading === booking.id ? (
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                            ) : (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "reject")}
                            disabled={actionLoading === booking.id}
                            className="text-red-600 hover:text-red-700"
                          >
                            {actionLoading === booking.id ? (
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-300 mr-1"></div>
                            ) : (
                              <XCircle className="h-3 w-3 mr-1" />
                            )}
                            Reject
                          </Button>
                        </>
                      )}

                      {booking.status === "accepted" && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "contact")}
                          >
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Contact
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "complete")}
                            disabled={actionLoading === booking.id}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            {actionLoading === booking.id ? (
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                            ) : (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            Complete
                          </Button>
                        </>
                      )}

                      {(booking.status === "completed" || booking.status === "rejected") && (
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Contact
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredBookings.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No bookings found
                  </h3>
                  <p className="text-gray-500">
                    {activeTab === "all"
                      ? "No booking requests yet. New requests will appear here."
                      : `No ${activeTab} bookings found`
                    }
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}