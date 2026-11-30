# CareerPilot AI

AI-powered Resume and Career Assistant built with Flask, Google Gemini, and Firebase.

## Features

- **Authentication & Settings**: Firebase Authentication (Email/Password login, registration, password reset) and user settings.
- **Candidate Profile & Career Goals**: Manage candidate background, skills, and target role/company career goals.
- **Resume Upload & Parsing**: Upload PDF/DOCX resumes with text extraction and structured resume intelligence.
- **AI Resume & ATS Analysis**: Gemini-powered resume evaluation, ATS compatibility scoring, and improvement recommendations.
- **Job Matching & Skill-Gap Analysis**: Compare resume skills against target job descriptions with gap analysis.
- **Career & Knowledge Assessments**: Readiness assessments, topic-based knowledge quizzes, and detailed result reports.
- **Learning Plan & Career Roadmap**: Personalized learning plans and multi-phase career roadmaps with PDF export.
- **AI Interview Preparation**: Role-targeted mock interview generation, answer feedback, and readiness tracking.
- **AI Career Coach**: Context-aware career assistant chat backed by resume and profile context.
- **Certifications & Projects**: Recommended certifications and portfolio projects aligned with your target role.
- **Job Opportunities**: Live job search and notifications powered by the Adzuna API.

## Project Structure

```text
CareerPilot/
├── app.py                  # Root Flask/WSGI entry point
├── index.py                # Entry point re-exporting app
├── wsgi.py                 # Production WSGI entry point
├── requirements.txt        # Python dependencies
├── package.json            # Frontend local dev scripts
├── .env.example            # Environment variable template
├── backend/
│   ├── app.py              # Backend Flask runner
│   ├── server.py           # Flask app, CORS, rate limiting, blueprints, static routing
│   ├── firebase_client.py  # Firebase Admin SDK & Firestore initialization
│   ├── *_routes.py         # REST API blueprints
│   ├── app/blueprints/ai/  # AI resume analysis blueprint
│   ├── job_opportunities/  # Adzuna job opportunities module
│   └── services/           # Gemini AI, ATS, PDF, RAG, and career services
└── frontend/
    ├── *.html              # Application pages
    ├── css/                # Stylesheets
    ├── js/                 # Frontend modules (config, auth, API integrations)
    ├── assets/             # Logos and icons
    └── vercel.json         # Vercel static hosting configuration
```

## Setup & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/sanjayramamoothy/CareerPilot-AI.git
   cd CareerPilot-AI
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` (or `backend/.env`) and fill in your credentials:
   - `GEMINI_API_KEY`: Google Gemini API key
   - Firebase Admin credentials via `FIREBASE_SERVICE_ACCOUNT_JSON` (file path, JSON string, or base64 JSON), `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY`, or `backend/firebase/serviceAccountKey.json`
   - Optional for Job Opportunities: `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, `ADZUNA_COUNTRY`

4. **Run the application**
   - **Full-stack (Flask serves both API and frontend):**
     ```bash
     python app.py
     ```
     Then open `http://localhost:5000`.
   - **Separate frontend dev server (optional):**
     ```bash
     npm run dev
     ```
     Serves `frontend/` on `http://localhost:3000` while the backend runs on port `5000`.

5. **Production Deployment (Vercel Frontend + Render Backend)**
   - **Frontend (Vercel)**:
     - Import `https://github.com/sanjayramamoothy/CareerPilot-AI` on Vercel.
     - Set **Root Directory** to `frontend`, **Framework Preset** to `Other`, and leave Build Command / Output Directory empty (`frontend/vercel.json` handles `cleanUrls: true` and `trailingSlash: false`).
     - Production API calls automatically target `https://careerpilot-backend-787d.onrender.com` via `frontend/js/config.js`.
   - **Backend (Render)**:
     - Deploy from repository root using `gunicorn wsgi:app`.
     - Configure Render environment variables: `FLASK_ENV=production`, `GEMINI_API_KEY`, Firebase Admin credentials (`FIREBASE_SERVICE_ACCOUNT_JSON` or `FIREBASE_PROJECT_ID`/`FIREBASE_CLIENT_EMAIL`/`FIREBASE_PRIVATE_KEY`), `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, `ADZUNA_COUNTRY`, and `FRONTEND_ORIGIN` (or `FRONTEND_URL`) set to your deployed Vercel URL (e.g. `https://your-app.vercel.app`).
   - **Firebase Console**:
     - Add your final Vercel domain (e.g. `your-app.vercel.app`) to **Firebase Console → Authentication → Settings → Authorized domains** so Email/Password and Google Sign-In work in production.
