# CivicPulse AI — Backend Integration Handoff Checklist
**For:** Member 2 (Backend Engineering)  
**From:** Frontend Team  
**Date:** November 2026  
**Status:** Ready for Backend Connection  

> [!IMPORTANT]
> **Undocumented Assumptions Notice**: The local repository currently contains only `civicpulse-frontend`. No backend server, OpenAPI schema, or backend repository was provided. All endpoint paths, payload contracts, and role definitions below reflect the **active frontend implementation** in `src/services/authService.js` and `src/data/citizenData.js`. If your backend implementation differs from these specifications, please review Section 12 for required alignment.

---

## 1. Backend Base URL & Environment Configuration

The frontend Vite application reads the backend URL via environment variables.

### Environment Variable Format (`.env` or `.env.production`)
```env
# Base URL for all backend HTTP API endpoints (omit trailing slash)
VITE_API_URL=http://localhost:8000/api

# Optional: Set to false in production to strictly disable Demo Mode fallback
VITE_ENABLE_DEMO_AUTH=false
```

### Frontend Resolution Logic
```javascript
const API_BASE = import.meta.env?.VITE_API_URL || "/api"
```
- If `VITE_API_URL` is omitted, the frontend issues relative requests to `/api/*` (configured via reverse proxy like Nginx or Vite dev server proxy).
- In development, `VITE_API_URL=http://localhost:8000/api` allows direct cross-origin API calls.

---

## 2. Authentication Endpoints Overview

| Action | Endpoint Route | HTTP Method | Auth Required | Description |
| :--- | :--- | :---: | :---: | :--- |
| **System Health** | `/api/health` | `GET` | No | Backend health check probe |
| **User Login** | `/api/auth/login` | `POST` | No | Authenticate Citizen, Officer, or Admin |
| **Citizen Registration** | `/api/auth/register` | `POST` | No | Public self-registration (Citizen role only) |
| **Password Reset Request**| `/api/auth/forgot-password` | `POST` | No | Triggers email dispatch with reset token |
| **Current Session** | `/api/auth/me` | `GET` | Yes | Validates active session & returns user profile |
| **User Logout** | `/api/auth/logout` | `POST` | Yes | Destroys server session & clears cookie |

---

## 3. Authentication API Contracts (Request & Response)

### A. Health Probe — `GET /api/health`
- **Method**: `GET`
- **Response (200 OK)**:
  ```json
  { "status": "ok", "timestamp": "2026-11-25T00:00:00Z" }
  ```

---

### B. User Login — `POST /api/auth/login`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "email": "user@civicpulse.org",
    "password": "Password123!"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "user": {
      "id": "usr-cit-01",
      "name": "Sarah Jenkins",
      "email": "citizen@civicpulse.org",
      "role": "citizen",
      "ward": "Ward 4 • Central District",
      "phone": "+91 98765 43210",
      "designation": "Citizen Resident",
      "initials": "SJ",
      "department": null,
      "badgeNumber": null
    }
  }
  ```
- **Response (401 Unauthorized / 403 Forbidden)**:
  ```json
  { "message": "Invalid email or password." }
  ```

---

### C. Citizen Registration — `POST /api/auth/register`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Security Rule**: **Only `citizen` accounts can be registered through this public endpoint.** If a payload attempts to submit `role: "admin"` or `role: "officer"`, the backend must reject it or force it to `"citizen"`.
- **Request Body**:
  ```json
  {
    "name": "Rajesh Kumar",
    "email": "rajesh@example.com",
    "phone": "+91 98765 43210",
    "password": "SecurePassword123!",
    "role": "citizen"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "user": {
      "id": "usr-cit-9082",
      "name": "Rajesh Kumar",
      "email": "rajesh@example.com",
      "role": "citizen",
      "phone": "+91 98765 43210",
      "ward": "Ward 4 • Central District",
      "designation": "Citizen Resident",
      "initials": "RK"
    }
  }
  ```
- **Response (409 Conflict)**:
  ```json
  { "message": "An account with this email address already exists." }
  ```

---

### D. Password Reset — `POST /api/auth/forgot-password`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  { "email": "resident@civicpulse.org" }
  ```
- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "If the account exists, password reset instructions have been sent to your email."
  }
  ```

---

### E. Session Restoration — `GET /api/auth/me`
- **Method**: `GET`
- **Credentials**: Transmitted automatically via cookie or Bearer header
- **Response (200 OK)**:
  ```json
  {
    "user": {
      "id": "usr-adm-01",
      "name": "Dr. Maya Chen",
      "email": "admin@civicpulse.org",
      "role": "admin",
      "designation": "Chief Municipal Administrator",
      "department": "Executive Governance & Coordination",
      "initials": "MC"
    }
  }
  ```
- **Response (401 Unauthorized)**:
  ```json
  { "user": null, "message": "Session expired or invalid." }
  ```

---

### F. User Logout — `POST /api/auth/logout`
- **Method**: `POST`
- **Response (200 OK)**:
  ```json
  { "success": true, "message": "Logged out successfully." }
  ```
- **Header**: Should include `Set-Cookie: session=; Max-Age=0; Path=/; HttpOnly; SameSite=Lax` to clear the session cookie.

---

## 4. Session & Token Transport: HttpOnly Cookies vs Bearer Tokens

### Current Frontend Expectation: **HttpOnly Cookies**
- Frontend calls use `fetch(url, { credentials: "include" })`.
- This architecture protects users against cross-site scripting (XSS) credential theft because JavaScript cannot read HttpOnly cookies.

### Alternative Option: Bearer Tokens
If Member 2 prefers stateless JWT tokens over cookies:
1. Backend returns `{ "token": "ey...", "user": { ... } }` from `/api/auth/login`.
2. Please notify Frontend to store the token in `AuthContext` and inject `Authorization: Bearer <token>` on all requests.

---

## 5. Required Role Values & Permissions Matrix

The frontend route guards and RBAC checks require exact matches for the following three lowercase string values:

| Role String | Target Dashboard | Permitted Routes | Prohibited Routes |
| :---: | :--- | :--- | :--- |
| **`citizen`** | `/citizen` | `/citizen`, `/complaints`, `/ripple-explorer`, `/analytics`, `/departments`, `/settings` | `/officer`, `/admin` *(Redirects to `/citizen`)* |
| **`officer`** | `/officer` | `/officer`, `/citizen`, `/complaints`, `/ripple-explorer`, `/analytics`, `/departments`, `/settings` | `/admin` *(Redirects to `/officer`)* |
| **`admin`** | `/admin` | **All routes** (`/admin`, `/officer`, `/citizen`, etc.) | None |

> [!WARNING]
> Please do NOT return role values like `"ROLE_ADMIN"`, `"Admin"`, `"OFFICER"`, or numeric integers (`1, 2, 3`) unless an adapter is explicitly agreed upon, as the frontend route guards directly test `user.role === "citizen" | "officer" | "admin"`.

---

## 6. Password Reset Flow Expectations

- **Step 1 (Implemented in UI)**: The user visits `/forgot-password` and enters their email. The frontend calls `POST /api/auth/forgot-password`.
- **Step 2 (Backend Responsibilities)**:
  - Generate a secure, time-limited password reset token.
  - Send an email with a reset link: `https://app.civicpulse.org/reset-password?token=<TOKEN>`.
- **Step 3 (Action Required from Member 2)**:
  - If Member 2 provides an API endpoint `POST /api/auth/reset-password` with `{ token, newPassword }`, notify Frontend to build the matching `/reset-password` UI page.

---

## 7. Complaint Lifecycle & Workflow Endpoints

These endpoints power the Citizen, Officer, and Admin core workflows defined in `src/data/citizenData.js`:

### A. List Complaints — `GET /api/complaints`
- **Method**: `GET`
- **Supported Query Parameters**:
  - `?category=Roads`
  - `?status=In%20Progress`
  - `?ward=Ward%204%20•%20Central%20District`
  - `?search=pothole`
- **Response**: Array of complaint objects matching the Canonical Schema (see Section 8).

---

