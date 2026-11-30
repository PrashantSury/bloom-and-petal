# T401 Security headers, rate limiting, monitoring

**Files you may touch:** next.config.mjs, middleware.ts (headers section only), lib/server/ratelimit.ts, sentry.*.config.ts, app/instrumentation, docs/RUNBOOK.md

## Goal
Production hardening at the edge.
## Acceptance
- CSP (allow Stripe, Unsplash/own image host, Sentry), HSTS, X-Frame-Options/frame-ancestors, Referrer-Policy, Permissions-Policy, X-Content-Type-Options.
- Global rate limiting (Upstash Redis or equivalent) on all /api routes with stricter limits on auth/contact/newsletter/checkout.
- Sentry for client+server with source maps; structured logging without PII.
- Verify the CSP does not break the site using the Playwright smoke test.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
