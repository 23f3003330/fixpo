"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { createClientComponentClient } from "@/lib/supabase"
import { Technician, Profile } from "@/lib/types"
import {
  Calendar,
  MapPin,
  Phone,
  Star,
  Clock,
  IndianRupee,
  CheckCircle,
  ArrowLeft,
  AlertCircle,
  User,
  Wrench,
  Home,
  Building
} from "lucide-react"
import { toast } from "sonner"

interface TechnicianWithProfile extends Technician {
  profile: Profile
}

interface BookingFormData {
  device_type: string
  issue_description: string
  customer_address: string
  scheduled_date: string
  scheduled_time: string
  notes: string
  urgency: "normal" | "urgent" | "emergency"
}

export default function BookTechnicianPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClientComponentClient()

  const [technician, setTechnician] = useState<TechnicianWithProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState<BookingFormData>({
    device_type: "",
    issue_description: "",
    customer_address: "",
    scheduled_date: "",
    scheduled_time: "",
    notes: "",
    urgency: "normal",
  })

  const technicianId = searchParams.get("technician")

  useEffect(() => {
    const fetchTechnician = async () => {
      if (!technicianId) {
        router.push("/search")
        return
      }

      try {
        // Mock data for demonstration
        const mockTechnician: TechnicianWithProfile = {
          id: technicianId,
          user_id: "tech1",
          specialties: ["AC", "refrigerator", "washing_machine"],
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
          profile: {
            id: "1",
            user_id: "tech1",
            role: "technician",
            full_name: "Amit Kumar",
            phone: "+91 9876543210",
            address: "123 Main Street, Delhi, India 110001",
            location: {
              type: "Point",
              coordinates: [77.2090, 28.6139],
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        }

        setTechnician(mockTechnician)
      } catch (error) {
        console.error("Error fetching technician:", error)
        toast.error("Failed to load technician details")
        router.push("/search")
      } finally {
        setLoading(false)
      }
    }

    fetchTechnician()
  }, [technicianId, router])

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!technician) return

    // Validation
    if (!formData.device_type || !formData.issue_description || !formData.customer_address || !formData.scheduled_date || !formData.scheduled_time) {
      toast.error("Please fill in all required fields")
      return
    }

    setSubmitting(true)

    try {
      // In a real app, this would create a booking in the database
      const bookingData = {
        technician_id: technician.id,
        device_type: formData.device_type,
        issue_description: formData.issue_description,
        customer_address: formData.customer_address,
        scheduled_date: `${formData.scheduled_date}T${formData.scheduled_time}:00`,
        notes: formData.notes,
        urgency: formData.urgency,
        status: "pending",
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      toast.success("Booking request submitted!", {
        description: "Your booking request has been sent to the technician. You'll be notified once they respond."
      })

      router.push("/bookings")
    } catch (error) {
      console.error("Error creating booking:", error)
      toast.error("Failed to submit booking request")
    } finally {
      setSubmitting(false)
    }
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

  const getUrgencyBadge = (urgency: string) => {
    const configs = {
      normal: { color: "bg-blue-100 text-blue-800", label: "Normal" },
      urgent: { color: "bg-yellow-100 text-yellow-800", label: "Urgent" },
      emergency: { color: "bg-red-100 text-red-800", label: "Emergency" },
    }

    const config = configs[urgency as keyof typeof configs] || configs.normal
    return <Badge className={config.color}>{config.label}</Badge>
  }

  const getMinDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  const getMinTime = () => {
    const now = new Date()
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()

    // If today, set minimum time to current time + 1 hour
    if (formData.scheduled_date === getMinDate()) {
      const minHour = currentHour + 1
      return `${minHour.toString().padStart(2, '0')}:${currentMinute.toString().padStart(2, '0')}`
    }

    return "09:00"
  }

  if (loading) {
    return (
      <DashboardLayout title="Book Technician">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  if (!technician) {
    return (
      <DashboardLayout title="Book Technician">
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Technician not found</h3>
          <p className="text-gray-500 mb-4">The technician you're looking for doesn't exist or is unavailable.</p>
          <Button onClick={() => router.push("/search")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Book Technician">
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Book Technician</h1>
            <p className="text-gray-600">Schedule a repair service with {technician.profile.full_name}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Technician Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Technician Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="" alt={technician.profile.full_name || ""} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                      {(technician.profile.full_name || "T").substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium text-lg">{technician.profile.full_name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{technician.rating}</span>
                      <span className="text-sm text-gray-500">({technician.total_reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{technician.profile.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{technician.profile.address}</span>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">Specialties</Label>
                  <div className="flex flex-wrap gap-2">
                    {technician.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty === "AC" ? "Air Conditioner" :
                         specialty === "refrigerator" ? "Refrigerator" :
                         "Washing Machine"}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">Service Areas</Label>
                  <div className="flex flex-wrap gap-1">
                    {technician.service_areas.map((area) => (
                      <Badge key={area} variant="outline" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">Pricing</Label>
                  <div className="space-y-2">
                    {Object.entries(technician.pricing).map(([device, price]) => (
                      <div key={device} className="flex justify-between items-center">
                        <span className="text-sm">
                          {device === "AC" ? "Air Conditioner" :
                           device === "refrigerator" ? "Refrigerator" :
                           "Washing Machine"}
                        </span>
                        <span className="font-medium">₹{price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Verified Technician</span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">
                    KYC verified and background checked
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
                <CardDescription>
                  Fill in the details for your repair service
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Device Type */}
                  <div className="space-y-2">
                    <Label htmlFor="device_type">Device Type *</Label>
                    <Select
                      value={formData.device_type}
                      onValueChange={(value) => handleInputChange("device_type", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select the device that needs repair" />
                      </SelectTrigger>
                      <SelectContent>
                        {technician.specialties.map((specialty) => (
                          <SelectItem key={specialty} value={specialty}>
                            <div className="flex items-center space-x-2">
                              {getDeviceIcon(specialty)}
                              <span>
                                {specialty === "AC" ? "Air Conditioner" :
                                 specialty === "refrigerator" ? "Refrigerator" :
                                 "Washing Machine"}
                              </span>
                              <span className="text-gray-500">
                                (₹{technician.pricing[specialty as keyof typeof technician.pricing]})
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Urgency */}
                  <div className="space-y-2">
                    <Label>Urgency Level</Label>
                    <Select
                      value={formData.urgency}
                      onValueChange={(value: "normal" | "urgent" | "emergency") => handleInputChange("urgency", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">
                          <div className="flex items-center space-x-2">
                            {getUrgencyBadge("normal")}
                            <span>Normal - Standard response time</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="urgent">
                          <div className="flex items-center space-x-2">
                            {getUrgencyBadge("urgent")}
                            <span>Urgent - Faster response (extra charges may apply)</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="emergency">
                          <div className="flex items-center space-x-2">
                            {getUrgencyBadge("emergency")}
                            <span>Emergency - Immediate attention required</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Issue Description */}
                  <div className="space-y-2">
                    <Label htmlFor="issue_description">Issue Description *</Label>
                    <Textarea
                      id="issue_description"
                      placeholder="Describe the problem you're experiencing with your device..."
                      value={formData.issue_description}
                      onChange={(e) => handleInputChange("issue_description", e.target.value)}
                      rows={4}
                    />
                    <p className="text-sm text-gray-500">
                      Please provide as much detail as possible to help the technician prepare
                    </p>
                  </div>

                  {/* Customer Address */}
                  <div className="space-y-2">
                    <Label htmlFor="customer_address">Service Address *</Label>
                    <Textarea
                      id="customer_address"
                      placeholder="Enter the complete address where the service is needed..."
                      value={formData.customer_address}
                      onChange={(e) => handleInputChange("customer_address", e.target.value)}
                      rows={3}
                    />
                  </div>

                  {/* Schedule Date */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="scheduled_date">Preferred Date *</Label>
                      <Input
                        id="scheduled_date"
                        type="date"
                        min={getMinDate()}
                        value={formData.scheduled_date}
                        onChange={(e) => handleInputChange("scheduled_date", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="scheduled_time">Preferred Time *</Label>
                      <Input
                        id="scheduled_time"
                        type="time"
                        min={getMinTime()}
                        value={formData.scheduled_time}
                        onChange={(e) => handleInputChange("scheduled_time", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any additional information or special instructions..."
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      rows={3}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.back()}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="min-w-32"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Submit Request
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}