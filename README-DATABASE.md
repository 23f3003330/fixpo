# Database Setup Instructions

## Overview
This document provides instructions for setting up the Supabase database schema for the Appliance Repair Directory application.

## Prerequisites
1. A Supabase project (sign up at [supabase.com](https://supabase.com))
2. Access to the Supabase SQL Editor or CLI

## Setup Steps

### 1. Run the Schema
1. Open your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Execute the SQL script

### 2. Configure Authentication
1. Go to Authentication > Settings in your Supabase dashboard
2. Configure the following:
   - **Site URL**: `http://localhost:3000` (for development)
   - **Redirect URLs**: Add your production domain when deploying
   - **Email Auth**: Enable email confirmations if desired

### 3. Set Environment Variables
Update your `.env.local` file with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in your Supabase project settings under API.

### 4. Enable Real-time (Optional)
For real-time booking updates:
1. Go to Database > Replication in your Supabase dashboard
2. Enable real-time for the following tables:
   - `bookings`
   - `reviews`
   - `technicians`

## Database Schema Overview

### Tables
- **profiles**: User profiles with role-based access
- **technicians**: Technician-specific information and settings
- **bookings**: Service booking requests and status
- **reviews**: Customer reviews and ratings

### Key Features
- **Row Level Security (RLS)**: Ensures users can only access their own data
- **Geospatial Support**: Location-based technician search using PostGIS
- **Automated Ratings**: Reviews automatically update technician ratings
- **Search Functions**: Optimized functions for finding nearby technicians

### Security Policies
- Customers can only view and modify their own bookings
- Technicians can only modify their own profiles and bookings
- Anyone can view active, verified technicians
- Reviews are publicly readable but only customers can create them

## Testing the Setup

1. **Create Test Users**:
   ```sql
   -- Create a test customer
   INSERT INTO auth.users (email, email_confirmed_at)
   VALUES ('customer@test.com', NOW());

   -- Create a test technician
   INSERT INTO auth.users (email, email_confirmed_at)
   VALUES ('technician@test.com', NOW());
   ```

2. **Test Location Search**:
   ```sql
   SELECT * FROM search_technicians(28.6139, 77.2090, 'AC', 10);
   ```

3. **Test Availability**:
   ```sql
   SELECT * FROM get_available_slots('technician-user-id', '2024-01-15');
   ```

## Troubleshooting

### Common Issues
1. **RLS Policies Blocking Access**: Check that users have proper roles set in the profiles table
2. **Location Search Not Working**: Ensure PostGIS extension is enabled
3. **Authentication Errors**: Verify environment variables are correctly set

### Useful Queries
```sql
-- Check user roles
SELECT u.email, p.role
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.user_id;

-- View active technicians
SELECT t.*, p.full_name
FROM public.technicians t
JOIN public.profiles p ON t.user_id = p.user_id
WHERE t.is_active = true AND t.kyc_status = 'verified';

-- Check booking status
SELECT b.*, c.email as customer_email, t.email as technician_email
FROM public.bookings b
JOIN auth.users c ON b.customer_id = c.id
JOIN auth.users t ON b.technician_id = t.id;
```

## Production Considerations
1. **Database Backups**: Enable automated backups in Supabase
2. **Monitoring**: Set up alerts for failed queries and performance issues
3. **Scaling**: Monitor usage and upgrade plan as needed
4. **Environment Variables**: Use different Supabase projects for staging/production

## Support
For issues with the database setup, check:
1. Supabase Dashboard logs
2. Application console errors
3. Network requests in browser dev tools