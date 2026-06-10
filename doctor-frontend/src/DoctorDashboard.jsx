import { useEffect, useMemo, useState } from 'react';
import { FiActivity, FiCalendar, FiClock, FiUsers } from './icons';
import Navbar from './Navbar';
import { useAuth } from './AuthContext';
import { appointmentAPI } from './api';
import toast from './toast';

export function DoctorDashboard({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const response = await appointmentAPI.getAppointmentsForUser(user);
        setAppointments(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load doctor dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user]);

  const stats = useMemo(() => {
    const scheduled = appointments.filter((item) => item.status === 'scheduled');
    const completed = appointments.filter((item) => item.status === 'completed');
    const patientCount = new Set(
      appointments
        .map((item) => item.patientId?._id)
        .filter(Boolean),
    ).size;

    return [
      { label: 'Total appointments', value: appointments.length, accent: 'text-sky-600', icon: FiCalendar },
      { label: 'Completed', value: completed.length, accent: 'text-emerald-600', icon: FiActivity },
      { label: 'Upcoming', value: scheduled.length, accent: 'text-amber-600', icon: FiClock },
      { label: 'Active patients', value: patientCount, accent: 'text-violet-600', icon: FiUsers },
    ];
  }, [appointments]);

  const todaysAppointments = appointments.slice(0, 3).map((appointment) => ({
    id: appointment._id,
    patientName: appointment.patientId?.name || 'Patient',
    time: appointment.appointmentTime,
    status: appointment.status === 'scheduled' ? 'Confirmed' : appointment.status,
    concern: appointment.doctorId?.specialization || 'Consultation',
  }));

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.1),_transparent_28%),linear-gradient(180deg,#f7fbff_0%,#f8fcff_100%)]">
      <Navbar currentPage="doctor-dashboard" onNavigate={onNavigate} onLogout={onLogout} />

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
            <div className="rounded-[34px] border border-sky-100 bg-[linear-gradient(135deg,#eef9ff_0%,#ffffff_62%,#ecfffb_100%)] p-8 shadow-[0_34px_90px_-55px_rgba(44,125,160,0.28)]">
              <p className="section-kicker">Doctor workspace</p>
              <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                Welcome back, {user?.name || 'Doctor'}.
              </h1>
              <p className="mt-5 max-w-2xl leading-7 text-slate-600">
                Your dashboard is now connected to the backend appointment API and presented in a lighter, more professional clinical theme.
              </p>
            </div>

            <div className="rounded-[34px] border border-teal-100 bg-teal-50/55 p-8">
              <p className="section-kicker !text-teal-700">Today at a glance</p>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-slate-500">Availability</p>
                  <p className="mt-1 text-3xl font-semibold text-slate-950">{loading ? '--' : `${stats[2].value} upcoming`}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Next patient</p>
                  <p className="mt-1 text-xl font-semibold text-slate-950">
                    {todaysAppointments[0] ? `${todaysAppointments[0].patientName} at ${todaysAppointments[0].time}` : 'No patients scheduled'}
                  </p>
                </div>
                <button type="button" onClick={() => onNavigate?.('appointments')} className="btn-primary">
                  View appointment list
                </button>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
              const IconComponent = item.icon;

              return (
                <article key={item.label} className="rounded-[28px] border border-sky-100 bg-white/95 p-6 shadow-[0_24px_70px_-52px_rgba(44,125,160,0.28)]">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-xl ${item.accent}`}>
                    <IconComponent />
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-slate-950">{loading ? '--' : item.value}</p>
                  <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                </article>
              );
            })}
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[32px] border border-sky-100 bg-white p-6 shadow-[0_30px_85px_-60px_rgba(44,125,160,0.24)] sm:p-8">
              <p className="section-kicker">Care snapshot</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950">Appointment overview</h2>

              <div className="mt-8 grid gap-4">
                {stats.slice(0, 3).map((item) => (
                  <div key={item.label} className="rounded-[24px] border border-sky-100 bg-sky-50/60 p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-semibold text-slate-950">{item.label}</p>
                      <p className="text-2xl font-semibold text-slate-950">{loading ? '--' : item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-teal-100 bg-[linear-gradient(180deg,#f1fffd_0%,#ffffff_100%)] p-6 shadow-[0_30px_95px_-55px_rgba(44,125,160,0.22)] sm:p-8">
              <p className="section-kicker !text-teal-700">Today's appointments</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950">Patient queue</h2>

              <div className="mt-8 space-y-4">
                {todaysAppointments.length ? todaysAppointments.map((appointment) => (
                  <article key={appointment.id} className="rounded-[26px] border border-sky-100 bg-white p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xl font-semibold text-slate-950">{appointment.patientName}</p>
                        <p className="mt-2 text-sm text-slate-500">{appointment.concern}</p>
                      </div>
                      <div className="sm:text-right">
                        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                          {appointment.status}
                        </span>
                        <p className="mt-3 text-sm text-slate-600">{appointment.time}</p>
                      </div>
                    </div>
                  </article>
                )) : (
                  <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                    No appointments yet.
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default DoctorDashboard;
