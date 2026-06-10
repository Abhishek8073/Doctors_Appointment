# 🔗 Frontend-Backend Integration Guide

## Phase 2: UI Enhancement & Backend Connection

This document provides instructions for connecting the enhanced React frontend to your Node.js backend API.

---

## Part 1: Backend API Requirements

Your backend provides these endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
  - Request: `{ email, password, role }`
  - Response: `{ token, user: { _id, name, email, role } }`

### Doctors
- `GET /api/doctor` - Get all doctors (admin only)
- `GET /api/doctor/:id` - Get doctor by ID
- `POST /api/doctor` - Create doctor (admin only)
- `PUT /api/doctor/:id` - Update doctor
- `DELETE /api/doctor/:id` - Delete doctor (admin only)

### Patients
- `GET /api/patient` - Get all patients (admin only)
- `GET /api/patient/:id` - Get patient by ID
- `POST /api/patient` - Create patient (admin only)
- `PUT /api/patient/:id` - Update patient
- `DELETE /api/patient/:id` - Delete patient (admin only)

---

## Part 2: Frontend Components Ready for Integration

### Created Files

1. **api.js** - API service layer with Axios configuration
   - Automatic token injection in headers
   - 401 error handling (redirects to login)
   - All endpoints pre-configured

2. **AuthContext.jsx** - Authentication state management
   - `useAuth()` hook for accessing user data
   - `login()`, `logout()`, `register()` methods
   - Persistent auth with localStorage

3. **.env.local** - Environment configuration
   - `VITE_API_URL=http://localhost:3000/api`

4. **Enhanced Components**
   - **LoginForm.jsx** - Now connects to `/api/auth/login`
   - **PatientDashboard.jsx** - Fetches doctors from API
   - **AppointmentForm.jsx** - Ready for appointment posting
   - **HomePage.jsx** - Enhanced with animations
   - **Navbar.jsx** - Improved mobile responsiveness

---

## Part 3: Quick Start

### Step 1: Install Dependencies

```bash
cd doctor-frontend
npm install
```

This installs:
- `framer-motion` - Animations
- `react-icons` - Icon library
- `react-toastify` / `react-hot-toast` - Notifications

### Step 2: Start Both Servers

Terminal 1 - Backend:
```bash
cd doctor-backend
npm start
# Expected: "server is running on http://localhost:3000"
```

Terminal 2 - Frontend:
```bash
cd doctor-frontend
npm run dev
# Expected: "http://localhost:5173"
```

### Step 3: Test Login Flow

1. Navigate to `http://localhost:5173/login`
2. Select "Patient" role
3. Enter email and password from your backend test data
4. Click "Sign In"
5. Should redirect to Patient Dashboard with real doctor data from API

---

## Part 4: API Integration Examples

### Example 1: Login Integration (Already Implemented)

```javascript
// In LoginForm.jsx
import { authAPI } from './api';
import { useAuth } from './AuthContext';

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await authAPI.login({ 
      email, 
      password, 
      role: userType 
    });
    const { token, user } = response.data;
    
    // Save to auth context
    login(user, token);
    toast.success('Welcome back!');
  } catch (error) {
    toast.error('Login failed');
  }
};
```

### Example 2: Fetch Doctors (Already Implemented)

```javascript
// In PatientDashboard.jsx
import { doctorAPI } from './api';

useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const response = await doctorAPI.getAllDoctors();
      setDoctors(response.data.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  fetchDoctors();
}, []);
```

### Example 3: Create Appointment (Ready to Implement)

```javascript
// In AppointmentForm.jsx - needs to be completed
import { appointmentAPI } from './api';

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await appointmentAPI.createAppointment({
      doctorId: doctor._id,
      date: formData.appointmentDate,
      time: formData.appointmentTime,
      notes: formData.notes
    });
    toast.success('Appointment booked!');
  } catch (error) {
    toast.error('Booking failed');
  }
};
```

---

## Part 5: Testing Checklist

- [ ] Backend running on port 3000
- [ ] Frontend running on port 5173
- [ ] Can load home page with animations
- [ ] Can navigate to login page
- [ ] Login with valid credentials shows "Welcome" message
- [ ] LoginForm redirects to PatientDashboard after successful login
- [ ] PatientDashboard loads doctors from backend API
- [ ] Can search doctors by name or specialization
- [ ] Can click "Book Appointment" button
- [ ] Appointment form modal appears with doctor info
- [ ] Can select date and time
- [ ] Can submit appointment booking
- [ ] Get success toast notification

---

