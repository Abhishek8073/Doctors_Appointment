# Quick Start Guide - DocCare UI

## ⚡ 5-Minute Setup

### 1. Install & Run
```bash
cd doctor-frontend
npm install
npm run dev
```

### 2. View Pages
- **Home**: http://localhost:5173 (HomePage component)
- **Login**: Change `currentPage` in App.jsx to `'login'`
- **Patient**: Change to `'patient-dashboard'`
- **Doctor**: Change to `'doctor-dashboard'`
- **Appointments**: Change to `'appointments'`

### 3. Start Development
Edit components in `src/` and changes appear instantly with Vite HMR!

---

## 🎨 Tailwind Classes Quick Reference

### Layout
```jsx
<div className="flex items-center justify-between">        {/* Flexbox */}
<div className="grid grid-cols-3 gap-6">                  {/* 3-column grid */}
<div className="space-y-4">                               {/* Vertical spacing */}
<div className="container-main">                          {/* Max-width container */}
```

### Buttons
```jsx
<button className="btn-primary">Primary</button>          {/* Blue button */}
<button className="btn-secondary">Secondary</button>      {/* Gray button */}
<button className="btn-danger">Delete</button>            {/* Red button */}
<button className="btn-success">Confirm</button>          {/* Green button */}
```

### Forms
```jsx
<label className="label">Label Text</label>               {/* Form label */}
<input className="input-field" />                         {/* Input field */}
<select className="input-field"></select>                 {/* Dropdown */}
```

### Cards & Containers
```jsx
<div className="card">Content</div>                        {/* Card with shadow */}
<nav className="navbar">Menu</nav>                         {/* Navigation bar */}
<div className="container-main">Content</div>             {/* Main container */}
```

### Responsive
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
</div>
```

### Colors & Styling
```jsx
<div className="bg-blue-600 text-white p-4 rounded-lg">
  <h2 className="font-bold text-2xl">Heading</h2>
  <p className="text-gray-600">Description</p>
</div>
```

---

## 📁 File Locations

| What | Where |
|------|-------|
| Main App | `src/App.jsx` |
| Styles | `src/index.css` |
| HomePage | `src/HomePage.jsx` |
| Login | `src/LoginForm.jsx` |
| Patient Area | `src/PatientDashboard.jsx` |
| Doctor Area | `src/DoctorDashboard.jsx` |
| Appointments | `src/AppointmentsList.jsx` |
| Navigation | `src/Navbar.jsx` |
| Doctor Card | `src/DoctorCard.jsx` |
| Appointment Card | `src/AppointmentCard.jsx` |
| Booking Form | `src/AppointmentForm.jsx` |

---

## 🔄 Common Tasks

### Add New Page
```jsx
// 1. Create src/NewPage.jsx
export function NewPage() {
  return (
    <>
      <Navbar />
      <main className="container-main py-8">
        <h1>New Page</h1>
      </main>
    </>
  )
}
export default NewPage

// 2. Import in App.jsx
import NewPage from './NewPage'

// 3. Add to routing
const [currentPage, setCurrentPage] = useState('home')
{currentPage === 'newpage' && <NewPage />}

// 4. Use setCurrentPage('newpage') to navigate
```

### Connect Backend API
```jsx
// 1. Install axios (already in package.json)
// 2. In your component, add:
import axios from 'axios'
import { useEffect, useState } from 'react'

function MyComponent() {
  const [data, setData] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/api/endpoint')
      .then(res => setData(res.data))
      .catch(err => console.error(err))
  }, [])

  return <div>{/* Use data */}</div>
}
```

### Add Loading State
```jsx
const [loading, setLoading] = useState(false)

const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  try {
    // API call
  } finally {
    setLoading(false)
  }
}

return (
  <button disabled={loading} className="btn-primary">
    {loading ? 'Loading...' : 'Submit'}
  </button>
)
```

### Style Responsive
```jsx
<div className="
  w-full
  px-4 md:px-6 lg:px-8              {/* Responsive padding */}
  text-sm md:text-base lg:text-lg   {/* Responsive text */}
  grid grid-cols-1 md:grid-cols-2   {/* Responsive grid */}
">
```

---

## 🎯 Component Props

### DoctorCard
```jsx
<DoctorCard 
  doctor={{
    id: 1,
    name: 'Dr. Name',
    specialization: 'Cardiology',
    experience: 10,
    email: 'email@example.com',
    contactNumber: '+1234567890',
    address: '123 Street'
  }}
  onBook={(doctorId) => console.log(doctorId)}
/>
```

### AppointmentCard
```jsx
<AppointmentCard 
  appointment={{
    id: 1,
    doctorName: 'Dr. Name',
    specialization: 'Cardiology',
    appointmentDate: new Date(),
    appointmentTime: '10:00 AM',
    status: 'scheduled' // or 'completed', 'cancelled'
  }}
  onEdit={(appointment) => {}}
  onCancel={(appointmentId) => {}}
/>
```

### AppointmentForm
```jsx
<AppointmentForm 
  doctor={{ name: 'Dr. Name' }}
  onSubmit={(formData) => console.log(formData)}
  onCancel={() => {}}
/>
```

---

## 🔧 Customization

### Change Colors
Edit `src/index.css`:
```css
:root {
  --accent: #YOUR_COLOR;
}
```

### Change Fonts
Edit `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your-Font', 'system-ui']
}
```

### Modify Spacing
Edit `src/index.css` or use Tailwind classes directly

---

## 🐛 Debugging

### Check Console
```bash
Open DevTools → Console tab
Look for errors/warnings
```

### React DevTools
Install React DevTools browser extension to inspect components

### Vite Error
Check terminal output if page won't load

---

## 📦 Dependencies

Already installed:
- ✅ React 19.2.4
- ✅ Tailwind CSS 3.4.1
- ✅ React Router DOM 6.20.0
- ✅ Axios 1.6.2

To use React Router:
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// Set up routing structure
```

---

## 📚 More Info

- Full docs: `UI_DOCUMENTATION.md`
- Integration: `IMPLEMENTATION_GUIDE.md`
- Backend: See `doctor-backend` folder

---

## 🚀 Deploy to Production

```bash
# Build optimized version
npm run build

# Output in dist/ folder
# Deploy dist/ folder to web server
```

---

**Status**: Ready to go! 🎉
**Questions?** Check the documentation files
