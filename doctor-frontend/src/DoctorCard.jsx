import { FiCalendar, FiMapPin, FiPhone, FiStar } from './icons';

const initialsFromName = (name = 'Doctor') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export function DoctorCard({ doctor, onBook }) {
  const rating = doctor.rating || 4.7;
  const experience = doctor.experience || 8;

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-[0_28px_80px_-52px_rgba(15,23,42,0.65)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_38px_95px_-48px_rgba(15,23,42,0.55)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[linear-gradient(135deg,#0f172a,#0ea5e9)] text-lg font-semibold text-white">
            {doctor.image && doctor.image.length <= 3 ? doctor.image : initialsFromName(doctor.name)}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-600">{doctor.specialization}</p>
            <h3 className="mt-1 font-heading text-2xl font-semibold text-slate-950">{doctor.name}</h3>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
              <FiStar className="fill-current" />
              {rating} rating
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-right">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Experience</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{experience}+ yrs</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-start gap-3 text-sm text-slate-600">
            <FiMapPin className="mt-0.5 text-base text-sky-600" />
            <span>{doctor.address || 'City Care Medical Center, Main Campus'}</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
            <div className="flex items-center gap-2 text-slate-900">
              <FiPhone className="text-sky-600" />
              Contact
            </div>
            <p className="mt-2">{doctor.phone || doctor.contactNumber || '+1 (555) 000-0000'}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
            <div className="flex items-center gap-2 text-slate-900">
              <FiCalendar className="text-emerald-600" />
              Availability
            </div>
            <p className="mt-2">Next slot today</p>
          </div>
        </div>
      </div>

      <button type="button" onClick={() => onBook(doctor)} className="btn-primary mt-6 w-full justify-center">
        Book appointment
      </button>
    </article>
  );
}

export default DoctorCard;
