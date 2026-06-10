import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import AppointmentCard from './AppointmentCard';
import { appointmentAPI } from './api';
import { useAuth } from './AuthContext';
import { FiCalendar, FiClock } from './icons';
import toast from './toast';

const normalizeAppointment = (appointment, role) => {
  const doctor = appointment.doctorId || {};
  const patient = appointment.patientId || {};

  return {
    id: appointment._id,
    doctorName: role === 'doctor' ? patient.name || 'Patient' : doctor.name || 'Doctor',
    specialization: role === 'doctor' ? 'Scheduled consultation' : doctor.specialization || 'General care',
    appointmentDate: appointment.appointmentDate,
    appointmentTime: appointment.appointmentTime,
    status: appointment.status,
  };
};

export function AppointmentsList({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const response = await appointmentAPI.getAppointmentsForUser(user);
        const list = Array.isArray(response.data) ? response.data : [];
        setAppointments(list.map((item) => normalizeAppointment(item, user?.role)));
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load appointments.');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user]);

  const handleEdit = (appointment) => {
    toast.info('Reschedule flow can be connected next.');
    console.log('Reschedule appointment:', appointment);
  };

  const handleCancel = async (appointmentId) => {
    try {
      await appointmentAPI.cancelAppointment(appointmentId);
      setAppointments((prev) =>
        prev.map((item) => (item.id === appointmentId ? { ...item, status: 'cancelled' } : item)),
      );
      toast.success('Appointment cancelled.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to cancel appointment.');
    }
  };

  const upcomingAppointments = appointments.filter((item) => item.status === 'scheduled');
  const historyAppointments = appointments.filter((item) => item.status !== 'scheduled');

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.1),_transparent_28%),linear-gradient(180deg,#f7fbff_0%,#f8fcff_100%)]">
      <Navbar currentPage="appointments" onNavigate={onNavigate} onLogout={onLogout} />

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[34px] border border-sky-100 bg-[linear-gradient(135deg,#eef9ff_0%,#ffffff_65%,#edfffb_100%)] p-8 shadow-[0_34px_90px_-55px_rgba(44,125,160,0.28)]">
              <p className="section-kicker">Appointment center</p>
              <h1 className="mt-3 font-heading text-4xl font-semibold text-slate-950 sm:text-5xl">Track upcoming visits and appointment history.</h1>
              <p className="mt-5 max-w-2xl leading-7 text-slate-600">
                Review scheduled consultations, update plans, and keep appointment details organized in one place.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-[30px] border border-sky-100 bg-white p-6">
                <FiCalendar className="text-2xl text-sky-600" />
                <p className="mt-5 text-4xl font-semibold text-slate-950">{upcomingAppointments.length}</p>
                <p className="mt-2 text-sm text-slate-500">Upcoming appointments</p>
              </div>
              <div className="rounded-[30px] border border-teal-100 bg-teal-50/55 p-6">
                <FiClock className="text-2xl text-emerald-600" />
                <p className="mt-5 text-4xl font-semibold text-slate-950">{historyAppointments.length}</p>
                <p className="mt-2 text-sm text-slate-500">Past visits saved</p>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <div>
              <p className="section-kicker">Upcoming</p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-slate-950">Scheduled appointments</h2>
            </div>

            {loading ? (
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {[1, 2].map((item) => (
                  <div key={item} className="h-64 animate-pulse rounded-[28px] bg-sky-50" />
                ))}
              </div>
            ) : upcomingAppointments.length ? (
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {upcomingAppointments.map((appointment) => (
                  <AppointmentCard key={appointment.id} appointment={appointment} onEdit={handleEdit} onCancel={handleCancel} />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-white p-12 text-center">
                <h3 className="font-heading text-2xl font-semibold text-slate-950">No upcoming appointments</h3>
                <p className="mt-3 text-slate-600">Book a consultation from the patient dashboard to see it here.</p>
              </div>
            )}
          </section>

          {historyAppointments.length ? (
            <section className="mt-12">
              <p className="section-kicker">History</p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-slate-950">Past appointments</h2>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {historyAppointments.map((appointment) => (
                  <AppointmentCard key={appointment.id} appointment={appointment} onEdit={handleEdit} onCancel={handleCancel} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>
    </div>
  );
}

export default AppointmentsList;