## Part 6: Common Issues & Fixes

### Issue: CORS Error

**Error**: `Access to XMLHttpRequest at 'http://localhost:3000...' from origin 'http://localhost:5173' has been blocked by CORS policy`

**Fix**: Ensure backend has CORS enabled:
```javascript
// In doctor-backend/index.js
app.use(cors())
```

### Issue: 404 Not Found

**Error**: `GET http://localhost:3000/api/doctor 404 (Not Found)`

**Fix**: Check that endpoints exist in your backend routes and are uncommented

### Issue: Token Not Sent

**Error**: `401 Unauthorized`

**Fix**: Token is automatically added by `api.js` interceptor. Ensure it's in localStorage:
```javascript
// Debug in browser console
localStorage.getItem('authToken')
```

### Issue: Animations Not Working

**Error**: Components render but no animations

**Fix**: Ensure `framer-motion` is installed:
```bash
npm install framer-motion
```

---

## Part 7: Next Steps for Complete Integration

### Appointments API Needed (Add to Backend if Missing)

```javascript
// These endpoints needed for full functionality
POST /api/appointment - Create appointment
GET /api/appointment - Get appointments
GET /api/appointment/:id - Get specific appointment
PUT /api/appointment/:id - Update appointment
DELETE /api/appointment/:id - Cancel appointment
```

### Add to api.js

```javascript
export const appointmentAPI = {
  createAppointment: (data) => api.post('/appointment', data),
  getAppointments: () => api.get('/appointment'),
  getAppointmentById: (id) => api.get(`/appointment/${id}`),
  updateAppointment: (id, data) => api.put(`/appointment/${id}`, data),
  deleteAppointment: (id) => api.delete(`/appointment/${id}`),
};
```

---

## Part 8: Environment Variables

### .env.local Configuration

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api

# App Configuration
VITE_APP_NAME=DocCare
VITE_APP_VERSION=2.0.0
```

### For Production

```env
VITE_API_URL=https://your-production-api.com/api
```

---

## Part 9: Authentication Flow Diagram

```
┌──────────────┐
│   HomePage   │
└──────┬───────┘
       │ Click "Sign In"
       ▼
┌──────────────────┐
│   LoginForm      │
│ (Enhanced UI)    │
└──────┬───────────┘
       │ Submit email & password
       ▼
┌──────────────────┐
│  authAPI.login   │──► POST /api/auth/login
│   (api.js)       │◄── { token, user }
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  AuthContext     │
│  (login method)  │──► Save token + user to localStorage
└──────┬───────────┘
       │
       ▼
┌──────────────────────┐
│ PatientDashboard     │
│ (fetch doctors)      │──► GET /api/doctor
│ (with auth header)   │◄── [ { _id, name, ... } ]
└──────────────────────┘
```

---

## Part 10: Feature Checklist

### Currently Implemented ✅
- [x] Beautiful UI with Tailwind CSS
- [x] Smooth animations with Framer Motion
- [x] Toast notifications
- [x] Login form with validation
- [x] Auth context & token management
- [x] Patient dashboard with search
- [x] Appointment booking form
- [x] Navbar with responsive menu
- [x] Home page with hero section

### Ready to Connect ⚡
- [x] Login → Backend auth endpoint
- [x] Fetch doctors → Backend doctor endpoint
- [x] Book appointment → Backend appointment endpoint (needs API)

### For Future Enhancement 🚀
- [ ] Doctor dashboard
- [ ] Appointment management
- [ ] Profile management
- [ ] Payment integration
- [ ] Video consultations
- [ ] SMS/Email notifications
- [ ] Admin panel

---

## Part 11: Support & Documentation

For component documentation, see:
- `UI_DOCUMENTATION.md` - Component details
- `QUICK_START.md` - Quick reference
- `ARCHITECTURE.md` - System design
- `DESIGN_SYSTEM.md` - Visual design

---

## Part 12: Getting Help

### Test if Backend is Running
```bash
curl http://localhost:3000
# Should return: "Welcome to Doctor's appointment api"
```

### Check Frontend Errors
- Open browser DevTools: F12
- Check Console tab for errors
- Check Network tab to see API requests

### Debug API Calls
```javascript
// In browser console
const token = localStorage.getItem('authToken');
console.log('Token:', token);

// Test API directly
fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@test.com', password: 'password123' })
})
.then(r => r.json())
.then(data => console.log('Response:', data))
```

---

**Version**: 2.0 (Enhanced UI + Backend Ready)  
**Status**: ✅ Ready for Integration  
**Last Updated**: 2024
