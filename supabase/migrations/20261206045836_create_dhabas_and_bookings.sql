/*
# Create dhabas and bookings tables for ChargeSetu (single-tenant, no auth)

1. New Tables
- `dhabas`
  - `id` (uuid, primary key)
  - `name` (text) - dhaba name
  - `owner_name` (text) - dhaba owner name
  - `owner_phone` (text) - owner contact number
  - `location` (text) - town/halt on NH-316 (e.g. Uttara, Pipili, Sakshigopal)
  - `distance_from_bhubaneswar` (numeric) - approximate km from Bhubaneswar
  - `description` (text) - short description of services
  - `charging_points_total` (integer) - number of charging points
  - `charging_points_available` (integer) - currently free points
  - `amenities` (text array) - food, washroom, water, parking, etc.
  - `is_open` (boolean) - currently open for charging
  - `created_at` (timestamp)
- `bookings`
  - `id` (uuid, primary key)
  - `booking_code` (text) - short human-readable booking id like CS-1042
  - `driver_name` (text) - driver name
  - `driver_phone` (text) - driver contact
  - `vehicle_number` (text) - e-rickshaw/vehicle registration
  - `battery_level` (integer) - battery percentage at booking time
  - `dhaba_id` (uuid, foreign key to dhabas)
  - `status` (text) - 'pending', 'confirmed', or 'cancelled'
  - `notes` (text) - optional message from driver
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Grant SELECT/INSERT/UPDATE on `bookings` and SELECT/UPDATE on `dhabas` to anon + authenticated.
- Policies allow public read/write scoped to needed verbs because this is a no-auth shared prototype app; no user accounts exist.

3. Notes
- Sample data for Uttara, Pipili, and Sakshigopal dhabas is seeded in a follow-up migration.
*/

CREATE TABLE IF NOT EXISTS dhabas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  owner_name text NOT NULL DEFAULT '',
  owner_phone text NOT NULL DEFAULT '',
  location text NOT NULL,
  distance_from_bhubaneswar numeric NOT NULL DEFAULT 0,
  description text NOT NULL DEFAULT '',
  charging_points_total integer NOT NULL DEFAULT 0,
  charging_points_available integer NOT NULL DEFAULT 0,
  amenities text[] NOT NULL DEFAULT '{}',
  is_open boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code text NOT NULL UNIQUE,
  driver_name text NOT NULL,
  driver_phone text NOT NULL DEFAULT '',
  vehicle_number text NOT NULL DEFAULT '',
  battery_level integer NOT NULL DEFAULT 0,
  dhaba_id uuid NOT NULL REFERENCES dhabas(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_bookings_dhaba_id ON bookings (dhaba_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings (status);

ALTER TABLE dhabas ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, UPDATE ON dhabas TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "dhabas_select" ON dhabas;
CREATE POLICY "dhabas_select" ON dhabas FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "dhabas_update" ON dhabas;
CREATE POLICY "dhabas_update" ON dhabas FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "bookings_select" ON bookings;
CREATE POLICY "bookings_select" ON bookings FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "bookings_insert" ON bookings;
CREATE POLICY "bookings_insert" ON bookings FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "bookings_update" ON bookings;
CREATE POLICY "bookings_update" ON bookings FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);
