# Installation & Setup Guide for HirePortal

## 🚀 Quick Start

### Step 1: Set Up Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore Database
5. Create these collections:
   - `jobs`
   - `applications`
   - `users`
   - `companies`
   - `candidateProfiles`

### Step 2: Frontend Setup

```bash
cd Frontend
npm install
```

Create `.env` file in Frontend folder with your Firebase config:
```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

Start dev server:
```bash
npm run dev
```

Frontend runs on: **http://localhost:5173**

### Step 3: Backend Setup

```bash
cd Backend
npm install
```

Create `.env` file in Backend folder with Firebase Admin SDK credentials:
```
PORT=5000
NODE_ENV=development
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=xxx
FIREBASE_PRIVATE_KEY_ID=xxx
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=xxx@iam.gserviceaccount.com
FIREBASE_CLIENT_ID=xxx
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
```

Start server:
```bash
npm run dev
```

Backend runs on: **http://localhost:5000**

## 📝 How to Get Firebase Credentials

### For Frontend:
1. In Firebase Console, go to Project Settings
2. Under General tab, find your Web App
3. Copy the configuration object (contains API key, Project ID, etc.)

### For Backend:
1. In Firebase Console, go to Project Settings
2. Go to Service Accounts tab
3. Click "Generate New Private Key"
4. Copy the JSON content and fill your .env variables

## 🧪 Testing the Application

### Create Sample Data

Add sample jobs to Firestore using Firebase Console:
```json
{
  "title": "React Developer",
  "company": "Tech Corp",
  "description": "Looking for experienced React developers",
  "location": "New York",
  "salary": "$100,000 - $130,000",
  "type": "Full-time",
  "requirements": ["React", "Node.js", "MongoDB"],
  "companyDescription": "Leading tech company",
  "createdAt": "timestamp",
  "applicants": 0
}
```

### Test User Flow
1. Register as Job Seeker or Company
2. Complete profile
3. Browse jobs
4. Apply to jobs
5. Track applications in dashboard

## 🔧 API Testing

You can test APIs using Postman or cURL:

```bash
# Get all jobs
curl http://localhost:5000/api/jobs

# Create job application
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{"jobId":"job123","userId":"user123","userEmail":"user@example.com"}'
```

## ⚠️ Common Issues & Solutions

### Port 5000 already in use
```bash
# Kill process on port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### CORS Error
Ensure backend is running on port 5000 and frontend has correct API URL

### Firebase Auth Not Working
- Check Firebase credentials are correct
- Ensure Authentication is enabled in Firebase Console
- Check firewall/network settings

### Environment Variables Not Loading
- Add `.env` file (not `.env.example`)
- Restart dev server after creating .env
- Use correct variable names (case-sensitive)

## 📚 Project Structure Explained

**Frontend:**
- `/config` - Firebase initialization
- `/context` - Auth context for state management
- `/pages` - Page components (Home, Jobs, Login, etc.)
- `/components` - Reusable components (Navbar, etc.)
- `/styles` - CSS for each page

**Backend:**
- `/config` - Firebase Admin SDK setup
- `/routes` - API endpoints (jobs, applications, users)
- `server.js` - Express server entry point

## 🚀 Deployment (Future)

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist folder
```

### Backend (Heroku/Railway)
```bash
npm start
# Or deploy using platform's CLI
```

## 📞 Support

For issues or questions:
1. Check the README.md
2. Review error messages in console
3. Verify Firebase configuration
4. Check API endpoints are correct

Happy coding! 🎉
