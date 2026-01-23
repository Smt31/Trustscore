# TrustScore AI - Complete Setup Guide

## ✅ Your Project is Ready!

### 📁 Project Structure
```
Trust_score_project/
├── backend/          # Spring Boot API (Port 8080)
└── frontend/         # React App (Port 3000)
```

---

## 🚀 Quick Start Guide

### Step 1: Start Backend

```bash
# Navigate to backend
cd backend

# Run Spring Boot
mvnw.cmd spring-boot:run
```

**Wait for this message**:
```
===========================================
🚀 TrustScore AI API is running!
📖 Swagger UI: http://localhost:8080/swagger-ui.html
===========================================
```

### Step 2: Start Frontend (in new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start React app
npm run dev
```

**Frontend will open at**: http://localhost:3000

---

## 📊 Testing

### 1. Test Backend
- Health: http://localhost:8080/api/health
- Swagger: http://localhost:8080/swagger-ui.html

### 2. Test Full Flow
1. Open http://localhost:3000
2. Click "Get Started"
3. Register new account
4. Login
5. Calculate your trust score!

---

## 🔧 Configuration

### Backend (.env file is already configured)
```
DATABASE_URL=jdbc:postgresql://.../neondb?sslmode=require
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_HOawuG2kzoR0
JWT_SECRET=...
```

### Frontend (automatic proxy to backend)
- API calls automatically proxy to http://localhost:8080

---

## ⚠️ Troubleshooting

### Backend won't start?
```bash
# Clean and rebuild
cd backend
mvnw.cmd clean install
mvnw.cmd spring-boot:run
```

### Frontend errors?
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port already in use?
```bash
# Kill process on port 8080
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

---

## 🎯 Features Implemented

### Backend ✅
- JWT Authentication
- User Registration & Login
- Trust Score Calculation (Rule-Based)
- Score History
- PostgreSQL (Neon DB)
- Swagger API Documentation
- Global Exception Handling

### Frontend ✅
- Beautiful Landing Page
- Login & Register Pages
- Protected Routes
- Auth Context
- API Integration
- Modern UI Design

---

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login

### Scoring (Requires Auth Token)
- `POST /api/scores/calculate` - Calculate score
- `GET /api/scores/history` - Get history
- `GET /api/scores/latest` - Latest score

---

## 🎨 Tech Stack

### Backend
- Spring Boot 3.2.1
- PostgreSQL (Neon DB)
- Spring Security + JWT
- Swagger/OpenAPI
- Lombok

### Frontend
- React 18
- Vite
- React Router
- Axios
- Lucide Icons
- Recharts (for visualization)

---

## ✨ You're All Set!

Run both backend and frontend, then access:
**http://localhost:3000**

Enjoy your TrustScore AI platform! 🚀
