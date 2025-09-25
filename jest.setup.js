// Jest setup file for Repair Directory
import '@testing-library/jest-dom'
import 'jest-fixed-jsdom'

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}

  disconnect() {}

  observe() {}

  unobserve() {}
}

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}

  disconnect() {}

  observe() {}

  unobserve() {}
}

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// Mock URL.createObjectURL
Object.defineProperty(window.URL, 'createObjectURL', {
  writable: true,
  value: jest.fn(() => 'mocked-url'),
})

// Mock URL.revokeObjectURL
Object.defineProperty(window.URL, 'revokeObjectURL', {
  writable: true,
  value: jest.fn(),
})

// Mock navigator
Object.defineProperty(window, 'navigator', {
  writable: true,
  value: {
    onLine: true,
    userAgent: 'Mozilla/5.0 (test-environment)',
    language: 'en-US',
    languages: ['en-US', 'en'],
    cookieEnabled: true,
    ...window.navigator,
  },
})

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
})

// Mock console methods for cleaner test output
const originalConsoleError = console.error
const originalConsoleWarn = console.warn

beforeAll(() => {
  console.error = (...args) => {
    // Only show errors that are not from React testing warnings
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is deprecated')
    ) {
      return
    }
    originalConsoleError.apply(console, args)
  }

  console.warn = (...args) => {
    // Only show warnings that are not from React testing warnings
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is deprecated')
    ) {
      return
    }
    originalConsoleWarn.apply(console, args)
  }
})

afterAll(() => {
  console.error = originalConsoleError
  console.warn = originalConsoleWarn
})

// Mock Supabase client
jest.mock('@/lib/supabase', () => ({
  createClientComponentClient: jest.fn(() => ({
    auth: {
      getUser: jest.fn(() => Promise.resolve({ data: { user: null }, error: null })),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
      onAuthStateChange: jest.fn(() => ({ data: { subscription: { unsubscribe: jest.fn() } } })),
    },
    from: jest.fn(() => ({
      select: jest.fn(() => ({
        eq: jest.fn(() => ({
          single: jest.fn(() => Promise.resolve({ data: null, error: null })),
          order: jest.fn(() => Promise.resolve({ data: [], error: null })),
        })),
        insert: jest.fn(() => Promise.resolve({ data: null, error: null })),
        update: jest.fn(() => Promise.resolve({ data: null, error: null })),
        delete: jest.fn(() => Promise.resolve({ data: null, error: null })),
      })),
    })),
    storage: {
      from: jest.fn(() => ({
        upload: jest.fn(() => Promise.resolve({ data: null, error: null })),
        download: jest.fn(() => Promise.resolve({ data: null, error: null })),
        remove: jest.fn(() => Promise.resolve({ data: null, error: null })),
      })),
    },
  })),
}))

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
    getAll: jest.fn(),
    has: jest.fn(),
  }),
  usePathname: () => '/',
}))

// Mock Sonner toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warning: jest.fn(),
    loading: jest.fn(),
    dismiss: jest.fn(),
  },
  Toaster: () => null,
}))

// Mock date-fns
jest.mock('date-fns', () => ({
  formatDistanceToNow: jest.fn(() => '2 minutes ago'),
  format: jest.fn(() => 'Jan 1, 2024'),
}))

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Bell: 'Bell',
  Menu: 'Menu',
  Settings: 'Settings',
  LogOut: 'LogOut',
  User: 'User',
  Search: 'Search',
  Filter: 'Filter',
  Eye: 'Eye',
  Calendar: 'Calendar',
  MapPin: 'MapPin',
  Phone: 'Phone',
  Star: 'Star',
  Clock: 'Clock',
  CheckCircle: 'CheckCircle',
  XCircle: 'XCircle',
  AlertTriangle: 'AlertTriangle',
  Plus: 'Plus',
  Download: 'Download',
  Upload: 'Upload',
  RefreshCw: 'RefreshCw',
  MessageSquare: 'MessageSquare',
  TrendingUp: 'TrendingUp',
  Users: 'Users',
  Activity: 'Activity',
  IndianRupee: 'IndianRupee',
  Home: 'Home',
  Building: 'Building',
  Smartphone: 'Smartphone',
  Wifi: 'Wifi',
  WifiOff: 'WifiOff',
  X: 'X',
  Zap: 'Zap',
}))

// Global test utilities
global.testUtils = {
  // Helper to create mock events
  createMockEvent: (type, options = {}) => ({
    type,
    preventDefault: jest.fn(),
    stopPropagation: jest.fn(),
    target: { value: '', ...options },
    currentTarget: { value: '', ...options },
    ...options,
  }),

  // Helper to wait for async operations
  waitFor: (ms = 0) => new Promise(resolve => setTimeout(resolve, ms)),

  // Helper to mock fetch responses
  mockFetchResponse: (data, options = {}) => ({
    ok: true,
    status: 200,
    json: jest.fn(() => Promise.resolve(data)),
    text: jest.fn(() => Promise.resolve(JSON.stringify(data))),
    ...options,
  }),

  // Helper to create mock components
  createMockComponent: (name) => {
    const MockComponent = ({ children, ...props }) => (
      <div data-testid={`mock-${name}`} {...props}>
        {children}
      </div>
    )
    MockComponent.displayName = `Mock${name}`
    return MockComponent
  },
}

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks()
  localStorageMock.getItem.mockClear()
  localStorageMock.setItem.mockClear()
  localStorageMock.removeItem.mockClear()
  localStorageMock.clear.mockClear()
})