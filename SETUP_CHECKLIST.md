# ✅ HirePortal Setup Checklist

Track your progress setting up HirePortal!

---

## 📋 Pre-Setup Checklist

- [ ] Node.js installed (v16+)
- [ ] npm working (`npm --version`)
- [ ] Code editor (VS Code) ready
- [ ] Firebase account ready
- [ ] 30 minutes of free time
- [ ] Two terminal windows open

---

## 🔧 Firebase Setup

### Create Project
- [ ] Visit console.firebase.google.com
- [ ] Create new project
- [ ] Project creation complete
- [ ] Firebase console accessible

### Configure Authentication
- [ ] Go to Authentication
- [ ] Enable Email/Password provider
- [ ] Save changes

### Create Firestore Database
- [ ] Go to Firestore Database
- [ ] Click "Create database"
- [ ] Choose "Start in production mode"
- [ ] Create database complete

### Create Collections
- [ ] Create `jobs` collection
- [ ] Create `applications` collection
- [ ] Create `users` collection
- [ ] Create `companies` collection
- [ ] Create `candidateProfiles` collection
- [ ] All 5 collections created

### Get Frontend Credentials
- [ ] Open Project Settings
- [ ] Go to General tab
- [ ] Copy Web App config (apiKey, authDomain, etc.)
- [ ] Have config ready

### Get Backend Credentials
- [ ] Go to Service Accounts tab
- [ ] Click "Generate New Private Key"
- [ ] Save JSON file
- [ ] Extract credentials from JSON

---

## 💻 Frontend Setup

### Create Environment File
- [ ] Create file: `Frontend/.env`
- [ ] Add `VITE_FIREBASE_API_KEY`
- [ ] Add `VITE_FIREBASE_AUTH_DOMAIN`
- [ ] Add `VITE_FIREBASE_PROJECT_ID`
- [ ] Add `VITE_FIREBASE_STORAGE_BUCKET`
- [ ] Add `VITE_FIREBASE_MESSAGING_SENDER_ID`
- [ ] Add `VITE_FIREBASE_APP_ID`
- [ ] All 6 variables added
- [ ] File saved

### Install Dependencies
- [ ] Open terminal in `Frontend` folder
- [ ] Run `npm install`
- [ ] Wait for completion (2-3 minutes)
- [ ] No errors in output
- [ ] `node_modules` folder created

### Verify Setup
- [ ] All pages exist in `src/pages/`
- [ ] All components exist in `src/components/`
- [ ] All styles exist in `src/styles/`
- [ ] Firebase config in `src/config/firebase.js`
- [ ] AuthContext in `src/context/AuthContext.jsx`

---

## 🔙 Backend Setup

### Create Environment File
- [ ] Create file: `Backend/.env`
- [ ] Add `PORT=5000`
- [ ] Add `NODE_ENV=development`
- [ ] Add `FIREBASE_TYPE=service_account`
- [ ] Add `FIREBASE_PROJECT_ID`
- [ ] Add `FIREBASE_PRIVATE_KEY_ID`
- [ ] Add `FIREBASE_PRIVATE_KEY` (with \n characters)
- [ ] Add `FIREBASE_CLIENT_EMAIL`
- [ ] Add `FIREBASE_CLIENT_ID`
- [ ] Add `FIREBASE_AUTH_URI`
- [ ] Add `FIREBASE_TOKEN_URI`
- [ ] All 11 variables added
- [ ] File saved

### Install Dependencies
- [ ] Open terminal in `Backend` folder
- [ ] Run `npm install`
- [ ] Wait for completion (1-2 minutes)
- [ ] No errors in output
- [ ] `node_modules` folder created

### Verify Setup
- [ ] `server.js` exists and configured
- [ ] Routes in `routes/` folder
- [ ] Firebase config in `config/firebase.js`
- [ ] All route files present (jobs, applications, users)

---

## 🚀 Starting Servers

### Terminal 1: Frontend
- [ ] Open terminal
- [ ] Navigate to `Frontend` folder
- [ ] Run `npm run dev`
- [ ] See "Local: http://localhost:5173"
- [ ] Leave running

### Terminal 2: Backend
- [ ] Open another terminal
- [ ] Navigate to `Backend` folder
- [ ] Run `npm run dev`
- [ ] See "Server running on http://localhost:5000"
- [ ] Leave running

---

## 🧪 Testing Application

### Home Page
- [ ] Open http://localhost:5173
- [ ] See HirePortal home page
- [ ] Hero section visible
- [ ] Features section visible
- [ ] Navigation bar visible
- [ ] All buttons clickable

### Navigation
- [ ] Click "Home" - goes to home
- [ ] Click "Jobs" - goes to jobs page
- [ ] Click "Register" - goes to register
- [ ] Click "Sign In" - goes to login
- [ ] Logo takes to home

