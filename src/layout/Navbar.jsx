import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Compass, LayoutDashboard, LogOut, Search, Upload } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { useApp } from '../context/AppContext';

const customerNav = [
  { to: '/customer', label: 'Explore', icon: Compass },
  { to: '/search', label: 'Search', icon: Search },
];

const agentNav = [
  { to: '/agent', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/agent/upload', label: 'Upload', icon: Upload },
  { to: '/agent/analysis', label: 'Analysis', icon: Building2 },
];

export default function Navbar() {
  const { state, actions } = useApp();
  const location = useLocation();
  const navigation = state.user?.role === 'agent' ? agentNav : customerNav;
  const isLanding = location.pathname === '/';

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-4 py-3 shadow-airy backdrop-blur">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-accent">
            <Building2 size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight">StayCanvas</p>
            <p className="text-xs text-[var(--text-muted)]">AI property intelligence</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-2 py-2 md:flex">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={15} />
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {state.user ? (
            <>
              <div className="hidden rounded-full border border-[var(--border)] px-4 py-2 text-sm md:block">
                <span className="font-semibold">{state.user.name}</span>
                <span className="ml-2 text-[var(--text-muted)] capitalize">{state.user.role}</span>
              </div>
              <button
                type="button"
                onClick={actions.logout}
                className="btn-secondary px-4 py-2 text-sm"
              >
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={isLanding ? 'btn-primary px-5 py-2.5 text-sm' : 'btn-secondary px-4 py-2 text-sm'}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
