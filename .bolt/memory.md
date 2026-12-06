# Project memory

## Product intent & audience

- ChargeSetu: connects electric three-wheeler drivers with roadside dhabas offering EV charging along NH-316 (Bhubaneswar → Puri, Odisha).
- Two user audiences: drivers and dhaba owners; must stay simple and understandable for both.
- Positioning: hackathon-grade prototype; must avoid claiming real charging stations, live GPS, real SMS, or OTP infrastructure — all simulated sample data.

## Brand personality & voice

- Practical, trustworthy, driver-friendly; plain language over jargon.
- Tagline: "Connecting EV Drivers to Reliable Roadside Charging".

## Visual design & UX direction

- Palette: green, white, dark navy; clean, modern, professional.
- Mobile-first responsive; card-based layout, clear buttons, simple navigation.
- Top-level navigation: Landing, Driver Dashboard, Dhaba Owner Dashboard, Booking Management.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite, Tailwind, Supabase, lucide-react icons.
- Supabase-backed shared data: bookings made in Driver Dashboard appear live in owner dashboard and Booking Management (single source of truth, not local-only state).
- Seed data: three dhabas at Uttara, Pipili, Sakshigopal; realistic sample driver/owner profiles; booking IDs like CS-1042.
- Functional flows implemented: driver booking form → booking created; owner can confirm/cancel, adjust charging point count, toggle open/closed; bookings page has status filters (Pending/Confirmed/Cancelled).
- Simulated battery meter in driver dashboard (adjustable, warns on low charge); route shown as Bhubaneswar→Puri strip, not real maps.
- Modular structure with reusable components so features can be added per-developer without complexity creep.

## Open questions & assumptions

- Future features (real station data, GPS, SMS/OTP) are intentionally deferred; preserve current structure when added.
- Exact Supabase schema/table names and auth approach not yet specified — currently no real login, just sample profiles.
- Whether owner point-count and open/closed status should sync back into driver-side availability display is inferred but not confirmed.