import { useState } from 'react';
import { authAPI } from './api';
import { useAuth } from './AuthContext';
import { FiArrowLeft, FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiUser } from './icons';
import toast from './toast';

const roleLabels = {
  patient: 'Patient',
  doctor: 'Doctor',
};

export function RegisterForm({ onBack, onShowLogin, onRegisterSuccess }) {
  const { register } = useAuth();
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    contactNumber: '',
    address: '',
    specialization: '',
    experience: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const setField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.age || Number(formData.age) <= 0) nextErrors.age = 'Valid age is required.';
    if (!formData.contactNumber.trim()) nextErrors.contactNumber = 'Contact number is required.';
    if (!formData.address.trim()) nextErrors.address = 'Address is required.';
    if (!formData.password) {
      nextErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (userType === 'doctor') {
      if (!formData.specialization.trim()) nextErrors.specialization = 'Specialization is required.';
      if (formData.experience === '' || Number(formData.experience) < 0) {
        nextErrors.experience = 'Valid experience is required.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the highlighted fields.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        age: Number(formData.age),
        contactNumber: formData.contactNumber.trim(),
        address: formData.address.trim(),
        password: formData.password,
        role: userType,
      };

      if (userType === 'doctor') {
        payload.specialization = formData.specialization.trim();
        payload.experience = Number(formData.experience);
      }

      const response = await authAPI.register(payload);
      const token = response.data?.token;
      const user = response.data?.user;
      const normalizedUser = user ? { ...user, role: user?.role || userType } : null;

      if (token && normalizedUser) {
        register(normalizedUser, token);
        toast.success(`Welcome to DocCare, ${normalizedUser.name}.`);
        onRegisterSuccess?.(normalizedUser);
      } else {
        toast.success('Account created successfully. Please sign in.');
        onShowLogin?.();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.14),_transparent_34%),linear-gradient(180deg,#f3fbff_0%,#f8fcff_52%,#f2fbf8_100%)] px-4 py-10 sm:px-6 lg:px-8">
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
                Professional onboarding
              </div>

              <h1 className="mt-8 font-heading text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                Create your DocCare account in a calm, premium flow.
              </h1>
              <p className="mt-5 max-w-md leading-7 text-slate-600">
                The registration experience now matches the rest of the product with a lighter, more professional healthcare theme.
              </p>

              <div className="mt-10 space-y-4">
                <div className="rounded-3xl border border-sky-100 bg-white/75 p-5 backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.22em] text-sky-700">Designed for trust</p>
                  <p className="mt-3 text-lg font-medium text-slate-950">Clear role selection, complete onboarding fields, and stronger visual clarity.</p>
                </div>
                <div className="rounded-3xl border border-teal-100 bg-teal-50/80 p-5">
                  <p className="text-sm text-slate-700">Patients and doctors can register with the exact backend fields your API expects.</p>
                </div>
              </div>
            </div>
          </aside>

          <section className="p-8 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <p className="section-kicker">Create account</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950 sm:text-4xl">Join DocCare</h2>
              <p className="mt-4 text-slate-600">
                Set up your account to access appointments, doctor workflows, and the dashboard experience.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {Object.keys(roleLabels).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setUserType(role)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-all ${
                      userType === role
                        ? 'border-transparent bg-[linear-gradient(135deg,#0ea5e9,#14b8a6)] text-white shadow-[0_20px_40px_-22px_rgba(14,165,233,0.45)]'
                        : 'border-sky-100 bg-sky-50/70 text-slate-600 hover:border-sky-200 hover:bg-white'
                    }`}
                  >
                    {roleLabels[role]}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="form-label">Full name</label>
                  <div className="input-shell">
                    <FiUser className="text-slate-400" />
                    <input type="text" value={formData.name} onChange={(event) => setField('name', event.target.value)} placeholder="Your full name" className="form-input" disabled={loading} />
                  </div>
                  {errors.name ? <p className="form-error">{errors.name}</p> : null}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Email address</label>
                    <div className="input-shell">
                      <FiMail className="text-slate-400" />
                      <input type="email" value={formData.email} onChange={(event) => setField('email', event.target.value)} placeholder="you@example.com" className="form-input" disabled={loading} />
                    </div>
                    {errors.email ? <p className="form-error">{errors.email}</p> : null}
                  </div>

                  <div>
                    <label className="form-label">Age</label>
                    <div className="input-shell">
                      <FiUser className="text-slate-400" />
                      <input type="number" value={formData.age} onChange={(event) => setField('age', event.target.value)} placeholder="Age" className="form-input" disabled={loading} />
                    </div>
                    {errors.age ? <p className="form-error">{errors.age}</p> : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Contact number</label>
                    <div className="input-shell">
                      <FiUser className="text-slate-400" />
                      <input type="text" value={formData.contactNumber} onChange={(event) => setField('contactNumber', event.target.value)} placeholder="Phone number" className="form-input" disabled={loading} />
                    </div>
                    {errors.contactNumber ? <p className="form-error">{errors.contactNumber}</p> : null}
                  </div>

                  <div>
                    <label className="form-label">Address</label>
                    <div className="input-shell">
                      <FiUser className="text-slate-400" />
                      <input type="text" value={formData.address} onChange={(event) => setField('address', event.target.value)} placeholder="City or address" className="form-input" disabled={loading} />
                    </div>
                    {errors.address ? <p className="form-error">{errors.address}</p> : null}
                  </div>
                </div>

                {userType === 'doctor' ? (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="form-label">Specialization</label>
                      <div className="input-shell">
                        <FiUser className="text-slate-400" />
                        <input type="text" value={formData.specialization} onChange={(event) => setField('specialization', event.target.value)} placeholder="e.g. Cardiology" className="form-input" disabled={loading} />
                      </div>
                      {errors.specialization ? <p className="form-error">{errors.specialization}</p> : null}
                    </div>

                    <div>
                      <label className="form-label">Experience</label>
                      <div className="input-shell">
                        <FiUser className="text-slate-400" />
                        <input type="number" value={formData.experience} onChange={(event) => setField('experience', event.target.value)} placeholder="Years of experience" className="form-input" disabled={loading} />
                      </div>
                      {errors.experience ? <p className="form-error">{errors.experience}</p> : null}
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Password</label>
                    <div className="input-shell">
                      <FiLock className="text-slate-400" />
                      <input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={(event) => setField('password', event.target.value)} placeholder="Create password" className="form-input" disabled={loading} />
                      <button type="button" onClick={() => setShowPassword((value) => !value)} className="text-slate-400 transition-colors hover:text-slate-700">
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    </div>
                    {errors.password ? <p className="form-error">{errors.password}</p> : null}
                  </div>

                  <div>
                    <label className="form-label">Confirm password</label>
                    <div className="input-shell">
                      <FiLock className="text-slate-400" />
                      <input type={showConfirmPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={(event) => setField('confirmPassword', event.target.value)} placeholder="Confirm password" className="form-input" disabled={loading} />
                      <button type="button" onClick={() => setShowConfirmPassword((value) => !value)} className="text-slate-400 transition-colors hover:text-slate-700">
                        {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    </div>
                    {errors.confirmPassword ? <p className="form-error">{errors.confirmPassword}</p> : null}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                    {loading ? 'Creating account...' : 'Create account'}
                  </button>
                  <button type="button" onClick={onShowLogin} className="btn-ghost justify-center sm:flex-none">
                    Already have an account?
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default RegisterForm;
