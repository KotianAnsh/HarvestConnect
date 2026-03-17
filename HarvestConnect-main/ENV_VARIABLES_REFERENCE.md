ENVIRONMENT VARIABLES REFERENCE GUIDE
======================================

This document lists all environment variables used in the HarvestConnect project,
their locations, purposes, and usage patterns.

Generated: March 17, 2026
Scan Scope: Complete backend/ and frontend/ directories

================================================================================
BACKEND ENVIRONMENT VARIABLES (Python - os.environ.get / os.getenv)
================================================================================

1. GEMINI_API_KEY
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Google Generative AI API key for meal planning and recommendations
   Type:         String (API Key)
   Required:     YES (core functionality)
   Default:      None
   
   Files Using:
   - backend/meal_planner.py:16
     └─ GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
   - backend/list_models.py:6
     └─ genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
   - backend/list_utf8.py
     └─ Similar usage pattern
   - backend/test_gemini.py:10
     └─ api_key = os.getenv("GEMINI_API_KEY")
   
   Value Format:  AIzaSy... (starts with AIzaSy)
   Get Key From:  https://makersuite.google.com/app/apikey
   Example:       AIzaSyCiJjux6m8ZuV2XDvmZec5sB9P6ve4l53E


2. JWT_SECRET
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Secret key for signing and verifying JWT authentication tokens
   Type:         String (Secret Key)
   Required:     YES (authentication)
   Default:      'harvest-connect-secret-2024' (fallback, should not be used in production)
   
   Files Using:
   - backend/auth.py:13
     └─ SECRET_KEY = os.environ.get('JWT_SECRET', 'harvest-connect-secret-2024')
   
   Used In:
   - Token creation: create_token()
   - Token verification: decode_token()
   - Authentication middleware: get_current_user()
   
   Recommendation:  Use strong, random value. Generate with:
                    python -c "import secrets; print(secrets.token_urlsafe(32))"
   Example:        "9m7k2L&pQ@xW#vN$dF*hJ&mK$qR@tY%uI^oP&aS*dF&gH"


3. CORS_ORIGINS
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Whitelist of origins allowed to make cross-origin requests
   Type:         String (Comma-separated list)
   Required:     NO (defaults to '*' = all origins)
   Default:      '*'
   
   Files Using:
   - backend/server.py:411
     └─ allow_origins=os.environ.get('CORS_ORIGINS', '*').split(',')
   
   Middleware:    starlette.middleware.cors.CORSMiddleware
   
   Development:   CORS_ORIGINS=*
   Production:    CORS_ORIGINS=https://example.com,https://app.example.com
   Example:       "http://localhost:3000,http://localhost:3001"


4. MONGO_URL (Planned/Future)
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      MongoDB connection string for database
   Type:         String (Database URL)
   Required:     NO (currently using SQLite)
   Default:      None
   
   Status:       Mentioned in backend/.env comment
                 "but i want my project to use mongo db for the database"
                 Currently not implemented in code
   
   Comment in .env:
   - "# SQLite is used locally, no need for MONGO_URL"
   - "# but i want my project to use mongo db for the database.Do the changes accordingly"
   
   Implementation Needed:
   - Update database.py to support MongoDB connection
   - Use SQLALCHEMY_DATABASE_URL instead of hardcoded SQLite path
   
   Example:       mongodb+srv://user:password@cluster.mongodb.net/harvesterconnect


================================================================================
FRONTEND ENVIRONMENT VARIABLES (JavaScript - process.env)
================================================================================

1. REACT_APP_BACKEND_URL
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Base URL of the FastAPI backend server
   Type:         String (URL)
   Required:     YES (API communication)
   Default:      None (will be undefined if not set)
   
   Files Using:
   - frontend/src/lib/api.js:3
     └─ const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
   
   Used For:
   - Creating axios instance with base URL
   - Constructing API endpoint URLs
   - Request/response interceptors for authentication
   
   Development:   http://localhost:8000
   Production:    https://api.yourdomain.com
   Example:       "http://localhost:8000"
   
   Note: React requires environment variables to start with REACT_APP_


2. NODE_ENV
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Defines the application environment/build mode
   Type:         String (development or production)
   Required:     NO (automatically managed by npm)
   Default:      Automatically set by Create React App
   
   Files Using:
   - frontend/craco.config.js:7
     └─ const isDevServer = process.env.NODE_ENV !== "production";
   - frontend/plugins/health-check/health-endpoints.js:78
     └─ environment: process.env.NODE_ENV || 'development'
   
   Automatic Values:
   - npm start        → NODE_ENV=development
   - npm run build    → NODE_ENV=production
   - npm test         → NODE_ENV=test
   
   Used For:
   - Health check plugin loading (conditional)
   - Development vs production build optimization
   - Debug logging and error reporting
   
   Manual Override:  Not recommended, let npm manage this


