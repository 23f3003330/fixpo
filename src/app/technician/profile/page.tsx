"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { createClientComponentClient } from "@/lib/supabase"
import { Technician, Profile } from "@/lib/types"
import {
  ArrowLeft,
  Save,
  MapPin,
  Phone,
  Star,
  IndianRupee,
  Wrench,
  Droplets,
  Snowflake,
  CheckCircle,
  X
} from "lucide-react"
import { toast } from "sonner"

const profileSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(5, "Please enter a valid address"),
  serviceAreas: z.array(z.string()).min(1, "Please select at least one service area"),
  specialties: z.array(z.string()).min(1, "Please select at least one specialty"),
  pricing: z.object({
    AC: z.number().min(1, "AC price must be greater than 0"),
    refrigerator: z.number().min(1, "Refrigerator price must be greater than 0"),
    washing_machine: z.number().min(1, "Washing machine price must be greater than 0"),
  }),
  isActive: z.boolean(),
})

type ProfileForm = z.infer<typeof profileSchema>

const serviceOptions = [
  { value: "AC", label: "Air Conditioner", icon: Snowflake, color: "bg-blue-100 text-blue-600" },
  { value: "refrigerator", label: "Refrigerator", icon: Droplets, color: "bg-green-100 text-green-600" },
  { value: "washing_machine", label: "Washing Machine", icon: Wrench, color: "bg-purple-100 text-purple-600" },
]

const areaOptions = [
  "Delhi", "Noida", "Gurgaon", "Faridabad", "Ghaziabad", "Greater Noida"
]

export default function TechnicianProfilePage() {
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [selectedAreas, setSelectedAreas] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      address: "",
      serviceAreas: [],
      specialties: [],
      pricing: {
        AC: 500,
        refrigerator: 400,
        washing_machine: 300,
      },
      isActive: true,
    },
  })

  const pricing = watch("pricing")
  const isActive = watch("isActive")

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // For demo purposes, we'll use mock data
        // In a real app, this would fetch from the database
        const mockProfile: Profile = {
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
        }

        const mockTechnician: Technician = {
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
        }

        // Set form values
        setValue("fullName", mockProfile.full_name || "")
        setValue("phone", mockProfile.phone || "")
        setValue("address", mockProfile.address || "")
        setValue("serviceAreas", mockTechnician.service_areas)
        setValue("specialties", mockTechnician.specialties)
        setValue("pricing", {
          AC: mockTechnician.pricing.AC || 500,
          refrigerator: mockTechnician.pricing.refrigerator || 400,
          washing_machine: mockTechnician.pricing.washing_machine || 300,
        })
        setValue("isActive", mockTechnician.is_active)

        setSelectedSpecialties(mockTechnician.specialties)
        setSelectedAreas(mockTechnician.service_areas)
      } catch (error) {
        console.error("Error fetching profile:", error)
        toast.error("Failed to load profile data")
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [setValue])

  const handleSpecialtyToggle = (specialty: string) => {
    const newSpecialties = selectedSpecialties.includes(specialty)
      ? selectedSpecialties.filter(s => s !== specialty)
      : [...selectedSpecialties, specialty]

    setSelectedSpecialties(newSpecialties)
    setValue("specialties", newSpecialties)
  }

  const handleAreaToggle = (area: string) => {
    const newAreas = selectedAreas.includes(area)
      ? selectedAreas.filter(a => a !== area)
      : [...selectedAreas, area]

    setSelectedAreas(newAreas)
    setValue("serviceAreas", newAreas)
  }

  const onSubmit = async (data: ProfileForm) => {
    setSaving(true)
    try {
      // In a real app, this would update the database
      // For demo purposes, we'll just show a success message

      await new Promise(resolve => setTimeout(resolve, 1000))

      toast.success("Profile updated successfully!", {
        description: "Your profile has been saved and will be visible to customers.",
      })
    } catch (error) {
      console.error("Error updating profile:", error)
      toast.error("Failed to update profile", {
        description: "Please try again or contact support.",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout title="Profile Management">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Profile Management">
      <div className="space-y-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Update your personal information and contact details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  {...register("address")}
                />
                {errors.address && (
                  <p className="text-sm text-destructive">{errors.address.message}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Profile Status</Label>
                  <p className="text-sm text-gray-500">
                    {isActive ? "Your profile is visible to customers" : "Your profile is hidden from customers"}
                  </p>
                </div>
                <Switch
                  checked={isActive}
                  onCheckedChange={(checked: boolean) => setValue("isActive", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Service Areas */}
          <Card>
            <CardHeader>
              <CardTitle>Service Areas</CardTitle>
              <CardDescription>
                Select the areas where you provide services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {areaOptions.map((area) => (
                  <div
                    key={area}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedAreas.includes(area)
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => handleAreaToggle(area)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{area}</span>
                      {selectedAreas.includes(area) && (
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {errors.serviceAreas && (
                <p className="text-sm text-destructive mt-2">{errors.serviceAreas.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Specialties */}
          <Card>
            <CardHeader>
              <CardTitle>Specialties</CardTitle>
              <CardDescription>
                Select the types of appliances you repair
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {serviceOptions.map((service) => {
                  const Icon = service.icon
                  const isSelected = selectedSpecialties.includes(service.value)

                  return (
                    <div
                      key={service.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => handleSpecialtyToggle(service.value)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${service.color}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{service.label}</div>
                          <div className="text-sm text-gray-500">
                            ₹{pricing[service.value as keyof typeof pricing] || 0}
                          </div>
                        </div>
                        {isSelected && (
                          <CheckCircle className="h-5 w-5 text-blue-500" />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
              {errors.specialties && (
                <p className="text-sm text-destructive mt-2">{errors.specialties.message}</p>
              )}
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>
                Set your starting prices for each service type
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {serviceOptions.map((service) => {
                  const Icon = service.icon
                  const priceKey = service.value as keyof typeof pricing

                  return (
                    <div key={service.value} className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        {service.label} Price
                      </Label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          type="number"
                          className="pl-10"
                          value={pricing[priceKey] || 0}
                          onChange={(e) => setValue(`pricing.${priceKey}`, parseInt(e.target.value) || 0)}
                        />
                      </div>
                      {errors.pricing?.[priceKey] && (
                        <p className="text-sm text-destructive">
                          {errors.pricing[priceKey]?.message}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> These are starting prices. Final cost may vary based on parts needed and complexity of repair.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              <Save className="h-4 w-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}