/*
# Seed sample dhabas and bookings for ChargeSetu

1. Data
- Inserts three dhabas along NH-316: Uttara (approx 15 km), Pipili (approx 22 km), Sakshigopal (approx 45 km).
- Inserts four sample bookings in pending / confirmed / cancelled states tied to those dhabas.

2. Notes
- Rows are matched by stable natural keys (dhaba name / booking_code) so re-running does not duplicate.
- Sample data is simulated for the prototype; no real charging stations are implied.
*/

INSERT INTO dhabas (name, owner_name, owner_phone, location, distance_from_bhubaneswar, description, charging_points_total, charging_points_available, amenities, is_open)
SELECT * FROM (VALUES
  ('Uttara Dhaba', 'Rakesh Sahoo', '+91 94370 11223', 'Uttara', 15, 'Popular highway halt with shaded parking and quick tea service for drivers.', 3, 2, ARRAY['Food', 'Tea & Snacks', 'Washroom', 'Shaded Parking'], true),
  ('Pipili Highway Dhaba', 'Sunita Behera', '+91 97760 45581', 'Pipili', 22, 'Famous for applique craft town hospitality; covered seating and a dedicated e-rickshaw charging bay.', 4, 3, ARRAY['Food', 'Drinking Water', 'Washroom', 'Covered Parking'], true),
  ('Sakshigopal Roadside Dhaba', 'Prakash Das', '+91 90900 78432', 'Sakshigopal', 45, 'Last stop before Puri; open late with big parking area and rest seating.', 3, 1, ARRAY['Food', 'Tea & Snacks', 'Rest Area', 'Washroom'], false)
) AS seed(name, owner_name, owner_phone, location, distance_from_bhubaneswar, description, charging_points_total, charging_points_available, amenities, is_open)
WHERE NOT EXISTS (SELECT 1 FROM dhabas WHERE name = seed.name);

INSERT INTO bookings (booking_code, driver_name, driver_phone, vehicle_number, battery_level, dhaba_id, status, notes)
SELECT v.booking_code, v.driver_name, v.driver_phone, v.vehicle_number, v.battery_level, d.id, v.status, v.notes
FROM (VALUES
  ('CS-1041', 'Manoj Kumar', '+91 88950 22114', 'OD-05-EX-3421', 22, 'Uttara Dhaba', 'pending', 'Arriving in about 20 minutes, please keep a point ready.'),
  ('CS-1042', 'Sukanta Nayak', '+91 79780 55230', 'OD-11-EK-8890', 35, 'Pipili Highway Dhaba', 'confirmed', 'Charging my rickshaw while I have lunch.'),
  ('CS-1043', 'Biswajit Sahu', '+91 94371 99052', 'OD-07-EA-1102', 18, 'Sakshigopal Roadside Dhaba', 'cancelled', 'Found a point closer to Puri, sorry.'),
  ('CS-1044', 'Harihar Panda', '+91 92370 66317', 'OD-05-EX-7766', 41, 'Pipili Highway Dhaba', 'pending', 'Need fast charge for return trip to Bhubaneswar.')
) AS v(booking_code, driver_name, driver_phone, vehicle_number, battery_level, dhaba_name, status, notes)
JOIN dhabas d ON d.name = v.dhaba_name
WHERE NOT EXISTS (SELECT 1 FROM bookings b WHERE b.booking_code = v.booking_code);
