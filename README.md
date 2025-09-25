# Repair Directory - Appliance Repair Technician Platform

A modern, responsive web application that connects customers with verified appliance repair technicians. Built with Next.js 14, Supabase, and Tailwind CSS, featuring real-time booking, PWA capabilities, and comprehensive admin tools.

## 🌟 Features

### For Customers
- **Smart Search**: Find technicians by location and device type (AC, Refrigerator, Washing Machine)
- **Detailed Profiles**: View technician ratings, reviews, pricing, and availability
- **Easy Booking**: Submit repair requests with detailed issue descriptions
- **Real-time Updates**: Get instant notifications on booking status changes
- **Review System**: Rate and review technicians after service completion

### For Technicians
- **Profile Management**: Showcase expertise, service areas, and pricing
- **KYC Verification**: Secure verification process for account activation
- **Booking Management**: Accept/reject requests with real-time notifications
- **Availability Control**: Set working hours and service preferences
- **Performance Tracking**: Monitor ratings, reviews, and job history

### For Admins
- **Verification Dashboard**: Review and approve technician KYC applications
- **System Monitoring**: Real-time overview of bookings, users, and activities
- **Account Management**: Suspend, activate, or manage user accounts
- **Analytics**: Track platform usage and performance metrics

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form handling with validation

### Backend & Database
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database with PostGIS
  - Authentication & authorization
  - Real-time subscriptions
  - Row Level Security (RLS)
  - File storage
  - Edge Functions

### Additional Services
- **OpenStreetMap + Leaflet** - Free mapping solution
- **PWA Support** - Offline functionality and app-like experience
- **Email/SMS Notifications** - Automated communication
- **Vercel** - Deployment and hosting

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free tier)
- Vercel account (free tier)

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd repair-directory
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Setup
```bash
cp .env.example .env.local
```

Fill in your environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-key
```

### 4. Database Setup
1. Create a new Supabase project
2. Run the SQL schema from `supabase-schema.sql`
3. Configure authentication settings in Supabase dashboard

### 5. Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
repair-directory/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/             # Admin panel pages
│   │   ├── auth/              # Authentication pages
│   │   ├── book/              # Booking flow
│   │   ├── bookings/          # Customer bookings
│   │   ├── technician/        # Technician dashboard
│   │   ├── api/               # API routes
│   │   └── (customer)/        # Customer-facing pages
│   ├── components/            # Reusable components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── layout/           # Layout components
│   │   ├── forms/            # Form components
│   │   ├── notifications/    # Notification system
│   │   └── pwa/              # PWA components
│   ├── lib/                  # Utility libraries
│   │   ├── supabase.ts       # Supabase client
│   │   ├── auth.ts           # Authentication utilities
│   │   └── validations.ts    # Form validations
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets
│   ├── icons/               # PWA icons
│   ├── manifest.json        # PWA manifest
│   └── sw.js               # Service worker
├── docs/                    # Documentation
├── supabase/               # Database migrations
└── tests/                  # Test files
```

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Testing
npm run test            # Run tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # Run TypeScript check
npm run format          # Format code with Prettier

# Database
npm run db:reset        # Reset database (development)
npm run db:seed         # Seed database with sample data

# PWA
npm run pwa:build       # Build PWA assets
npm run pwa:validate    # Validate PWA manifest
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) - Trust and reliability
- **Secondary**: Green (#10B981) - Success and verification
- **Accent**: Orange (#F59E0B) - Attention and urgency
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 24px, 20px, 18px, 16px
- **Body Text**: 16px, 14px
- **Small Text**: 12px

### Components
- Consistent spacing using Tailwind's spacing scale
- Accessible color contrast ratios
- Responsive design patterns
- Touch-friendly interactive elements

## 🔐 Authentication & Security

### User Roles
- **Customer**: Can search, book, and review technicians
- **Technician**: Can manage profile, accept bookings, receive payments
- **Admin**: Full system access and management capabilities

### Security Features
- Row Level Security (RLS) on all database tables
- JWT-based authentication with Supabase
- Protected API routes with middleware
- Secure password hashing
- Rate limiting on sensitive operations

## 📱 Progressive Web App (PWA)

### Features
- **Offline Support**: Core functionality works without internet
- **App Installation**: Install on mobile/desktop like native app
- **Push Notifications**: Real-time booking updates
- **Background Sync**: Queue actions when offline
- **Responsive Design**: Optimized for all screen sizes

### PWA Capabilities
- Service Worker for caching and offline functionality
- Web App Manifest for installation
- Background sync for form submissions
- Push notifications for booking updates
- Optimized loading and caching strategies

## 🗄️ Database Schema

### Core Tables
- **profiles**: User profiles with role-based access
- **technicians**: Technician-specific information and verification
- **bookings**: Repair booking requests and status tracking
- **reviews**: Customer reviews and ratings
- **notifications**: System notifications and alerts

### Key Features
- PostGIS for location-based searches
- JSONB for flexible data storage
- Real-time subscriptions for live updates
- Comprehensive indexing for performance

## 🧪 Testing Strategy

### Test Coverage
- **Unit Tests**: Individual components and utilities
- **Integration Tests**: API routes and database operations
- **E2E Tests**: Complete user workflows
- **Performance Tests**: Load testing and optimization

### Testing Tools
- Jest for unit and integration testing
- React Testing Library for component testing
- Supabase test utilities for database testing
- Custom test helpers and factories

## 🚀 Deployment

### Vercel Deployment
1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on git push
4. Custom domain configuration available

### Environment Configuration
- Production environment variables in Vercel
- Database migrations handled automatically
- Static asset optimization and CDN delivery
- Global CDN for optimal performance

## 📊 Performance Optimization

### Frontend Optimizations
- Next.js Image optimization and lazy loading
- Code splitting and dynamic imports
- Service worker caching strategies
- Optimized bundle sizes

### Backend Optimizations
- Database query optimization
- Connection pooling
- Edge function deployment
- Real-time subscription management

### Monitoring
- Vercel Analytics for performance tracking
- Error monitoring with Sentry
- Database performance monitoring
- Real user monitoring (RUM)

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Code Standards
- TypeScript for type safety
- ESLint and Prettier for code formatting
- Comprehensive test coverage
- Documentation for new features

## 📝 API Documentation

### RESTful API Endpoints
- `/api/auth/*` - Authentication endpoints
- `/api/bookings/*` - Booking management
- `/api/technicians/*` - Technician operations
- `/api/reviews/*` - Review system
- `/api/notifications/*` - Notification system

### Real-time Subscriptions
- Booking status updates
- New booking notifications
- Review notifications
- System announcements

## 🔍 SEO & Accessibility

### SEO Features
- Server-side rendering (SSR)
- Meta tags and structured data
- Open Graph images
- Sitemap generation
- Schema.org markup

### Accessibility Features
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader optimization
- High contrast mode support
- Focus management

## 📞 Support & Contact

### Getting Help
- **Documentation**: Comprehensive guides in `/docs`
- **Issues**: Bug reports and feature requests
- **Discussions**: Community discussions and Q&A
- **Email**: support@repairdirectory.com

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** for the amazing React framework
- **Supabase** for the powerful backend services
- **Tailwind CSS** for the utility-first CSS framework
- **shadcn/ui** for the beautiful component library
- **Vercel** for the excellent deployment platform
- **OpenStreetMap** for the free mapping services

---

**Built with ❤️ for connecting customers with trusted appliance repair technicians**
