# HirePortal Architecture & Structure

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        HIREPORTAL APPLICATION                     │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────┐                      ┌──────────────────────┐
│   FRONTEND (React)   │                      │   BACKEND (Node.js)   │
│   Port: 5173         │◄────── HTTP ────────►│   Port: 5000         │
│                      │                      │                      │
│  ├─ Home Page        │                      │  ├─ Job Routes       │
│  ├─ Auth Pages       │                      │  ├─ App Routes       │
│  ├─ Job Pages        │                      │  └─ User Routes      │
│  ├─ Dashboard        │                      │                      │
│  └─ App Tracking     │                      │                      │
└──────────────────────┘                      └──────────────────────┘
         │                                             │
         │                                             │
         └─────────────────┬──────────────────────────┘
                          │
                 ┌────────▼────────┐
                 │  FIREBASE SDK   │
                 │  (Firestore DB) │
                 │  & Auth         │
                 └─────────────────┘
```

## Data Flow

```
User Input
    │
    ▼
┌─────────────────┐
│  React Component│
└────────┬────────┘
         │
    Validate
         │
         ▼
    ┌─────────────┐
    │ Auth Check  │
    └────┬────────┘
         │
    Valid?
    /    \
  Yes    No
  │       └─→ Redirect to Login
  │
  ▼
┌──────────────────────┐
│  Firebase Auth/DB    │
│  OR                  │
│  API Call (Backend)  │
└────────┬─────────────┘
         │
         ▼
    ┌──────────┐
    │ Response │
    └────┬─────┘
         │
         ▼
    ┌─────────────────┐
    │ Update State    │
    └────────┬────────┘
             │
             ▼
        ┌──────────────┐
        │ Re-render UI │
        └──────────────┘
```

## Frontend Component Hierarchy

```
App
├── Router
├── AuthProvider
└── Layout
    ├── Navbar
    └── MainContent
        ├── Home
        │   ├── Hero Section
        │   └── Features Grid
        │
        ├── Auth Pages
        │   ├── Login
        │   └── Register
        │
        ├── Jobs
        │   ├── SearchBar
        │   └── JobCardList
        │
        ├── JobDetail
        │   ├── JobHeader
        │   ├── JobDescription
        │   └── ApplyButton
        │
        ├── Applications
        │   └── ApplicationCardList
        │
        ├── Dashboard
        │   ├── UserInfo
        │   └── Statistics
        │
        └── CandidateProfile
            ├── ProfileForm
            └── SubmitButton
```

## Backend API Structure

```
Express Server
│
├── /api/health
│   └─ GET: Server status check
│
├── /api/jobs
│   ├─ GET: All jobs
│   ├─ GET/:id: Job details
│   ├─ POST: Create job
│   ├─ PUT/:id: Update job
│   └─ DELETE/:id: Delete job
│
├── /api/applications
│   ├─ POST: Submit application
│   ├─ GET/user/:userId: User's applications
│   ├─ GET/job/:jobId: Job applications
│   ├─ PUT/:id: Update status
│   └─ DELETE/:id: Delete application
│
└── /api/users
    ├─ GET/:userId: User profile
    ├─ PUT/:userId: Update profile
    ├─ GET/company/:companyId: Company profile
    └─ POST/company/:companyId: Save company profile
```

## Database Schema (Firestore)

```
Firestore Database
│
├── users
│   ├── uid: string (Primary Key)
│   ├── email: string
│   ├── fullName: string
│   ├── userType: string (candidate/company)
│   ├── createdAt: timestamp
│   └── profileComplete: boolean
│
├── jobs
│   ├── id: string (Primary Key)
│   ├── title: string
│   ├── company: string
│   ├── description: string
│   ├── location: string
│   ├── salary: string
│   ├── type: string (Full-time/Part-time)
│   ├── requirements: array
│   ├── createdAt: timestamp
│   └── applicants: number
│
├── applications
│   ├── id: string (Primary Key)
│   ├── jobId: string (Foreign Key)
│   ├── userId: string (Foreign Key)
│   ├── userEmail: string
│   ├── status: string (pending/accepted/rejected)
│   ├── appliedAt: timestamp
│   └── updatedAt: timestamp
│
├── candidateProfiles
│   ├── uid: string (Primary Key)
│   ├── phone: string
│   ├── location: string
│   ├── skills: array
│   ├── experience: string
│   ├── education: string
│   └── updatedAt: timestamp
│
└── companies
    ├── id: string (Primary Key)
    ├── name: string
    ├── email: string
    ├── phone: string
    ├── location: string
    ├── description: string
    ├── website: string
    ├── createdAt: timestamp
    └── updatedAt: timestamp
