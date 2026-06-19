import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';
import useAuth from '../hooks/useAuth';
import useTheme from '../hooks/useTheme';
import toast from 'react-hot-toast';

const AVATAR_FALLBACK = 'https://i.pravatar.cc/100?img=3';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive
      ? 'text-forest-700 dark:text-sand-200'
      : 'text-forest-500 hover:text-forest-700 dark:text-sand-400 dark:hover:text-sand-100'
  }`;

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success('Logged out successfully');
      navigate('/');
    } catch {
      toast.error('Logout failed, please try again');
    }
  };

  const avatarSrc = user?.photoURL || AVATAR_FALLBACK;

  return (
    <header className="sticky top-0 z-50 border-b border-forest-100 bg-sand-50/90 backdrop-blur dark:border-forest-800 dark:bg-ink/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8 lg:px-16">
        <Link to="/" className="flex items-center gap-2">
          <svg width="32" height="32" viewBox="0 0 64 64" className="shrink-0">
            <rect width="64" height="64" rx="14" fill="#1d4f44" />
            <path d="M32 14 14 28v22h12V36h12v14h12V28L32 14Z" fill="#f3e1bd" />
          </svg>
          <span className="font-display text-xl font-semibold text-forest-900 dark:text-sand-50">Nestify</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/all-properties" className={navLinkClass}>All Properties</NavLink>
          {!user && <NavLink to="/login" className={navLinkClass}>Login</NavLink>}
          {!user && <NavLink to="/register" className={navLinkClass}>Register</NavLink>}
          {user && <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-forest-200 p-2 text-forest-700 dark:border-forest-700 dark:text-sand-200"
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <img
                src={avatarSrc}
                alt={user.displayName || 'User'}
                title={user.displayName || 'User'}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-forest-200 dark:ring-forest-700"
                onError={(e) => { e.target.src = AVATAR_FALLBACK; }}
              />
              <button onClick={handleLogout} className="btn-secondary !px-4 !py-2">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/register" className="btn-primary !px-5 !py-2.5">
              Get Started
            </Link>
          )}
        </div>

        <button className="text-2xl text-forest-700 md:hidden dark:text-sand-100" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="space-y-4 border-t border-forest-100 bg-sand-50 px-4 py-5 dark:border-forest-800 dark:bg-ink md:hidden">
          <NavLink to="/" end onClick={() => setOpen(false)} className="block text-forest-700 dark:text-sand-100">Home</NavLink>
          <NavLink to="/all-properties" onClick={() => setOpen(false)} className="block text-forest-700 dark:text-sand-100">All Properties</NavLink>
          {user && <NavLink to="/dashboard" onClick={() => setOpen(false)} className="block text-forest-700 dark:text-sand-100">Dashboard</NavLink>}
          {!user && <NavLink to="/login" onClick={() => setOpen(false)} className="block text-forest-700 dark:text-sand-100">Login</NavLink>}
          {!user && <NavLink to="/register" onClick={() => setOpen(false)} className="block text-forest-700 dark:text-sand-100">Register</NavLink>}
          {user && (
            <button onClick={() => { handleLogout(); setOpen(false); }} className="block text-red-500">
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
