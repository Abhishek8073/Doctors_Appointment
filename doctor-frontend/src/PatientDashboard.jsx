import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import DoctorCard from './DoctorCard';
import AppointmentForm from './AppointmentForm';
import { useAuth } from './AuthContext';
import { appointmentAPI, doctorAPI, getUserId } from './api';
import { FiAlertCircle, FiSearch, FiSliders } from './icons';
import toast from './toast';

const mockDoctors = [
  {
    _id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    experience: 12,
    rating: 4.8,
    email: 'sarah.johnson@hospital.com',
    contactNumber: '+1 (555) 123-4567',
    address: 'Heart Care Wing, Downtown Medical Center',
  },
  {
    _id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurology',
    experience: 8,
    rating: 4.9,
    email: 'michael.chen@hospital.com',
    contactNumber: '+1 (555) 234-5678',
    address: 'NeuroCare Clinic, Riverfront Campus',
  },
  {
    _id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Dermatology',
    experience: 10,
    rating: 4.7,
    email: 'emily.rodriguez@hospital.com',
    contactNumber: '+1 (555) 345-6789',
    address: 'Skin Health Studio, City Square',
  },
];

export function PatientDashboard({ onNavigate, onLogout }) {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await doctorAPI.getAllDoctors();
        const doctorList = response.data?.data || response.data || [];
        setDoctors(doctorList.length ? doctorList : mockDoctors);
      } catch {
        setDoctors(mockDoctors);
        setError('Showing demo doctors because the live doctor API is currently unavailable.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const query = searchTerm.toLowerCase();
    return (
      doctor.name?.toLowerCase().includes(query) ||
      doctor.specialization?.toLowerCase().includes(query)
    );
  });

  const handleBookingSubmit = async (formData) => {
    const patientId = getUserId(user);

    if (!patientId) {
      toast.error('Please sign in again before booking an appointment.');
      return;
    }

    try {
      await appointmentAPI.createAppointment({
        patientId,
        doctorId: selectedDoctor?._id,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
      });
      toast.success(`Appointment request sent for ${selectedDoctor?.name}.`);
      setSelectedDoctor(null);
      onNavigate?.('appointments');
    } catch (bookingError) {
      toast.error(bookingError.response?.data?.message || 'Failed to book appointment.');
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.1),_transparent_30%),linear-gradient(180deg,#f6fbff_0%,#f5fbfa_100%)]">
      <Navbar currentPage="patient-dashboard" onNavigate={onNavigate} onLogout={onLogout} />

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[34px] border border-sky-100 bg-[linear-gradient(135deg,#eff9ff_0%,#ffffff_65%,#ecfffb_100%)] p-8 shadow-[0_38px_120px_-58px_rgba(44,125,160,0.28)]">
              <p className="section-kicker">Patient dashboard</p>
              <h1 className="mt-3 max-w-2xl font-heading text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                Find the right specialist and book care with less friction.
              </h1>
              <p className="mt-5 max-w-2xl leading-7 text-slate-600">
                Welcome{user?.name ? `, ${user.name}` : ''}. Search by doctor name or specialty and reserve your next consultation from a cleaner, connected workflow.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-[30px] border border-sky-100 bg-white p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-sky-700">Doctor network</p>
                <p className="mt-4 text-4xl font-semibold text-slate-950">{doctors.length || mockDoctors.length}</p>
                <p className="mt-2 text-sm text-slate-500">Providers currently available for discovery.</p>
              </div>
              <div className="rounded-[30px] border border-teal-100 bg-teal-50/55 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-teal-700">Booking flow</p>
                <p className="mt-4 text-4xl font-semibold text-slate-950">Connected</p>
                <p className="mt-2 text-sm text-slate-500">Appointment requests now post to the backend API.</p>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_35px_90px_-60px_rgba(44,125,160,0.24)] backdrop-blur sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="section-kicker">Doctor directory</p>
                <h2 className="mt-3 font-heading text-3xl font-semibold text-slate-950">Browse specialists</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto] lg:min-w-[520px]">
                <div className="input-shell">
                  <FiSearch className="text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search by doctor or specialization"
                    className="form-input"
                  />
                </div>
                <button type="button" className="btn-ghost justify-center">
                  <FiSliders />
                  Filters
                </button>
              </div>
            </div>

            {error ? (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-amber-800">
                <FiAlertCircle className="mt-0.5 text-lg" />
                <p className="text-sm">{error}</p>
              </div>
            ) : null}

            {loading ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="h-[320px] animate-pulse rounded-[28px] bg-sky-50" />
                ))}
              </div>
            ) : filteredDoctors.length ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor._id || doctor.id} doctor={doctor} onBook={setSelectedDoctor} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                <h3 className="font-heading text-2xl font-semibold text-slate-950">No doctors match this search</h3>
                <p className="mt-3 text-slate-600">Try a different specialty or clear your search input.</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {selectedDoctor ? (
        <AppointmentForm doctor={selectedDoctor} onSubmit={handleBookingSubmit} onClose={() => setSelectedDoctor(null)} />
      ) : null}
    </div>
  );
}

export default PatientDashboard;
