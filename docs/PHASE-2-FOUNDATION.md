# Phase 2 — Foundation and security baseline

This change establishes the first database migration for identity, role assignments, AI account inventory, encrypted credential storage, sessions, and audit events.

## Scope

- PostgreSQL 16 schema only; no provider is represented as connected until a real credential is validated by the API.
- Supports 10–50 managed accounts through indexed owner/provider and status queries.
- Credential payloads are stored as ciphertext only. The API must encrypt/decrypt them with a server-side key-management strategy; never put encryption keys in this database or iOS app.
- Refresh tokens are stored as hashes, not reusable bearer tokens.
- Role vocabulary is owner/admin/operator/viewer. API authorization must enforce these roles; the schema alone is not an authorization implementation.
- Provider connection methods are data classifications, not a claim that every provider supports official OAuth/session authorization. Each provider must be verified against its documented supported methods before enabling that method.

## Apply

Run against a backed-up PostgreSQL 16 database:

```sh
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f infra/migrations/001_identity_and_accounts.sql
```

The migration is transactional and uses `IF NOT EXISTS` for repeat-safe object creation. Review it against the target database before production use.

## Remaining Phase 2 work

1. Add a migration runner and database integration to the NestJS API.
2. Implement password hashing, login, access/refresh token rotation, logout, and session revocation.
3. Enforce role-based access control and ownership isolation in every account endpoint.
4. Implement envelope encryption for provider credentials using a server-side secret/KMS; redact credentials from logs and API responses.
5. Add provider adapter contracts and real connection tests. Do not mark accounts active from configuration alone.
6. Connect the admin UI and iOS app to authenticated API endpoints.
7. Add integration tests against PostgreSQL and negative authorization tests.

## Safety notes

- Do not use the development Compose password in production.
- Do not expose PostgreSQL or Redis publicly.
- Do not store raw API keys, OAuth tokens, refresh tokens, or session cookies in plaintext.
- Do not enable an OAuth or official-session flow for a provider until the provider's current official support and terms have been verified.
