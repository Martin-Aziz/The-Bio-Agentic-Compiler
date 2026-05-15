# Implementation Decisions & Assumptions

## Assumptions Made

1. No existing codebase was present, so a TypeScript monorepo was scaffolded around the requested `/backend`, `/frontend`, `/common`, and `/docs` boundaries.
2. The MVP must be runnable on a laptop today, so PostgreSQL and Redis are present in Docker while the application uses repository interfaces with in-memory adapters until the first persistence migration is wired.
3. Hardware integrations are represented by a deterministic SiLA2-style dispatch adapter. If a real device SDK is supplied, replace `HardwareDispatcher` behind the existing service contract.
4. LLM hypothesis generation is simulated by a deterministic compiler to keep tests stable and avoid hardcoded vendor secrets. A real LLM adapter can replace `ProtocolCompiler`.

## Technology Choices

| Decision | Alternatives | Rationale | Migration Path |
|---|---|---|---|
| Express 4 | Fastify, NestJS | Matches requested stack and keeps route layer thin | Routes already delegate to services |
| Vite React | Next.js | Faster local scaffold for an empty workspace MVP | Components are framework-portable |
| In-memory repositories | Prisma immediately | Keeps vertical slice executable without database setup | Implement repository interfaces with Prisma |
| JWT auth | Server sessions | Matches stateless auth requirement | Add refresh rotation repository |

## Known Technical Debt

1. High: in-memory persistence is not production storage. Implement Prisma repositories before real customer data.
2. Medium: mutation testing is represented by state-machine negative tests; add Stryker once CI time budget is known.
3. Medium: real BLAST/deny-list synchronization is not wired; current biosafety gate is a deterministic denied-motif barrier.
