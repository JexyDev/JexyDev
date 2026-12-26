# BERSEKA — Technical Architecture & Engineering Case Study
### Team-Built Smart Waste Sorting & KKN Field Governance Platform

> **Live Site:** [berseka.id](https://berseka.id)  
> **Repository:** Private team repository (`Pilah-Sampah-Cerdas`) — source code is not public  
> **Role:** Full-Stack Developer Intern (PKL) — **Jeremy Darrell Andreas (`JexyDev`)**  
> **Context:** 6-month vocational internship (21 July – 4 December 2026) at **PT. Makerindo Prima Solusi** (Bandung), in collaboration with **UNIKOM**  
> **Profile & Contact:** [linkedin.com/in/jereexy](https://www.linkedin.com/in/jereexy/) · [JerPorto v2](https://personal-website-portofolio-two.vercel.app)

---

## 1. Executive Summary

**BERSEKA (Bersih, Sehat, Kampung Asri)** is a team-built web platform designed to support municipal waste-sorting records and university KKN Tematik field operations across RW communities in Coblong District, Bandung, West Java.

During my internship from July to December 2026, I collaborated with teammates across frontend views, backend APIs, Prisma database modeling, bug fixes, and technical documentation. Rather than mixing team totals with personal output, all numbers below clearly separate verified repository totals from my individual commits on the inspected `HEAD` branch (`fix/passing-grade-nilai-akhir`).

---

## 2. Verified Repository Metrics (`HEAD`: `fix/passing-grade-nilai-akhir`)

Every metric below is verified directly against the local repository snapshot (`Pilah-Sampah-Cerdas`):

| Metric | Verified Value | Verification Method |
| :--- | :--- | :--- |
| **Team non-merge commits (`HEAD`)** | **2,437 commits** | `git rev-list --no-merges --count HEAD` |
| **Jeremy's non-merge commits (`HEAD`)** | **1,374 commits** (`56.4%` of `HEAD` non-merge commits) | `git shortlog -sn --no-merges HEAD` (`JexyDev`: 973, `Jeremy Darrell`: 398, `Jeremy G#`: 3) |
| **Monthly timeline (Jeremy, 2026)** | Jul `279` · Aug `417` · Sep `484` · Oct `193` · Dec `1` | `git log --no-merges --date=format:"%Y-%m" HEAD` |
| **Prisma data models** | **83 models** | `grep -c "^model " apps/api/prisma/schema.prisma` |
| **Route files (`apps/api/src/routes/`)** | **54 route files** | `ls apps/api/src/routes/*.ts` |
| **Express route definitions** | **662 definitions** | `grep -rnE "^\s*(router|app)\.(get|post|put|patch|delete)\(" apps/api/src/routes/` |
| **API test files** | **76 test files** | `find apps/api -name "*.test.ts" -o -name "*.spec.ts"` |

*Note: Earlier drafts cited total cross-branch commit counts (3,100–4,119) and endpoint counts (659 vs 727) from different points in development. Those figures are replaced here with reproducible commands run against the inspected `HEAD` branch.*

---

## 3. High-Level System Architecture

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        CLIENT PRESENTATION TIER                        │
│        React + TypeScript + Vite │ Role-based Dashboards │ GIS         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS / JWT
┌───────────────────────────────────▼────────────────────────────────────┐
│                        GATEWAY & MIDDLEWARE TIER                       │
│     Rate Limiting │ RBAC Permission Matrix │ Data-Scope Guards         │
│         Audit Logging │ Upload Validation & Request Guardrails         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Express.js (Node.js)
┌───────────────────────────────────▼────────────────────────────────────┐
│                         CORE APPLICATION LAYER                         │
│        54 Route Modules (662 Route Definitions) │ Service Layer        │
└─────────────┬─────────────────────┬──────────────────────┬─────────────┘
              │                     │                      │
┌─────────────▼──────────┐ ┌────────▼──────────┐ ┌─────────▼─────────────┐
│  DATA PERSISTENCE TIER │ │ ASYNC WORKER TIER │ │ EXTERNAL INTEGRATIONS │
│  PostgreSQL (Docker)   │ │ BullMQ + Redis    │ │ PDF / QR Verification │
│  Prisma ORM (83 Models)│ │ Background Jobs   │ │ Push / Telemetry APIs │
└────────────────────────┘ └───────────────────┘ └───────────────────────┘
```

*(See also [./assets/berseka-architecture.png](./assets/berseka-architecture.png).)*

---

## 4. Key Domain Areas

The 83 Prisma models organize the application across these core workflows:

1. **Identity, Auth & Dynamic RBAC:** JWT authentication, refresh rotation, and granular permission switches across administrative and field roles.
2. **Spatial Hierarchy:** Administrative boundary modeling from province down to `Kelurahan → RW → RT`.
3. **Waste Sorting & Field Tracking:** Bin provisioning, QR labeling, weigh-in deposits, and operational logs.
4. **KKN Fieldwork Lifecycle:** Period scheduling, student assignment, location-tagged attendance logs, and electronic logbooks.
5. **Grading & Certification:** Rubric scoring, passing-grade calculations, and QR-verifiable PDF e-certificates.
6. **Incentive Ledger & Bank Sampah:** Transactional point tracking and accounting records.
7. **Surveys, Facilities & Compliance:** Baseline/endline surveys, waste facility records, and audit trails.

---

## 5. Technical Challenges & Engineering Lessons

### 1. Administrative Boundary Scoping (Preventing Cross-Scope Access)
- **Problem:** District, subdistrict, RW, and student accounts call overlapping API endpoints, so queries must be restricted to the caller's assigned boundary.
- **Approach:** Applied middleware scoping guards that inject boundary predicates into Prisma queries rather than relying on client-supplied filters.

### 2. Geolocation-Checked Field Attendance
- **Problem:** Field attendance needed checks beyond simply trusting coordinates submitted by the client.
- **Approach:** Used server-side Haversine distance verification against assigned coordinates combined with basic timestamp and velocity checks to flag anomalous submissions.

### 3. Background PDF & QR Certificate Generation
- **Problem:** Rendering multi-page PDF certificates synchronously risked blocking API requests under load.
- **Approach:** Offloaded certificate generation to **BullMQ + Redis** background workers while exposing a verification route keyed by certificate ID.

### 4. Bulk Excel Ingestion with Validation
- **Problem:** Field demographic spreadsheets often arrived with inconsistent headers and malformed rows.
- **Approach:** Validated rows with **Zod** schemas and wrapped writes in atomic `prisma.$transaction` calls to avoid leaving partial/orphaned records behind.

### 5. Real-Device Debugging & Documentation
- **Problem:** Desktop checks missed mobile browser quirks (such as logbook layout behavior on iPhone Safari), and rotating team members needed fast onboarding.
- **Approach:** Kept PRD, SRS, SDD, ERD, and staging QC checklists alongside the codebase, and tested critical flows directly on mobile browsers before handover.

---

## 6. Attribution & Limitations

- **Teamwork:** BERSEKA was built by a team at PT. Makerindo Prima Solusi in collaboration with UNIKOM. My verified contribution accounts for 1,374 of the 2,437 non-merge commits on `HEAD` alongside teammates who also contributed features, reviews, infrastructure, and operations.
- **Private codebase:** Because the source repository is private, code snippets and internal credentials are intentionally excluded from this public summary.
- **Live availability:** Production uptime and operational usage depend on the hosting organization's maintenance post-internship.
- **What I would improve next:** Tighten automated end-to-end coverage on critical mobile Safari workflows and keep API contract docs automatically generated from route schemas so counts never drift.

---

© 2026 Jeremy Darrell Andreas (`JexyDev`) · SMK Wikrama Bogor (PPLG 2024–2027)
