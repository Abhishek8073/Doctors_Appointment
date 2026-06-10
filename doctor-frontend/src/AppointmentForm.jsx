import { useState } from 'react';
import { FiCalendar, FiClock, FiFileText, FiX } from './icons';

export function AppointmentForm({ doctor, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    appointmentDate: '',
    appointmentTime: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.appointmentDate) nextErrors.appointmentDate = 'Please choose a date.';
    if (!formData.appointmentTime) nextErrors.appointmentTime = 'Please choose a time.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 350));
      onSubmit?.(formData);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-2xl rounded-[32px] border border-white/70 bg-white p-6 shadow-[0_40px_120px_-52px_rgba(15,23,42,0.8)] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-kicker">Appointment request</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950">Book with {doctor?.name}</h2>
            <p className="mt-3 text-slate-600">{doctor?.specialization} consultation</p>
          </div>
          <button type="button" onClick={onClose} className="btn-ghost !rounded-2xl !px-3 !py-3">
            <FiX />
          </button>
        </div>

        <div className="mt-6 rounded-[28px] bg-slate-950 p-5 text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Selected doctor</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-lg font-semibold">
              {doctor?.name?.split(' ').map((part) => part[0]).slice(0, 2).join('')}
            </div>
            <div>
              <p className="text-xl font-semibold">{doctor?.name}</p>
              <p className="mt-1 text-sm text-slate-300">{doctor?.address || 'Main hospital wing'}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="form-label">Appointment date</label>
              <div className="input-shell">
                <FiCalendar className="text-slate-400" />
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              {errors.appointmentDate ? <p className="form-error">{errors.appointmentDate}</p> : null}
            </div>

            <div>
              <label className="form-label">Preferred time</label>
              <div className="input-shell">
                <FiClock className="text-slate-400" />
                <input
                  type="time"
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              {errors.appointmentTime ? <p className="form-error">{errors.appointmentTime}</p> : null}
            </div>
          </div>

          <div>
            <label className="form-label">Symptoms or notes</label>
            <div className="input-shell items-start">
              <FiFileText className="mt-1 text-slate-400" />
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add a short note so the doctor can prepare for the consultation."
                className="form-input min-h-[130px] resize-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
              {loading ? 'Confirming...' : 'Confirm booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AppointmentForm;
