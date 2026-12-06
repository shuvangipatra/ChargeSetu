import type { Dhaba, Booking, BookingWithDhaba } from '@/types';
import { supabase } from '@/lib/supabase';

export async function fetchDhabas(): Promise<Dhaba[]> {
  const { data, error } = await supabase
    .from('dhabas')
    .select('*')
    .order('distance_from_bhubaneswar');

  if (error) throw error;
  return (data ?? []) as Dhaba[];
}

export async function fetchBookings(): Promise<BookingWithDhaba[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, dhaba:dhaba_id(*)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as BookingWithDhaba[];
}

export async function fetchBookingsForDhaba(dhabaId: string): Promise<BookingWithDhaba[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, dhaba:dhaba_id(*)')
    .eq('dhaba_id', dhabaId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as BookingWithDhaba[];
}

export async function createBooking(booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert(booking)
    .select()
    .single();

  if (error) throw error;
  return data as Booking;
}

export async function updateBookingStatus(id: string, status: Booking['status']): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', id);

  if (error) throw error;
}

export async function updateChargingAvailability(
  id: string,
  chargingPointsAvailable: number,
  isOpen: boolean,
): Promise<void> {
  const { error } = await supabase
    .from('dhabas')
    .update({ charging_points_available: chargingPointsAvailable, is_open: isOpen })
    .eq('id', id);

  if (error) throw error;
}

export function generateBookingCode(): string {
  return `CS-${Math.floor(1000 + Math.random() * 9000)}`;
}
