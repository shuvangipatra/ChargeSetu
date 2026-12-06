export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Dhaba {
  id: string;
  name: string;
  owner_name: string;
  owner_phone: string;
  location: string;
  distance_from_bhubaneswar: number;
  description: string;
  charging_points_total: number;
  charging_points_available: number;
  amenities: string[];
  is_open: boolean;
}

export interface Booking {
  id: string;
  booking_code: string;
  driver_name: string;
  driver_phone: string;
  vehicle_number: string;
  battery_level: number;
  dhaba_id: string;
  status: BookingStatus;
  notes: string;
  created_at: string;
}

export interface BookingWithDhaba extends Booking {
  dhaba?: Dhaba;
}

export type Page = 'landing' | 'driver' | 'owner' | 'bookings';
