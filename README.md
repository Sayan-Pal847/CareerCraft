# CareerCraft AI 🚀

CareerCraft is an AI-powered next-generation career preparation platform. It assists job seekers in optimizing their resumes, analyzing skill gaps against specific job descriptions, generating personalized study plans, drafting tailored cover letters, and practicing interviews with an interactive, adaptive AI Mock Interview bot.

---

## 🏗️ Project Architecture

```mermaid
graph TD
    User([User / Web Browser]) -->|Interacts| ModernFrontend[Modern SPA Frontend<br/>Vite + Vanilla CSS]
    User -->|Interacts| StreamlitFrontend[Alternate Streamlit UI]
    ModernFrontend -->|API Requests & Auth| Backend[FastAPI App]
    StreamlitFrontend -->|API Requests & Auth| Backend
    Backend -->|NLP Pipelines| NLP[spaCy / SentenceTransformers]
    Backend -->|AI Completion & Curation| Groq[Groq API / Llama 3]
    Backend -->|Persist Data| DB[(MongoDB Atlas)]
    StreamlitFrontend -->|PDF Export| PDF[fpdf2 PDF Generator]
```

---

## 📂 Project Directory Structure

```text
CareerCraft/
├── app/                        # FastAPI Backend Application Source
│   ├── db/                     # Database connection initialization
│   │   ├── __init__.py
│   │   └── mongo.py            # MongoDB (Motor async) client connection manager
│   ├── models/                 # Pydantic Schemas & DTOs
│   │   ├── __init__.py
│   │   ├── auth.py             # User Signup, Login, Password Reset schemas
│   │   ├── interview.py        # Interview prep & session management schemas
│   │   ├── job.py              # Job Description parsing request/response schemas
│   │   ├── linkedin.py         # LinkedIn optimization request/response schemas
│   │   ├── match.py            # Gap Analysis requests & matching response schemas
│   │   └── resume.py           # Resume schemas (placeholder)
│   ├── routes/                 # FastAPI Router Endpoints
│   │   ├── __init__.py
│   │   ├── auth.py             # Authentication endpoints (OAuth2, Password resets)
│   │   ├── cover_letter.py     # Cover letter generation endpoints
│   │   ├── gap_analysis.py     # Skill gap analysis endpoints
│   │   ├── interview.py        # Mock interview session endpoints
│   │   ├── job.py              # Job description parsing & storage endpoints
│   │   ├── linkedin.py         # LinkedIn profile optimization endpoints
│   │   ├── materials.py        # Study materials & planning endpoints
│   │   └── resume.py           # Resume upload, parsing & storage endpoints
│   ├── services/               # Core Logic & Heavy Computations
│   │   ├── __init__.py
│   │   ├── embeddings.py       # Embedding calculations placeholder
│   │   ├── llm_client.py       # Groq client wrapping text & json generations
│   │   ├── matcher.py          # Resume and JD parsing skill matcher algorithms
│   │   ├── nlp.py              # Advanced NLP pipeline (spaCy, fuzzy match, sentence similarity)
│   │   ├── parser.py           # PDF/DOCX file extractors (pypdf, python-docx)
│   │   ├── recommender.py      # LLM-powered resource curator, cache manager & recommender
│   │   └── skill_taxonomy.json # Local list of target skills
│   └── utils/                  # Shared Utility Modules
│       ├── __init__.py
│       ├── auth_utils.py       # Password hashing & JWT token generators
│       └── file_utils.py       # File utilities placeholder
│   ├── __init__.py
│   ├── config.py               # Application configuration settings (.env loader)
│   └── main.py                 # Backend Entrypoint (Routes binding & lifespan manager)
├── frontend/                   # Modern SPA Web Application Source
│   ├── public/                 # Static assets (icons, images)
│   ├── src/                    # Source code
│   │   ├── pages/              # SPA page modules (home, login, resume, job, gap, cover-letter, study-plan, interview)
│   │   ├── styles/             # Modular vanilla CSS files (index, home, pages)
│   │   ├── api.js              # Client-side API request wrapper and auth token manager
│   │   ├── main.js             # Core entry point, typewriter/reveal animations, routing logic
│   │   ├── router.js           # Lightweight custom client-side hash router
│   │   └── state.js            # Minimal state management store
│   ├── index.html              # Core HTML structure shell
│   ├── package.json            # Vite configuration, scripts, devDependencies
│   └── package-lock.json       # Locked dependency versions
├── tests/                      # Suite of test cases
│   └── __init__.py
├── .dockerignore               # Patterns to ignore in Docker context
├── .env                        # Configuration secrets and keys
├── .gitignore                  # Git untracked pattern file
├── Dockerfile                  # Multi-stage optimized Docker setup
├── frontend.py                 # Alternate Streamlit Interactive User Interface
├── pdf_utils.py                # PDF generation utilities (cover letters, study plans, interviews, LinkedIn)
├── requirements.txt            # Main python dependencies specification
├── run.py                      # Windows-compatible backend launcher script
├── setup_project.py            # Utility script to structure skeleton files
├── clear_cache.py              # Command-line utility to wipe materials cache
├── debug_mongo.py              # Sync connection troubleshooter for MongoDB on Windows
├── test_connect.py             # Async connection troubleshooter for MongoDB on Windows
└── test_groq.py                # Command-line tester script for Groq API
```

