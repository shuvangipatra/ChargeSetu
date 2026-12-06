import { BatteryCharging, MapPin, UtensilsCrossed, Fuel, PlugZap, CircleCheck, CircleX, Clock } from 'lucide-react';
import type { Dhaba, BookingStatus } from '@/types';

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-5 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ icon, title, subtitle }: { icon?: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      {icon && (
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          {icon}
        </span>
      )}
      <div>
        <h2 className="text-lg font-bold text-navy-900 leading-tight">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
    </div>
  );
}

export function Badge({ variant, children }: { variant: BookingStatus | 'open' | 'closed' | 'available'; children: React.ReactNode }) {
  const styles: Record<string, string> = {
    pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    cancelled: 'bg-rose-50 text-rose-700 ring-rose-200',
    open: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    closed: 'bg-slate-100 text-slate-600 ring-slate-200',
    available: 'bg-sky-50 text-sky-700 ring-sky-200',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${styles[variant] ?? styles.closed}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const map: Record<BookingStatus, { variant: 'pending' | 'confirmed' | 'cancelled'; icon: React.ReactNode; label: string }> = {
    pending: { variant: 'pending', icon: <Clock size={13} />, label: 'Pending' },
    confirmed: { variant: 'confirmed', icon: <CircleCheck size={13} />, label: 'Confirmed' },
    cancelled: { variant: 'cancelled', icon: <CircleX size={13} />, label: 'Cancelled' },
  };
  const s = map[status];
  return <Badge variant={s.variant}>{s.icon}{s.label}</Badge>;
}

export function batteryColor(level: number): string {
  if (level <= 25) return 'bg-rose-500';
  if (level <= 55) return 'bg-amber-500';
  return 'bg-emerald-500';
}

export function DhabaCard({ dhaba }: { dhaba: Dhaba }) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-navy-900">{dhaba.name}</h3>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            <MapPin size={14} className="text-emerald-600" />
            {dhaba.location} · {dhaba.distance_from_bhubaneswar} km from Bhubaneswar
          </p>
        </div>
        <Badge variant={dhaba.is_open ? 'open' : 'closed'}>
          {dhaba.is_open ? 'Open' : 'Closed'}
        </Badge>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">{dhaba.description}</p>

      <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
        <PlugZap size={18} className={dhaba.charging_points_available > 0 ? 'text-emerald-600' : 'text-rose-500'} />
        <span className="text-sm font-semibold text-navy-900">
          {dhaba.charging_points_available} of {dhaba.charging_points_total} charging points free
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {dhaba.amenities.map((a) => (
          <span key={a} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            {a.includes('Food') ? <UtensilsCrossed size={12} /> : a.includes('Parking') ? <Fuel size={12} /> : <BatteryCharging size={12} />}
            {a}
          </span>
        ))}
      </div>
    </Card>
  );
}

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-8 text-center">
      <p className="font-semibold text-navy-900">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </div>
  );
}

export function Spinner({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-12 text-slate-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      {label}
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl bg-rose-50 p-4 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
      Something went wrong: {message}
    </div>
  );
}
