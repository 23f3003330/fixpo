"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClientComponentClient } from "@/lib/supabase"
import { Profile } from "@/lib/types"
import {
  Search,
  Filter,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  Users,
  UserCheck,
  UserX,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MoreHorizontal
} from "lucide-react"
import { toast } from "sonner"

interface UserWithStats extends Profile {
  bookings_count?: number
  last_active?: string
  status: "active" | "suspended" | "inactive"
}

export default function AdminUsersPage() {
  const supabase = createClientComponentClient()

  const [users, setUsers] = useState<UserWithStats[]>([])
  const [filteredUsers, setFilteredUsers] = useState<UserWithStats[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Mock data for demonstration
        const mockUsers: UserWithStats[] = [
          {
            id: "1",
            user_id: "customer1",
            role: "customer",
            full_name: "Priya Sharma",
            phone: "+91 9876543210",
            address: "123 Main Street, Delhi, India 110001",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date(Date.now() - 2592000000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
            bookings_count: 5,
            last_active: new Date(Date.now() - 86400000).toISOString(),
            status: "active",
          },
          {
            id: "2",
            user_id: "tech1",
            role: "technician",
            full_name: "Amit Kumar",
            phone: "+91 9876543211",
            address: "456 Oak Avenue, Noida, India 201301",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date(Date.now() - 5184000000).toISOString(),
            updated_at: new Date(Date.now() - 3600000).toISOString(),
            bookings_count: 23,
            last_active: new Date(Date.now() - 3600000).toISOString(),
            status: "active",
          },
          {
            id: "3",
            user_id: "customer2",
            role: "customer",
            full_name: "Rajesh Singh",
            phone: "+91 9876543212",
            address: "789 Pine Road, Gurgaon, India 122001",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date(Date.now() - 1728000000).toISOString(),
            updated_at: new Date(Date.now() - 172800000).toISOString(),
            bookings_count: 2,
            last_active: new Date(Date.now() - 172800000).toISOString(),
            status: "inactive",
          },
          {
            id: "4",
            user_id: "tech2",
            role: "technician",
            full_name: "Vikram Patel",
            phone: "+91 9876543213",
            address: "321 Elm Street, Delhi, India 110002",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date(Date.now() - 7776000000).toISOString(),
            updated_at: new Date(Date.now() - 86400000).toISOString(),
            bookings_count: 15,
            last_active: new Date(Date.now() - 86400000).toISOString(),
            status: "active",
          },
          {
            id: "5",
            user_id: "customer3",
            role: "customer",
            full_name: "Anita Gupta",
            phone: "+91 9876543214",
            address: "654 Cedar Lane, Faridabad, India 121001",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date(Date.now() - 864000000).toISOString(),
            updated_at: new Date(Date.now() - 259200000).toISOString(),
            bookings_count: 1,
            last_active: new Date(Date.now() - 259200000).toISOString(),
            status: "suspended",
          },
        ]

        setUsers(mockUsers)
        setFilteredUsers(mockUsers)
      } catch (error) {
        console.error("Error fetching users:", error)
        toast.error("Failed to load users")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [supabase])

  useEffect(() => {
    let filtered = users

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        (user.full_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.phone || "").includes(searchTerm) ||
        (user.address || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Apply role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(user => user.status === statusFilter)
    }

    setFilteredUsers(filtered)
  }, [users, searchTerm, roleFilter, statusFilter])

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      customer: { color: "bg-blue-100 text-blue-800", label: "Customer" },
      technician: { color: "bg-green-100 text-green-800", label: "Technician" },
      admin: { color: "bg-purple-100 text-purple-800", label: "Admin" },
    }

    const config = roleConfig[role as keyof typeof roleConfig] || roleConfig.customer

    return (
      <Badge className={config.color}>
        {config.label}
      </Badge>
    )
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: "bg-green-100 text-green-800", icon: CheckCircle },
      inactive: { color: "bg-gray-100 text-gray-800", icon: XCircle },
      suspended: { color: "bg-red-100 text-red-800", icon: Ban },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.inactive
    const Icon = config.icon

    return (
      <Badge className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const handleUserAction = async (userId: string, action: "suspend" | "activate" | "delete") => {
    try {
      // In a real app, this would update the user's status in the database
      setUsers(prev => prev.map(user =>
        user.id === userId
          ? {
              ...user,
              status: action === "suspend" ? "suspended" : action === "activate" ? "active" : user.status
            }
          : user
      ))

      toast.success(
        action === "suspend" ? "User suspended" :
        action === "activate" ? "User activated" :
        "User deleted",
        {
          description: `User ${action === "suspend" ? "suspended" : action === "activate" ? "activated" : "deleted"} successfully`
        }
      )
    } catch (error) {
      toast.error("Failed to update user status")
    }
  }

  const getUserStats = () => {
    const total = users.length
    const customers = users.filter(u => u.role === "customer").length
    const technicians = users.filter(u => u.role === "technician").length
    const active = users.filter(u => u.status === "active").length
    const suspended = users.filter(u => u.status === "suspended").length

    return { total, customers, technicians, active, suspended }
  }

  const stats = getUserStats()

  if (loading) {
    return (
      <DashboardLayout title="User Management">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="User Management">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <p className="text-gray-600">Manage and monitor all platform users</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <UserCheck className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Customers</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.customers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <UserCheck className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Technicians</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.technicians}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Ban className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Suspended</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.suspended}</p>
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
                    placeholder="Search users by name, phone, or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="customer">Customers</SelectItem>
                  <SelectItem value="technician">Technicians</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle>Users ({filteredUsers.length})</CardTitle>
            <CardDescription>
              {searchTerm || roleFilter !== "all" || statusFilter !== "all"
                ? "Filtered results"
                : "All users across the platform"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="" alt={user.full_name || ""} />
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {(user.full_name || "U").substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium">{user.full_name}</h3>
                          {getRoleBadge(user.role)}
                          {getStatusBadge(user.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span>{user.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span className="truncate">{user.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            <span>Joined {new Date(user.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <span>Bookings: {user.bookings_count || 0}</span>
                          <span>Last active: {user.last_active ? new Date(user.last_active).toLocaleDateString() : "Never"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      {user.status === "active" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUserAction(user.id, "suspend")}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Ban className="h-3 w-3 mr-1" />
                          Suspend
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUserAction(user.id, "activate")}
                          className="text-green-600 hover:text-green-700"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Activate
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filteredUsers.length === 0 && (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No users found
                  </h3>
                  <p className="text-gray-500">
                    {searchTerm || roleFilter !== "all" || statusFilter !== "all"
                      ? "Try adjusting your filters to see more results"
                      : "No users have registered yet"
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