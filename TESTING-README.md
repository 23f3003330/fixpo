# Testing Framework Setup - Repair Directory

This document explains the comprehensive testing framework setup for Repair Directory, including configuration, best practices, and how to write and run tests.

## 🧪 Testing Stack

### Core Testing Libraries
- **Jest**: JavaScript testing framework with TypeScript support
- **React Testing Library**: Simple and complete testing utilities for React
- **Jest Environment JSDOM**: Browser environment simulation for tests
- **User Event**: User interaction testing utilities

### Testing Types
- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test component interactions
- **E2E Tests**: End-to-end user journey testing (planned)
- **Accessibility Tests**: Automated accessibility validation

## 📁 Test Structure

```
src/
├── components/
│   ├── __tests__/              # Component test files
│   │   ├── button.test.tsx
│   │   ├── header.test.tsx
│   │   └── ...
│   └── ui/                    # UI components
├── lib/
│   ├── __tests__/             # Utility test files
│   │   └── auth-context.test.tsx
│   ├── auth-context.tsx       # Authentication context
│   └── test-utils.tsx         # Testing utilities
├── app/
│   └── __tests__/             # Page and layout tests
│       ├── layout.test.tsx
│       └── page.test.tsx
└── __tests__/                 # Integration tests
    └── app.test.tsx
```

## 🚀 Running Tests

### Basic Commands
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test button.test.tsx

# Run tests for specific component
npm test -- --testPathPattern=button
```

### Test Scripts
```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --watchAll=false"
  }
}
```

## 🛠️ Configuration Files

### Jest Configuration (`jest.config.js`)
```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

module.exports = createJestConfig({
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testEnvironment: 'jest-environment-jsdom',
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
})
```

### Jest Setup (`jest.setup.js`)
- Global test environment setup
- Mock implementations for browser APIs
- Custom test utilities and helpers
- Console warning suppressions

## 📝 Writing Tests

### Component Testing
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button Component', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
  })

  it('handles click events', () => {
    const handleClick = jest.fn()

    render(<Button onClick={handleClick}>Click me</Button>)

    const button = screen.getByRole('button', { name: /click me/i })
    fireEvent.click(button)

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)

    const button = screen.getByRole('button', { name: /disabled/i })
    expect(button).toBeDisabled()
  })
})
```

### Custom Render Function
```typescript
// src/lib/test-utils.tsx
import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'

const AllTheProviders = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <AuthProvider>
        {children}
      </AuthProvider>
    </ThemeProvider>
  )
}

const customRender = (ui, options = {}) => {
  return render(ui, {
    wrapper: AllTheProviders,
    ...options
  })
}

export { customRender as render }
```

### Mock Data Factories
```typescript
// Mock data for consistent testing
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
  specialties: ['AC', 'refrigerator'],
  rating: 4.8,
  total_reviews: 127,
  // ... other properties
}
```

## 🧪 Testing Best Practices

### 1. Test User Interactions, Not Implementation
```typescript
// ✅ Good - Tests user behavior
it('should call onSubmit when form is submitted', () => {
  const handleSubmit = jest.fn()
  render(<ContactForm onSubmit={handleSubmit} />)

  const submitButton = screen.getByRole('button', { name: /submit/i })
  fireEvent.click(submitButton)

  expect(handleSubmit).toHaveBeenCalled()
})

// ❌ Bad - Tests implementation details
it('should have correct class names', () => {
  render(<Button>Click</Button>)
  expect(screen.getByRole('button')).toHaveClass('btn-primary')
})
```

### 2. Use Descriptive Test Names
```typescript
// ✅ Good
describe('BookingForm', () => {
  it('should validate required fields before submission', () => {})
  it('should show success message after successful booking', () => {})
  it('should handle network errors gracefully', () => {})
})

// ❌ Bad
describe('BookingForm', () => {
  it('should work', () => {})
  it('test 1', () => {})
})
```

### 3. Test Edge Cases
```typescript
it('should handle empty search results', () => {})
it('should show loading state during API calls', () => {})
it('should handle network timeouts', () => {})
it('should work with very long input', () => {})
it('should handle special characters in input', () => {})
```

