# 🎯 HirePortal - Get Started in 5 Minutes

## ⚡ Quick Start Guide

### What You Have
✅ Complete React frontend with Vite  
✅ Node.js/Express backend  
✅ Firebase integration ready  
✅ All pages and components  
✅ Professional styling  
✅ API endpoints ready  

### What You Need to Do
1. Set up Firebase project (5 min)
2. Add Firebase credentials (2 min)
3. Start servers (2 min)
4. Test the app (3 min)

---

## 📝 Step 1: Create Firebase Project

### Go to Firebase Console
1. Visit [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"** or **"Create project"**
3. Enter project name (e.g., "HirePortal")
4. Accept defaults and click **"Create project"**
5. Wait for project to initialize

### Enable Authentication
1. In Firebase console, go to **Authentication**
2. Click **"Get started"**
3. Click **Email/Password** provider
4. Enable it and click **Save**

### Create Firestore Database
1. Go to **Firestore Database** (in left menu)
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select location (default is fine)
5. Click **"Create"**

### Create Collections
In Firestore, click **"Start collection"** and create these (leave empty):
- `jobs`
- `applications`
- `users`
- `companies`
- `candidateProfiles`

---

## 🔑 Step 2: Get Firebase Credentials

### For Frontend

1. Click **Project Settings** (gear icon)
2. Go to **General** tab
3. Scroll down to **"Your apps"**
4. Click on Web app (or create one with **</>**)
5. Copy the configuration:
```javascript
{
  apiKey: "xxx",
  authDomain: "xxx",
  projectId: "xxx",
  storageBucket: "xxx",
  messagingSenderId: "xxx",
  appId: "xxx"
}
```

6. Create file: `Frontend/.env`
```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

### For Backend

1. In **Project Settings**, go to **Service Accounts** tab
2. Click **"Generate New Private Key"**
3. Save the JSON file
4. Open the JSON file and find these values:
   - `type`
   - `project_id`
   - `private_key_id`
   - `private_key`
   - `client_email`
   - `client_id`
   - `auth_uri`
   - `token_uri`

5. Create file: `Backend/.env`
```
PORT=5000
NODE_ENV=development
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your_project_id_here
FIREBASE_PRIVATE_KEY_ID=your_key_id_here
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nXXX\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_email_here@iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your_client_id_here
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
```

⚠️ **Important:** Make sure `FIREBASE_PRIVATE_KEY` keeps the `\n` characters!

---

## 🚀 Step 3: Start the Servers

### Open Two Terminals

#### Terminal 1 - Frontend
```bash
cd Frontend
npm run dev
```
Output should show:
```
VITE v8.0.12  ready in xxx ms
> Local:   http://localhost:5173/
```

#### Terminal 2 - Backend
```bash
cd Backend
npm run dev
```
Output should show:
```
Server running on http://localhost:5000
```

---

## 🧪 Step 4: Test the Application

### Open Browser
1. Go to **http://localhost:5173**
2. You should see the **HirePortal** home page

### Test User Registration
1. Click **"Register"**
2. Fill in details:
   - Full Name: Test User
   - Email: test@example.com
   - Password: Test@123
   - Confirm Password: Test@123
   - User Type: Job Seeker
3. Click **"Register"**
4. Complete profile with sample info
5. Click **"Save Profile"**

### Test Job Browsing
1. Click **"Browse Jobs"** (top or home)
2. You should see empty list (no jobs yet)

### Create Sample Job
1. **Go to Firebase Console**
2. **Firestore → jobs collection**
3. Click **"Add document"**
4. Use auto ID and add:
```json
{
  "title": "React Developer",
  "company": "Tech Corp",
  "description": "Building amazing web applications",
  "location": "New York",
  "salary": "$100,000 - $130,000",
  "type": "Full-time",
  "requirements": ["React", "Node.js", "JavaScript"],
  "companyDescription": "Leading tech company",
  "createdAt": "2026-05-17",
  "applicants": 0
}
```
5. Click **Save**

### Test Job Application
1. Back to app, click **"Browse Jobs"**
2. Click **"Refresh"** or reload page
3. Click on job card
4. Click **"Apply Now"**
5. See success message
6. Go to **"My Applications"**
7. See your application listed

### Test Dashboard
1. Click **"Dashboard"**
2. See your profile and applications

---

## ✅ Verification Checklist

- [ ] Frontend loads on localhost:5173
- [ ] Backend running on localhost:5000
- [ ] Can register new user
- [ ] Can complete profile
- [ ] Can see jobs (after creating sample)
- [ ] Can apply to job
- [ ] Can see applications in dashboard
- [ ] Navigation works
- [ ] Can logout

---

## 🛠️ Troubleshooting

### "Port 5000 already in use"
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### "Cannot find module..."
```bash
# Delete node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### "Firebase credentials not working"
- Double-check .env file names (must be `.env`, not `.env.local`)
- Verify credentials are exact copy from Firebase
- Check for extra spaces or quotes
- Restart dev server after updating .env

### "CORS Error"
- Make sure both servers are running
- Check frontend API URL points to localhost:5000
- Ensure backend has CORS enabled (it does by default)

### "Page shows blank/errors"
- Check browser console (F12)
- Check backend terminal for errors
- Verify Firebase credentials in .env
- Check network tab for failed requests

---

## 📚 File Locations

```
Potal/
├── Frontend/
│   ├── src/
│   │   ├── App.jsx              ← Main app
│   │   ├── pages/               ← All pages
│   │   ├── components/          ← Reusable components
│   │   └── config/firebase.js   ← Firebase setup
│   ├── .env                     ← Firebase frontend credentials
│   └── package.json
│
├── Backend/
│   ├── server.js                ← Main server
│   ├── routes/                  ← API endpoints
│   ├── config/firebase.js       ← Firebase admin setup
│   ├── .env                     ← Firebase backend credentials
│   └── package.json
│
├── README.md                    ← Full documentation
├── SETUP.md                     ← Detailed setup
├── USER_GUIDE.md                ← How to use
└── PROJECT_SUMMARY.md           ← Project overview
```

---

## 🎯 Next: Add More Features

Once working, you can add:

### Easy Additions
- [ ] Add more sample jobs in Firestore
- [ ] Customize colors/branding
- [ ] Add more job filters
- [ ] Improve search

### Medium Features
- [ ] Resume upload functionality
- [ ] Email notifications
- [ ] Job search alerts
- [ ] Company reviews

### Advanced Features
- [ ] Payment system
- [ ] Admin dashboard
- [ ] Analytics
- [ ] Video interviews

---

## 💡 Pro Tips

1. **Use Firebase Emulator** for local testing (optional)
2. **Test on Mobile** - Use ngrok to expose localhost
3. **Add Sample Data** quickly via Firebase Console
4. **Monitor Console** - Keep DevTools open while testing
5. **Version Control** - Add to Git (update .gitignore)

---

## 📞 Getting Help

1. **Check console errors** - Most info is there
2. **Verify .env files** - 90% of issues
3. **Restart servers** - Kill and restart both
4. **Check Firebase** - Verify collections exist
5. **Read documentation** - Check README.md files

---

## 🎉 You're Ready!

Your HirePortal is ready to use! 

**Quick Commands:**
```bash
# Start frontend
cd Frontend && npm run dev

# Start backend (in another terminal)
cd Backend && npm run dev

# Build for production
cd Frontend && npm run build
```

---

## 📅 Next Steps

1. ✅ Start both servers
2. ✅ Test registration
3. ✅ Create sample jobs
4. ✅ Test applying
5. ✅ Explore features
6. ➡️ Customize for your needs
7. ➡️ Deploy to production

---

**Happy Coding! 🚀**

For more details, see README.md, SETUP.md, and USER_GUIDE.md
