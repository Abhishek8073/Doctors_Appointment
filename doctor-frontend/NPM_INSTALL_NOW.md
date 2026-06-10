# ⚡ QUICK FIX: npm install

## 🎯 The Issue

Your Vite dev server cannot find:
- `react-icons/fi`
- `react-hot-toast`
- `framer-motion`

These packages are in `package.json` but NOT downloaded yet. They need to be installed to `node_modules/`.

---

## ✅ SOLUTION - Do This NOW

### Step 1: Open Terminal/CMD

Navigate to the `doctor-frontend` folder:

```bash
cd "d:\upgrad\web 2\capstoneProject\DoctersAppointment\doctor-frontend"
```

### Step 2: Run Install

```bash
npm install
```

**Wait for it to complete** (it will download ~200MB of packages). You'll see:

```
added 500+ packages in 2m45s
```

---

## ✨ That's It!

Once `npm install` finishes:

1. The Vite error will go away automatically
2. Stop the dev server (Ctrl+C)
3. Start it again: `npm run dev`
4. Visit: `http://localhost:5173`
5. Everything works! ✅

---

## 🚨 What if npm install fails?

### Option A: Try with --legacy-peer-deps

```bash
npm install --legacy-peer-deps
```

### Option B: Force reinstall

```bash
npm install --force
```

### Option C: Clean install

```bash
rm -rf node_modules package-lock.json
npm install
```

### Option D: Using batch file

Double-click `install.bat` in the doctor-frontend folder.

---

## 📦 What Gets Installed

```
✅ react-icons@5.0.1         ← For icons (FiMail, FiLock, etc)
✅ framer-motion@10.16.4     ← For animations
✅ react-hot-toast@2.4.1     ← For toast notifications
✅ react-toastify@9.1.3      ← Alternative notifications
✅ + 500+ dependencies        ← Required by above packages
```

---

## 🎬 Complete Setup Flow

```
1. cd doctor-frontend
   ↓
2. npm install          ← REQUIRED STEP (DO THIS FIRST!)
   ↓
3. npm run dev          ← Start dev server
   ↓
4. Open http://localhost:5173
   ↓
5. See beautiful UI with animations! ✨
```

---

## ⏱️ Time Estimate

- First time: 3-5 minutes (downloads all packages)
- Subsequent times: 30 seconds (uses cache)

---

## 🔍 Verify It Worked

After npm install, check that these folders exist:

```bash
ls node_modules/react-icons
ls node_modules/framer-motion
ls node_modules/react-hot-toast
ls node_modules/axios
```

All should show package files. ✅

---

## ❓ Still Having Issues?

### Check npm is working
```bash
npm --version
node --version
```

Should print version numbers.

### Check internet connection
npm needs to download from registry.npmjs.org

### Check disk space
npm install needs ~300MB free

### Restart computer
Sometimes helps with npm cache issues

---

## 📱 If You're on Windows

### Using Command Prompt (CMD):

```cmd
cd "d:\upgrad\web 2\capstoneProject\DoctersAppointment\doctor-frontend"
npm install
```

### Using PowerShell:

```powershell
cd 'd:\upgrad\web 2\capstoneProject\DoctersAppointment\doctor-frontend'
npm install
```

### Using Git Bash:

```bash
cd '/d/upgrad/web 2/capstoneProject/DoctersAppointment/doctor-frontend'
npm install
```

---

## 🎉 Next Steps (After npm install)

1. ✅ Run: `npm run dev`
2. ✅ Open: `http://localhost:5173`
3. ✅ Backend should be running on: `http://localhost:3000`
4. ✅ Try logging in with test credentials
5. ✅ See doctors load from backend
6. ✅ Test appointment booking

---

## 📝 Commands Reference

```bash
# Install all dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm build

# Preview production build
npm preview

# Run linter
npm run lint

# Clean installation (if something breaks)
npm install --force
```

---

## 🆘 Contact/Support

If npm install still fails after trying all above:

1. Check error message carefully
2. Copy full error message
3. Search on: https://www.npmjs.com/
4. Or search: "npm install error [your error message]"

Most npm errors have solutions documented online.

---

**Status**: ⏳ Waiting for `npm install` to complete  
**Action Required**: Run `npm install` in terminal  
**Time**: ~5 minutes
