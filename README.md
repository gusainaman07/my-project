# CareFlow — Healthcare Document Verification Platform

A modern, HIPAA-conscious React + TypeScript frontend for AI-powered healthcare document verification.

---

## 🏛️ Team Architecture & Integration Flow

```
[ Member 3: React Frontend ]
            │
            ▼ (REST: POST /documents, GET /documents/{id}/status)
[ Member 2: API Gateway (Spring Boot) ] ───(Stores PDF)───> [ Secure Storage ]
            │
            ▼ (Kafka Event: document.uploaded)
        [ Kafka ]
            │
            ▼ (Consumes event)
[ Member 1: Python AI Service ] ───(OCR & Clinical Entity Extraction)
            │
            ▼ (Kafka Event: document.extracted)
        [ Kafka ]
            │
            ▼ (Consumes event)
[ Member 2: Verification Microservice ] ───(Hospital EMR Cross-Verification)
            │
            ▼ (Updates Document Status)
[ Member 3: React Frontend ] <───(Polls Status every 3s)─── [ API Gateway ]
```

---

## 🔒 Healthcare Data Privacy & Security Rules (HIPAA / PHI)

1. **No Sensitive Medical Data in Browser `localStorage`**:
   - Never store patient records, diagnosis codes, or raw document content in `localStorage` or `sessionStorage`.
   - Only store the authenticated session/auth token (or secure HttpOnly cookies) and fetch protected document details on-demand via authenticated backend APIs.

2. **No Clinical Data in Console Logs**:
   - Avoid `console.log(patientData)`, `console.log(documentText)`, or `console.log(diagnosis)` in production builds.

3. **Standardized Error Format (Member 2 Contract)**:
   All backend microservices return a unified error envelope:
   ```json
   {
     "timestamp": "2026-08-17T20:00:00Z",
     "status": 400,
     "code": "INVALID_DOCUMENT",
     "message": "The uploaded document could not be processed."
   }
   ```

---

## 🗺️ Member 3 PR Roadmap

### 📦 PR #1 — Frontend Foundation (Completed)
- [x] React 19 + TypeScript + Vite project configuration
- [x] Environment configuration (`.env`, `VITE_API_BASE_URL`)
- [x] Centralized Axios client targeting API Gateway
- [x] TanStack Query setup & TypeScript document status contracts (`src/types/document.ts`)
- [x] Architecture boundaries & API contracts (`docs/contracts/`)

### 🔐 PR #2 — Authentication + Document Upload (Completed)
- [x] Login & Registration views with demo autofill
- [x] JWT authentication handling & request interceptor
- [x] Protected route guards (`ProtectedRoute`)
- [x] Upload progress indicators & file validation (PDF, 25MB)
- [x] Document list / claim history dashboard (`/claim-history`)

### ⏱️ PR #3 — Verification Workflow (Completed)
- [x] Document upload drag & drop component
- [x] 5-Stage Verification Timeline (`Uploaded` ➔ `AI Extraction` ➔ `Provider Identified` ➔ `Hospital Verification` ➔ `Final Decision`)
- [x] Real-time TanStack Query polling (`GET /documents/{id}/status` every 3s)
- [x] `VERIFIED` and `INVALID` outcome screens with rejection reason box
- [x] Developer stage simulator for instant UI previews

### ⚡ PR #4 — Real-time Updates, Claims & Profile (Completed)
- [x] Full-screen modern healthcare UI & unified Top Navigation Bar
- [x] Interactive "How to Use" smooth-scroll workflow section
- [x] Dedicated Claim & Verification History with search, filter tabs, and audit modal
- [x] Clinical Practitioner Profile with credential management
- [x] HIPAA & HL7 compliance adherence (no PHI in localStorage)

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Build for production
npm run build
```
