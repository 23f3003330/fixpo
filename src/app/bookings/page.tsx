"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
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
  Star,
  Clock,
  IndianRupee,
  CheckCircle,
  XCircle,
  AlertTriangle,
  MessageSquare,
  Plus,
  Filter,
  Search,
  Eye
} from "lucide-react"
import { toast } from "sonner"

interface BookingWithDetails extends Booking {
  technician_profile?: {
    full_name: string
    phone: string
    rating: number
    total_reviews: number
  }
  customer_profile?: {
    full_name: string
    phone: string
  }
}

export default function BookingsPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [bookings, setBookings] = useState<BookingWithDetails[]>([])
  const [filteredBookings, setFilteredBookings] = useState<BookingWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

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
            technician_profile: {
              full_name: "Amit Kumar",
              phone: "+91 9876543210",
              rating: 4.8,
              total_reviews: 127,
            },
            customer_profile: {
              full_name: "Priya Sharma",
              phone: "+91 9876543211",
            },
          },
          {
            id: "2",
            customer_id: "customer1",
            technician_id: "tech2",
            device_type: "refrigerator",
            status: "pending",
            scheduled_date: new Date(Date.now() + 86400000).toISOString(),
            customer_address: "123 Main Street, Delhi, India 110001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Refrigerator making loud noise and not cooling properly",
            notes: "Urgent repair needed, customer is frustrated",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            technician_profile: {
              full_name: "Vikram Patel",
              phone: "+91 9876543212",
              rating: 4.6,
              total_reviews: 89,
            },
            customer_profile: {
              full_name: "Priya Sharma",
              phone: "+91 9876543211",
            },
          },
          {
            id: "3",
            customer_id: "customer1",
            technician_id: "tech3",
            device_type: "washing_machine",
            status: "accepted",
            scheduled_date: new Date(Date.now() + 172800000).toISOString(),
            customer_address: "123 Main Street, Delhi, India 110001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "Washing machine not spinning, water not draining",
            notes: "Customer has tried basic troubleshooting",
            created_at: new Date(Date.now() - 3600000).toISOString(),
            updated_at: new Date(Date.now() - 1800000).toISOString(),
            technician_profile: {
              full_name: "Suresh Reddy",
              phone: "+91 9876543213",
              rating: 4.9,
              total_reviews: 203,
            },
            customer_profile: {
              full_name: "Priya Sharma",
              phone: "+91 9876543211",
            },
          },
          {
            id: "4",
            customer_id: "customer1",
            technician_id: "tech1",
            device_type: "AC",
            status: "cancelled",
            scheduled_date: new Date(Date.now() - 172800000).toISOString(),
            customer_address: "123 Main Street, Delhi, India 110001",
            customer_location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            issue_description: "AC remote not working",
            notes: "Customer cancelled due to emergency",
            created_at: new Date(Date.now() - 259200000).toISOString(),
            updated_at: new Date(Date.now() - 172800000).toISOString(),
            technician_profile: {
              full_name: "Amit Kumar",
              phone: "+91 9876543210",
              rating: 4.8,
              total_reviews: 127,
            },
            customer_profile: {
              full_name: "Priya Sharma",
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

    // Set up real-time subscription for booking updates
    // In a real app, this would listen to Supabase real-time updates
    const interval = setInterval(() => {
      // Simulate real-time updates
      setBookings(prev => prev.map(booking => {
        if (booking.status === "pending" && Math.random() < 0.1) {
          return { ...booking, status: "accepted" as const }
        }
        return booking
      }))
    }, 10000)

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
        booking.technician_profile?.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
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

  const getBookingStats = () => {
    const total = bookings.length
    const pending = bookings.filter(b => b.status === "pending").length
    const accepted = bookings.filter(b => b.status === "accepted").length
    const completed = bookings.filter(b => b.status === "completed").length
    const cancelled = bookings.filter(b => b.status === "cancelled").length

    return { total, pending, accepted, completed, cancelled }
  }

  const handleBookingAction = async (bookingId: string, action: "cancel" | "reschedule" | "contact") => {
    try {
      if (action === "cancel") {
        // In a real app, this would update the booking status
        setBookings(prev => prev.map(booking =>
          booking.id === bookingId
            ? { ...booking, status: "cancelled" as const }
            : booking
        ))
        toast.success("Booking cancelled successfully")
      } else if (action === "contact") {
        // In a real app, this would open a chat or call
        toast.info("Contact feature coming soon!")
      } else if (action === "reschedule") {
        // In a real app, this would open a reschedule dialog
        toast.info("Reschedule feature coming soon!")
      }
    } catch (error) {
      toast.error("Failed to perform action")
    }
  }

  const stats = getBookingStats()

  if (loading) {
    return (
      <DashboardLayout title="My Bookings">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="My Bookings">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-600">Manage your repair service bookings</p>
          </div>
          <Button onClick={() => router.push("/search")}>
            <Plus className="h-4 w-4 mr-2" />
            New Booking
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <span className="text-blue-600 font-bold text-sm">All</span>
                </div>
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
                  <p className="text-sm font-medium text-gray-600">Cancelled</p>
                  <p className="text-xl font-bold text-gray-900">{stats.cancelled}</p>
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
                    placeholder="Search bookings by technician or issue..."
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
            <TabsTrigger value="cancelled">Cancelled ({stats.cancelled})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected (0)</TabsTrigger>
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
                            <p className="text-gray-600 mb-1">Technician</p>
                            <div className="flex items-center space-x-2">
                              <Avatar className="h-8 w-8">
                                <AvatarImage src="" alt={booking.technician_profile?.full_name || ""} />
                                <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                                  {(booking.technician_profile?.full_name || "T").substring(0, 2).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{booking.technician_profile?.full_name}</p>
                                <div className="flex items-center space-x-1">
                                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                                  <span className="text-xs">{booking.technician_profile?.rating}</span>
                                  <span className="text-xs text-gray-500">({booking.technician_profile?.total_reviews})</span>
                                </div>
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
                              <span>{booking.technician_profile?.phone}</span>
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
                            variant="outline"
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "cancel")}
                            className="text-red-600 hover:text-red-700"
                          >
                            <XCircle className="h-3 w-3 mr-1" />
                            Cancel
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBookingAction(booking.id, "reschedule")}
                          >
                            <Calendar className="h-3 w-3 mr-1" />
                            Reschedule
                          </Button>
                        </>
                      )}

                      {(booking.status === "accepted" || booking.status === "completed") && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBookingAction(booking.id, "contact")}
                        >
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Contact
                        </Button>
                      )}

                      {booking.status === "completed" && (
                        <Button variant="outline" size="sm">
                          <Star className="h-3 w-3 mr-1" />
                          Rate Service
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
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No bookings found
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {activeTab === "all"
                      ? "You haven't made any bookings yet"
                      : `No ${activeTab} bookings found`
                    }
                  </p>
                  {activeTab === "all" && (
                    <Button onClick={() => router.push("/search")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Book Your First Service
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}