3. ENABLE_HEALTH_CHECK
   ─────────────────────────────────────────────────────────────────────────
   Purpose:      Enable webpack health check plugins for development
   Type:         String ('true' or 'false')
   Required:     NO (optional feature)
   Default:      Not set (implicitly false)
   
   Files Using:
   - frontend/craco.config.js:11
     └─ enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === "true"
   
   Loaded When:  config.enableHealthCheck is true
   - LoadsWebpackHealthPlugin
   - Loads health endpoint setup routes
   
   Use Case:     Development monitoring and health checks
   Production:   Should be disabled
   
   Example:      ENABLE_HEALTH_CHECK=true


================================================================================
ENVIRONMENT VARIABLE LOADING PATTERN
================================================================================

Backend (Python):
─────────────────
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Then use:
SECRET = os.environ.get('KEY_NAME', 'default_value')
SECRET = os.getenv('KEY_NAME')  # Returns None if not found


Frontend (JavaScript):
──────────────────────
Variables are accessed directly from process.env object:
const URL = process.env.REACT_APP_BACKEND_URL;

Must start with REACT_APP_ prefix to be exposed to frontend code.
Custom variables without this prefix will be undefined.


================================================================================
ENVIRONMENT FILE STRUCTURE
================================================================================

ROOT DIRECTORY (.env.example):
  ├── Comprehensive documentation with all environment variables
  └── Setup instructions and security notes

BACKEND DIRECTORY (backend/.env.example):
  ├── Backend-only configuration
  ├── Compact format for backend developers
  └── Instructions specific to Python/FastAPI setup

FRONTEND DIRECTORY (frontend/.env.example):
  ├── Frontend-only configuration
  ├── Compact format for React developers
  └── Instructions specific to React setup


ACTUAL FILES (should NOT be committed to Git):
  ├── backend/.env
  ├── frontend/.env
  └── Excluded by .gitignore


================================================================================
SETUP CHECKLIST
================================================================================

□ Copy .env.example to .env in backend/ directory
□ Copy .env.example to .env in frontend/ directory
□ Get Gemini API key from: https://makersuite.google.com/app/apikey
□ Add Gemini API key to: backend/.env GEMINI_API_KEY=...
□ Generate secure JWT_SECRET: python -c "import secrets; print(secrets.token_urlsafe(32))"
□ Update JWT_SECRET in: backend/.env JWT_SECRET=...
□ Set REACT_APP_BACKEND_URL in frontend/.env to match backend location
□ Verify CORS_ORIGINS includes frontend URL
□ Test backend: python backend/server.py
□ Test frontend: npm start (from frontend directory)
□ Verify API communication works


================================================================================
SECURITY BEST PRACTICES
================================================================================

✓ DO:
  - Use strong, random values for secrets
  - Keep .env files out of version control (already in .gitignore)
  - Use different secrets for different environments
  - Rotate secrets regularly in production
  - Use secret management tools in production (AWS Secrets Manager, etc.)
  - Document all required environment variables
  - Use .env.example as template without sensitive data

✗ DON'T:
  - Commit .env files to Git
  - Hardcode secrets in source code
  - Share API keys in chat or messaging services
  - Use same secrets across environments
  - Log or expose secrets in error messages
  - Use weak or memorable secret strings


================================================================================
SUMMARY TABLE
================================================================================

┌─────────────────────────┬──────────┬──────────┬─────────────────┐
│ Variable Name           │ Location │ Required │ Example Value   │
├─────────────────────────┼──────────┼──────────┼─────────────────┤
│ GEMINI_API_KEY          │ Backend  │ YES      │ AIzaSy...       │
│ JWT_SECRET              │ Backend  │ YES      │ random_32_chars │
│ CORS_ORIGINS            │ Backend  │ NO       │ *               │
│ MONGO_URL               │ Backend  │ NO*      │ mongodb://...   │
│ API_HOST                │ Backend  │ NO       │ 0.0.0.0         │
│ API_PORT                │ Backend  │ NO       │ 8000            │
│ LOG_LEVEL               │ Backend  │ NO       │ INFO            │
│ ENVIRONMENT             │ Backend  │ NO       │ development     │
├─────────────────────────┼──────────┼──────────┼─────────────────┤
│ REACT_APP_BACKEND_URL   │ Frontend │ YES      │ http://...      │
│ NODE_ENV                │ Frontend │ NO**     │ development     │
│ ENABLE_HEALTH_CHECK     │ Frontend │ NO       │ false           │
├─────────────────────────┼──────────┼──────────┼─────────────────┤
│ * = Future requirement   │ when migrating to MongoDB │         │
│ ** = Auto-managed by npm │ scripts                    │         │
└─────────────────────────┴──────────┴──────────┴─────────────────┘


================================================================================
LAST UPDATED
================================================================================
Date: March 17, 2026
Scanned Files: 15+ Python files, 4+ JavaScript files
Environment Files Created:
  - .env.example (root - comprehensive)
  - backend/.env.example (backend-specific)
  - frontend/.env.example (frontend-specific)
