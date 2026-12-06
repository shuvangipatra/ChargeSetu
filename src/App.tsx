import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Landing from '@/pages/Landing';
import DriverDashboard from '@/pages/DriverDashboard';
import OwnerDashboard from '@/pages/OwnerDashboard';
import BookingManagement from '@/pages/BookingManagement';
import type { Page } from '@/types';

export default function App() {
  const [page, setPage] = useState<Page>('landing');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Navbar page={page} onNavigate={setPage} />
      <main>
        {page === 'landing' && <Landing onNavigate={setPage} />}
        {page === 'driver' && <DriverDashboard />}
        {page === 'owner' && <OwnerDashboard />}
        {page === 'bookings' && <BookingManagement />}
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-400">
        ChargeSetu · Hackathon prototype · Sample data only, not real charging infrastructure
      </footer>
    </div>
  );
}
