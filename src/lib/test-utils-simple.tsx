import React, { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'
import { NotificationProvider } from '@/components/notifications/notification-provider'

// Custom render function that includes all providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  withTheme?: boolean
  withAuth?: boolean
  withNotifications?: boolean
}

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AuthProvider>
        <NotificationProvider>
          {children}
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

const customRender = (
  ui: ReactElement,
  options: CustomRenderOptions = {}
) => {
  const {
    withTheme = true,
    withAuth = true,
    withNotifications = true,
    ...renderOptions
  } = options

  let Wrapper: React.ComponentType<{ children: React.ReactNode }> = ({ children }) => <>{children}</>

  if (withTheme || withAuth || withNotifications) {
    Wrapper = ({ children }) => (
      <AllTheProviders>
        {children}
      </AllTheProviders>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}

// Mock data factories
export const mockUserData = {
  id: 'user-123',
  email: 'test@example.com',
  user_metadata: {
    full_name: 'Test User',
    phone: '+91 9876543210',
  },
}

export const mockTechnicianData = {
  id: 'tech-123',
  user_id: 'user-456',
  specialties: ['AC', 'refrigerator', 'washing_machine'],
  service_areas: ['Delhi', 'Noida'],
  pricing: { AC: 500, refrigerator: 400, washing_machine: 300 },
  availability: {
    monday: ['09:00-17:00'],
    tuesday: ['09:00-17:00'],
  },
  kyc_status: 'verified' as const,
  rating: 4.8,
  total_reviews: 127,
  is_active: true,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  profile: {
    id: 'profile-123',
    user_id: 'user-456',
    role: 'technician' as const,
    full_name: 'Amit Kumar',
    phone: '+91 9876543210',
    address: '123 Main Street, Delhi',
    location: {
      type: 'Point' as const,
      coordinates: [77.2090, 28.6139],
    },
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
}

export const mockBookingData = {
  id: 'booking-123',
  customer_id: 'customer-456',
  technician_id: 'tech-123',
  device_type: 'AC' as const,
  status: 'pending' as const,
  scheduled_date: '2024-01-15T10:00:00Z',
  customer_address: '456 Oak Avenue, Delhi',
  customer_location: {
    type: 'Point' as const,
    coordinates: [77.2090, 28.6139],
  },
  issue_description: 'AC not cooling properly',
  notes: 'Urgent repair needed',
  created_at: '2024-01-10T00:00:00Z',
  updated_at: '2024-01-10T00:00:00Z',
}

export const mockNotificationData = {
  id: 'notif-123',
  type: 'booking_request' as const,
  title: 'New Booking Request',
  message: 'You have a new repair request',
  read: false,
  created_at: '2024-01-10T00:00:00Z',
}

// Test helper functions
export const createMockRouter = (overrides = {}) => ({
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
  ...overrides,
})

export const createMockSearchParams = (params = {}) => ({
  get: jest.fn((key: string) => params[key as keyof typeof params] || null),
  getAll: jest.fn((key: string) => params[key as keyof typeof params] ? [params[key as keyof typeof params]] : []),
  has: jest.fn((key: string) => key in params),
  ...Object.fromEntries(Object.entries(params).map(([key, value]) => [key, value])),
})

export const createMockEvent = (type: string, options: any = {}) => ({
  type,
  preventDefault: jest.fn(),
  stopPropagation: jest.fn(),
  target: { value: '', ...options },
  currentTarget: { value: '', ...options },
  ...options,
})

export * from '@testing-library/react'
export { customRender as render }