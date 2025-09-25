import React, { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'
import { NotificationProvider } from '@/components/notifications/notification-provider'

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
  get: jest.fn((key) => params[key] || null),
  getAll: jest.fn((key) => params[key] ? [params[key]] : []),
  has: jest.fn((key) => key in params),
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

export const waitForAsync = (ms: number = 0) =>
  new Promise(resolve => setTimeout(resolve, ms))

// Component test helpers
export const setupComponentTest = (Component: React.ComponentType<any>, props = {}) => {
  const mockRouter = createMockRouter()
  const mockSearchParams = createMockSearchParams()

  // Mock Next.js hooks
  jest.doMock('next/navigation', () => ({
    useRouter: () => mockRouter,
    useSearchParams: () => mockSearchParams,
    usePathname: () => '/',
  }))

  const utils = customRender(<Component {...props} />)

  return {
    ...utils,
    mockRouter,
    mockSearchParams,
  }
}

// Form test helpers
export const fillFormField = (utils: any, name: string, value: string) => {
  const input = utils.getByRole('textbox', { name }) || utils.getByLabelText(name)
  if (input) {
    utils.fireEvent.change(input, { target: { value } })
  }
}

export const selectFromDropdown = (utils: any, label: string, value: string) => {
  const select = utils.getByLabelText(label)
  if (select) {
    utils.fireEvent.mouseDown(select)
    const option = utils.getByText(value)
    utils.fireEvent.click(option)
  }
}

export const submitForm = (utils: any) => {
  const submitButton = utils.getByRole('button', { name: /submit|save|create/i })
  if (submitButton) {
    utils.fireEvent.click(submitButton)
  }
}

// API mock helpers
export const mockApiResponse = (data: any, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: jest.fn(() => Promise.resolve(data)),
  text: jest.fn(() => Promise.resolve(JSON.stringify(data))),
})

export const mockApiError = (message = 'API Error', status = 500) => ({
  ok: false,
  status,
  json: jest.fn(() => Promise.resolve({ error: message })),
  text: jest.fn(() => Promise.resolve(message)),
})

// Auth test helpers
export const mockAuthUser = (user = mockUser) => ({
  data: { user },
  error: null,
})

export const mockAuthError = (error = 'Authentication failed') => ({
  data: { user: null },
  error,
})

// Local storage helpers for tests
export const mockLocalStorage = () => {
  const storage: Record<string, string> = {}

  return {
    getItem: jest.fn((key: string) => storage[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      storage[key] = value
    }),
    removeItem: jest.fn((key: string) => {
      delete storage[key]
    }),
    clear: jest.fn(() => {
      Object.keys(storage).forEach(key => delete storage[key])
    }),
  }
}

// Snapshot testing helper
export const createSnapshotTest = (Component: React.ComponentType<any>, name: string) => {
  test(`${name} matches snapshot`, () => {
    const { container } = customRender(<Component />)
    expect(container.firstChild).toMatchSnapshot()
  })
}

// Accessibility testing helper
export const testAccessibility = (utils: any, componentName: string) => {
  test(`${componentName} is accessible`, async () => {
    const { container } = utils

    // Check for basic accessibility attributes
    expect(container).toBeInTheDocument()

    // Check for proper heading structure
    const headings = container.querySelectorAll('h1, h2, h3, h4, h5, h6')
    expect(headings.length).toBeGreaterThan(0)

    // Check for alt text on images
    const images = container.querySelectorAll('img')
    images.forEach(img => {
      expect(img).toHaveAttribute('alt')
    })

    // Check for proper form labels
    const inputs = container.querySelectorAll('input, textarea, select')
    inputs.forEach(input => {
      const hasLabel = !!input.getAttribute('aria-label') ||
                      !!input.getAttribute('aria-labelledby') ||
                      !!container.querySelector(`label[for="${input.id}"]`)
      expect(hasLabel).toBe(true)
    })
  })
}

export * from '@testing-library/react'
export { customRender as render }
export { mockUser, mockTechnician, mockBooking, mockNotification }