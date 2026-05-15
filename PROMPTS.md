# Prompt Engineering Strategy

The build prompt was treated as an autonomous implementation brief, not as runtime application text.

## System Prompt Architecture

- Role: autonomous software architect and MVP implementor.
- Architecture: clean boundaries with `common`, `backend`, `frontend`, and `docs`.
- Reasoning protocol: domain first, then service contracts, then UI, tests, operations, documentation.

## Context Optimization

- The large product brief was compressed into the golden path: hypothesis intake, protocol compilation, biosafety approval, dispatch, result ingestion, and reporting.
- Non-MVP claims such as federated learning and custom ML serving were documented as future integration surfaces rather than built as placeholders.

## Iterative Refinement Log

- Started with an empty repository.
- Built shared schemas first so backend and frontend speak the same ubiquitous language.
- Added tests after the service boundary so negative state transitions and API contracts are executable.
