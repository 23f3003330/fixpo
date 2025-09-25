"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { MainLayout } from "./main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { createClientComponentClient } from "@/lib/supabase"
import { Profile, Technician } from "@/lib/types"
import { Loader2, MapPin, Star, Clock, Wrench } from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user } = useAuth()
  const router = useRouter()
  const supabase = createClientComponentClient()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [technician, setTechnician] = useState<Technician | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return

      try {
        // Fetch profile
        const { data: profileData } = await supabase
          .from("profiles")
          .select("*")
          .eq("user_id", user.id)
          .single()

        if (profileData) {
          setProfile(profileData)

          // If user is a technician, fetch technician data
          if (profileData.role === "technician") {
            const { data: technicianData } = await supabase
              .from("technicians")
              .select("*")
              .eq("user_id", user.id)
              .single()

            if (technicianData) {
              setTechnician(technicianData)
            }
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [user, supabase])

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive"
      case "technician":
        return "default"
      default:
        return "secondary"
    }
  }

  if (loading) {
    return (
      <MainLayout title={title}>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout title={title}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">
                  Welcome back, {profile?.full_name || user?.email?.split("@")[0]}!
                </CardTitle>
                <CardDescription>
                  {profile?.role === "technician"
                    ? "Manage your services and bookings"
                    : "Find and book trusted technicians"
                  }
                </CardDescription>
              </div>
              <Badge variant={getRoleBadgeVariant(profile?.role || "customer")}>
                {profile?.role || "customer"}
              </Badge>
            </div>
          </CardHeader>
          {profile?.role === "technician" && technician && (
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">
                    {technician.rating.toFixed(1)} rating ({technician.total_reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Wrench className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">
                    {technician.specialties.length} specialt{technician.specialties.length === 1 ? 'y' : 'ies'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-green-500" />
                  <span className="text-sm">
                    {technician.service_areas.length} service area{technician.service_areas.length === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Main Content */}
        {children}
      </div>
    </MainLayout>
  )
}