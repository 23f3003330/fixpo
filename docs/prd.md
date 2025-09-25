# Product Requirements Document (PRD) - MVP

## 1. Overview

This MVP is a SaaS-based directory platform connecting customers with appliance repair
technicians specializing in ACs, refrigerators, and washing machines. The MVP will focus
only on enabling customers to discover, compare, and book technicians based on location,
ratings, and device expertise. Technicians will manage their profiles and availability, while
an admin panel will oversee verification and data integrity.

## 2. Core Objectives

- Provide a simple technician directory for customers based on location.
- Enable customers to view technician profiles, ratings, and select by device expertise.
- Allow technicians to register, manage profiles, and receive booking requests.
- Include an admin panel for technician verification and oversight.
- Keep payments, logistics, and advanced features out of MVP scope.

## 3. User Roles & Flows

**3.1 Customer Flow**

1. Customer signs up / logs in.
2. Searches for technicians by location and device type (AC, refrigerator, washing machine).
3. Views technician profiles including ratings, reviews, and pricing.
4. Selects a technician and submits a booking request.
5. Receives confirmation from technician.
6. Leaves rating/review post-job.

**3.2 Technician Flow**

1. Technician signs up / logs in and completes KYC verification.
2. Creates and manages profile: expertise, service areas, pricing, availability.
3. Receives booking requests from customers.
4. Accepts or rejects requests.
5. Completes job and requests rating/review.

**3.3 Admin Flow**

1. Admin logs into the web panel.
2. Reviews and verifies technician KYC.
3. Monitors bookings, ratings, and flagged issues.
4. Can deactivate or suspend technician accounts if needed.

## 4. Key Features in MVP

- **Customer app/web:**
  - Search technicians by location & device type
  - Technician profile view with ratings & reviews
  - Booking request flow
  - Rating & feedback submission

- **Technician app/web:**
  - Signup with KYC verification
  - Profile management (skills, availability, pricing)
  - Booking request acceptance/rejection
  - View job history & reviews

- **Admin Panel:**
  - Technician verification (KYC approval)
  - Booking monitoring dashboard
  - Manage flagged accounts & disputes

## 5. Out of Scope for MVP

- Payment integration (cashless transactions).
- Inventory/dark store integration.
- AMC subscriptions or complex workflows.
- AI-driven matching.
- Advanced analytics dashboards.

## 6. Technology Stack (Free Tier Only)

**Frontend:**
- Framework: Next.js 14 (App Router) - Universal web app (desktop + mobile responsive)
- UI Library: Tailwind CSS + shadcn/ui components (AI-friendly, modern design)
- Icons: Lucide React
- Deployment: Vercel (free tier - no credit card required)

**Backend & Database:**
- Backend as a Service: Supabase (free tier - no credit card required)
  - PostgreSQL Database (500MB free)
  - Authentication & User Management (built-in)
  - Real-time APIs
  - Row Level Security
  - File Storage (1GB free)

**Additional Services:**
- Maps & Location: OpenStreetMap + Leaflet (completely free alternative to Google Maps)
- Email Notifications: Supabase Edge Functions + SMTP (free tier)
- Image Storage: Supabase Storage (included in free tier)

**Architecture:**
```
Single Next.js App (Mobile-Responsive Web)
├── Customer Interface
├── Technician Dashboard  
├── Admin Panel
└── Shared Components

Supabase Backend
├── Authentication
├── PostgreSQL Database
├── Real-time Subscriptions
├── Storage
└── Edge Functions
```

**Mobile Strategy:**
- Progressive Web App (PWA) capabilities
- Mobile-first responsive design
- Touch-optimized UI components
- Can be "installed" on mobile devices like a native app

## 7. Database Schema (Supabase PostgreSQL)

```sql
-- Profiles (extends Supabase auth.users)
profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users,
  role TEXT CHECK (role IN ('customer', 'technician', 'admin')),
  full_name TEXT,
  phone TEXT,
  address TEXT,
  location POINT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
);

-- Technicians
technicians (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users,
  specialties TEXT[], -- ['AC', 'refrigerator', 'washing_machine']
  service_areas TEXT[],
  pricing JSONB, -- {AC: 500, refrigerator: 400, washing_machine: 300}
  availability JSONB, -- {monday: [9-17], tuesday: [9-17], ...}
  kyc_status TEXT CHECK (kyc_status IN ('pending', 'verified', 'rejected')),
  rating DECIMAL(2,1) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
);

-- Bookings
bookings (
  id UUID PRIMARY KEY,
  customer_id UUID REFERENCES auth.users,
  technician_id UUID REFERENCES auth.users,
  device_type TEXT CHECK (device_type IN ('AC', 'refrigerator', 'washing_machine')),
  status TEXT CHECK (status IN ('pending', 'accepted', 'rejected', 'completed', 'cancelled')),
  scheduled_date TIMESTAMPTZ,
  customer_address TEXT,
  customer_location POINT,
  issue_description TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
);

-- Reviews
reviews (
  id UUID PRIMARY KEY,
  booking_id UUID REFERENCES bookings,
  customer_id UUID REFERENCES auth.users,
  technician_id UUID REFERENCES auth.users,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ
);
```

## 8. Milestones (Revised Timeline)

- **Week 1-2:** Setup Next.js project, Supabase backend, authentication, and database schema.
- **Week 3-4:** Build customer flows (search, technician profiles, booking requests, reviews).
- **Week 5-6:** Build technician flows (signup, KYC, profile management, booking management).
- **Week 7:** Build admin panel for verification & monitoring with real-time dashboard.
- **Week 8:** Mobile responsiveness testing, PWA setup, bug fixes, and MVP deployment.

## 9. Free Tier Limitations & Scaling Plan

<!-- **Current Free Limits:**
- Supabase: 50,000 monthly active users, 500MB database
- Vercel: Unlimited personal projects, 100GB bandwidth
- OpenStreetMap: No API limits -->