### Registration
- [ ] Click "Register"
- [ ] See registration form
- [ ] Can enter Full Name
- [ ] Can enter Email
- [ ] Can enter Password
- [ ] Can confirm password
- [ ] Can select "Job Seeker" or "Company"
- [ ] Click Register succeeds
- [ ] Redirected to profile

### Profile Completion
- [ ] Can enter phone number
- [ ] Can enter location
- [ ] Can enter skills
- [ ] Can enter experience
- [ ] Can enter education
- [ ] Click "Save Profile" succeeds
- [ ] Redirected to dashboard

### Login
- [ ] Click "Sign In"
- [ ] Can enter email
- [ ] Can enter password
- [ ] Click "Sign In" succeeds
- [ ] Redirected to dashboard

### Dashboard
- [ ] Dashboard loads
- [ ] See welcome message
- [ ] See applications section
- [ ] See profile info
- [ ] Can click "Browse Jobs"

### Jobs Page
- [ ] Jobs page loads
- [ ] See search bar
- [ ] Search works (might be empty - create sample job first)
- [ ] Can filter by location

### Create Sample Job
- [ ] Go to Firebase Console
- [ ] Go to Firestore
- [ ] Open `jobs` collection
- [ ] Add document with sample job data
- [ ] Document created successfully

### Job Application Flow
- [ ] Go back to Jobs page in app
- [ ] Refresh page
- [ ] See sample job listed
- [ ] Click on job
- [ ] See job details page
- [ ] Click "Apply Now"
- [ ] See success message
- [ ] Go to "My Applications"
- [ ] See application listed
- [ ] Status shows "pending"

### Logout
- [ ] Click username in top right
- [ ] Click "Logout"
- [ ] Redirected to home
- [ ] Not logged in anymore

---

## ✨ Verification Tests

### API Health Check
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can make API calls (check console)
- [ ] No CORS errors

### Data Persistence
- [ ] Data saves to Firestore
- [ ] Data persists after refresh
- [ ] Multiple users can register
- [ ] Each user has separate data

### Error Handling
- [ ] Duplicate email handled
- [ ] Invalid password handled
- [ ] Missing fields blocked
- [ ] Error messages displayed

### Responsiveness
- [ ] App works on desktop
- [ ] App works on tablet view
- [ ] App works on mobile view
- [ ] All buttons clickable on mobile
- [ ] Navigation works on mobile

---

## 📚 Documentation Review

- [ ] README.md read and understood
- [ ] SETUP.md reviewed
- [ ] QUICKSTART.md bookmarked
- [ ] USER_GUIDE.md reviewed
- [ ] ARCHITECTURE.md reviewed

---

## 🎯 Troubleshooting Done

- [ ] If issues, checked browser console
- [ ] If issues, checked terminal output
- [ ] If issues, verified .env files
- [ ] If issues, checked Firebase credentials
- [ ] If issues, reviewed error messages

---

## 🚀 Ready for Development

- [ ] All checks complete
- [ ] Application fully functional
- [ ] Can create users
- [ ] Can create jobs
- [ ] Can apply to jobs
- [ ] Can track applications
- [ ] Ready to customize!

---

## 📝 Next Steps After Setup

Priority:
1. [ ] Add more sample jobs
2. [ ] Test all user flows
3. [ ] Customize colors/branding
4. [ ] Add your own data
5. [ ] Deploy to production

Optional Enhancements:
- [ ] Add email notifications
- [ ] Add resume upload
- [ ] Add job search alerts
- [ ] Add user reviews
- [ ] Add messaging system
- [ ] Add video interviews

---

## 🆘 If Stuck

Check in this order:
1. Terminal - Any error messages?
2. Browser console (F12) - Any red errors?
3. .env files - All credentials correct?
4. Firebase Console - Collections exist?
5. SETUP.md - Did I miss a step?
6. QUICKSTART.md - Common solutions listed

---

## 📅 Timeline

- Firebase Setup: ~5 minutes
- Credential Setup: ~5 minutes
- Frontend Setup: ~3 minutes
- Backend Setup: ~3 minutes
- Server Startup: ~2 minutes
- Testing: ~10 minutes
- **Total: ~30 minutes**

---

## ✅ Final Sign-Off

- [ ] All sections checked
- [ ] Application working
- [ ] Verified all major features
- [ ] Ready for customization
- [ ] Excited to build! 🎉

---

**Congratulations!** 🎊

Your HirePortal is fully set up and running!

Next: Start building your customizations!

---

**Date Completed:** _______________

**Notes/Issues Encountered:**
```
[Write any issues here and how you resolved them]
```

**Customizations Planned:**
```
[List any features you want to add]
```

---

Happy coding! 🚀
