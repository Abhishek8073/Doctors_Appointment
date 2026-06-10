import { FiActivity, FiArrowRight, FiCalendar, FiClock, FiShield, FiStar, FiTrendingUp } from './icons';
import Navbar from './Navbar';

const highlights = [
  {
    title: 'Specialists on demand',
    description: 'Browse trusted doctors across high-demand specialties with clear availability and experience details.',
    icon: FiActivity,
  },
  {
    title: 'Fast booking flow',
    description: 'Reduce call-backs and admin work with a clean appointment flow patients can complete in minutes.',
    icon: FiCalendar,
  },
  {
    title: 'Confident care updates',
    description: 'Keep both patients and providers aligned with appointment summaries, notes, and real-time status.',
    icon: FiShield,
  },
];

const trustStats = [
  { value: '12K+', label: 'Appointments coordinated' },
  { value: '320+', label: 'Doctors onboarded' },
  { value: '96%', label: 'Positive patient feedback' },
];

const experienceCards = [
  {
    title: 'Patient-first navigation',
    meta: 'Simple, calm, conversion-focused',
    description: 'A welcoming landing page and low-friction search help patients discover the right doctor quickly.',
  },
  {
    title: 'Doctor workspace',
    meta: 'Daily schedule clarity',
    description: 'Dashboards surface caseload, pending follow-ups, and schedule utilization in a professional layout.',
  },
  {
    title: 'Operations visibility',
    meta: 'Built for reliability',
    description: 'Structured cards, statuses, and reusable patterns give the frontend a stronger product feel.',
  },
];

export function HomePage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(16,185,129,0.14),_transparent_28%),linear-gradient(180deg,#f8fbff_0%,#eef6f7_52%,#f8fafc_100%)]">
      <Navbar currentPage="home" onNavigate={onNavigate} />

      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.85fr] lg:items-center">
            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur">
                <FiTrendingUp />
                Modern healthcare workflow
              </div>

              <h1 className="max-w-3xl font-heading text-5xl font-semibold leading-[1.04] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                A polished doctor appointment experience patients will trust.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                DocCare brings together elegant patient discovery, professional booking journeys, and a clean dashboard for doctors managing their day.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button type="button" onClick={() => onNavigate?.('register')} className="btn-primary">
                  Create account
                  <FiArrowRight />
                </button>
                <button type="button" onClick={() => onNavigate?.('login')} className="btn-ghost">
                  Sign in
                </button>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {trustStats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.4)] backdrop-blur">
                    <p className="text-3xl font-semibold text-slate-950">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-10 top-10 hidden h-40 w-40 rounded-full bg-sky-200/50 blur-3xl lg:block" />
              <div className="absolute -right-6 bottom-8 hidden h-44 w-44 rounded-full bg-emerald-200/60 blur-3xl lg:block" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/65 bg-slate-950 p-7 text-white shadow-[0_35px_90px_-35px_rgba(15,23,42,0.78)]">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.22),transparent_45%,rgba(16,185,129,0.18))]" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-300">Featured care panel</p>
                    <h2 className="mt-3 font-heading text-3xl font-semibold">Today's care overview</h2>
                  </div>
                  <div className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">Live</div>
                </div>

                <div className="relative mt-8 space-y-4">
                  <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-slate-300">Next consultation</p>
                        <p className="mt-1 text-xl font-semibold">Dr. Sarah Malik</p>
                      </div>
                      <div className="rounded-2xl bg-emerald-400/15 px-4 py-2 text-sm font-medium text-emerald-200">
                        Confirmed
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-white/6 p-4">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Specialty</p>
                        <p className="mt-2 text-base">Cardiology Review</p>
                      </div>
                      <div className="rounded-2xl bg-white/6 p-4">
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Time</p>
                        <p className="mt-2 text-base">10:30 AM, Today</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-3xl bg-white p-5 text-slate-900">
                      <FiClock className="text-xl text-sky-600" />
                      <p className="mt-6 text-2xl font-semibold">18 min</p>
                      <p className="mt-2 text-sm text-slate-500">Average booking time</p>
                    </div>
                    <div className="rounded-3xl bg-white/10 p-5">
                      <FiShield className="text-xl text-emerald-300" />
                      <p className="mt-6 text-2xl font-semibold">24/7</p>
                      <p className="mt-2 text-sm text-slate-300">Self-service access</p>
                    </div>
                    <div className="rounded-3xl bg-white/10 p-5">
                      <FiStar className="text-xl text-amber-300" />
                      <p className="mt-6 text-2xl font-semibold">4.9/5</p>
                      <p className="mt-2 text-sm text-slate-300">Provider satisfaction</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="section-kicker">Platform strengths</p>
              <h2 className="mt-3 font-heading text-4xl font-semibold text-slate-950 sm:text-5xl">
                A modern interface built to feel calm, capable, and credible.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {highlights.map((item) => {
                const IconComponent = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group rounded-[30px] border border-white/70 bg-white/80 p-8 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-xl text-white">
                      <IconComponent />
                    </div>
                    <h3 className="mt-7 font-heading text-2xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_30px_90px_-55px_rgba(15,23,42,0.35)] lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div className="rounded-[28px] bg-slate-950 p-8 text-white">
              <p className="section-kicker !text-slate-300">Design direction</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold">Premium, but approachable.</h2>
              <p className="mt-5 leading-7 text-slate-300">
                The refreshed frontend leans into soft clinical tones, elevated cards, stronger hierarchy, and mobile-friendly spacing to make the product feel production-ready.
              </p>
            </div>

            <div className="grid gap-4">
              {experienceCards.map((item) => (
                <div key={item.title} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-heading text-2xl font-semibold text-slate-950">{item.title}</h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {item.meta}
                    </span>
                  </div>
                  <p className="mt-4 leading-7 text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
