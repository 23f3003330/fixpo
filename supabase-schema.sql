-- =====================================================
-- Appliance Repair Directory - Database Schema
-- =====================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- =====================================================
-- PROFILES TABLE (extends Supabase auth.users)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    role TEXT CHECK (role IN ('customer', 'technician', 'admin')) NOT NULL DEFAULT 'customer',
    full_name TEXT,
    phone TEXT,
    address TEXT,
    location GEOMETRY(POINT, 4326),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT profiles_user_id_key UNIQUE (user_id)
);

-- =====================================================
-- TECHNICIANS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.technicians (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    specialties TEXT[] DEFAULT '{}',
    service_areas TEXT[] DEFAULT '{}',
    pricing JSONB DEFAULT '{}',
    availability JSONB DEFAULT '{}',
    kyc_status TEXT CHECK (kyc_status IN ('pending', 'verified', 'rejected')) DEFAULT 'pending',
    rating DECIMAL(2,1) DEFAULT 0.0,
    total_reviews INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT technicians_user_id_key UNIQUE (user_id)
);

-- =====================================================
-- BOOKINGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    technician_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    device_type TEXT CHECK (device_type IN ('AC', 'refrigerator', 'washing_machine')) NOT NULL,
    status TEXT CHECK (status IN ('pending', 'accepted', 'rejected', 'completed', 'cancelled')) DEFAULT 'pending',
    scheduled_date TIMESTAMPTZ NOT NULL,
    customer_address TEXT NOT NULL,
    customer_location GEOMETRY(POINT, 4326),
    issue_description TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- REVIEWS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID REFERENCES public.bookings ON DELETE CASCADE NOT NULL,
    customer_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    technician_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5) NOT NULL,
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT reviews_booking_id_key UNIQUE (booking_id)
);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_location ON public.profiles USING GIST(location);

CREATE INDEX IF NOT EXISTS idx_technicians_user_id ON public.technicians(user_id);
CREATE INDEX IF NOT EXISTS idx_technicians_kyc_status ON public.technicians(kyc_status);
CREATE INDEX IF NOT EXISTS idx_technicians_is_active ON public.technicians(is_active);
CREATE INDEX IF NOT EXISTS idx_technicians_specialties ON public.technicians USING GIN(specialties);
CREATE INDEX IF NOT EXISTS idx_technicians_service_areas ON public.technicians USING GIN(service_areas);

CREATE INDEX IF NOT EXISTS idx_bookings_customer_id ON public.bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_technician_id ON public.bookings(technician_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_scheduled_date ON public.bookings(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_bookings_device_type ON public.bookings(device_type);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_location ON public.bookings USING GIST(customer_location);

CREATE INDEX IF NOT EXISTS idx_reviews_booking_id ON public.reviews(booking_id);
CREATE INDEX IF NOT EXISTS idx_reviews_technician_id ON public.reviews(technician_id);
CREATE INDEX IF NOT EXISTS idx_reviews_customer_id ON public.reviews(customer_id);

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Function to calculate distance between two points
CREATE OR REPLACE FUNCTION calculate_distance(lat1 float, lon1 float, lat2 float, lon2 float)
RETURNS float AS $$
BEGIN
    RETURN ST_Distance(
        ST_SetSRID(ST_MakePoint(lon1, lat1), 4326)::geography,
        ST_SetSRID(ST_MakePoint(lon2, lat2), 4326)::geography
    ) / 1000; -- Return distance in kilometers
END;
$$ language 'plpgsql';

-- Function to update technician rating
CREATE OR REPLACE FUNCTION update_technician_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.technicians
    SET
        rating = COALESCE((
            SELECT AVG(rating)
            FROM public.reviews
            WHERE technician_id = NEW.technician_id
        ), 0),
        total_reviews = (
            SELECT COUNT(*)
            FROM public.reviews
            WHERE technician_id = NEW.technician_id
        )
    WHERE user_id = NEW.technician_id;

    RETURN NEW;
END;
$$ language 'plpgsql';

-- =====================================================
-- TRIGGERS
-- =====================================================
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_technicians_updated_at
    BEFORE UPDATE ON public.technicians
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
    BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_technician_rating_on_review
    AFTER INSERT OR UPDATE OR DELETE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION update_technician_rating();

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technicians ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles" ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = user_id);

-- Technicians policies
CREATE POLICY "Anyone can view active technicians" ON public.technicians
    FOR SELECT USING (is_active = true OR auth.uid() = user_id);

CREATE POLICY "Technicians can insert their own record" ON public.technicians
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Technicians can update their own record" ON public.technicians
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can update any technician record" ON public.technicians
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE user_id = auth.uid() AND role = 'admin'
        )
    );

