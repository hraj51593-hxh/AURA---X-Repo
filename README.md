# AURA-X — Personal Goal OS with Auri

## 🌐 Live Website

**[Launch AURA-X](https://auraxai-hdxzpnek.manus.space)**

- [GitHub Repository](https://github.com/hraj51593-hxh/AURA---X-Repo)
- [Development Roadmap & To-Do List](TODO.md)

---

## 📖 Project Overview

AURA-X is a full-stack, AI-powered personal goal management and learning platform designed to help users transform their ideas and ambitions into actionable plans.

It generates personalized roadmaps, milestones, daily tasks, and learning resources based on the user's goals, skill level, schedule, and preferences.

Auri, the integrated AI agent and animated mascot, assists users throughout their journey.

## 🎯 Problem Statement

Many people have ideas and goals but struggle to turn them into reality due to a lack of proper guidance, structured resources, and consistency.

## 💡 Our Solution

AURA-X bridges the gap between ambition and execution through personalized AI-generated roadmaps, relevant resources, intelligent assistance, and continuous progress tracking.

**AURA-X — The shortcut to getting started.**

---

## ✨ Key Features

The following features describe the project's intended scope. Refer to TODO.md for pending implementation and verification tasks.

### 1. User Authentication
- Email and password authentication.
- Secure user sessions.
- Private goals and personalized preferences.
- Ownership-based data protection.

### 2. Intelligent Goal Creation
- Five-step goal creation process.
- Personalized goal configuration.
- Flexible starting dates and durations.
- Support for goals lasting up to 730 days.
- Goal review before final submission.

### 3. AI-Powered Roadmaps
- Personalized learning roadmaps.
- Structured milestones.
- Daily tasks and priorities.
- Completion criteria.
- Progress reflections.

### 4. Progress Tracking
- Daily goal tracking.
- Attendance management.
- Present, Missed, and Clear attendance options.
- Calendar-based activity tracking.
- Progress and activity history.

### 5. Intelligent Resource Discovery
- Goal-specific learning resources.
- YouTube videos and playlist recommendations.
- Books, articles, research papers, and datasets.
- GitHub repositories and technical resources.
- Resource bookmarking.
- Relevance filtering and duplicate removal.

### 6. Learning and Assessment
- AI-generated learning checks.
- Personalized quizzes.
- Saved assessment attempts.
- Answer explanations and feedback.

### 7. Auri — Personal AI Agent
- Goal-specific AI assistance.
- Context-aware conversations.
- Resource discovery and saving.
- Learning assessment generation.
- User-authorized goal modifications.
- Task progress management.
- Schedule modification suggestions.

### 8. Interactive AI Mascot
- 23 movement states.
- 27 facial expression presets.
- Automatic application-event reactions.
- Draggable mascot with saved position.
- Keyboard accessibility.
- Reduced-motion support.
- SVG, PNG, and JSON export.

### 9. Multilingual Voice Assistance
- English, Hindi, and Hinglish support.
- Voice-to-text communication.
- Text-to-speech responses.
- Automatic reply-language matching.
- Editable voice transcripts.
- Start, Pause, Resume, Interrupt, and Stop controls.
- Optional ElevenLabs integration.

### 10. Responsive User Interface
- Desktop, tablet, and mobile compatibility.
- Modern and interactive interface.
- Accessible navigation.
- Responsive workspace and chat panel.

---

## 🛠️ Technology Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS, Radix UI, Lucide |
| Backend | Node.js, Express.js |
| API | tRPC |
| Database | MySQL / MariaDB |
| ORM | Drizzle ORM |
| State & Data Management | TanStack React Query |
| Routing | Wouter |
| Data Validation | Zod |
| Serialization | SuperJSON |
| Data Visualization | Recharts |
| Artificial Intelligence | Manus LLM Service |
| Voice Assistance | Browser Speech APIs, Optional ElevenLabs |
| Package Manager | pnpm |
| Containerization | Docker |
| Version Control | Git & GitHub |
| CI/CD | GitHub Actions |

---

## 📂 Project Structure

```text
AURA-X/
│
├── client/                 # Frontend application
│   └── public/             # Public assets and route manifest
│
├── server/                 # Backend, APIs and AI services
├── shared/                 # Shared schemas and types
├── drizzle/                # Database schemas and migrations
├── docs/                   # Project documentation
├── .github/workflows/      # GitHub CI workflows
│
├── .env.example            # Environment configuration template
├── Dockerfile              # Production container configuration
├── package.json            # Dependencies and project scripts
├── pnpm-lock.yaml          # Dependency lock file
├── README.md               # Project documentation
└── TODO.md                 # Development roadmap
```

---

## ⚙️ Installation and Local Setup

### Prerequisites

Make sure the following software is installed:

- Node.js 22 or above
- pnpm 10.18.0
- MySQL or MariaDB
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/hraj51593-hxh/AURA---X-Repo.git
```

### Step 2: Open the Project Directory

```bash
cd AURA---X-Repo
```

### Step 3: Configure pnpm

```bash
corepack enable
corepack prepare pnpm@10.18.0 --activate
```

### Step 4: Install Dependencies

```bash
pnpm install --frozen-lockfile
```

### Step 5: Configure Environment Variables

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Open the `.env` file and configure the database connection and required server-side API credentials.

### Step 6: Apply Database Migrations

```bash
pnpm db:migrate
```

### Step 7: Check and Test the Application

```bash
pnpm check
pnpm test
```

### Step 8: Start the Development Server

```bash
pnpm dev
```

Alternatively, on Windows PowerShell:

```powershell
$env:NODE_ENV="development"; pnpm exec tsx watch server/_core/index.ts
```

### Step 9: Open the Application

Open the following URL in your browser:

http://localhost:3000

The default port is 3000 unless otherwise configured.

---

## 🔐 Environment Variables

| Variable | Description |
|----------|-------------|
| DATABASE_URL | MySQL or MariaDB connection string |
| MANUS_PROJECT_ID | Manus project identifier |
| MANUS_API_URL | Manus AI service endpoint |
| MANUS_API_KEY | Server-side Manus API key |
| BRAVE_SEARCH_API_KEY | Optional resource search provider |
| ELEVENLABS_API_KEY | Optional text-to-speech integration |
| PORT | Application server port |

Refer to `.env.example` for the configuration template.

Never commit your `.env` file or expose private API credentials to the frontend.

---

## 📚 Resource Discovery Providers

AURA-X supports goal-relevant resource discovery through the following providers, depending on configuration and goal category:

- YouTube
- Open Library
- Crossref
- Wikipedia
- Internet Archive
- Library of Congress
- OpenAlex
- Europe PMC
- arXiv
- GitHub
- Stack Exchange
- Hugging Face
- Brave Search (optional)

Resources are intended to be relevance-filtered, deduplicated, provider-labelled, and associated with the selected goal.

---

## 🔒 Security and Privacy

- Server-side password hashing.
- Database-backed authentication sessions.
- HTTP-only cookies.
- User-specific data ownership checks.
- API rate limiting.
- Same-origin POST protection.
- Protected server-side API credentials.
- User-authorized microphone access.
- No persistent storage of raw voice recordings.
- Explicit confirmation for AI-assisted schedule changes.

---

## 🗣️ Voice Assistant

Auri supports voice-based interaction in English, Hindi, and Hinglish.

Native browser speech recognition is used when available. Otherwise, users can record a short audio clip of up to 30 seconds for protected server-side transcription.

Device-based speech synthesis is the default voice output. ElevenLabs can optionally be configured for hosted text-to-speech services.

Typed conversations remain available as a fallback.

Auri is the native AURA-X AI agent. OpenJarvis integration is not currently connected to a secured external deployment.

---

## 🧪 Testing and Verification

The following results were recorded in the original project documentation:

| Test | Recorded Status |
|------|-----------------|
| TypeScript Validation | Passed |
| Unit Tests | 28 Tests Passed |
| Production Build | Passed |
| Database Migration | Successful |
| API Health Endpoint | HTTP 200 |
| Route Manifest | HTTP 200 |

Run the following commands to verify the current version:

```bash
pnpm check
pnpm test
pnpm build
```

Health endpoint:

```text
/api/health
```

The recorded results are not a guarantee that every planned feature is complete.

---

## 🚀 Deployment

Build the production application:

```bash
pnpm build
```

The project includes a Dockerfile for containerized deployment.

Production deployment requires:

- A configured database.
- Applied database migrations.
- Protected environment variables.
- A supported Node.js runtime.
- Valid AI service credentials.

### Hosted Application

**https://auraxai-hdxzpnek.manus.space**

Hosting availability, AI functionality, and external services depend on the deployment configuration, available credits, and provider limits.

---

## 📋 Development Roadmap

Development is organized into the following phases:

- Phase 01 — Project Foundation
- Phase 02 — Authentication and Data Ownership
- Phase 03 — Responsive UI and Accessibility
- Phase 04 — Goal Creation and Onboarding
