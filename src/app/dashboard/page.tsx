"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { createClientComponentClient } from "@/lib/supabase"
import { Profile } from "@/lib/types"
import {
  MapPin,
  Search,
  Wrench,
  Droplets,
  Snowflake,
  Clock,
  Star,
  IndianRupee
} from "lucide-react"
import { toast } from "sonner"

const services = [
  {
    id: "AC",
    name: "Air Conditioner",
    description: "AC repair and maintenance",
    icon: Snowflake,
    color: "bg-blue-100 text-blue-600",
    price: "₹500-1500",
    duration: "1-2 hours"
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    description: "Fridge repair and servicing",
    icon: Droplets,
    color: "bg-green-100 text-green-600",
    price: "₹400-1200",
    duration: "1-3 hours"
  },
  {
    id: "washing_machine",
    name: "Washing Machine",
    description: "Washing machine repair",
    icon: Wrench,
    color: "bg-purple-100 text-purple-600",
    price: "₹300-1000",
    duration: "1-2 hours"
  }
]

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()
  const supabase = createClientComponentClient()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [location, setLocation] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return

      try {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("user_id", user.id)
          .single()

        if (data) {
          setProfile(data)
        }
      } catch (error) {
        console.error("Error fetching profile:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [user, supabase])

  const handleServiceClick = (serviceId: string) => {
    if (profile?.role === "technician") {
      // Technician viewing - redirect to their profile
      router.push("/profile")
    } else {
      // Customer - search for technicians
      router.push(`/search?service=${serviceId}`)
    }
  }

  const handleLocationSearch = () => {
    if (!location.trim()) {
      toast.error("Please enter a location")
      return
    }
    router.push(`/search?location=${encodeURIComponent(location)}`)
  }

  return (
    <DashboardLayout title="Home">
      <div className="space-y-6">
        {/* Location Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Current Location
            </CardTitle>
            <CardDescription>
              Enter your location to find nearby technicians
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="Enter your city or area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleLocationSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Services Grid */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card
                  key={service.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleServiceClick(service.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-lg ${service.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline">
                        {profile?.role === "technician" ? "Manage" : "Book"}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1 text-green-600">
                          <IndianRupee className="h-3 w-3" />
                          <span className="font-medium">{service.price}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="h-3 w-3" />
                          <span>{service.duration}</span>
                        </div>
                      </div>
                      <Button
                        className="w-full"
                        variant={profile?.role === "technician" ? "outline" : "default"}
                      >
                        {profile?.role === "technician" ? "View My Services" : "Find Technicians"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Quick Stats */}
        {profile?.role === "customer" && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">0</div>
                  <div className="text-sm text-gray-500">Total Bookings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">0</div>
                  <div className="text-sm text-gray-500">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">0.0</div>
                  <div className="text-sm text-gray-500">Avg Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">₹0</div>
                  <div className="text-sm text-gray-500">Total Spent</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {profile?.role === "technician" && (
          <Card>
            <CardHeader>
              <CardTitle>Technician Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">0</div>
                  <div className="text-sm text-gray-500">Active Bookings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">0</div>
                  <div className="text-sm text-gray-500">Completed Jobs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">0.0</div>
                  <div className="text-sm text-gray-500">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">₹0</div>
                  <div className="text-sm text-gray-500">This Month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}