-- Bookings policies
CREATE POLICY "Users can view their own bookings" ON public.bookings
    FOR SELECT USING (auth.uid() = customer_id OR auth.uid() = technician_id);

CREATE POLICY "Customers can create bookings" ON public.bookings
    FOR INSERT WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Users can update their own bookings" ON public.bookings
    FOR UPDATE USING (auth.uid() = customer_id OR auth.uid() = technician_id);

-- Reviews policies
CREATE POLICY "Users can view all reviews" ON public.reviews
    FOR SELECT USING (true);

CREATE POLICY "Customers can create reviews for their bookings" ON public.reviews
    FOR INSERT WITH CHECK (
        auth.uid() = customer_id AND
        EXISTS (
            SELECT 1 FROM public.bookings
            WHERE id = booking_id AND customer_id = auth.uid()
        )
    );

-- =====================================================
-- FUNCTIONS FOR COMMON OPERATIONS
-- =====================================================

-- Function to search technicians by location and specialty
CREATE OR REPLACE FUNCTION search_technicians(
    search_lat float,
    search_lng float,
    search_device_type text DEFAULT NULL,
    search_radius_km float DEFAULT 50
)
RETURNS TABLE (
    technician_id UUID,
    user_id UUID,
    full_name TEXT,
    rating DECIMAL(2,1),
    total_reviews INTEGER,
    specialties TEXT[],
    pricing JSONB,
    distance_km FLOAT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        t.id as technician_id,
        t.user_id,
        p.full_name,
        t.rating,
        t.total_reviews,
        t.specialties,
        t.pricing,
        calculate_distance(search_lat, search_lng, ST_Y(p.location), ST_X(p.location)) as distance_km
    FROM public.technicians t
    JOIN public.profiles p ON t.user_id = p.user_id
    WHERE
        t.is_active = true
        AND t.kyc_status = 'verified'
        AND p.location IS NOT NULL
        AND (search_device_type IS NULL OR search_device_type = ANY(t.specialties))
        AND calculate_distance(search_lat, search_lng, ST_Y(p.location), ST_X(p.location)) <= search_radius_km
    ORDER BY distance_km;
END;
$$ language 'plpgsql';

-- Function to get available time slots for a technician
CREATE OR REPLACE FUNCTION get_available_slots(
    technician_user_id UUID,
    requested_date DATE
)
RETURNS TABLE (
    time_slot TEXT,
    is_available BOOLEAN
) AS $$
DECLARE
    day_name TEXT;
    day_availability TEXT[];
BEGIN
    -- Get day of week name
    day_name := TO_CHAR(requested_date, 'day');

    -- Get availability for this day
    SELECT availability->day_name INTO day_availability
    FROM public.technicians
    WHERE user_id = technician_user_id;

    -- Return all time slots for the day
    RETURN QUERY
    SELECT
        slot,
        slot = ANY(day_availability) as is_available
    FROM unnest(ARRAY[
        '09:00-10:00', '10:00-11:00', '11:00-12:00',
        '12:00-13:00', '13:00-14:00', '14:00-15:00',
        '15:00-16:00', '16:00-17:00', '17:00-18:00'
    ]) as slot;
END;
$$ language 'plpgsql';