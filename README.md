# HirePortal - Online Placement Portal

A complete web application for managing job placements with React frontend, Node.js backend, and Firebase database.

## Features

### For Job Seekers (Candidates)
- User authentication and profile management
- Browse available job listings
- Search and filter jobs by title, company, and location
- Apply to jobs
- Track application status
- View profile and application history

### For Companies
- Post job openings
- Manage job listings
- View applications received
- Update application status (pending, accepted, rejected)
- Company profile management

### General Features
- Firebase authentication
- Real-time data updates
- Responsive design
- Beautiful UI with gradient themes

## Project Structure

```
Potal/
├── Frontend/
│   ├── src/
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
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CandidateProfile.jsx
│   │   │   └── Applications.jsx
│   │   ├── components/
│   │   │   └── Navbar.jsx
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
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
└── Backend/
    ├── config/
    │   └── firebase.js
    ├── routes/
    │   ├── jobs.js
    │   ├── applications.js
    │   └── users.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Firebase project

### Frontend Setup

1. Navigate to Frontend folder:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example` and add your Firebase credentials:
```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Backend Setup

1. Navigate to Backend folder:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example` and add your Firebase Admin SDK credentials:
```bash
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

4. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## API Endpoints

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Company only)
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

### Applications
- `POST /api/applications` - Submit application
- `GET /api/applications/user/:userId` - Get user applications
- `GET /api/applications/job/:jobId` - Get job applications
- `PUT /api/applications/:id` - Update application status
- `DELETE /api/applications/:id` - Delete application

### Users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update user profile
- `GET /api/users/company/:companyId` - Get company profile
- `POST /api/users/company/:companyId` - Create/Update company profile

## Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create Firestore Database
4. Create collections: `jobs`, `applications`, `users`, `companies`, `candidateProfiles`
5. Download service account key for backend
6. Get Firebase config for frontend

## Environment Variables

### Frontend (.env)
```
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

### Backend (.env)
```
PORT
NODE_ENV
FIREBASE_TYPE
FIREBASE_PROJECT_ID
FIREBASE_PRIVATE_KEY_ID
FIREBASE_PRIVATE_KEY
FIREBASE_CLIENT_EMAIL
FIREBASE_CLIENT_ID
FIREBASE_AUTH_URI
FIREBASE_TOKEN_URI
```

## Technologies Used

### Frontend
- React 19.2.6
- React Router DOM 6.20.0
- Firebase 10.7.0
- Axios 1.6.2
- React Icons 4.12.0
- Vite 8.0.12

### Backend
- Express.js 5.2.1
- Firebase Admin SDK 12.0.0
- CORS 2.8.5
- Dotenv 16.3.1
- Express Validator 7.0.0
- JWT 9.1.2
- Bcryptjs 2.4.3

## Future Enhancements

- [ ] Email notifications
- [ ] Resume upload and parsing
- [ ] Advanced job filtering
- [ ] Interview scheduling
- [ ] User ratings and reviews
- [ ] Payment integration for premium features
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Message/Chat system
- [ ] Video interview integration

## Contributing

Feel free to fork this project and create a pull request with your improvements.

## License

This project is open source and available under the MIT License.

## Support

For support or questions, please open an issue in the repository.
