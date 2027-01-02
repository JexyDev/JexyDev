<p align="center">
  <img src="./assets/hero-command-center.svg" alt="Jeremy Darrell Andreas — JexyDev Command Center" width="100%"/>
</p>

<p align="center">
  <a href="https://personal-website-portofolio-two.vercel.app"><img src="https://img.shields.io/badge/Portfolio-JerPorto%20v2-5E6AD2?style=for-the-badge&labelColor=0B1120" alt="Portfolio JerPorto v2"/></a>
  <a href="https://jexydev.github.io/jexydev-3d-studio/"><img src="https://img.shields.io/badge/3D%20Studio-Live%20WebGL-38BDF8?style=for-the-badge&logo=three.js&logoColor=white&labelColor=0B1120" alt="Live 3D Studio"/></a>
  <a href="https://www.linkedin.com/in/jereexy/"><img src="https://img.shields.io/badge/LinkedIn-jereexy-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0B1120" alt="LinkedIn"/></a>
  <a href="mailto:jeremyddarell@gmail.com"><img src="https://img.shields.io/badge/Status-Open%20to%20Junior%20%2F%20Intern%20Roles-10B981?style=for-the-badge&labelColor=0B1120" alt="Open to Opportunities"/></a>
</p>

---

## Profile

I am **Jeremy Darrell Andreas** (`JexyDev`), a Grade 12 Software and Game Development (PPLG) student at **SMK Wikrama Bogor** (2024–2027), focused on backend and full-stack web development.

From **July to December 2026**, I completed a 6-month vocational internship (PKL) as a **Full-Stack Developer Intern** at **PT. Makerindo Prima Solusi** (Bandung), contributing to two team-built software platforms: **BERSEKA** (in collaboration with UNIKOM) and **Bitanic**.

I prioritize clear data modeling, honest attribution between personal and team output, automated testing, and practical CI/CD guardrails over inflated titles.

---

## Key Projects & Contributions

### 1. BERSEKA — Smart Waste & KKN Field Governance Platform *(Team Project, Internship)*
> **Context:** Web platform used for waste-sorting records and KKN field activity monitoring across RW communities in Coblong District, Bandung, West Java. *(Source repository is private.)*

