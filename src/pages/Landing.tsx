import { BatteryCharging, Bus, Users, MapPin, ArrowRight } from 'lucide-react';
import type { Page } from '@/types';

export default function Landing({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div>
      <section className="bg-gradient-to-b from-navy-900 to-navy-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 shadow-lg shadow-emerald-500/30">
            <BatteryCharging size={32} className="text-white" />
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Charge<span className="text-emerald-400">Setu</span>
          </h1>
          <p className="mt-3 text-lg text-emerald-100 font-medium">
            Connecting EV Drivers to Reliable Roadside Charging
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Along NH-316, Bhubaneswar to Puri, Odisha
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => onNavigate('driver')}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              Driver Dashboard
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => onNavigate('owner')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/25 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              Dhaba Owner Dashboard
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-rose-50 p-6 ring-1 ring-rose-100">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <Bus size={20} className="text-rose-500" /> The Problem
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Electric three-wheeler drivers on the Bhubaneswar&ndash;Puri highway are never sure
              where they can safely stop and charge. Running out of battery midway means lost
              trips and lost income, and drivers have no way to know if a dhaba ahead has a free
              charging point.
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-6 ring-1 ring-emerald-100">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <BatteryCharging size={20} className="text-emerald-600" /> Our Solution
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              ChargeSetu lists dhabas along NH-316 that offer EV charging, shows live-style
              availability of charging points, and lets drivers book a slot in advance. Dhaba
              owners confirm bookings from a simple dashboard &mdash; drivers charge, dhabas
              serve food while they wait.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: <MapPin size={20} />, title: 'Route Coverage', text: 'Dhabas at Uttara, Pipili and Sakshigopal along NH-316.' },
            { icon: <BatteryCharging size={20} />, title: 'Simple Booking', text: 'Book a charging point with just a name, vehicle and battery level.' },
            { icon: <Users size={20} />, title: 'Both Sides Served', text: 'Drivers get reliable charging; dhaba owners get more customers.' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-emerald-400">{f.icon}</span>
              <h3 className="mt-3 font-bold text-navy-900">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-slate-400">
          Prototype notice: charging stations, availability and bookings shown here are simulated
          sample data for demonstration only.
        </p>
      </section>
    </div>
  );
}
