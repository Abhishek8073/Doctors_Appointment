import { useState } from 'react';
import { useAuth } from './AuthContext';
import { FiCalendar, FiHome, FiLogOut, FiMenu, FiUser, FiUsers, FiX } from './icons';

const navConfig = {
  guest: [
    { key: 'home', label: 'Home', icon: FiHome },
    { key: 'login', label: 'Login', icon: FiUser },
    { key: 'register', label: 'Register', icon: FiUser },
  ],
  patient: [
    { key: 'patient-dashboard', label: 'Doctors', icon: FiUsers },
    { key: 'appointments', label: 'Appointments', icon: FiCalendar },
  ],
  doctor: [
    { key: 'doctor-dashboard', label: 'Dashboard', icon: FiHome },
    { key: 'appointments', label: 'Schedule', icon: FiCalendar },
  ],
};

export function Navbar({ currentPage, onNavigate, onLogout }) {
  const { isAuthenticated, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const role = !isAuthenticated ? 'guest' : user?.role === 'doctor' ? 'doctor' : 'patient';
  const navItems = navConfig[role];

  const handleNavigate = (pageKey) => {
    setIsOpen(false);
    onNavigate?.(pageKey);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/55 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavigate(isAuthenticated ? navItems[0].key : 'home')}
          className="flex items-center gap-3 text-left"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white shadow-[0_18px_40px_-18px_rgba(15,23,42,0.7)]">
            DC
          </div>
          <div>
            <p className="font-heading text-xl font-semibold text-slate-950">DocCare</p>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Smart Care Portal</p>
          </div>
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const active = currentPage === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigate(item.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-[0_16px_35px_-18px_rgba(15,23,42,0.72)]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <IconComponent className="text-base" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-right">
                <p className="text-sm font-semibold text-slate-900">{user?.name || 'Care Member'}</p>
                <p className="text-xs capitalize tracking-wide text-slate-500">{user?.role || 'patient'}</p>
              </div>
              <button type="button" onClick={onLogout} className="btn-ghost">
                <FiLogOut />
                Logout
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => handleNavigate('login')} className="btn-ghost">
                Sign In
              </button>
              <button type="button" onClick={() => handleNavigate('register')} className="btn-primary">
                Create Account
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => {
              const IconComponent = item.icon;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigate(item.key)}
                  className={`inline-flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium ${
                    currentPage === item.key ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <IconComponent />
                  {item.label}
                </button>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
              {isAuthenticated ? (
                <button type="button" onClick={onLogout} className="btn-ghost justify-center">
                  <FiLogOut />
                  Logout
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => handleNavigate('login')} className="btn-ghost justify-center">
                    Sign In
                  </button>
                  <button type="button" onClick={() => handleNavigate('register')} className="btn-primary justify-center">
                    Create Account
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
