import { useState } from 'react';
import { authAPI } from './api';
import { useAuth } from './AuthContext';
import { FiArrowLeft, FiEye, FiEyeOff, FiLock, FiMail, FiShield } from './icons';
import toast from './toast';

const roleLabels = {
  patient: 'Patient',
  doctor: 'Doctor',
  admin: 'Admin',
};

const demoCredentials = {
  patient: { email: 'patient@test.com', password: 'password123' },
  doctor: { email: 'doctor@test.com', password: 'password123' },
  admin: { email: 'admin@test.com', password: 'password123' },
};

export function LoginForm({ onLoginSuccess, onBack, onShowRegister }) {
  const { login } = useAuth();
  const [userType, setUserType] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const fillDemo = () => {
    setEmail(demoCredentials[userType].email);
    setPassword(demoCredentials[userType].password);
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login({ email, password, role: userType });
      const payload = response.data || {};
      const { token } = payload;
      const userId = payload.user?._id || payload.user?.id || payload.userId || payload.doctorId || payload.patientId || payload.adminId;
      const normalizedUser = {
        ...payload.user,
        _id: userId,
        id: userId,
        email: payload.user?.email || email,
        role: payload.user?.role || payload.role || userType,
      };

      login(normalizedUser, token);
      toast.success(`Welcome back, ${normalizedUser.name || roleLabels[userType]}.`);
      onLoginSuccess?.(normalizedUser);
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_34%),linear-gradient(180deg,#f4fbff_0%,#f8fcff_55%,#f2fbf8_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <button type="button" onClick={onBack} className="btn-ghost mb-6">
          <FiArrowLeft />
          Back to home
        </button>

        <div className="grid overflow-hidden rounded-[36px] border border-sky-100 bg-white/90 shadow-[0_40px_100px_-55px_rgba(44,125,160,0.28)] backdrop-blur lg:grid-cols-[0.92fr_1.08fr]">
          <aside className="relative overflow-hidden bg-[linear-gradient(180deg,#ecfaff_0%,#dff6ff_58%,#ebfffa_100%)] p-8 text-slate-900 sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(20,184,166,0.15),_transparent_30%)]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm text-sky-800">
                <FiShield />
                Secure access
              </div>

              <h1 className="mt-8 font-heading text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                Sign in to manage appointments with confidence.
              </h1>
              <p className="mt-5 max-w-md leading-7 text-slate-600">
                The refreshed login area gives your product a cleaner first impression while keeping access to patient and doctor workflows simple.
              </p>

              <div className="mt-10 space-y-4">
                <div className="rounded-3xl border border-sky-100 bg-white/75 p-5 backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.22em] text-sky-700">What&apos;s improved</p>
                  <p className="mt-3 text-lg font-medium text-slate-950">Sharper hierarchy, role selection, and a calmer visual tone.</p>
                </div>
                <div className="rounded-3xl border border-teal-100 bg-teal-50/80 p-5">
                  <p className="text-sm text-slate-700">Use demo credentials to preview the polished patient and doctor dashboards quickly.</p>
                </div>
              </div>
            </div>
          </aside>

          <section className="p-8 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <p className="section-kicker">Access portal</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950 sm:text-4xl">Welcome back</h2>
              <p className="mt-4 text-slate-600">
                Choose a role, sign in, and continue with the workflow that fits your care journey.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {Object.keys(roleLabels).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setUserType(role)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-all ${
                      userType === role
                        ? 'border-slate-950 bg-slate-950 text-white shadow-[0_20px_40px_-22px_rgba(15,23,42,0.8)]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {roleLabels[role]}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="form-label">Email address</label>
                  <div className="input-shell">
                    <FiMail className="text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="form-input"
                      disabled={loading}
                    />
                  </div>
                  {errors.email ? <p className="form-error">{errors.email}</p> : null}
                </div>

                <div>
                  <label className="form-label">Password</label>
                  <div className="input-shell">
                    <FiLock className="text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setErrors((prev) => ({ ...prev, password: '' }));
                      }}
                      placeholder="Enter your password"
                      className="form-input"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="text-slate-400 transition-colors hover:text-slate-700"
                    >
                      {showPassword ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                  {errors.password ? <p className="form-error">{errors.password}</p> : null}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                    {loading ? 'Signing in...' : 'Sign in'}
                  </button>
                  <button type="button" onClick={fillDemo} className="btn-ghost justify-center sm:flex-none">
                    Use demo login
                  </button>
                </div>
              </form>

              <div className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">Demo credentials for {roleLabels[userType].toLowerCase()} role</p>
                <p className="mt-2 text-sm text-slate-600">{demoCredentials[userType].email}</p>
                <p className="text-sm text-slate-600">{demoCredentials[userType].password}</p>
              </div>

              <div className="mt-5 text-center text-sm text-slate-600">
                New to DocCare?{' '}
                <button
                  type="button"
                  onClick={onShowRegister}
                  className="font-semibold text-slate-950 transition hover:text-sky-700"
                >
                  Create an account
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
