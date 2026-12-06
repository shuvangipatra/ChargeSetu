import { useEffect, useState } from 'react';
import { Store, PlugZap, ClipboardList, Minus, Plus, Power } from 'lucide-react';
import type { Dhaba, BookingWithDhaba } from '@/types';
import { fetchDhabas, fetchBookingsForDhaba, updateChargingAvailability, updateBookingStatus } from '@/lib/api';
import { Card, SectionTitle, Spinner, ErrorState, EmptyState, Badge, StatusBadge } from '@/components/ui';

const OWNER = {
  dhabaName: 'Pipili Highway Dhaba',
  ownerName: 'Sunita Behera',
  phone: '+91 97760 45581',
  location: 'Pipili, NH-316',
};

export default function OwnerDashboard() {
  const [dhabas, setDhabas] = useState<Dhaba[]>([]);
  const [bookings, setBookings] = useState<BookingWithDhaba[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const myDhaba = dhabas.find((d) => d.name === OWNER.dhabaName) ?? dhabas[0];

  async function load() {
    try {
      const all = await fetchDhabas();
      setDhabas(all);
      const target = all.find((d) => d.name === OWNER.dhabaName) ?? all[0];
      if (target) {
        const b = await fetchBookingsForDhaba(target.id);
        setBookings(b);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function changeAvailability(delta: number) {
    if (!myDhaba) return;
    const next = Math.min(myDhaba.charging_points_total, Math.max(0, myDhaba.charging_points_available + delta));
    setSaving(true);
    try {
      await updateChargingAvailability(myDhaba.id, next, myDhaba.is_open);
      setDhabas((prev) => prev.map((d) => (d.id === myDhaba.id ? { ...d, charging_points_available: next } : d)));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleOpen() {
    if (!myDhaba) return;
    setSaving(true);
    try {
      await updateChargingAvailability(myDhaba.id, myDhaba.charging_points_available, !myDhaba.is_open);
      setDhabas((prev) => prev.map((d) => (d.id === myDhaba.id ? { ...d, is_open: !d.is_open } : d)));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Spinner label="Loading dhaba details..." />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      {error && <ErrorState message={error} />}

      {/* Owner profile */}
      <Card>
        <SectionTitle icon={<Store size={20} />} title="Dhaba Profile" subtitle="Sample owner account for the prototype" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div><p className="text-slate-500">Owner</p><p className="font-semibold text-navy-900">{OWNER.ownerName}</p></div>
          <div><p className="text-slate-500">Phone</p><p className="font-semibold text-navy-900">{OWNER.phone}</p></div>
          <div><p className="text-slate-500">Dhaba</p><p className="font-semibold text-navy-900">{myDhaba?.name ?? '—'}</p></div>
          <div><p className="text-slate-500">Location</p><p className="font-semibold text-navy-900">{myDhaba?.location ?? '—'}</p></div>
        </div>
      </Card>

      {/* Charging point status */}
      {myDhaba && (
        <Card>
          <SectionTitle icon={<PlugZap size={20} />} title="Charging Point Status" subtitle="Update as points free up or get occupied" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <button
                onClick={() => changeAvailability(-1)}
                disabled={saving || myDhaba.charging_points_available === 0}
                aria-label="Decrease available points"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white ring-1 ring-slate-300 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
              >
                <Minus size={16} />
              </button>
              <span className="text-2xl font-extrabold text-navy-900 min-w-24 text-center">
                {myDhaba.charging_points_available} / {myDhaba.charging_points_total}
              </span>
              <button
                onClick={() => changeAvailability(1)}
                disabled={saving || myDhaba.charging_points_available === myDhaba.charging_points_total}
                aria-label="Increase available points"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white ring-1 ring-slate-300 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={toggleOpen}
              disabled={saving}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition disabled:opacity-60 ${
                myDhaba.is_open ? 'bg-emerald-600 text-white hover:bg-emerald-500' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              <Power size={16} />
              {myDhaba.is_open ? 'Open for Charging' : 'Closed'}
            </button>
          </div>
        </Card>
      )}

      {/* Booking management */}
      <div>
        <SectionTitle icon={<ClipboardList size={20} />} title="Booking Requests" subtitle="Confirm or cancel incoming driver requests" />
        {bookings.length === 0 ? (
          <EmptyState title="No bookings yet" hint="When drivers book your charging points they appear here." />
        ) : (
          <div className="space-y-3">
            {bookings.map((b) => (
              <Card key={b.id} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-navy-900 px-2 py-0.5 text-xs font-bold text-emerald-400">{b.booking_code}</span>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-navy-900">
                    {b.driver_name} · <span className="font-normal text-slate-600">{b.vehicle_number}</span>
                  </p>
                  <p className="text-xs text-slate-500">{b.driver_phone} · Battery {b.battery_level}%</p>
                  {b.notes && <p className="mt-1 text-xs italic text-slate-500">&ldquo;{b.notes}&rdquo;</p>}
                </div>
                {b.status === 'pending' && (
                  <div className="flex gap-2">
                    <ConfirmButtons bookingId={b.id} onChanged={load} onError={setError} />
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ConfirmButtons({ bookingId, onChanged, onError }: { bookingId: string; onChanged: () => void; onError: (m: string) => void }) {
  const [busy, setBusy] = useState(false);

  async function act(updateFn: (id: string) => Promise<void>) {
    setBusy(true);
    try {
      await updateFn(bookingId);
      onChanged();
    } catch (e) {
      onError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => act((id) => updateBookingStatus(id, 'confirmed'))}
        disabled={busy}
        className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-60"
      >
        Confirm
      </button>
      <button
        onClick={() => act((id) => updateBookingStatus(id, 'cancelled'))}
        disabled={busy}
        className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 disabled:opacity-60"
      >
        Cancel
      </button>
    </>
  );
}
