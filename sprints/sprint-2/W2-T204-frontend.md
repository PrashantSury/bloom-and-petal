# T204 Wire storefront to the API

**Files you may touch:** app/shop/, app/page.tsx, app/cart/, app/account/, app/login/, app/signup/, app/forgot-password/, app/checkout/, components/, context/, lib/products.ts (delete after migration)

## Goal
Remove localStorage business data from the frontend. Depends on T201-T203 merged.
## Acceptance
- Shop + product + home read from the DB (Server Components). Filtering via search params.
- Cart stays client-side (productId + kg only) but display prices come from POST /api/cart/price.
- Login/signup/account/wishlist/addresses/orders use real endpoints and session. Delete users/orders from localStorage; delete the demo password from client code.
- Checkout posts to POST /api/orders; payment step is still a placeholder until Sprint 3.
- Keep all loading/empty/error states.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
