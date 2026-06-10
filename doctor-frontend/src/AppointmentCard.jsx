import { FiCalendar, FiClock, FiEdit3, FiTrash2 } from './icons';

const statusClasses = {
  scheduled: 'bg-sky-50 text-sky-700',
  completed: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-rose-50 text-rose-700',
};

export function AppointmentCard({ appointment, onEdit, onCancel }) {
  return (
    <article className="rounded-[28px] border border-white/75 bg-white/90 p-6 shadow-[0_28px_80px_-58px_rgba(15,23,42,0.7)] backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-600">{appointment.specialization}</p>
          <h3 className="mt-2 font-heading text-2xl font-semibold text-slate-950">{appointment.doctorName}</h3>
        </div>
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${statusClasses[appointment.status]}`}>
          {appointment.status}
        </span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <FiCalendar className="text-sky-600" />
            Date
          </div>
          <p className="mt-2 text-sm text-slate-600">
            {new Date(appointment.appointmentDate).toLocaleDateString()}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <FiClock className="text-emerald-600" />
            Time
          </div>
          <p className="mt-2 text-sm text-slate-600">{appointment.appointmentTime}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={() => onEdit(appointment)} className="btn-ghost flex-1 justify-center">
          <FiEdit3 />
          Reschedule
        </button>
        <button type="button" onClick={() => onCancel(appointment.id)} className="btn-danger flex-1 justify-center">
          <FiTrash2 />
          Cancel
        </button>
      </div>
    </article>
  );
}

export default AppointmentCard;
