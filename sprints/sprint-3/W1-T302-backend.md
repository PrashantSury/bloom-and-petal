# T302 Transactional email, contact, newsletter

**Files you may touch:** lib/server/email/, app/api/contact/, app/api/newsletter/, docs/api/engagement.md, tests

## Goal
Make the fake forms real.
## Acceptance
- Mailer interface with Resend implementation + console fallback. Templates: order confirmation, shipped/out for delivery, password reset, contact acknowledgement.
- POST /api/contact (store + notify owner) and POST /api/newsletter (double opt-in, unsubscribe link). Zod validation, honeypot field, rate limit.
- Order status update function that emails the customer (admin UI comes in T303).

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
