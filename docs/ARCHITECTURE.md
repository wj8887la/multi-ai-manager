# Architecture Decisions

## Phase 1 boundaries
- iOS client: SwiftUI, API client will be added with auth in a later iteration.
- Admin: Next.js standalone output.
- API: NestJS modular monolith initially; split services only when scale justifies it.
- Data: PostgreSQL as source of truth; Redis for queues, cache, rate coordination.
- Hosting: Cloudflare DNS/WAF/TLS in front; independent server runs API, admin, and queue workers.
- Provider integrations: adapter interface introduced in Phase 3, each provider implementation separately tested.

## Security decisions
- Secrets remain server-side and encrypted at rest in later credential-management phase.
- Access tokens are short-lived; refresh tokens rotate and are stored hashed.
- Every account and task operation is tenant-scoped.
- Admin actions require role checks and audit records.
- Provider-specific OAuth is implemented only when officially supported and permitted.