---

## 🛠️ File-by-File Details & Explanations

### Core Application
- **[app/main.py](file:///d:/CareerCraft/app/main.py)**: The entrypoint of the FastAPI backend application. Sets up lifespan events to connect and disconnect from MongoDB, binds CORS configurations, and registers all routers under their respective prefixes.
- **[app/config.py](file:///d:/CareerCraft/app/config.py)**: Configures global variables via Pydantic settings. Reads configurations from the [.env](file:///d:/CareerCraft/.env) file.

### Database Layer
- **[app/db/mongo.py](file:///d:/CareerCraft/app/db/mongo.py)**: Asynchronous connection controller using `motor`. Configured with insecure SSL overrides (`tlsAllowInvalidCertificates=True`) to run seamlessly on Windows systems which sometimes block SSL handshakes.

### Authentication & User Management
- **[app/routes/auth.py](file:///d:/CareerCraft/app/routes/auth.py)**: Handles authentication requests. Incorporates:
  - Account signup `/signup` and login `/login` generating JWT Bearer Tokens.
  - Password recovery requesting `/forgot-password` and verification `/reset-password`.
- **[app/models/auth.py](file:///d:/CareerCraft/app/models/auth.py)**: DTOs for authentication inputs/outputs (`UserCreate`, `UserLogin`, `UserUpdate`, `ResetPasswordConfirm`).
- **[app/utils/auth_utils.py](file:///d:/CareerCraft/app/utils/auth_utils.py)**: Utility helper classes employing `bcrypt` for hashing/verifying passwords and `python-jose` for creating access tokens.

### Document Parsing & Extraction
- **[app/routes/resume.py](file:///d:/CareerCraft/app/routes/resume.py)**: Uploads PDF/DOCX resumes, forwards them to the parser, structures extracted data via the NLP pipeline, and persists parsed documents to MongoDB.
- **[app/routes/job.py](file:///d:/CareerCraft/app/routes/job.py)**: Accepts a job description, extracts required skills using an LLM (with NLP fallback), and saves the parsed details in the backend.
- **[app/services/parser.py](file:///d:/CareerCraft/app/services/parser.py)**: Extracts plain text from files using `pypdf` and `docx`.

### NLP & Recommendation Brain
- **[app/services/nlp.py](file:///d:/CareerCraft/app/services/nlp.py)**: Contains the core NLP pipeline:
  - Clean and normalize raw text blocks.
  - Segment text into standard sections (experience, education, projects, skills).
  - Extract skills from text combining spaCy `PhraseMatcher`, regex word boundary search, token-level fuzzy search (`rapidfuzz`), and semantic similarity (`SentenceTransformer`).
- **[app/services/matcher.py](file:///d:/CareerCraft/app/services/matcher.py)**: Extracts JD skills via LLM, applies expanded synonym normalization, and computes matching details using word-boundary fuzzy matching (match score, arrays of matched/missing skills).
- **[app/services/recommender.py](file:///d:/CareerCraft/app/services/recommender.py)**: Curates learning resources for missing skills using the Groq LLM (Llama 3) with a deterministic search-link fallback. Results are cached in the MongoDB `materials` collection for 7 days to optimize latency.
- **[app/routes/gap_analysis.py](file:///d:/CareerCraft/app/routes/gap_analysis.py)**: Matches a stored resume with a stored job description.
- **[app/routes/materials.py](file:///d:/CareerCraft/app/routes/materials.py)**: Generates and returns personalized learning study plans.

### AI Generative Features
- **[app/services/llm_client.py](file:///d:/CareerCraft/app/services/llm_client.py)**: Connects to the Groq API using a Python wrapper. Handles asynchronous prompt compilation and strict JSON parsing.
- **[app/routes/cover_letter.py](file:///d:/CareerCraft/app/routes/cover_letter.py)**: Feeds parsing results into Groq LLM to generate custom cover letters in Professional, Enthusiastic, or Confident tones.
- **[app/routes/interview.py](file:///d:/CareerCraft/app/routes/interview.py)**: Powers the real-time adaptive mock interview. Supports multiple modes (Technical, HR), generates context-aware questions sequentially without arbitrary limits, and grades answers using role-specific rubrics.

### LinkedIn Profile Optimizer
- **[app/routes/linkedin.py](file:///d:/CareerCraft/app/routes/linkedin.py)**: Accepts the user's LinkedIn headline, about, and experience sections along with a target JD. Uses the Groq LLM to rewrite each section with keyword injection, stronger action verbs, and role-specific optimizations. Returns structured suggestions with keyword lists.
- **[app/models/linkedin.py](file:///d:/CareerCraft/app/models/linkedin.py)**: DTOs for LinkedIn optimization inputs/outputs (`LinkedInOptimizeRequest`, `LinkedInOptimizeResponse`).

### Modern SPA Frontend (Vite + Vanilla CSS)
- **[frontend/index.html](file:///d:/CareerCraft/frontend/index.html)**: The main index HTML skeleton/shell for the modern SPA interface.
- **[frontend/package.json](file:///d:/CareerCraft/frontend/package.json)**: Vite building configuration and NPM script actions.
- **[frontend/src/main.js](file:///d:/CareerCraft/frontend/src/main.js)**: Initializes the SPA client router, hooks global animations (typewriter, cards hover tilt, dynamic background parallax orbs, and fade transitions), and updates the persistent navigation bar.
- **[frontend/src/router.js](file:///d:/CareerCraft/frontend/src/router.js)**: Simple custom client-side hash router with smooth fade-out and slide-up transitions between pages.
- **[frontend/src/api.js](file:///d:/CareerCraft/frontend/src/api.js)**: Handles asynchronous interactions with FastAPI backend. Manages JWT local storage token injection, custom OAuth2 login formats, multipart form uploads, profile optimization payloads, and interview steps.
- **[frontend/src/state.js](file:///d:/CareerCraft/frontend/src/state.js)**: Lightweight reactive key-value store to share state (e.g. active `resumeId`, `jobId`, active session stats) across SPA pages.
- **[frontend/src/styles/](file:///d:/CareerCraft/frontend/src/styles/)**:
  - `index.css`: Sets global reset, design tokens (harmonious dark violet color palette, custom fonts, glassmorphism templates, responsive spacings), and button utilities.
  - `home.css`: Page layout and keyframe transitions for typewriter caret, scrolling reveal elements, parallax containers, and tilt structures.
  - `pages.css`: Grid sheets, upload zones, chat-style bubbles, progress indicators, grading tables, and questionnaire cards.
- **[frontend/src/pages/](file:///d:/CareerCraft/frontend/src/pages/)**:
  - `home.js`: Implements the landing dashboard showcasing animated hero segments, interactive CTA redirects, key capability boards, and real-time counter showcases.
  - `login.js`: Form panels for sign-in, account creation, and password retrieval/reset.
  - `resume.js`: Resume uploader page with interactive drag-and-drop feedback, file progress bar simulations, extracted skills tags, and previous upload selector sidebar.
  - `job.js`: Job description configuration page with direct title, company, location fields, raw JD text input box, and saved history panel.
  - `gap.js`: Comparative matching page displaying general match percentages, missing/matched skills grids, and direct links to study planning.
  - `cover-letter.js`: Configures and submits tone selections (Professional, Enthusiastic, Confident) to create custom cover letters with word counters and clipboard copying.
  - `study-plan.js`: Houses the study plan generator and recommendations browser, supporting full study plans or target skill resource fetching with structured difficulties.
  - `interview.js`: Runs the mock interview dashboard, hosting selection portals (Technical vs HR), state-driven chat boards, feedback alerts, rating meters, and session summaries.

### Alternate Streamlit UI (Legacy) & PDF Generator
- **[frontend.py](file:///d:/CareerCraft/frontend.py)**: Multi-page Streamlit application that acts as the user-facing web browser app. Features a real-time adaptive interview UI with two modes and end-of-interview performance summaries, LinkedIn profile optimizer, PDF export across all outputs, alongside other career prep tools.
- **[pdf_utils.py](file:///d:/CareerCraft/pdf_utils.py)**: Generates professionally branded PDFs with CareerCraft styling (indigo header, accent lines, color-coded sections). Supports cover letters, study plans, interview summaries, and LinkedIn optimization reports.

---

## ⚡ Setup & Execution

### 1. Environment Configuration
Create a file named `.env` in the root folder with the following variables:
```ini
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
GROQ_API_KEY=gsk_...
SECRET_KEY=supersecretkey123
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 2. Local Setup
Ensure Python 3.11+ and Node.js (v18+) are installed.

#### Backend Setup
```bash
# Create a virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Download the small spaCy model
python -m spacy download en_core_web_sm

# Run the FastAPI Backend Server
python run.py
```

#### Modern SPA Frontend Setup
```bash
# Navigate to the frontend directory
cd frontend

# Install package dependencies
npm install

# Run the Vite Dev Server
npm run dev
```
By default, the Vite server will run at `http://localhost:5173/` and communicate with the backend at `http://localhost:8000/`.

#### Alternate Streamlit UI (Legacy) Setup
If you want to run the older, Streamlit-based dashboard instead:
```bash
# Ensure virtual environment is active in the root folder
streamlit run frontend.py
```

---

### 3. Docker Deployment
The project is fully containerized. To run using Docker:
```bash
# 1. Stop any old containers
docker rm -f careercraft-container

# 2. Build the Docker image
docker build -t careercraft-backend .

# 3. Run the backend container
docker run -d --name careercraft-container -p 8000:8000 --env-file .env careercraft-backend
```

> [!TIP]
> The Dockerfile has been optimized to pre-compile and install a **CPU-only version of PyTorch** (`torch`). This prevents the Docker builder from downloading the default CUDA-enabled package (~2.2 GB), speeding up Docker image builds by 10x and avoiding Out-Of-Memory (OOM) failures on Docker Desktop.
