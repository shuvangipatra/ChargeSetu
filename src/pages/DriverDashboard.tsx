import { useEffect, useState } from 'react';
import { User, Route, BatteryCharging, PlugZap, CalendarPlus, CheckCircle2, MapPin } from 'lucide-react';
import type { Dhaba } from '@/types';
import { fetchDhabas, createBooking, generateBookingCode } from '@/lib/api';
import { Card, SectionTitle, DhabaCard, Badge, EmptyState, Spinner, ErrorState, batteryColor } from '@/components/ui';

const DRIVER = {
  name: 'Manoj Kumar',
  phone: '+91 88950 22114',
  vehicle: 'OD-05-EX-3421',
  vehicleType: 'E-Auto (Mahindra Treo)',
};

const START = 'Bhubaneswar';
const END = 'Puri';

export default function DriverDashboard() {
  const [dhabas, setDhabas] = useState<Dhaba[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [battery, setBattery] = useState(34);
  const [bookingDhaba, setBookingDhaba] = useState<Dhaba | null>(null);
  const [form, setForm] = useState({ name: DRIVER.name, phone: DRIVER.phone, vehicle: DRIVER.vehicle, notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState<{ code: string; dhaba: string } | null>(null);

  useEffect(() => {
    fetchDhabas()
      .then(setDhabas)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleBook(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingDhaba) return;
    setSubmitting(true);
    setError(null);
    try {
      const code = generateBookingCode();
      await createBooking({
        booking_code: code,
        driver_name: form.name,
        driver_phone: form.phone,
        vehicle_number: form.vehicle,
        battery_level: battery,
        dhaba_id: bookingDhaba.id,
        status: 'pending',
        notes: form.notes,
      });
      setBooked({ code, dhaba: bookingDhaba.name });
      setBookingDhaba(null);
      setForm((f) => ({ ...f, notes: '' }));
      const refreshed = await fetchDhabas();
      setDhabas(refreshed);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      {error && <ErrorState message={error} />}

      {/* Profile */}
      <Card>
        <SectionTitle icon={<User size={20} />} title="Driver Profile" subtitle="Sample driver, used for this prototype" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div><p className="text-slate-500">Name</p><p className="font-semibold text-navy-900">{DRIVER.name}</p></div>
          <div><p className="text-slate-500">Phone</p><p className="font-semibold text-navy-900">{DRIVER.phone}</p></div>
          <div><p className="text-slate-500">Vehicle</p><p className="font-semibold text-navy-900">{DRIVER.vehicle}</p></div>
          <div><p className="text-slate-500">Type</p><p className="font-semibold text-navy-900">{DRIVER.vehicleType}</p></div>
        </div>
      </Card>

      {/* Route + battery */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <SectionTitle icon={<Route size={20} />} title="Your Route" subtitle="NH-316 highway journey" />
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
            <div className="text-center">
              <MapPin size={18} className="mx-auto text-emerald-600" />
              <p className="mt-1 font-bold text-navy-900">{START}</p>
              <p className="text-xs text-slate-500">Start</p>
            </div>
            <div className="flex-1 relative">
              <div className="h-1 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                NH-316
              </span>
            </div>
            <div className="text-center">
              <MapPin size={18} className="mx-auto text-sky-600" />
              <p className="mt-1 font-bold text-navy-900">{END}</p>
              <p className="text-xs text-slate-500">Destination</p>
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle icon={<BatteryCharging size={20} />} title="Battery Status" subtitle="Simulated reading for demo" />
          <div className="flex items-center gap-4">
            <span className={`text-3xl font-extrabold ${battery <= 25 ? 'text-rose-600' : battery <= 55 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {battery}%
            </span>
            <input
              type="range"
              min={5}
              max={100}
              value={battery}
              onChange={(e) => setBattery(Number(e.target.value))}
              className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-slate-200 accent-emerald-600"
              aria-label="Battery percentage"
            />
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full transition-all duration-500 ${batteryColor(battery)}`} style={{ width: `${battery}%` }} />
          </div>
          {battery <= 25 && (
            <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
              Low battery &mdash; consider booking a charging point ahead.
            </p>
          )}
        </Card>
      </div>

      {/* Availability */}
      <div>
        <SectionTitle icon={<PlugZap size={20} />} title="Charging Availability on NH-316" subtitle="Dhabas with EV charging support" />
        {loading ? (
          <Spinner label="Loading dhabas..." />
        ) : dhabas.length === 0 ? (
          <EmptyState title="No dhabas found" hint="Check back soon." />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dhabas.map((d) => (
              <div key={d.id} className="flex flex-col gap-3">
                <DhabaCard dhaba={d} />
                <button
                  onClick={() => { setBookingDhaba(d); setBooked(null); }}
                  disabled={!d.is_open || d.charging_points_available === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
                >
                  <CalendarPlus size={16} />
                  {d.is_open && d.charging_points_available > 0 ? 'Book Charging Point' : d.is_open ? 'No Points Free' : 'Currently Closed'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {booked && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200">
          <CheckCircle2 size={18} />
          Booking sent! Your reference is <strong>{booked.code}</strong> at {booked.dhaba}. Track it on the Bookings page.
        </div>
      )}

      {/* Booking form modal */}
      {bookingDhaba && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-navy-900/60 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-navy-900">Book at {bookingDhaba.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{bookingDhaba.location} · {bookingDhaba.charging_points_available} points free</p>
            <form onSubmit={handleBook} className="mt-4 space-y-3">
              <label className="block text-sm font-semibold text-navy-900">
                Name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <label className="block text-sm font-semibold text-navy-900">
                Phone
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <label className="block text-sm font-semibold text-navy-900">
                Vehicle Number
                <input
                  required
                  value={form.vehicle}
                  onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <label className="block text-sm font-semibold text-navy-900">
                Note for the dhaba (optional)
                <input
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="e.g. arriving in 20 minutes"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <p className="text-xs text-slate-400">Battery at booking: {battery}%</p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingDhaba(null)}
                  className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-60"
                >
                  {submitting ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
