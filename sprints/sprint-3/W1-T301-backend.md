# T301 Stripe payments + webhook

**Files you may touch:** lib/server/payments.ts, app/api/checkout/, app/api/webhooks/stripe/, docs/api/payments.md, tests

## Goal
Real, safe payments. (If you will sell in India, tell the orchestrator: swap Stripe for Razorpay with the same interface.)
## Acceptance
- POST /api/checkout creates a Stripe PaymentIntent (or Checkout Session) for an existing order; amount comes from the DB order, never the client.
- Webhook verifies signature, is idempotent (store event ids), marks order Paid, sends confirmation email; handles payment_failed and refunds.
- Cash-on-delivery path stays supported if the owner wants it; flag in env (ENABLE_COD).
- Card data never touches our server (Stripe Elements / hosted checkout). Remove the fake card fields.
- Tests with Stripe mocked, including duplicate webhook delivery.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
