# HarvestConnect - Setup & Running Guide

## Project Overview
HarvestConnect is a full-stack application combining a **FastAPI backend** with a **React frontend**. It connects farmers and households for sustainable crop recommendations, meal planning, and post-harvest preservation guidance.

---

## Prerequisites

### System Requirements
- **Python 3.8+** or **Python 3.10+** (recommended)
- **Node.js 16+** and **npm 8+**
- **Windows/Mac/Linux**

### API Keys Required
- **Gemini API Key** (for AI-powered recommendations)

---

## Project Structure

```
HarvestConnect-main/
├── backend/              # FastAPI Python backend
│   ├── server.py        # Main FastAPI application
│   ├── requirements.txt  # Python dependencies
│   ├── .env             # Environment variables
│   └── [other modules]  # Database, auth, ML models, etc.
├── frontend/            # React frontend application
│   ├── package.json     # JavaScript dependencies
│   ├── src/             # React components & pages
│   └── public/          # Static files
└── README.md            # Original project documentation
```

---

## Setup Instructions

### Step 1: Clone or Navigate to Project
```bash
cd HarvestConnect-main
```

### Step 2: Backend Setup

#### 2a. Create a Python Virtual Environment
```bash
cd backend
python -m venv venv
```

#### 2b. Activate Virtual Environment

**On Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**On Windows (Command Prompt):**
```cmd
venv\Scripts\activate.bat
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

#### 2c. Install Backend Dependencies
```bash
pip install -r requirements.txt
```

#### 2d. Configure Environment Variables
Update the `.env` file in the `backend/` directory with your credentials:

```env
# Google Gemini API Key (required for AI features)
GEMINI_API_KEY=your_gemini_api_key_here

# JWT Authentication Secret
JWT_SECRET=harvest-connect-secret-2024

# CORS Configuration
CORS_ORIGINS=*

# Database (currently using SQLite locally)
# Can be configured for MongoDB if needed
```

**Get Your Gemini API Key:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy and paste it into the `.env` file

#### 2e. Initialize Database
The database will be automatically initialized when you run the server for the first time. It creates a `harvest_connect.db` SQLite database.

### Step 3: Frontend Setup

#### 3a. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

#### 3b. Configure API Endpoints (Optional)
Check `src/lib/api.js` to verify the backend API URL is set correctly:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

---

## Running the Application

### Option 1: Run Both Servers (Recommended for Development)

#### Terminal 1: Start Backend Server
```bash
cd backend
# Activate venv if not already activated
.\venv\Scripts\Activate.ps1  # Windows PowerShell
# or
source venv/bin/activate      # macOS/Linux

# Start the server
python server.py
```

**Backend will start on:** `http://localhost:8000`
- **API Docs:** `http://localhost:8000/docs`
- **Swagger UI:** `http://localhost:8000/redoc`

#### Terminal 2: Start Frontend Development Server
```bash
cd frontend
npm start
```

**Frontend will start on:** `http://localhost:3000`

### Option 2: Start Backend Only (for API development/testing)
```bash
cd backend
python server.py
```

Access the API at:
- **Base URL:** `http://localhost:8000`
- **Interactive Docs:** `http://localhost:8000/docs`

### Option 3: Start Frontend Only (with mocked backend)
```bash
cd frontend
npm start
```

---

## Available Scripts

### Backend

```bash
# Run the API server
python server.py

# Run tests
pytest

# Format code with Black
black .

# Lint with Flake8
flake8 .
```

### Frontend

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (one-way operation)
npm run eject
```

---

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login and get JWT token
- `POST /api/logout` - Logout user

### Household Features
- `GET /api/household/profile` - Get household profile
- `POST /api/household/profile` - Update household profile
- `POST /api/meal-plan` - Generate personalized meal plan

### Farmer Features
- `GET /api/farmer/profile` - Get farmer profile
- `POST /api/farmer/profile` - Update farmer profile
- `POST /api/recommend-crops` - Get crop recommendations

### Shared Resources
- `GET /api/preservation/{crop}` - Get preservation guidelines
- `GET /api/harvest-timing/{crop}` - Get harvest timing info
- `GET /api/season` - Get current season

**Full API documentation available at:** `http://localhost:8000/docs` (when backend is running)

