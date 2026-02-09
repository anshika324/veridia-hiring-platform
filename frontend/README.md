# Veridia Hiring Platform

A modern, full-stack web application for managing job applications built with the MERN stack (MongoDB, Express, React, Node.js).


## ✨ Features

### For Candidates
- 👤 User registration and secure login
- 📝 Submit detailed job applications
- 📊 Personal dashboard to track application status
- 📧 Email notifications for status updates
- 🔍 View application history

### For HR Team
- 🎯 Admin dashboard to manage all applications
- 🔎 Search and filter applications
- ✅ Update application status (Pending → Reviewing → Interview → Accepted/Rejected)
- 📬 Automatic email notifications to applicants
- 📈 Application statistics and analytics
- 🗑️ Delete applications

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password encryption
- **Nodemailer** - Email service

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **CSS3** - Styling

---

Check your installations:
```bash
node --version   # Should be v14 or higher
npm --version    # Should be v6 or higher
```

---

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/veridia-hiring-platform.git
cd veridia-hiring-platform
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---
## ⚙️ Configuration

### Backend Configuration

1. **Create environment file:**
```bash
cd backend
cp .env.example .env
```

2. **Edit `backend/.env` with your credentials:**

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Option 2: MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/veridia-hiring


JWT_SECRET=your-generated-secret-key-here

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_FROM=Veridia Hiring <noreply@veridia.io>

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

## 🎯 Running the Application

### Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Start the server
npm start

# Or use nodemon for auto-restart during development
npm run dev
```


### Start Frontend Application

Open a **new terminal** window:

```bash
# Navigate to frontend directory
cd frontend

# Start React app
npm start
```

## 📡 API Documentation

### Base URL
```
http://localhost:5001/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |

### Application Endpoints

| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/applications` | Submit application | Yes | Candidate |
| GET | `/applications/my-applications` | Get user's applications | Yes | Candidate |
| GET | `/applications` | Get all applications | Yes | HR |
| GET | `/applications/:id` | Get single application | Yes | Both |
| PUT | `/applications/:id` | Update application | Yes | Candidate |
| PUT | `/applications/:id/status` | Update status | Yes | HR |
| DELETE | `/applications/:id` | Delete application | Yes | HR |
| GET | `/applications/stats` | Get statistics | Yes | HR |

### Example Request
```javascript
// Register new user
POST http://localhost:5001/api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "password123",
  "role": "candidate"
}
```