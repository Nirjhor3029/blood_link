-- BloodLink Database Schema for Supabase
-- Run this SQL in your Supabase SQL Editor to create all tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ========================================
-- 1. DONORS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS public.donors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    gender VARCHAR(10) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    blood_group VARCHAR(5) NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-')),
    district VARCHAR(100) NOT NULL,
    upazila VARCHAR(100),
    address TEXT,
    mobile_number VARCHAR(20) NOT NULL,
    last_donation_date DATE,
    willing_to_donate BOOLEAN DEFAULT true,
    photo_url TEXT,
    available BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better query performance
CREATE INDEX idx_donors_blood_group ON public.donors(blood_group);
CREATE INDEX idx_donors_district ON public.donors(district);
CREATE INDEX idx_donors_available ON public.donors(available);
CREATE INDEX idx_donors_created_at ON public.donors(created_at DESC);

-- Add comments
COMMENT ON TABLE public.donors IS 'Stores blood donor information';
COMMENT ON COLUMN public.donors.available IS 'Indicates if donor is currently available to donate';
COMMENT ON COLUMN public.donors.willing_to_donate IS 'Indicates if donor is willing to donate when contacted';

-- ========================================
-- 2. BLOOD REQUESTS TABLE
-- ========================================
CREATE TABLE IF NOT EXISTS public.requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_name VARCHAR(255) NOT NULL,
    blood_group VARCHAR(5) NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-')),
    units_needed INTEGER NOT NULL CHECK (units_needed > 0 AND units_needed <= 10),
    hospital_name VARCHAR(255) NOT NULL,
    district VARCHAR(100) NOT NULL,
    upazila VARCHAR(100),
    contact_number VARCHAR(20) NOT NULL,
    needed_date DATE NOT NULL,
    additional_message TEXT,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'fulfilled', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_requests_blood_group ON public.requests(blood_group);
CREATE INDEX idx_requests_district ON public.requests(district);
CREATE INDEX idx_requests_status ON public.requests(status);
CREATE INDEX idx_requests_needed_date ON public.requests(needed_date);
CREATE INDEX idx_requests_created_at ON public.requests(created_at DESC);

-- Add comments
COMMENT ON TABLE public.requests IS 'Stores blood donation requests';
COMMENT ON COLUMN public.requests.status IS 'Request status: active (pending), fulfilled (completed), closed (cancelled)';

-- ========================================
-- 3. FUNCTIONS & TRIGGERS
-- ========================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for donors table
CREATE TRIGGER update_donors_updated_at
    BEFORE UPDATE ON public.donors
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger for requests table
CREATE TRIGGER update_requests_updated_at
    BEFORE UPDATE ON public.requests
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ========================================

-- Enable RLS on tables
ALTER TABLE public.donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;

-- Donors policies (public read, authenticated write)
CREATE POLICY "Enable read access for all users" ON public.donors
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON public.donors
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON public.donors
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON public.donors
    FOR DELETE USING (true);

-- Requests policies (public read and write)
CREATE POLICY "Enable read access for all users" ON public.requests
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON public.requests
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON public.requests
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON public.requests
    FOR DELETE USING (true);

-- ========================================
-- 5. STORAGE BUCKET FOR PHOTOS
-- ========================================

-- Create storage bucket for donor photos
-- Note: Run this in Supabase Dashboard > Storage
-- Bucket name: photos
-- Public: Yes

-- Or use SQL (if available in your Supabase version):
INSERT INTO storage.buckets (id, name, public)
VALUES ('photos', 'photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public read access" ON storage.objects
    FOR SELECT USING (bucket_id = 'photos');

CREATE POLICY "Public upload access" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'photos');

CREATE POLICY "Public delete access" ON storage.objects
    FOR DELETE USING (bucket_id = 'photos');

-- ========================================
-- 6. SAMPLE DATA (Optional - for testing)
-- ========================================

-- Insert sample donors
INSERT INTO public.donors (full_name, gender, blood_group, district, upazila, mobile_number, willing_to_donate, available) VALUES
('Ahmed Hassan', 'Male', 'A+', 'Dhaka', 'Mirpur', '+8801712345678', true, true),
('Fatima Rahman', 'Female', 'O+', 'Chittagong', 'Agrabad', '+8801812345678', true, true),
('Mohammad Ali', 'Male', 'B+', 'Dhaka', 'Dhanmondi', '+8801912345678', true, true),
('Ayesha Khan', 'Female', 'AB+', 'Sylhet', 'Zindabazar', '+8801612345678', true, true),
('Karim Uddin', 'Male', 'O-', 'Rajshahi', 'Boalia', '+8801512345678', true, true);

-- Insert sample requests
INSERT INTO public.requests (patient_name, blood_group, units_needed, hospital_name, district, upazila, contact_number, needed_date, status) VALUES
('Patient A', 'A+', 2, 'Dhaka Medical College Hospital', 'Dhaka', 'Shahbagh', '+8801712345679', CURRENT_DATE + INTERVAL '2 days', 'active'),
('Patient B', 'O+', 1, 'Chittagong Medical College', 'Chittagong', 'Panchlaish', '+8801812345679', CURRENT_DATE + INTERVAL '1 day', 'active');

-- ========================================
-- 7. USEFUL QUERIES
-- ========================================

-- View all available donors by blood group
-- SELECT * FROM public.donors WHERE blood_group = 'O+' AND available = true AND willing_to_donate = true;

-- View active blood requests
-- SELECT * FROM public.requests WHERE status = 'active' ORDER BY needed_date ASC;

-- Count donors by blood group
-- SELECT blood_group, COUNT(*) as count FROM public.donors GROUP BY blood_group ORDER BY count DESC;

-- Count requests by status
-- SELECT status, COUNT(*) as count FROM public.requests GROUP BY status;