---

## Features

### 🏠 Household Module
- Personalized meal planning based on family preferences
- Dietary restrictions and allergy management
- Ingredient demand aggregation
- Budget-conscious meal suggestions
- Post-harvest preservation guides

### 👨‍🌾 Farmer Module
- Crop recommendations based on season and demand
- Harvest timing guidance
- Crop database with seasonal information
- Demand analytics from household data

### 🤖 AI Features
- Google Gemini AI integration for smart recommendations
- Natural language processing for meal planning
- Demand-driven crop suggestions

---

## Troubleshooting

### Backend Issues

#### Port Already in Use
```bash
# Change default port in server.py or kill process using port 8000
# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -i :8000
kill -9 <PID>
```

#### Module Not Found Error
```bash
# Ensure virtual environment is activated
pip install -r requirements.txt --upgrade
```

#### GEMINI_API_KEY Not Loaded
- Check `.env` file exists in `backend/` directory
- Verify the API key is correct in `.env`
- Restart the server after updating `.env`

### Frontend Issues

#### Dependencies Installation Fails
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### Port 3000 Already in Use
```bash
# React will prompt you to use another port
# Or kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -i :3000
kill -9 <PID>
```

#### CORS Errors
- Ensure backend is running on `http://localhost:8000`
- Check `CORS_ORIGINS=*` is set in `.env`
- Verify API URL in `frontend/src/lib/api.js`

---

## Database

### Current Setup
- **Type:** SQLite (local development)
- **Database File:** `backend/harvest_connect.db`
- **Auto-initialization:** Database tables created on first server start

### Models
- **User** - User authentication and profiles
- **HouseholdProfile** - Household preferences and settings
- **FarmerProfile** - Farmer information and farm details
- **MealPlan** - Generated meal plans
- **Demand** - Aggregated ingredient demands
- **HarvestPlan** - Farmer harvest planning

### Migrating to MongoDB
To use MongoDB instead of SQLite:

1. Update `.env`:
```env
MONGO_URL=mongodb://username:password@localhost:27017/harvesterconnect
```

2. Update database configuration in `backend/database.py`
3. Restart the backend server

---

## Environment Variables Reference

| Variable | Required | Default | Purpose |
|----------|----------|---------|---------|
| `GEMINI_API_KEY` | ✅ Yes | None | Google Gemini API key for AI features |
| `JWT_SECRET` | ✅ Yes | harvest-connect-secret-2024 | Secret key for JWT token generation |
| `CORS_ORIGINS` | ❌ Optional | * | Allowed origins for CORS |
| `MONGO_URL` | ❌ Optional | None | MongoDB connection string (if using MongoDB) |

---

## Development Workflow

```bash
# 1. Navigate to project
cd HarvestConnect-main

# 2. Open in VS Code (optional)
code .

# 3. Terminal 1: Start Backend
cd backend
.\venv\Scripts\Activate.ps1
python server.py

# 4. Terminal 2: Start Frontend
cd frontend
npm start

# 5. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

---

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

---

## Production Build

### Frontend
```bash
cd frontend
npm run build
# Builds optimized production files in `build/` directory
```

### Backend
The FastAPI server can be deployed using:
- **Uvicorn** (included in requirements)
- **Gunicorn** + Uvicorn
- **Docker**
- Cloud platforms (AWS, GCP, Azure, Heroku)

---

## Useful Resources

- **FastAPI Documentation:** https://fastapi.tiangolo.com/
- **React Documentation:** https://react.dev/
- **Google Gemini API:** https://ai.google.dev/
- **SQLAlchemy ORM:** https://www.sqlalchemy.org/

---

## Support & Contributions

For issues, feature requests, or contributions:
1. Check existing issues in the repository
2. Create a detailed issue report with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Python/Node version)
   - Error messages and logs

---

## License
[Add your license information here]

---

## Quick Start (TL;DR)

```bash
# Backend
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
# Add GEMINI_API_KEY to .env
python server.py

# Frontend (in another terminal)
cd frontend
npm install
npm start

# Access at: http://localhost:3000
```

---

**Last Updated:** March 17, 2026