### 4. Use Data-Driven Tests
```typescript
describe('Rating Component', () => {
  const testCases = [
    { rating: 1, expectedStars: '★☆☆☆☆' },
    { rating: 2, expectedStars: '★★☆☆☆' },
    { rating: 3, expectedStars: '★★★☆☆' },
    { rating: 4, expectedStars: '★★★★☆' },
    { rating: 5, expectedStars: '★★★★★' },
  ]

  testCases.forEach(({ rating, expectedStars }) => {
    it(`should display ${rating} stars correctly`, () => {
      render(<Rating value={rating} />)
      expect(screen.getByText(expectedStars)).toBeInTheDocument()
    })
  })
})
```

## 🔧 Testing Utilities

### Custom Queries
```typescript
// src/lib/test-utils.tsx
export const getByDataTestId = (id: string) => {
  return screen.getByTestId(`data-testid-${id}`)
}

export const queryByDataTestId = (id: string) => {
  return screen.queryByTestId(`data-testid-${id}`)
}
```

### Async Helpers
```typescript
export const waitForLoadingToFinish = () => {
  return waitFor(() => {
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })
}

export const waitForErrorMessage = (message: string) => {
  return waitFor(() => {
    expect(screen.getByText(message)).toBeInTheDocument()
  })
}
```

## 📊 Coverage Requirements

### Minimum Coverage Thresholds
```javascript
// jest.config.js
coverageThreshold: {
  global: {
    branches: 70,
    functions: 70,
    lines: 70,
    statements: 70,
  },
}
```

### Coverage Exclusions
```javascript
collectCoverageFrom: [
  'src/**/*.{js,jsx,ts,tsx}',
  '!src/**/*.d.ts',
  '!src/**/_*.{js,jsx,ts,tsx}', // Private utilities
  '!src/**/*.stories.{js,jsx,ts,tsx}', // Storybook files
  '!src/**/page.tsx', // Next.js pages (tested via integration)
  '!src/**/layout.tsx', // Layout components
]
```

## 🐛 Debugging Tests

### Common Issues and Solutions

1. **Async Operations**
```typescript
// ✅ Correct
it('should handle async operation', async () => {
  render(<AsyncComponent />)

  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument()
  })
})

// ❌ Incorrect
it('should handle async operation', () => {
  render(<AsyncComponent />)
  expect(screen.getByText('Loaded')).toBeInTheDocument() // Fails immediately
})
```

2. **Mock Functions**
```typescript
// ✅ Correct
const mockCallback = jest.fn()
render(<Component onCallback={mockCallback} />)

fireEvent.click(screen.getByRole('button'))
expect(mockCallback).toHaveBeenCalledWith('expected-value')
```

3. **Component State**
```typescript
// ✅ Correct
it('should update state on user interaction', () => {
  render(<ToggleComponent />)

  expect(screen.getByText('Off')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByText('On')).toBeInTheDocument()
})
```

## 🔄 CI/CD Integration

### GitHub Actions Example
```yaml
name: Test
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:ci
      - uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
```

### Pre-commit Hooks
```bash
# .husky/pre-commit
npm run test:ci
```

## 📈 Test Metrics

### Performance Benchmarks
- **Test Execution Time**: Target < 30 seconds for full suite
- **Coverage Generation**: Target < 10 seconds
- **Single Test**: Target < 5 seconds average

### Quality Metrics
- **Test Success Rate**: Target 95%+
- **Flaky Test Rate**: Target < 1%
- **Coverage Growth**: Monitor trends over time

## 🛠️ Maintenance

### Regular Tasks
1. **Update snapshots**: Run `npm test -- -u` when UI changes
2. **Review coverage**: Check coverage reports regularly
3. **Refactor tests**: Keep tests maintainable and readable
4. **Remove obsolete tests**: Clean up tests for removed features

### Best Practices
- Keep tests focused and isolated
- Use descriptive test names and organize with describe blocks
- Mock external dependencies appropriately
- Test user behavior, not implementation details
- Maintain consistent test patterns across the codebase

## 📚 Resources

### Official Documentation
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Next.js Testing](https://nextjs.org/docs/testing)

### Learning Resources
- [Testing JavaScript](https://testingjavascript.com/)
- [React Testing Recipes](https://react-testing-recipes.com/)
- [Epic React Testing](https://epicreact.dev/modules/react-testing)

### Community
- [React Testing Discord](https://discord.gg/react-testing)
- [Jest Community](https://github.com/facebook/jest)
- [Testing Library Discussions](https://github.com/testing-library/react-testing-library/discussions)

---

**Note**: This testing framework provides a solid foundation for maintaining high code quality and catching regressions early. Regular testing and coverage monitoring are essential for the long-term health of the Repair Directory application.