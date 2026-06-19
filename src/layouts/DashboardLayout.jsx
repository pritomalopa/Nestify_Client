import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { FaBars, FaTimes, FaHome } from 'react-icons/fa';
import useRole from '../hooks/useRole';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import { FaMoon, FaSun } from 'react-icons/fa';

const tenantLinks = [
  { to: '/dashboard/my-bookings', label: 'My Bookings' },
  { to: '/dashboard/favorites', label: 'Favorites' },
  { to: '/dashboard/profile', label: 'Profile' },
];

const ownerLinks = [
  { to: '/dashboard/owner-home', label: 'Dashboard Home' },
  { to: '/dashboard/add-property', label: 'Add Property' },
  { to: '/dashboard/my-properties', label: 'My Properties' },
  { to: '/dashboard/booking-requests', label: 'Booking Requests' },
  { to: '/dashboard/profile', label: 'Profile' },
];

const adminLinks = [
  { to: '/dashboard/all-users', label: 'All Users' },
  { to: '/dashboard/all-properties-admin', label: 'All Properties' },
  { to: '/dashboard/all-bookings-admin', label: 'All Bookings' },
  { to: '/dashboard/transactions', label: 'Transactions' },
  { to: '/dashboard/profile', label: 'Profile' },
];

const DashboardLayout = () => {
  const { isOwner, isAdmin } = useRole();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const links = isAdmin ? adminLinks : isOwner ? ownerLinks : tenantLinks;

  return (
    <div className="flex min-h-screen bg-sand-50 dark:bg-ink">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-forest-950 text-sand-100 transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="14" fill="#dbab5e" />
              <path d="M32 14 14 28v22h12V36h12v14h12V28L32 14Z" fill="#0f2b26" />
            </svg>
            <span className="font-display text-lg font-semibold">Nestify</span>
          </Link>
          <button className="lg:hidden" onClick={() => setOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <div className="flex items-center gap-3 px-6 py-4 border-y border-forest-800">
          <img src={user?.photoURL} alt="" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold">{user?.displayName}</p>
            <p className="text-xs capitalize text-sand-400">{isAdmin ? 'admin' : isOwner ? 'owner' : 'tenant'}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-4 py-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-sand-500 text-forest-950' : 'text-sand-200 hover:bg-forest-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/"
            className="mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-sand-300 hover:bg-forest-800"
          >
            <FaHome /> Back to website
          </NavLink>
        </nav>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main content */}
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-forest-100 bg-white px-6 py-4 dark:border-forest-800 dark:bg-forest-900/30">
          <button className="text-xl text-forest-700 lg:hidden dark:text-sand-100" onClick={() => setOpen(true)}>
            <FaBars />
          </button>
          <h2 className="font-display text-lg font-semibold capitalize text-forest-900 dark:text-sand-50">
            {isAdmin ? 'Admin' : isOwner ? 'Owner' : 'Tenant'} Dashboard
          </h2>
          <button
            onClick={toggleTheme}
            className="rounded-full border border-forest-200 p-2 text-forest-700 dark:border-forest-700 dark:text-sand-200"
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
        </header>

        <div className="p-4 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
