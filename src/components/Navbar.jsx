import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/crud', label: 'CRUD Manager', end: false },
  { to: '/api', label: 'API Explorer', end: false },
  { to: '/firebase', label: 'Firebase Form', end: false },
  { to: '/details', label: 'Details', end: false },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, loading, logoutUser } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoForward = () => {
    navigate(1);
  };

  const handleToggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    const result = await logoutUser();
    setIsSigningOut(false);
    setIsMobileMenuOpen(false);
    if (result.ok) {
      navigate('/login');
    }
  };

  const getNavLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary-50 text-primary-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <div className="flex items-center gap-3">
          <Link
            to="/"
            onClick={handleCloseMenu}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-950"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-sm font-extrabold text-white shadow-sm">
              WT
            </span>
            <span>WebTask Studio</span>
          </Link>
        </div>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={getNavLinkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 lg:flex">
            <button
              type="button"
              onClick={handleGoBack}
              aria-label="Go back in history"
              title="Back (navigate -1)"
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white hover:text-primary-700 hover:shadow-xs"
            >
              &larr; Back
            </button>
            <button
              type="button"
              onClick={handleGoForward}
              aria-label="Go forward in history"
              title="Forward (navigate +1)"
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white hover:text-primary-700 hover:shadow-xs"
            >
              Forward &rarr;
            </button>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            {loading ? (
              <span className="px-2 text-xs font-medium text-slate-500">Checking session...</span>
            ) : isAuthenticated && currentUser ? (
              <>
                <span className="flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-700 text-[10px] font-bold text-white">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-28 truncate">{currentUser.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSigningOut ? 'Signing Out...' : 'Sign Out'}
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-primary-700 bg-primary-50 text-primary-700'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  Sign In
                </NavLink>
                <Link
                  to="/register"
                  className="rounded-lg bg-primary-700 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-primary-800"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            <span className="text-xs font-semibold">
              {isMobileMenuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={handleCloseMenu}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-3">
            <button
              type="button"
              onClick={handleGoBack}
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              &larr; Back
            </button>
            <button
              type="button"
              onClick={handleGoForward}
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Forward &rarr;
            </button>
          </div>

          <div className="mt-3 border-t border-slate-200 pt-3">
            {loading ? (
              <p className="text-center text-xs font-medium text-slate-500">Checking session...</p>
            ) : isAuthenticated && currentUser ? (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{currentUser.name}</p>
                  <p className="truncate text-xs text-slate-500">{currentUser.email}</p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                >
                  {isSigningOut ? 'Signing Out...' : 'Sign Out'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={handleCloseMenu}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={handleCloseMenu}
                  className="rounded-lg bg-primary-700 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-primary-800"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
