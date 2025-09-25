"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClientComponentClient } from "@/lib/supabase"
import { TechnicianSearchResult } from "@/lib/types"
import {
  MapPin,
  Search,
  Star,
  Clock,
  Phone,
  Mail,
  Filter,
  IndianRupee,
  Wrench,
  Droplets,
  Snowflake
} from "lucide-react"
import { toast } from "sonner"

const serviceIcons = {
  AC: Snowflake,
  refrigerator: Droplets,
  washing_machine: Wrench,
}

const serviceColors = {
  AC: "bg-blue-100 text-blue-600",
  refrigerator: "bg-green-100 text-green-600",
  washing_machine: "bg-purple-100 text-purple-600",
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [searchLocation, setSearchLocation] = useState(searchParams.get("location") || "")
  const [selectedService, setSelectedService] = useState(searchParams.get("service") || "")
  const [sortBy, setSortBy] = useState("distance")
  const [loading, setLoading] = useState(false)
  const [technicians, setTechnicians] = useState<TechnicianSearchResult[]>([])

  const searchTechnicians = async () => {
    if (!searchLocation.trim()) {
      toast.error("Please enter a location")
      return
    }

    setLoading(true)
    try {
      // For demo purposes, we'll use mock data
      // In a real app, this would call the search_technicians function
      const mockTechnicians: TechnicianSearchResult[] = [
        {
          technician: {
            id: "1",
            user_id: "tech1",
            specialties: ["AC", "refrigerator"],
            service_areas: ["Delhi", "Noida"],
            pricing: { AC: 500, refrigerator: 400, washing_machine: 300 },
            availability: {
              monday: ["09:00-17:00"],
              tuesday: ["09:00-17:00"],
              wednesday: ["09:00-17:00"],
              thursday: ["09:00-17:00"],
              friday: ["09:00-17:00"],
              saturday: ["09:00-14:00"],
            },
            kyc_status: "verified",
            rating: 4.8,
            total_reviews: 127,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          profile: {
            id: "1",
            user_id: "tech1",
            role: "technician",
            full_name: "Rajesh Kumar",
            phone: "+91 9876543210",
            address: "Delhi, India",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          distance: 2.5,
          reviews: [],
        },
        {
          technician: {
            id: "2",
            user_id: "tech2",
            specialties: ["washing_machine", "refrigerator"],
            service_areas: ["Delhi", "Gurgaon"],
            pricing: { AC: 600, refrigerator: 350, washing_machine: 250 },
            availability: {
              monday: ["10:00-18:00"],
              tuesday: ["10:00-18:00"],
              wednesday: ["10:00-18:00"],
              thursday: ["10:00-18:00"],
              friday: ["10:00-18:00"],
              saturday: ["10:00-16:00"],
            },
            kyc_status: "verified",
            rating: 4.6,
            total_reviews: 89,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          profile: {
            id: "2",
            user_id: "tech2",
            role: "technician",
            full_name: "Amit Sharma",
            phone: "+91 9876543211",
            address: "Gurgaon, India",
            location: {
              type: "Point",
              coordinates: [77.0266, 28.4595],
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          distance: 5.2,
          reviews: [],
        },
      ]

      // Filter by service if selected
      const filteredTechnicians = selectedService
        ? mockTechnicians.filter(t => t.technician.specialties.includes(selectedService))
        : mockTechnicians

      // Sort results
      const sortedTechnicians = filteredTechnicians.sort((a, b) => {
        switch (sortBy) {
          case "rating":
            return b.technician.rating - a.technician.rating
          case "price":
            const aPrice = selectedService ? a.technician.pricing[selectedService] || 999 : 999
            const bPrice = selectedService ? b.technician.pricing[selectedService] || 999 : 999
            return aPrice - bPrice
          default:
            return (a.distance || 999) - (b.distance || 999)
        }
      })

      setTechnicians(sortedTechnicians)
    } catch (error) {
      console.error("Error searching technicians:", error)
      toast.error("Failed to search technicians")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (searchLocation) {
      searchTechnicians()
    }
  }, [searchLocation, selectedService])

  const handleBookNow = (technicianId: string) => {
    router.push(`/book?technician=${technicianId}`)
  }

  return (
    <DashboardLayout title="Find Technicians">
      <div className="space-y-6">
        {/* Search Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Filters
            </CardTitle>
            <CardDescription>
              Find the right technician for your needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Enter your area"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">Service Type</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Services</SelectItem>
                    <SelectItem value="AC">Air Conditioner</SelectItem>
                    <SelectItem value="refrigerator">Refrigerator</SelectItem>
                    <SelectItem value="washing_machine">Washing Machine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sort">Sort By</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="distance">Distance</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="price">Price</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button onClick={searchTechnicians} disabled={loading} className="w-full">
                  {loading ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              {technicians.length} Technician{technicians.length !== 1 ? 's' : ''} Found
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {technicians.map((result) => {
              const { technician, profile, distance } = result
              return (
                <Card key={technician.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src="" alt={profile.full_name || ""} />
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {(profile.full_name || "T").substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{profile.full_name}</CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {profile.address}
                            {distance && (
                              <span className="ml-2">• {distance.toFixed(1)} km away</span>
                            )}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        Verified
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {/* Rating and Reviews */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{technician.rating.toFixed(1)}</span>
                          <span className="text-sm text-gray-500">
                            ({technician.total_reviews} reviews)
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">
                            ₹{selectedService ? technician.pricing[selectedService] : "500-1500"}
                          </div>
                          <div className="text-xs text-gray-500">starting price</div>
                        </div>
                      </div>

                      {/* Specialties */}
                      <div>
                        <Label className="text-sm font-medium">Specialties</Label>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {technician.specialties.map((specialty) => {
                            const Icon = serviceIcons[specialty as keyof typeof serviceIcons]
                            const colorClass = serviceColors[specialty as keyof typeof serviceColors]
                            return (
                              <Badge key={specialty} variant="secondary" className={colorClass}>
                                {Icon && <Icon className="h-3 w-3 mr-1" />}
                                {specialty === "AC" ? "Air Conditioner" :
                                 specialty === "refrigerator" ? "Refrigerator" :
                                 "Washing Machine"}
                              </Badge>
                            )
                          })}
                        </div>
                      </div>

                      {/* Contact Info */}
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span>{profile.phone}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Available today</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => router.push(`/technician/${technician.id}`)}
                        >
                          View Profile
                        </Button>
                        <Button
                          className="flex-1"
                          onClick={() => handleBookNow(technician.id)}
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {technicians.length === 0 && !loading && (
            <Card>
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No technicians found
                </h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your search criteria or location
                </p>
                <Button onClick={() => router.push("/dashboard")}>
                  Back to Home
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}