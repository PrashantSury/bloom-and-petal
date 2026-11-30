# T304 Checkout with real payment + order tracking

**Files you may touch:** app/checkout/, app/account/orders/, components/ (checkout-related)

## Goal
Depends on T301 and T302.
## Acceptance
- Stripe Elements (or hosted redirect) in the payment step; handle processing, 3DS, failure and retry; confirmation page reads order from server by id + token.
- Contact and newsletter forms use the new endpoints with success/error states.
- Order detail page shows live status timeline.
- Fix cart/checkout edge cases found by QA.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
