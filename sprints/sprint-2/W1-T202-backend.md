# T202 Authentication

**Files you may touch:** lib/server/auth.ts, app/api/auth/, middleware.ts, docs/api/auth.md, tests for these

## Goal
Replace localStorage auth with real sessions.
## Acceptance
- Auth.js credentials provider (or equivalent), argon2/bcrypt hashing, httpOnly+secure+sameSite cookies, signup/login/logout.
- Password reset: token (hashed in DB, 1h expiry, single use) + email via a mailer interface (console transport in dev; real provider wired in Sprint 3).
- Rate limit login/signup/reset (per IP + per email). Generic error messages (no user enumeration).
- Route protection for /account/**; CSRF protection. Document in docs/api/auth.md.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