### B. Submit Complaint (Citizen) — `POST /api/complaints`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "title": "Deep asphalt pothole outside Community Library",
    "category": "Roads",
    "description": "Approximately 2 feet wide and 4 inches deep...",
    "ward": "Ward 4 • Central District",
    "locationAddress": "Oak Street & 4th Avenue",
    "photoUrl": "https://storage.civicpulse.org/complaints/photo-9041.jpg"
  }
  ```
- **Backend Responsibilities**:
  - Assign a unique ID: e.g. `CP-CIT-2026-XXXX`.
  - Default `status`: `"Submitted"`.
  - Infer initial department based on category.
  - Initialize empty `officerNotes: []`, `timeline: [initialStep]`, `resolutionEvidence: null`.

---

### C. Update Complaint & Investigation (Officer) — `PATCH /api/complaints/:id`
- **Method**: `PATCH`
- **Request Body**:
  ```json
  {
    "status": "In Progress",
    "priority": "High",
    "fieldInspectionRequired": true,
    "officerNote": {
      "officer": "Officer Elena Ramos",
      "note": "Excavation crew scheduled for tomorrow 8am."
    },
    "resolutionEvidence": {
      "verified": true,
      "verifiedBy": "Officer Elena Ramos",
      "date": "Nov 24, 2026 • 04:30 PM",
      "evidenceNotes": "Sub-base stabilized and asphalt patch sealed.",
      "evidencePhoto": "https://storage.civicpulse.org/evidence/evidence-9041.jpg"
    }
  }
  ```

---

### D. Link AI Ripple Incident (Officer / Admin) — `PUT /api/complaints/:id/ai-relationship`
- **Method**: `PUT`
- **Request Body**:
  ```json
  {
    "relatedId": "CP-2026-4891",
    "verificationStatus": "verified", // "verified" | "dismissed"
    "notes": "Acoustic sensor confirms water pipe rupture under road."
  }
  ```

---

### E. Department Reassignment (Admin Only) — `POST /api/complaints/:id/reassign`
- **Method**: `POST`
- **Authorization**: Role must be `admin`.
- **Request Body**:
  ```json
  {
    "newDepartment": "Department of Water Supply & Drainage",
    "newOfficer": "Inspector Marcus Vance",
    "reason": "Root cause is water main breach undermining sub-base.",
    "adminName": "Dr. Maya Chen"
  }
  ```

---

### F. Resolution Certification (Admin Only) — `POST /api/complaints/:id/certify`
- **Method**: `POST`
- **Authorization**: Role must be `admin`.
- **Critical Guardrail**: **Backend MUST enforce that resolution certification fails (400 Bad Request) if `resolutionEvidence` is null or lacks an evidence photo/notes.**
- **Request Body**:
  ```json
  {
    "certified": true, // true to approve closure; false to reject & return for re-inspection
    "adminNotes": "Physical inspection evidence verified. Closure approved.",
    "adminName": "Dr. Maya Chen"
  }
  ```

---

### G. Municipal Audit Trail — `GET /api/audit-logs`
- **Method**: `GET`
- **Authorization**: Officer or Admin.
- **Response**: Array of chronological audit log objects:
  ```json
  [
    {
      "id": "AUD-1732470123456",
      "timestamp": "Nov 24, 2026 • 04:30 PM",
      "officer": "Dr. Maya Chen",
      "action": "Resolution Certified",
      "complaintId": "CP-CIT-2026-9041",
      "details": "Certified resolution based on verified evidence photo."
    }
  ]
  ```

---

## 8. Canonical Complaint Data Schema

For full compatibility with the existing UI components and tables, complaints returned by `GET /api/complaints` should adhere to this JSON structure:

```json
{
  "id": "CP-CIT-2026-9041",
  "title": "Deep asphalt pothole and exposed aggregate at Oak St intersection",
  "category": "Roads",
  "status": "In Progress",
  "ward": "Ward 4 • Central District",
  "locationAddress": "Oak Street & 4th Avenue, outside Community Library",
  "submittedDate": "Nov 21, 2026",
  "assignedDepartment": "Department of Roads & Structural Maintenance",
  "priority": "High",
  "fieldInspectionRequired": true,
  "description": "A large pothole approximately 2 feet wide...",
  "photoUrl": "https://storage.civicpulse.org/uploads/pothole.jpg",
  "resolutionEvidence": {
    "verified": true,
    "verifiedBy": "Officer Elena Ramos",
    "date": "Nov 23, 2026 • 02:15 PM",
    "evidenceNotes": "Repaired and compacted with vibrating roller.",
    "evidencePhoto": "https://storage.civicpulse.org/evidence/repaired.jpg",
    "adminCertified": true,
    "certifiedBy": "Dr. Maya Chen",
    "certifiedDate": "Nov 24, 2026 • 11:00 AM"
  },
  "officerNotes": [
    {
      "date": "Nov 22, 2026 • 07:50 AM",
      "officer": "Officer Elena Ramos",
      "note": "Initial triage completed. Field crew Unit 07 assigned."
    }
  ],
  "timeline": [
    {
      "step": "Submitted",
      "date": "Nov 21, 2026 • 09:14 AM",
      "notes": "Grievance received via Citizen Web Portal."
    },
    {
      "step": "In Progress",
      "date": "Nov 22, 2026 • 08:00 AM",
      "notes": "Road Repair Crew Unit 07 scheduled for asphalt hot-mix patching."
    }
  ],
  "aiRelatedComplaints": []
}
```

---

## 9. Photographic Upload & Evidence Storage API

The frontend currently uses base64 data URIs for client-side local demonstrations. For real backend production:

### Recommended Endpoint: `POST /api/upload`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`
- **Request Form Field**: `file` (Image: JPEG, PNG, WebP; Max size: 10 MB)
- **Response (200 OK)**:
  ```json
  {
    "url": "https://storage.civicpulse.org/complaints/CP-CIT-2026-9041-photo.jpg",
    "filename": "photo.jpg",
    "size": 1048576,
    "mimeType": "image/jpeg"
  }
  ```

