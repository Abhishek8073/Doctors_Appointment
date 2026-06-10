# 🔧 Installation & Dependency Troubleshooting

## Error: Failed to resolve import "react-icons/fi"

### Solution

The error occurs because npm dependencies haven't been installed yet. Follow these steps:

### Method 1: Using npm directly (Recommended)

Open a terminal in the `doctor-frontend` folder and run:

```bash
npm install
```

This will install all dependencies listed in `package.json`:
- ✅ framer-motion (animations)
- ✅ react-icons (icon library)
- ✅ react-hot-toast (notifications)
- ✅ react-toastify (alternative notifications)
- ✅ axios (HTTP requests)
- ✅ All other required packages

### Method 2: Using Node.js script

If npm command doesn't work, run:

```bash
node setup.js
```

### Method 3: Manual Installation (If above methods fail)

```bash
npm install framer-motion@^10.16.4
npm install react-icons@^5.0.1
npm install react-hot-toast@^2.4.1
npm install react-toastify@^9.1.3
```

---

## What's Being Installed

| Package | Version | Purpose |
|---------|---------|---------|
| framer-motion | ^10.16.4 | Smooth animations throughout the UI |
| react-icons | ^5.0.1 | Icon library (FiMail, FiLock, etc.) |
| react-hot-toast | ^2.4.1 | Toast notifications |
| react-toastify | ^9.1.3 | Alternative notification library |
| axios | ^1.6.2 | HTTP client for API requests |
| react-router-dom | ^6.20.0 | Navigation between pages |
| react & react-dom | ^19.2.4 | Core React library |

---

## After Installation

Once `npm install` completes successfully:

1. **Verify installation:**
   ```bash
   npm ls react-icons
   npm ls framer-motion
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Expected output:**
   ```
   VITE v8.0.4  ready in 123 ms

   ➜  Local:   http://localhost:5173/
   ➜  press h to show help
   ```

---

## Common Installation Issues

### Issue: "npm: command not found"

**Solution:** 
- Install Node.js from https://nodejs.org/
- Or add Node.js to your PATH environment variable

### Issue: "Port 5173 already in use"

**Solution:** 
```bash
npm run dev -- --port 5174
```

### Issue: Still showing "react-icons/fi" import error after npm install

**Solution:** 
1. Clear the build cache:
   ```bash
   rm -rf node_modules/.vite
   ```
2. Restart the dev server:
   ```bash
   npm run dev
   ```

### Issue: "Module not found" after npm install

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

---

## Verification Checklist

After npm install, verify these files exist:

- ✅ `node_modules/react-icons/` - Icon library
- ✅ `node_modules/framer-motion/` - Animation library
- ✅ `node_modules/react-hot-toast/` - Toast notifications
- ✅ `node_modules/axios/` - HTTP client

Check with:
```bash
dir node_modules | findstr react-icons
dir node_modules | findstr framer-motion
dir node_modules | findstr react-hot-toast
dir node_modules | findstr axios
```

---

## Next Steps

1. ✅ Run `npm install` to install dependencies
2. ✅ Run `npm run dev` to start the frontend
3. ✅ Open browser to `http://localhost:5173`
4. ✅ Test the login page
5. ✅ Verify animations are working

---

## Quick Troubleshooting Commands

```bash
# Check npm version
npm --version

# Check Node version
node --version

# List installed packages
npm list

# Check specific package
npm list react-icons

# Clear npm cache
npm cache clean --force

# Reinstall all dependencies
npm install --force

# Update npm
npm install -g npm@latest
```

---

## Frontend Structure

```
doctor-frontend/
├── src/
│   ├── api.js              # API service (already configured)
│   ├── AuthContext.jsx     # Auth state management
│   ├── LoginForm.jsx       # Login with animations ← Needs react-icons
│   ├── HomePage.jsx        # Home page ← Needs framer-motion
│   ├── PatientDashboard.jsx # Dashboard
│   ├── AppointmentForm.jsx # Booking form
│   ├── Navbar.jsx          # Navigation ← Needs react-icons
│   ├── App.jsx             # Main component
│   ├── main.jsx            # Entry point
│   ├── index.css           # Global styles
│   └── ...other components
├── .env.local              # Environment variables
├── package.json            # Dependencies ← Lists new packages
├── vite.config.js          # Vite configuration
└── ...other files
```

---

## Need Help?

1. **Check browser console** (F12 → Console tab) for detailed errors
2. **Check terminal output** where `npm run dev` is running
3. **Verify backend is running** on http://localhost:3000
4. **Clear browser cache** (Ctrl+Shift+Delete)
5. **Try a hard refresh** (Ctrl+Shift+R on Windows)

---

**Resolution Status**: 🔄 Pending `npm install`  
**Next Action**: Run `npm install` in doctor-frontend folder
