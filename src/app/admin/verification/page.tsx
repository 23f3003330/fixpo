"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { createClientComponentClient } from "@/lib/supabase"
import { Technician, Profile } from "@/lib/types"
import {
  CheckCircle,
  XCircle,
  Eye,
  FileText,
  MapPin,
  Phone,
  Mail,
  Calendar,
  IndianRupee,
  Clock,
  UserCheck,
  AlertTriangle,
  Download
} from "lucide-react"
import { toast } from "sonner"

interface VerificationRequest extends Technician {
  profile: Profile
  documents?: {
    id_proof: string
    address_proof: string
    certification: string
  }
}

export default function AdminVerificationPage() {
  const router = useRouter()
  const supabase = createClientComponentClient()

  const [pendingRequests, setPendingRequests] = useState<VerificationRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<VerificationRequest | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    const fetchVerificationRequests = async () => {
      try {
        // Mock data for demonstration
        const mockRequests: VerificationRequest[] = [
          {
            id: "1",
            user_id: "tech_pending_1",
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
            kyc_status: "pending",
            rating: 0,
            total_reviews: 0,
            is_active: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            profile: {
              id: "1",
              user_id: "tech_pending_1",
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
            documents: {
              id_proof: "aadhar_card.pdf",
              address_proof: "electricity_bill.pdf",
              certification: "diploma_certificate.pdf",
            },
          },
          {
            id: "2",
            user_id: "tech_pending_2",
            specialties: ["washing_machine", "refrigerator"],
            service_areas: ["Delhi", "Faridabad"],
            pricing: { AC: 600, refrigerator: 350, washing_machine: 250 },
            availability: {
              monday: ["10:00-18:00"],
              tuesday: ["10:00-18:00"],
              wednesday: ["10:00-18:00"],
              thursday: ["10:00-18:00"],
              friday: ["10:00-18:00"],
              saturday: ["10:00-16:00"],
            },
            kyc_status: "pending",
            rating: 0,
            total_reviews: 0,
            is_active: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            profile: {
              id: "2",
              user_id: "tech_pending_2",
              role: "technician",
              full_name: "Rajesh Singh",
              phone: "+91 9876543211",
              address: "456 Oak Avenue, Noida, India 201301",
              location: {
                type: "Point",
                coordinates: [77.2090, 28.6139],
              },
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            documents: {
              id_proof: "pan_card.pdf",
              address_proof: "rent_agreement.pdf",
              certification: "iti_certificate.pdf",
            },
          },
        ]

        setPendingRequests(mockRequests)
      } catch (error) {
        console.error("Error fetching verification requests:", error)
        toast.error("Failed to load verification requests")
      } finally {
        setLoading(false)
      }
    }

    fetchVerificationRequests()
  }, [supabase])

  const handleVerificationAction = async (requestId: string, action: "approve" | "reject", reason?: string) => {
    setActionLoading(true)
    try {
      // In a real app, this would update the technician's KYC status in the database
      setPendingRequests(prev => prev.filter(req => req.id !== requestId))

      if (selectedRequest?.id === requestId) {
        setSelectedRequest(null)
      }

      toast.success(
        action === "approve" ? "Technician approved!" : "Technician rejected",
        {
          description: action === "approve"
            ? "The technician has been verified and can now accept bookings."
            : `Application rejected${reason ? `: ${reason}` : ""}`
        }
      )
    } catch (error) {
      toast.error("Failed to update verification status")
    } finally {
      setActionLoading(false)
    }
  }

  const handleViewDetails = (request: VerificationRequest) => {
    setSelectedRequest(request)
  }

  if (loading) {
    return (
      <DashboardLayout title="Technician Verification">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Technician Verification">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Technician Verification</h1>
            <p className="text-gray-600">Review and approve technician applications</p>
          </div>
          <Badge variant="secondary" className="text-sm">
            {pendingRequests.length} pending
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Request List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Pending Requests</CardTitle>
                <CardDescription>
                  Click on a request to view details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingRequests.map((request) => (
                    <div
                      key={request.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedRequest?.id === request.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => handleViewDetails(request)}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="" alt={request.profile.full_name || ""} />
                          <AvatarFallback className="bg-blue-100 text-blue-600">
                            {(request.profile.full_name || "T").substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{request.profile.full_name}</p>
                          <p className="text-sm text-gray-500 truncate">{request.profile.phone}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {request.specialties.slice(0, 2).map((specialty) => (
                              <Badge key={specialty} variant="outline" className="text-xs">
                                {specialty === "AC" ? "AC" :
                                 specialty === "refrigerator" ? "Refrig." :
                                 "Wash. Mach."}
                              </Badge>
                            ))}
                            {request.specialties.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{request.specialties.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {pendingRequests.length === 0 && (
                    <div className="text-center py-8">
                      <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        All caught up!
                      </h3>
                      <p className="text-gray-500">
                        No pending verification requests at the moment.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Request Details */}
          <div className="lg:col-span-2">
            {selectedRequest ? (
              <div className="space-y-6">
                {/* Request Header */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src="" alt={selectedRequest.profile.full_name || ""} />
                          <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                            {(selectedRequest.profile.full_name || "T").substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-xl">{selectedRequest.profile.full_name}</CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {selectedRequest.profile.phone}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-sm">
                        Applied {new Date(selectedRequest.created_at).toLocaleDateString()}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>

                <Tabs defaultValue="personal" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="personal">Personal Info</TabsTrigger>
                    <TabsTrigger value="services">Services</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                    <TabsTrigger value="verification">Verification</TabsTrigger>
                  </TabsList>

                  <TabsContent value="personal" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-700">Full Name</label>
                            <p className="text-sm text-gray-900">{selectedRequest.profile.full_name}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Phone Number</label>
                            <p className="text-sm text-gray-900">{selectedRequest.profile.phone}</p>
                          </div>
                          <div className="md:col-span-2">
                            <label className="text-sm font-medium text-gray-700">Address</label>
                            <p className="text-sm text-gray-900">{selectedRequest.profile.address}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Location</label>
                            <p className="text-sm text-gray-900">
                              {selectedRequest.profile.location?.coordinates[1].toFixed(4)}, {selectedRequest.profile.location?.coordinates[0].toFixed(4)}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-700">Applied Date</label>
                            <p className="text-sm text-gray-900">
                              {new Date(selectedRequest.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="services" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Service Information</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Specialties</label>
                          <div className="flex flex-wrap gap-2">
                            {selectedRequest.specialties.map((specialty) => (
                              <Badge key={specialty} className="text-sm">
                                {specialty === "AC" ? "Air Conditioner" :
                                 specialty === "refrigerator" ? "Refrigerator" :
                                 "Washing Machine"}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Service Areas</label>
                          <div className="flex flex-wrap gap-2">
                            {selectedRequest.service_areas.map((area) => (
                              <Badge key={area} variant="outline" className="text-sm">
                                {area}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Pricing</label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {Object.entries(selectedRequest.pricing).map(([device, price]) => (
                              <div key={device} className="p-3 border rounded-lg">
                                <div className="text-sm font-medium text-gray-700">
                                  {device === "AC" ? "Air Conditioner" :
                                   device === "refrigerator" ? "Refrigerator" :
                                   "Washing Machine"}
                                </div>
                                <div className="text-lg font-bold text-gray-900">₹{price}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">Availability</label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {Object.entries(selectedRequest.availability).map(([day, hours]) => (
                              <div key={day} className="flex justify-between items-center p-2 border rounded">
                                <span className="text-sm font-medium capitalize">{day}</span>
                                <span className="text-sm text-gray-600">{hours.join(", ")}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="documents" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Verification Documents</CardTitle>
                        <CardDescription>
                          Review the submitted documents for verification
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {selectedRequest.documents ? (
                          <>
                            <div className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <FileText className="h-8 w-8 text-blue-600" />
                                <div>
                                  <p className="font-medium">ID Proof</p>
                                  <p className="text-sm text-gray-500">{selectedRequest.documents.id_proof}</p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <FileText className="h-8 w-8 text-green-600" />
                                <div>
                                  <p className="font-medium">Address Proof</p>
                                  <p className="text-sm text-gray-500">{selectedRequest.documents.address_proof}</p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <FileText className="h-8 w-8 text-purple-600" />
                                <div>
                                  <p className="font-medium">Certification</p>
                                  <p className="text-sm text-gray-500">{selectedRequest.documents.certification}</p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-8">
                            <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                            <p className="text-gray-500">No documents submitted</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="verification" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Verification Decision</CardTitle>
                        <CardDescription>
                          Approve or reject this technician application
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Button
                            onClick={() => handleVerificationAction(selectedRequest.id, "approve")}
                            disabled={actionLoading}
                            className="h-12"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            {actionLoading ? "Processing..." : "Approve Application"}
                          </Button>
                          <Button
                            variant="destructive"
                            onClick={() => handleVerificationAction(selectedRequest.id, "reject")}
                            disabled={actionLoading}
                            className="h-12"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            {actionLoading ? "Processing..." : "Reject Application"}
                          </Button>
                        </div>

                        <Separator />

                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Notes (Optional)
                          </label>
                          <textarea
                            className="w-full p-3 border border-gray-300 rounded-md text-sm"
                            rows={3}
                            placeholder="Add any notes about this verification decision..."
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Select a Request
                    </h3>
                    <p className="text-gray-500">
                      Choose a pending verification request from the list to view details
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}