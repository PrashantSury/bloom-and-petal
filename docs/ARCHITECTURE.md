# Target architecture

```
Browser ──> Next.js 14 (App Router)
              ├─ Server Components: catalog pages read Postgres via Prisma
              ├─ Route handlers /api/*: validated (Zod), rate-limited
              ├─ Auth.js sessions (httpOnly cookies)
              └─ Webhooks: /api/webhooks/stripe (signature + idempotency)
Postgres (Prisma)   Stripe   Resend   Sentry   Redis (rate limit)
```

## Rules of the data model
- Money in integer cents, weight in integer grams (no floats for money or stock).
- Orders snapshot name, unit price and address at purchase time.
- Stock is decremented in the same transaction that creates the order; unpaid orders release stock after a timeout.
- Guest orders are accessed with a signed token, users by session ownership.

## Folder layout (target)
```
app/            pages, route handlers (app/api/**), admin (app/admin/**)
components/     shared UI
lib/server/     server-only services (db, auth, orders, payments, email, ratelimit)
lib/            shared pure utils and types
prisma/         schema.prisma, migrations, seed.ts
tests/ e2e/     Vitest unit/integration, Playwright
docs/           PLAN, ARCHITECTURE, api/*.md, RUNBOOK
sprints/        task files for the agents
```
