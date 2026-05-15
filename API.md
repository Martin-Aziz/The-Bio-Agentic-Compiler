# API Documentation

Base path: `/api/v1`

## Authentication

`POST /auth/login`

Request:

```json
{
  "email": "scientist@nucleus.local",
  "password": "NucleusPass123"
}
```

Responses:

- `200`: `{ "accessToken": "...", "refreshToken": "...", "user": { "id": "...", "email": "...", "role": "admin" } }`
- `401`: `{ "error": "Invalid credentials" }`
- `429`: rate limit exceeded

All campaign and audit endpoints require `Authorization: Bearer <accessToken>`.

## Campaigns

`POST /campaigns`

Creates a draft campaign.

`POST /campaigns/:campaignId/compile`

Generates variants and protocol commands.

`POST /campaigns/:campaignId/biosafety/approve`

Screens sequence hashes and moves the campaign to `biosafety_passed` only when no blocked motif is found.

`POST /campaigns/:campaignId/dispatch`

Dispatches the approved protocol to the hardware adapter.

`POST /campaigns/results`

Ingests plate-reader style measurements and completes a dispatched campaign.

## Operations

- `GET /health`: readiness and liveness checks.
- `GET /metrics`: Prometheus text metrics.
- `GET /api/v1/audit`: append-only audit event list.
