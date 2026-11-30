# T201 Catalog + pricing service

**Files you may touch:** lib/server/, app/api/products/, app/api/cart/, docs/api/catalog.md, tests for these

## Goal
Server is the source of truth for catalog and prices.
## Acceptance
- GET /api/products (filters: type, color, occasion, price range, search, sort, pagination) and GET /api/products/[slug].
- POST /api/cart/price: input [{productId, kg}], returns validated lines, subtotal, delivery fee, total in cents; rejects unknown products, out-of-stock, kg out of range. Uses the same delivery rules as lib/constants.ts.
- Document request/response and error codes in docs/api/catalog.md. Tests for all.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
