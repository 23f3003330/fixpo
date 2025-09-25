"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { createClientComponentClient } from "@/lib/supabase"
import { Technician, Profile, Review } from "@/lib/types"
import {
  MapPin,
  Star,
  Clock,
  Phone,
  Mail,
  ArrowLeft,
  Calendar,
  IndianRupee,
  CheckCircle,
  Wrench,
  Droplets,
  Snowflake,
  MessageSquare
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

interface TechnicianWithProfile {
  technician: Technician
  profile: Profile
  reviews: Review[]
}

export default function TechnicianProfilePage() {
  const params = useParams()
  const router = useRouter()
  const supabase = createClientComponentClient()
  const technicianId = params.id as string

  const [technicianData, setTechnicianData] = useState<TechnicianWithProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedService, setSelectedService] = useState("")

  useEffect(() => {
    const fetchTechnicianData = async () => {
      if (!technicianId) return

      try {
        // For demo purposes, we'll use mock data
        // In a real app, this would fetch from the database
        const mockData: TechnicianWithProfile = {
          technician: {
            id: technicianId,
            user_id: "tech1",
            specialties: ["AC", "refrigerator"],
            service_areas: ["Delhi", "Noida", "Gurgaon"],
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
          reviews: [
            {
              id: "1",
              booking_id: "booking1",
              customer_id: "customer1",
              technician_id: technicianId,
              rating: 5,
              comment: "Excellent service! Very professional and fixed my AC quickly.",
              created_at: new Date(Date.now() - 86400000).toISOString(),
            },
            {
              id: "2",
              booking_id: "booking2",
              customer_id: "customer2",
              technician_id: technicianId,
              rating: 4,
              comment: "Good work on the refrigerator repair. Arrived on time.",
              created_at: new Date(Date.now() - 172800000).toISOString(),
            },
          ],
        }

        setTechnicianData(mockData)
        if (mockData.technician.specialties.length > 0) {
          setSelectedService(mockData.technician.specialties[0])
        }
      } catch (error) {
        console.error("Error fetching technician data:", error)
        toast.error("Failed to load technician profile")
      } finally {
        setLoading(false)
      }
    }

    fetchTechnicianData()
  }, [technicianId])

  const handleBookNow = () => {
    router.push(`/book?technician=${technicianId}&service=${selectedService}`)
  }

  const handleContact = (type: "phone" | "message") => {
    if (type === "phone") {
      window.open(`tel:${technicianData?.profile.phone}`)
    } else {
      // In a real app, this would open a chat interface
      toast.info("Chat feature coming soon!")
    }
  }

  if (loading) {
    return (
      <DashboardLayout title="Technician Profile">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  if (!technicianData) {
    return (
      <DashboardLayout title="Technician Profile">
        <Card>
          <CardContent className="py-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Technician not found
            </h3>
            <p className="text-gray-500 mb-4">
              The technician you're looking for doesn't exist or is unavailable.
            </p>
            <Button onClick={() => router.push("/search")}>
              Back to Search
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  const { technician, profile, reviews } = technicianData

  return (
    <DashboardLayout title="Technician Profile">
      <div className="space-y-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>

        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col items-center md:items-start">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src="" alt={profile.full_name || ""} />
                  <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                    {(profile.full_name || "T").substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                  <h1 className="text-2xl font-bold text-gray-900">{profile.full_name}</h1>
                  <div className="flex items-center gap-1 text-gray-600 mt-1">
                    <MapPin className="h-4 w-4" />
                    <span>{profile.address}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600 mt-1">
                    <Phone className="h-4 w-4" />
                    <span>{profile.phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{technician.rating.toFixed(1)}</div>
                    <div className="text-sm text-gray-500">Rating</div>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-500">({technician.total_reviews})</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      ₹{selectedService ? technician.pricing[selectedService] : "500-1500"}
                    </div>
                    <div className="text-sm text-gray-500">Starting Price</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{technician.specialties.length}</div>
                    <div className="text-sm text-gray-500">Specialties</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {technician.service_areas.length}
                    </div>
                    <div className="text-sm text-gray-500">Service Areas</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    Background Checked
                  </Badge>
                  <Badge variant="outline" className="text-purple-600 border-purple-600">
                    Licensed
                  </Badge>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => handleContact("phone")}
                    className="flex-1"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleContact("message")}
                    className="flex-1"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                  <Button onClick={handleBookNow} className="flex-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Service</CardTitle>
            <CardDescription>
              Choose the type of repair service you need
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {technician.specialties.map((specialty) => {
                const Icon = serviceIcons[specialty as keyof typeof serviceIcons]
                const colorClass = serviceColors[specialty as keyof typeof serviceColors]
                const isSelected = selectedService === specialty
                return (
                  <Card
                    key={specialty}
                    className={`cursor-pointer transition-all ${
                      isSelected ? "ring-2 ring-blue-500 bg-blue-50" : "hover:shadow-md"
                    }`}
                    onClick={() => setSelectedService(specialty)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${colorClass}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">
                            {specialty === "AC" ? "Air Conditioner" :
                             specialty === "refrigerator" ? "Refrigerator" :
                             "Washing Machine"}
                          </div>
                          <div className="text-sm text-gray-500">
                            ₹{technician.pricing[specialty]}
                          </div>
                        </div>
                        {isSelected && (
                          <CheckCircle className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Service Areas */}
        <Card>
          <CardHeader>
            <CardTitle>Service Areas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {technician.service_areas.map((area) => (
                <Badge key={area} variant="secondary">
                  {area}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Availability */}
        <Card>
          <CardHeader>
            <CardTitle>Availability</CardTitle>
            <CardDescription>
              This technician is available during these hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Object.entries(technician.availability).map(([day, hours]) => (
                <div key={day} className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="font-medium capitalize text-sm">{day}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {hours.length > 0 ? hours.join(", ") : "Not available"}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reviews */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Reviews</CardTitle>
            <CardDescription>
              What customers say about this technician
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "text-yellow-500 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {review.comment && (
                    <p className="text-gray-700">{review.comment}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}