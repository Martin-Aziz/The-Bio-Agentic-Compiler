# ADR-002: Persistence Boundary

## Status

Accepted

## Context

The requested stack includes PostgreSQL and Redis, but the first deliverable must run without manual service setup.

## Decision

Ship repository interfaces and in-memory adapters for the MVP while including Docker and Prisma schema files for the production persistence path.

## Consequences

The MVP is immediately testable. Production readiness requires replacing the adapters with Prisma-backed implementations.