---

## 10. Server-Side Authorization (RBAC) Requirements

> [!CAUTION]
> The frontend route guards only prevent unauthorized navigation in the browser. **The backend must enforce strict server-side authorization on every API call.**

| Operation | Endpoint | Citizen | Officer | Admin |
| :--- | :--- | :---: | :---: | :---: |
| Submit New Complaint | `POST /api/complaints` | ✅ Yes | ✅ Yes | ✅ Yes |
| View All Complaints | `GET /api/complaints` | ✅ Yes | ✅ Yes | ✅ Yes |
| Update Status / Add Notes | `PATCH /api/complaints/:id` | ❌ No | ✅ Yes | ✅ Yes |
| Verify AI Ripple Link | `PUT /api/complaints/:id/ai-relationship` | ❌ No | ✅ Yes | ✅ Yes |
| Reassign Department | `POST /api/complaints/:id/reassign` | ❌ No | ❌ No | ✅ Yes |
| Certify Resolution Closure | `POST /api/complaints/:id/certify` | ❌ No | ❌ No | ✅ Yes |
| View Audit Logs | `GET /api/audit-logs` | ❌ No | ✅ Yes | ✅ Yes |

---

## 11. CORS & Browser Security Configuration

Because the frontend runs on a separate port or domain during development, the backend must support Cross-Origin Resource Sharing (CORS):

### Required CORS Headers
```http
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Credentials: true
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With
```
- **Origin**: Must match frontend domain. When `Access-Control-Allow-Credentials: true` is set, `Access-Control-Allow-Origin` **cannot be `*`** (wildcard). It must explicitly reflect `http://localhost:5173` (or production host).
- **Preflight**: HTTP `OPTIONS` requests must return `204 No Content` or `200 OK` with the headers above.

---

## 12. Checklist of Undocumented Frontend Assumptions to Confirm with Member 2

Please review and confirm each item below with the Frontend team:

- [ ] **Base API URL**: Is the API hosted at `/api` or another prefix (e.g. `/v1`)?
- [ ] **Session Transport**: Are you using `HttpOnly` cookies, or should the frontend store a Bearer JWT token?
- [ ] **Role Values**: Does the backend return `"citizen"`, `"officer"`, `"admin"`, or a different format (e.g. `"ROLE_CITIZEN"`)?
- [ ] **Password Reset Page**: Should frontend build a `/reset-password?token=XYZ` page, or is reset handled outside the web client?
- [ ] **Photo Storage**: Does backend provide a direct `POST /api/upload` endpoint or pre-signed cloud storage URLs?
- [ ] **Resolution Evidence Guardrail**: Can the backend confirm that closing a complaint without physical evidence photo/notes returns `400 Bad Request`?
- [ ] **CORS Settings**: Is `http://localhost:5173` with credentials allowed on your local dev server?

---
*Generated by CivicPulse AI Frontend Architecture Team*
