# ADR-001: Architecture Boundaries

## Status

Accepted

## Context

The project starts from an empty workspace but requires a production-shaped MVP with clear separation between UI, application logic, domain language, and infrastructure.

## Decision

Use `common` for shared schemas and types, `backend` for API/application/domain/infrastructure layers, and `frontend` for React components, hooks, and API client code.

## Consequences

The application can evolve from in-memory adapters to PostgreSQL and Redis without changing API route contracts or frontend data shapes.
