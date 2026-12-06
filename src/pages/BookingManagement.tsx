import { useEffect, useState } from 'react';
import { ClipboardList, CircleCheck, CircleX, Clock } from 'lucide-react';
import type { BookingWithDhaba, BookingStatus } from '@/types';
import { fetchBookings, updateBookingStatus } from '@/lib/api';
import { Card, SectionTitle, Spinner, ErrorState, EmptyState, StatusBadge, Badge } from '@/components/ui';

const FILTERS: { value: BookingStatus | 'all'; label: string; icon?: React.ReactNode }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending', icon: <Clock size={14} /> },
  { value: 'confirmed', label: 'Confirmed', icon: <CircleCheck size={14} /> },
  { value: 'cancelled', label: 'Cancelled', icon: <CircleX size={14} /> },
];

export default function BookingManagement() {
  const [bookings, setBookings] = useState<BookingWithDhaba[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');

  async function load() {
    try {
      const data = await fetchBookings();
      setBookings(data);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const visible = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <SectionTitle
        icon={<ClipboardList size={20} />}
        title="Booking Management"
        subtitle="All charging bookings across NH-316 dhabas"
      />

      {error && <ErrorState message={error} />}

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              filter === f.value
                ? 'bg-navy-900 text-emerald-400'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.icon}
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner label="Loading bookings..." />
      ) : visible.length === 0 ? (
        <EmptyState title="No bookings in this view" hint="New bookings from the driver dashboard will show up here." />
      ) : (
        <div className="grid gap-3">
          {visible.map((b) => (
            <Card key={b.id} className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="sm:w-32">
                <span className="inline-block rounded-lg bg-navy-900 px-2.5 py-1 text-xs font-bold text-emerald-400">{b.booking_code}</span>
                <div className="mt-2"><StatusBadge status={b.status} /></div>
              </div>

              <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <p className="col-span-2 sm:col-span-1">
                  <span className="text-slate-500">Driver: </span>
                  <span className="font-semibold text-navy-900">{b.driver_name}</span>
                </p>
                <p className="col-span-2 sm:col-span-1">
                  <span className="text-slate-500">Vehicle: </span>
                  <span className="font-semibold text-navy-900">{b.vehicle_number}</span>
                </p>
                <p className="col-span-2 sm:col-span-1">
                  <span className="text-slate-500">Dhaba: </span>
                  <span className="font-semibold text-emerald-700">{b.dhaba?.name ?? 'Unknown'}</span>
                </p>
                <p className="col-span-2 sm:col-span-1">
                  <span className="text-slate-500">Battery: </span>
                  <span className="font-semibold text-navy-900">{b.battery_level}%</span>
                </p>
                {b.notes && (
                  <p className="col-span-2 text-xs italic text-slate-500">&ldquo;{b.notes}&rdquo;</p>
                )}
              </div>

              {b.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={async () => { await updateBookingStatus(b.id, 'confirmed'); load(); }}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={async () => { await updateBookingStatus(b.id, 'cancelled'); load(); }}
                    className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
