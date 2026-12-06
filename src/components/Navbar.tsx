import type { Page } from '@/types';

interface NavbarProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

const links: { page: Page; label: string }[] = [
  { page: 'landing', label: 'Home' },
  { page: 'driver', label: 'Driver' },
  { page: 'owner', label: 'Dhaba Owner' },
  { page: 'bookings', label: 'Bookings' },
];

export default function Navbar({ page, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-tight text-navy-900">
            Charge<span className="text-emerald-600">Setu</span>
          </span>
        </button>

        <nav className="flex items-center gap-1 overflow-x-auto">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                page === l.page
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
