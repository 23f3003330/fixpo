// Database Types
export interface Profile {
  id: string
  user_id: string
  role: 'customer' | 'technician' | 'admin'
  full_name: string | null
  phone: string | null
  address: string | null
  location: {
    type: 'Point'
    coordinates: [number, number]
  } | null
  created_at: string
  updated_at: string
}

export interface Technician {
  id: string
  user_id: string
  specialties: string[]
  service_areas: string[]
  pricing: Record<string, number>
  availability: Record<string, string[]>
  kyc_status: 'pending' | 'verified' | 'rejected'
  rating: number
  total_reviews: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  customer_id: string
  technician_id: string
  device_type: 'AC' | 'refrigerator' | 'washing_machine'
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled'
  scheduled_date: string
  customer_address: string
  customer_location: {
    type: 'Point'
    coordinates: [number, number]
  } | null
  issue_description: string
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  booking_id: string
  customer_id: string
  technician_id: string
  rating: number
  comment: string | null
  created_at: string
}

// Form Types
export interface SignUpForm {
  email: string
  password: string
  fullName: string
  phone: string
  role: 'customer' | 'technician'
}

export interface SignInForm {
  email: string
  password: string
}

export interface TechnicianProfileForm {
  specialties: string[]
  serviceAreas: string[]
  pricing: Record<string, number>
  availability: Record<string, string[]>
}

export interface BookingForm {
  deviceType: 'AC' | 'refrigerator' | 'washing_machine'
  issueDescription: string
  scheduledDate: string
  address: string
  notes?: string
}

// API Response Types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  hasMore: boolean
}

// Search and Filter Types
export interface SearchFilters {
  deviceType?: 'AC' | 'refrigerator' | 'washing_machine'
  location?: {
    lat: number
    lng: number
    radius?: number
  }
  rating?: number
  priceRange?: {
    min: number
    max: number
  }
  availability?: string[]
}

export interface TechnicianSearchResult {
  technician: Technician
  profile: Profile
  distance?: number
  reviews: Review[]
}