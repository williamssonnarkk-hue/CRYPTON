# CRYPTON Cybersecurity Club Website

A comprehensive cybersecurity club website with Netflix-style UI/UX, built with React, TypeScript, Node.js, Express, and MongoDB.

## 🚀 Features

### Authentication System
- User signup and login with JWT authentication
- Password hashing using bcrypt
- Protected routes and middleware
- Session management

### Dashboard
- Personalized welcome message with username
- Inspirational cybersecurity messages
- Quick stats cards (events, members, certifications, career paths)
- Netflix-style card transitions using Framer Motion
- Responsive design

### Events Page
- **Hackathons Section**: Featured hackathons with links to Unstop
- **CTF Events Section**: Capture The Flag competitions
- **Workshops Section**: Cybersecurity workshops
- Smooth scrolling transitions with Framer Motion
- External links to event platforms

### Career Roadmap Page
Comprehensive career roadmaps with certifications for:
- **Red Team Roles**: Penetration Tester, Red Team Operator, Ethical Hacker, Exploit Developer
- **Blue Team Roles**: SOC Analyst (L1/L2/L3), Security Analyst, Incident Response Analyst, SIEM Analyst
- **Cloud Security Roles**: Cloud Security Specialist, Cloud Security Engineer, Cloud IAM Specialist, DevSecOps Engineer
- **GRC Roles**: GRC Analyst, Risk Analyst, Compliance Analyst, ISO 27001 Lead Auditor
- **Digital Forensics & Incident Response**: Incident Responder, Forensics Analyst, Malware Analyst
- **Security Engineering Roles**: Security Engineer, Platform Security Engineer, Infrastructure Security Engineer
- **Identity & Access Management Roles**: IAM Specialist, IAM Engineer, Identity Security Analyst
- **Security Awareness & Training**: Security Awareness Analyst, Security Trainer

Each roadmap includes:
- Skills progression
- Recommended certifications
- Learning path with timeline
- Difficulty level (Fresher Friendly, Intermediate, Advanced)

### User Profile Page
- Display user information (username, USN, bio, certifications)
- Edit profile functionality
- Profile picture upload (Firebase Cloud Storage or local storage)
- Certification management (add/remove)
- Real-time validation

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- Axios for API calls
- Vite as build tool

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Multer for file uploads
- Firebase Admin SDK for cloud storage
- CORS for cross-origin requests

## 📁 Project Structure

```
CRYPTON/
├── backend/
│   ├── config/
│   │   ├── database.js          # MongoDB configuration
│   │   └── firebase.js          # Firebase configuration
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Event.js             # Event model
│   │   └── Roadmap.js           # Roadmap model
│   ├── routes/
│   │   ├── authRoutes.js        # Authentication routes
│   │   ├── userRoutes.js        # User routes
│   │   ├── eventRoutes.js       # Event routes
│   │   └── roadmapRoutes.js     # Roadmap routes
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   ├── userController.js    # User logic
│   │   ├── eventController.js   # Event logic
│   │   └── roadmapController.js # Roadmap logic
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── server.js                # Express server
│   ├── seed.js                  # Database seeding script
│   ├── package.json
│   ├── .env                     # Environment variables
│   └── .env.example             # Example environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx       # Navigation bar
│   │   │   └── ProtectedRoute.tsx # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.tsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.tsx        # Login page
│   │   │   ├── Signup.tsx       # Signup page
│   │   │   ├── Dashboard.tsx    # Dashboard page
│   │   │   ├── Events.tsx       # Events page
│   │   │   ├── Roadmaps.tsx     # Career roadmaps page
│   │   │   └── Profile.tsx      # User profile page
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Firebase account (optional, for profile picture storage)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd CRYPTON
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Configuration

1. **Backend Environment Variables**

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crypton
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development

# Firebase Configuration (Optional - for profile picture uploads)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
```

2. **Firebase Setup (Optional)**

If you want to enable profile picture uploads to Firebase:
- Go to [Firebase Console](https://console.firebase.google.com/)
- Create a new project
- Go to Project Settings > Service Accounts
- Generate new private key
- Copy the credentials to your `.env` file
- Enable Firebase Storage in your project

### Database Setup

1. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

2. **Seed the database**
```bash
cd backend
node seed.js
```

This will populate the database with:
- 6 events (3 hackathons, 3 CTF events)
- 30+ career roadmaps across 8 categories

### Running the Application

1. **Start the backend server**
```bash
cd backend
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

2. **Start the frontend development server**
```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

3. **Access the application**

Open your browser and navigate to `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### User
- `GET /api/user/profile` - Get user profile (protected)
- `PUT /api/user/profile` - Update user profile (protected)
- `POST /api/user/upload-picture` - Upload profile picture (protected)

### Events
- `GET /api/events` - Get all events
- `GET /api/events?category=hackathon` - Get events by category
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create new event

### Roadmaps
- `GET /api/roadmaps` - Get all roadmaps
- `GET /api/roadmaps/category/:category` - Get roadmaps by category
- `POST /api/roadmaps` - Create new roadmap

## 🎨 UI/UX Features

- **Netflix-style Dark Theme**: Dark backgrounds with purple/blue accents
- **Smooth Animations**: Framer Motion animations throughout
- **Responsive Design**: Mobile-friendly layouts
- **Interactive Cards**: Hover effects and transitions
- **Gradient Backgrounds**: Beautiful gradient overlays
- **Protected Routes**: Automatic redirect to login for unauthenticated users
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation
- Secure file uploads
- CORS configuration
- Environment variable protection

## 📱 Pages

### Login & Signup
- Beautiful gradient backgrounds
- Form validation
- Error handling
- Smooth animations

### Dashboard
- Personalized greeting
- Quick stats cards
- Navigation cards to other sections
- Inspirational messages

### Events
- Hackathons section with 3 featured events
- CTF competitions section with 3 featured events
- Workshops section
- External links to Unstop platform
- Beautiful card layouts with images

### Career Roadmaps
- 8 major career categories
- 30+ detailed role roadmaps
- Expandable/collapsible sections
- Skills, certifications, and learning paths
- Difficulty indicators
- Timeline estimates

### Profile
- Profile picture display and upload
- Editable user information
- Certification management
- Real-time updates

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

CRYPTON Team - 2025

## 🙏 Acknowledgments

- Event links from [Unstop.com](https://unstop.com)
- Images from [Unsplash](https://unsplash.com)
- Inspired by Netflix UI/UX design

## 📞 Support

For support, please contact the CRYPTON team or open an issue in the repository.

---

**Happy Hacking! 🔐**