- **Verified contribution (`HEAD` of `fix/passing-grade-nilai-akhir`):** **1,374 non-merge commits** out of **2,437 team non-merge commits** (`279` Jul, `417` Aug, `484` Sep, `193` Oct, `1` Dec 2026).
- **Schema & API scale:** **83 Prisma models** on PostgreSQL, **662 route definitions** across **54 route files**, and **76 API test files**.
- **Work delivered:** React/TypeScript views, Express/Prisma API workflows, role-based access scoping, location-validated attendance checks, chunked XLSX imports with transactional rollbacks, async PDF/QR e-certificate generation, mobile Safari fixes, and technical documentation (PRD, SRS, SDD, ERD).
- **Stack:** `TypeScript` · `Node.js` · `Express` · `React` · `Prisma` · `PostgreSQL` · `Redis` · `BullMQ` · `Docker`
- **Docs:** [Case Study (BERSEKA_CASE_STUDY.md)](./BERSEKA_CASE_STUDY.md) · [Architecture Diagram](./assets/berseka-architecture.png) · [Live site (berseka.id)](https://berseka.id)

---

### 2. Bitanic — Vocational Smart-Agriculture Platform *(Team Project, Internship)*
> **Context:** Collaborative Laravel 12 platform supporting vocational agricultural education and lab soil-sensor workflows. *(Source repository is private for team/school maintenance.)*

- **Verified contribution (`HEAD` of `development`):** **35 non-merge commits** out of **458 team non-merge commits** (core foundation by the Bitanic team, focused on CI/CD, repository hygiene, and targeted backend updates during Nov–Dec 2026).
- **Schema scale:** **41 Eloquent models** and **49 migrations** on PostgreSQL.
- **Work delivered:** 3-tier Git flow (`main`, `staging`, `development`), core-branch protection hooks, CODEOWNERS & PR templates, GitHub Actions CI running PHP `8.4` + Laravel Pint + **SQLite and PostgreSQL 17** test jobs with Vite asset builds, SSH deploy with `StrictHostKeyChecking=yes` pinned host keys and CI-gated commit SHA checkout, student NIS login with mandatory initial password change, and RS485 debugger terminology cleanup.
- **Stack:** `Laravel 12` · `PHP 8.4` · `PostgreSQL 17` · `SQLite` · `Tailwind CSS v4` · `GitHub Actions` · `PHPUnit`

---

### 3. JerPorto v2 — Personal Engineering Portfolio *(Public)*
> **Context:** Typed single-source-of-truth React portfolio showcasing verified internship outcomes, projects, and certificates.

- **Engineering details:** React 18, TypeScript strict mode, Vite 6, React Router 7, Tailwind CSS v4, Motion, Zod contact-form validation, defensive HTTP headers in `vercel.json`, command palette, and automated Node.js native tests verifying links, unique IDs, validation, and local asset integrity.
- **Links:** [Live Portfolio](https://personal-website-portofolio-two.vercel.app) · [Public Repo](https://github.com/JexyDev/Personal-Website-Portofolio)

---

### 4. Bogor Tolo — Hyperlocal SME Marketplace Prototype *(Public)*
- Cross-platform mobile app built with **Flutter**, **Dart**, and **Riverpod**, connected to a decoupled **Laravel REST API** and **MySQL** backend.
- **Links:** [Mobile App](https://github.com/JexyDev/tolo_app) · [REST API](https://github.com/JexyDev/tolo-api)

---

### 5. JexyDev 3D Studio — Interactive WebGL Showcase *(Public)*
- Browser-based 3D experiment built with **React 18**, **TypeScript**, **Three.js**, **React Three Fiber**, and **Vite**, deployed on GitHub Pages.
- **Links:** [Live Demo](https://jexydev.github.io/jexydev-3d-studio/) · [Public Repo](https://github.com/JexyDev/jexydev-3d-studio)

---

### 6. AgentGate — MCP Security Gateway & Observability Control Plane *(Public)*
> **Context:** Multi-tenant security gateway and observability control plane for Model Context Protocol (MCP) tool invocations (`MIT`, `v1.4.0`).

- **Architecture & features:** 5-stage interception pipeline (tenant/quarantine/paused-server check, token-bucket RPM limiter, DLP secret/PII redaction incl. Indonesian NIK & Shannon-entropy secret detection, declarative priority policy engine with prototype-traversal guards & per-tenant caching, and execution gating), HITL approval state machine with persistent `Idempotency-Key` replay, AES-256-GCM Secret Vault with versioned rotation & HTTP proxy Bearer injection, HMAC-signed webhook DLQ replay with hardened SSRF defenses (`v1.1.1`), SHA-256 audit hash-chain verifier, fail-closed 5-role RBAC, SEP-1865 MCP App UI resource, and full CRUD React 19 control plane (10 views, `v1.4.0` modular SRP refactor).
- **Persistence & infra:** Built-in `node:sqlite` (WAL + FK) for zero-setup runs alongside PostgreSQL 16 + `FORCE ROW LEVEL SECURITY` migrations (`004_idempotency_keys.sql`) and transaction helper, non-root Docker image, and GitHub Actions CI (`typecheck`, `lint`, `format:check`, `27/27` tests across `11` suites, `vite build`, `npm audit`).
- **Stack:** `TypeScript` · `Node.js 22` · `React 19` · `Vite 6` · `Tailwind CSS v4` · `Zod 4` · `PostgreSQL 16` · `SQLite` · `Docker` · `GitHub Actions`
- **Links:** [Public Repo](https://github.com/JexyDev/agentgate) · [Architecture (SAD)](https://github.com/JexyDev/agentgate/blob/main/docs/SAD.md) · [Threat Model](https://github.com/JexyDev/agentgate/blob/main/docs/THREAT_MODEL.md)

---

### 7. SkillGuard — Pre-Install AI Agent Skill & MCP Config Scanner *(Public)*
> **Context:** Zero-dependency static security & supply-chain scanner complementing AgentGate (`MIT`, `v1.1.0` — *pre-install* audit + *runtime* policy gateway).

- **Architecture & features:** **35 detection rules across 8 threat categories** (prompt injection with negation/HTTP-route guards, Trojan Source / zero-width Unicode stealth, dangerous shell execution, hardcoded & high-entropy secrets, data exfiltration sinks, MCP config supply-chain flaws, GitHub Actions CI/CD supply-chain risks, and `SKILL.md` hygiene), inline suppression (`skillguard-ignore`), symlink-safe traversal, **SARIF 2.1.0** / JSON / Markdown / text reporters, and reusable composite GitHub Action (`action.yml`).
- **Verification:** Strict TypeScript, zero runtime dependencies, `21/21` automated tests across `7` suites, self-scan `0/100`, AgentGate CI scan green.
- **Stack:** `TypeScript` · `Node.js 22` · `SARIF 2.1.0` · `GitHub Actions`
- **Links:** [Public Repo](https://github.com/JexyDev/skillguard) · [Release v1.1.0](https://github.com/JexyDev/skillguard/releases/tag/v1.1.0)

---

## Technical Focus

- **Backend & APIs:** Laravel 12 (PHP 8.2–8.4), Node.js, Express, TypeScript, REST API design, Zod validation, RBAC scoping
- **Databases & Queues:** PostgreSQL, Prisma ORM, Eloquent ORM, MySQL, Redis, BullMQ, transactional integrity
- **Frontend & Mobile:** React, Vite, Tailwind CSS, Flutter, Dart, Riverpod, Three.js / React Three Fiber
- **Testing & CI/CD:** PHPUnit, Vitest, Node.js test runner, Laravel Pint, GitHub Actions (SQLite + PostgreSQL matrices), Docker, Git workflows, technical documentation (PRD, SRS, SDD, ERD)

---

## Verified Repository Snapshot

<!-- TELEMETRY:START -->
```
+-----------------------------------------------------------------------------+
| JEXYDEV // VERIFIED REPOSITORY SNAPSHOT                                     |
+-----------------------------------------------------------------------------+
| Last Synchronized : 02 Jan 2027, 05:24:06 UTC | 02 Jan 2027, 12:24:06 WIB   |
| BERSEKA (private) : 1,374 / 2,437 non-merge commits (HEAD) | 83 Prisma      |
|                     662 route definitions (54 files) | 76 API test files    |
| Bitanic (private) : 35 / 458 non-merge commits (HEAD) | 41 models, 49 migr. |
| CI Stack          : PHP 8.4 + SQLite & PostgreSQL 17 | Node 22 + Vite       |
+-----------------------------------------------------------------------------+
```
<!-- TELEMETRY:END -->

---

## Contact

Open to **junior developer roles**, **internships**, and **collaborative software projects**.

<p align="center">
  <a href="mailto:jeremyddarell@gmail.com">
    <img src="https://img.shields.io/badge/Email-jeremyddarell%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white&labelColor=0B1120" alt="Email"/>
  </a>
  <a href="https://github.com/JexyDev">
    <img src="https://img.shields.io/badge/GitHub-JexyDev-181717?style=for-the-badge&logo=github&logoColor=white&labelColor=0B1120" alt="GitHub"/>
  </a>
  <a href="https://personal-website-portofolio-two.vercel.app">
    <img src="https://img.shields.io/badge/Portfolio-JerPorto%20v2-5E6AD2?style=for-the-badge&labelColor=0B1120" alt="Portfolio"/>
  </a>
  <a href="https://www.linkedin.com/in/jereexy/">
    <img src="https://img.shields.io/badge/LinkedIn-jereexy-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0B1120" alt="LinkedIn"/>
  </a>
</p>

<p align="center">
  <sub>© 2026 Jeremy Darrell Andreas (JexyDev) · SMK Wikrama Bogor (PPLG 2024–2027)</sub>
</p>