```

## Authentication Flow

```
User
  │
  ├─ Click Register
  │    │
  │    ▼
  │  Firebase.createUserWithEmailAndPassword()
  │    │
  │    ▼
  │  User created in Firebase Auth
  │    │
  │    ▼
  │  Save user doc in Firestore (users collection)
  │    │
  │    ▼
  │  Redirect to Profile Setup
  │    │
  │    ▼
  │  Profile Complete ✓
  │
  ├─ Click Login
  │    │
  │    ▼
  │  Firebase.signInWithEmailAndPassword()
  │    │
  │    ▼
  │  AuthContext updated with user
  │    │
  │    ▼
  │  Redirect to Dashboard
  │
  └─ Click Logout
       │
       ▼
     Firebase.signOut()
       │
       ▼
     AuthContext cleared
       │
       ▼
     Redirect to Home
```

## Job Application Workflow

```
Candidate
  │
  ├─ Browse Jobs
  │    │
  │    ▼
  │  GET /api/jobs
  │    │
  │    ▼
  │  Display Job List
  │
  ├─ Click Job
  │    │
  │    ▼
  │  GET /api/jobs/:id
  │    │
  │    ▼
  │  Show Job Details
  │
  └─ Click Apply Now
       │
       ▼
     Check if logged in
       │
     ├─ No → Redirect to Login
     │
     └─ Yes
          │
          ▼
        POST /api/applications
          │
          ▼
        Create application doc in Firestore
          │
          ▼
        Show Success Message
          │
          ▼
        Application Saved ✓
```

## State Management

```
App (Root)
│
└── AuthContext
    ├─ user: Current user object
    ├─ loading: Loading state
    └─ logout(): Logout function
    
Callbacks/Hooks:
├─ useAuth() - Access auth context
├─ useState() - Local component state
├─ useEffect() - Side effects
├─ useNavigate() - Route navigation
└─ useParams() - URL parameters
```

## File Organization

```
Potal/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── config/
│   │   │   └── firebase.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── JobDetail.jsx
│   │   │   ├── Applications.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── CandidateProfile.jsx
│   │   ├── styles/
│   │   │   ├── Home.css
│   │   │   ├── Auth.css
│   │   │   ├── Jobs.css
│   │   │   ├── JobDetail.css
│   │   │   ├── Navbar.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Applications.css
│   │   │   └── Profile.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── config/
│   │   └── firebase.js
│   ├── routes/
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   └── users.js
│   ├── server.js
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── README.md
├── SETUP.md
├── QUICKSTART.md
├── USER_GUIDE.md
├── PROJECT_SUMMARY.md
└── ARCHITECTURE.md (this file)
```

## Technology Stack Summary

```
FRONTEND
├── Framework: React 19.2.6
├── Build Tool: Vite 8.0.12
├── Routing: React Router 6.20.0
├── HTTP Client: Axios 1.6.2
├── Auth: Firebase Auth 10.7.0
├── Database: Firestore 10.7.0
└── Icons: React Icons 4.12.0

BACKEND
├── Runtime: Node.js
├── Framework: Express.js 5.2.1
├── Database: Firebase Firestore
├── Auth: Firebase Admin 12.0.0
├── CORS: CORS 2.8.5
├── Validation: Express Validator 7.0.0
├── Tokens: JWT 9.1.2
├── Hashing: Bcryptjs 2.4.3
└── Config: Dotenv 16.3.1

INFRASTRUCTURE
├── Frontend Host: Localhost:5173 (Dev) / Vercel (Prod)
├── Backend Host: Localhost:5000 (Dev) / Heroku (Prod)
├── Database: Firebase Firestore (Cloud)
└── Auth: Firebase Authentication (Cloud)
```

## Communication Protocol

```
HTTP/REST API

Request Format:
{
  "method": "GET|POST|PUT|DELETE",
  "url": "http://localhost:5000/api/endpoint",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": { /* JSON data */ }
}

Response Format:
{
  "status": 200|400|404|500,
  "data": { /* Response data */ },
  "error": "Error message if any"
}
```

## Security Measures

```
✓ Firebase Authentication
  ├─ Email/Password auth
  ├─ Password hashing
  └─ Secure session management

✓ Firestore Security Rules
  ├─ User can read/write own data
  ├─ Public read for jobs
  └─ Protected application submissions

✓ Backend Validation
  ├─ Input validation
  ├─ Error handling
  └─ CORS protection

✓ Environment Variables
  ├─ Credentials in .env
  ├─ Never committed to git
  └─ Separate for dev/prod
```

---

This architecture is:
- ✅ Scalable - Easy to add features
- ✅ Maintainable - Clear separation of concerns
- ✅ Secure - Multiple layers of protection
- ✅ Modern - Latest technologies
- ✅ Cloud-based - Firebase backend
- ✅ Responsive - Works on all devices
