import { useMemo, useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import AppointmentsList from './AppointmentsList';
import DoctorDashboard from './DoctorDashboard';
import HomePage from './HomePage';
import LoginForm from './LoginForm';
import PatientDashboard from './PatientDashboard';
import RegisterForm from './RegisterForm';
import ToastViewport from './ToastViewport';

function AppShell() {
  const { isAuthenticated, user, logout } = useAuth();
  const defaultPage = user?.role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard';
  const [currentPage, setCurrentPage] = useState('home');

  const page = useMemo(() => {
    if (!isAuthenticated) {
      return ['login', 'register'].includes(currentPage) ? currentPage : 'home';
    }

    if (['home', 'login', 'register'].includes(currentPage)) {
      return defaultPage;
    }

    return currentPage;
  }, [currentPage, defaultPage, isAuthenticated]);

  const handleAuthSuccess = (authUser) => {
    setCurrentPage(authUser?.role === 'doctor' ? 'doctor-dashboard' : 'patient-dashboard');
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  return (
    <>
      <ToastViewport />

      {page === 'home' && <HomePage onNavigate={setCurrentPage} />}
      {page === 'login' && (
        <LoginForm
          onLoginSuccess={handleAuthSuccess}
          onBack={() => setCurrentPage('home')}
          onShowRegister={() => setCurrentPage('register')}
        />
      )}
      {page === 'register' && (
        <RegisterForm
          onRegisterSuccess={handleAuthSuccess}
          onBack={() => setCurrentPage('home')}
          onShowLogin={() => setCurrentPage('login')}
        />
      )}
      {page === 'patient-dashboard' && (
        <PatientDashboard onNavigate={setCurrentPage} onLogout={handleLogout} />
      )}
      {page === 'doctor-dashboard' && (
        <DoctorDashboard onNavigate={setCurrentPage} onLogout={handleLogout} />
      )}
      {page === 'appointments' && <AppointmentsList onNavigate={setCurrentPage} onLogout={handleLogout} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
