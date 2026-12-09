import { Suspense } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useAuth } from '../../features/auth/context/authContext';
import { Button } from './Button';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/subscriptions', label: 'Subscriptions' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-emerald-700 text-white' : 'text-gray-700 hover:bg-gray-100'
  }`;

export function AppLayout() {
  const { logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 border-r bg-white p-4 md:block">
        <h1 className="mb-6 text-lg font-bold">SubTrack</h1>
        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="mx-auto w-full max-w-6xl flex-1 p-4 pb-20 md:p-8">
        <div className="mb-4 flex justify-end">
          <Button variant="secondary" onClick={logout}>
            Log out
          </Button>
        </div>
        <Suspense fallback={<p>Loading page...</p>}>
          <Outlet />
        </Suspense>
      </main>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 flex justify-around border-t bg-white p-2 md:hidden"
      >
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end className={linkClass}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
