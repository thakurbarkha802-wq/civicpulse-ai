# CivicPulse AI — Frontend Portal

> **Team:** Women In Black (WIB)  
> **Platform:** CivicPulse AI — Intelligent Civic Action & Coordinated Municipal Governance  
> **Repository:** `civicpulse-frontend`

---

## 1. Project Overview & Objectives

CivicPulse AI bridges the gap between individual citizen grievances and multi-agency municipal response. Municipalities often suffer from siloed dispatch, where complaints about localized issues (such as water pressure drops, road potholes, and electrical line surges) are handled in isolation without recognizing cascading infrastructural failures.

### Core Objectives:
* **Citizen Voice & Transparency:** Enable residents to submit localized grievances with verifiable address and photographic evidence, track status in real time, and inspect certified resolution records.
* **Intelligent Triage & Officer Queue:** Provide field inspectors and municipal triage officers with high-density incident queues, severity scoring, and root-cause analysis tools.
* **Civic Ripple Intelligence:** Surface AI-driven heuristic correlations that connect seemingly unrelated departmental reports into unified cascade incidents before catastrophic infrastructure failure occurs.
* **Executive Coordination:** Equip municipal leadership with bird's-eye visibility across all 12 municipal wards, cross-department SLAs, and resolution velocities.

---

## 2. Features & Role Portals

CivicPulse AI implements strict Role-Based Access Control (RBAC) across three distinct municipal personas:

### 👤 Citizen Portal (`/citizen`)
* **Grievance Submission:** Form with category selection (Roads, Water, Electricity, Sanitation, Drainage, Public Safety), ward allocation, location geocoding, and photo attachment.
* **Real-Time Ticket Tracking:** Multi-step progression (`Submitted` → `Under Review` → `In Progress` → `Resolved`).
* **Certified Resolution Evidence:** Displays mandatory inspector notes, certifying officer identity, and photographic resolution evidence required before ticket closure.

### 🛡️ Officer Queue & Investigation Workspace (`/officer`)
* **Incident Prioritization:** Real-time triage queue with urgency indicators, department routing, and SLA tracking.
* **AI Complaint Analysis Integration:** Direct connection to backend AI analysis endpoint (`POST /api/ai/analyze-complaint/{complaint_id}`) delivering:
  * Automated severity evaluation & score
  * Semantic text similarity & duplicate detection
  * Civic Ripple score & cascade risk level
  * Root-cause hypothesis & actionable municipal dispatch recommendations
* **Physical Certification Guardrails:** Enforcement of policy preventing ticket closure without inspection notes and inspector of record.

### 🏛️ Admin Command & Overview (`/admin`, `/`)
* **City-Wide Overview:** Real-time incident counts, active cascade warnings, and ward-by-ward distribution across 12 municipal wards.
* **Cross-Agency Dispatch:** Coordination across Departments (Roads, Water Works, Electric Grid, Sanitation, Drainage).
* **Civic Analytics:** Predictive metrics tracking civic response SLAs, complaint clustering accuracy, and citizen satisfaction.

---

## 3. Technology Stack

* **Framework:** React 19 + Vite 8
* **Styling & Design System:** Tailwind CSS v4, pure black/charcoal/teal aesthetic (`#050505` deep canvas, `#0D9488` primary teal, `#14B8A6` vibrant highlights), restrained glassmorphism, and responsive viewports (mobile 375px+ to desktop 1440px+).
* **Routing:** React Router v7 with route guards (`ProtectedRoute`, `PublicRoute`).
* **Icons & Components:** Lucide React, Base UI, Shadcn UI primitives, Sonner notifications.
* **Internationalization:** Bilingual runtime localization in English and Hindi (`LanguageContext`).

---

## 4. Frontend Setup & Installation

### Prerequisites
* Node.js 18+ (Node.js 20+ recommended)
* npm or pnpm

### Quick Start
```bash
# 1. Navigate to the frontend directory
cd civicpulse-frontend

# 2. Install dependencies
npm install

# 3. Create or inspect your environment file
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

---

## 5. Environment Variable Configuration & Backend Connection

Configure `.env.local` to connect the frontend to the backend server.

### Backend Port & URL:
The backend server runs on **port `8001`** (e.g., FastAPI on `http://localhost:8001`).

```env
# Base URL for all backend HTTP API endpoints (port 8001)
VITE_API_URL=http://localhost:8001/api

# Enable demo authentication and sandbox logins for evaluation
# Set to true for hackathon evaluation; false for strict production
VITE_ENABLE_DEMO_AUTH=true
```

> [!IMPORTANT]
> * Always specify `VITE_API_URL` without a trailing slash.
> * `.env.local` is git-ignored by default to prevent leaking local environment configurations or credentials.

---

## 6. API Integration Status

| Endpoint | Method | Auth | Backend Port | Status | Description |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `/api/health` | `GET` | None | `8001` | **Integrated** | Probes backend server connectivity |
| `/api/auth/login` | `POST` | None | `8001` | **Integrated** | Authenticates user; receives JWT token and profile |
| `/api/auth/signup` | `POST` | None | `8001` | **Integrated** | Self-registration endpoint for citizen accounts |
| `/api/auth/me` | `GET` | Bearer JWT | `8001` | **Integrated** | Hydrates authoritative profile and role verification |
| `/api/ai/analyze-complaint/{id}` | `POST` | Bearer JWT | `8001` | **Integrated** | Real AI complaint severity, duplicate, and ripple analysis |
| `/api/auth/forgot-password` | `POST` | None | `8001` | Integrated / Fallback | Password recovery request |

---

## 7. Data Provenance & Demo Data Limitations

CivicPulse AI maintains a strict boundary between verified backend records and simulated evaluation data:

1. **Authentication & AI Analysis:**
   * Uses real backend HTTP communication when connected to `http://localhost:8001/api`.
   * Real JWT Bearer tokens are stored in `localStorage` under `civicpulse_auth_token_v1` and transmitted via `Authorization: Bearer <token>`.
2. **Complaint Records & Municipal Catalog:**
   * Citizen complaints and officer queue records currently utilize a collision-resistant unified client store (`civicpulse_citizen_complaints_v1` in `localStorage`) seeded from canonical baseline records.
   * AI cascade correlations in the explorer that are simulated are clearly labeled with `Simulated Model Scenario` and `Hypothetical Scenario Narrative` badges.
3. **Demo Mode:**
   * Demo quick-fill accounts (`citizen@civicpulse.org`, `officer@civicpulse.org`, `admin@civicpulse.org`) are available only when `VITE_ENABLE_DEMO_AUTH=true`.
   * Setting `VITE_ENABLE_DEMO_AUTH=false` completely disables all demo logins.

---

## 8. Verification & Build Commands

```bash
# Run code linting
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 9. Team
Developed by **Women In Black (WIB)** for CivicPulse AI Hackathon 2026.
