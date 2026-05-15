# NUCLEUS-OS

NUCLEUS-OS is a bio-agentic compiler for autonomous DBTL campaigns. The MVP turns a natural-language enzyme optimization hypothesis into variant designs, a deterministic protocol, a biosafety audit gate, hardware dispatch, and analyzed result ingestion.

## Technical Architecture

The codebase follows a small clean-architecture monorepo:

- `common`: ubiquitous language, TypeScript domain types, and Zod boundary schemas.
- `backend`: Express 4 API with thin routes, application services, repositories, middleware, and domain state checks.
- `frontend`: Vite React campaign workspace with progressive autonomy controls and campaign timeline.
- `docs`: decisions, ADRs, API docs, prompt notes, and technical debt.

```mermaid
flowchart LR
  UI["React Campaign Workspace"] --> API["Express API"]
  API --> Services["Campaign/Auth/Audit Services"]
  Services --> Repo["Repository Interfaces"]
  Services --> Safety["Biosafety Gate"]
  Services --> Hardware["SiLA2 Dispatch Adapter"]
```

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. The development seed user is:

- Email: `scientist@nucleus.local`
- Password: `NucleusPass123`

## Tests

```bash
npm run typecheck
npm run test:unit
npm run test:integration
npm run test:e2e
npm test
```

## Key Features

- Hypothesis intake with Zod validation and progressive autonomy level.
- Deterministic variant and protocol compiler for a runnable DBTL vertical slice.
- Biosafety screening with SHA-256 sequence provenance before dispatch.
- Hardware dispatch adapter that returns SiLA2-style receipts.
- Results ingestion and audit log capture.
- Bonus features: KPI rail, audit events, health and metrics endpoints.

## Current Scope

This MVP uses in-memory repositories so it runs immediately. `docker-compose.yml`, `prisma/schema.prisma`, and the repository interfaces define the persistence boundary for swapping in PostgreSQL/Redis without changing route or service contracts.
