# T203 Orders, addresses, wishlist API

**Files you may touch:** lib/server/, app/api/orders/, app/api/addresses/, app/api/wishlist/, docs/api/orders.md, tests for these

## Goal
Server-side order creation and account data.
## Acceptance
- POST /api/orders (guest or user): re-prices server-side, checks stock inside a transaction, decrements stock, stores snapshots, returns order id. Status starts 'Pending payment'.
- GET /api/orders and /api/orders/[id]: owner-only (guests via signed order token). Test that user A cannot read user B's order.
- CRUD addresses and wishlist, owner-only.
- Tests: oversell race (two concurrent orders for last stock), tampered prices ignored.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
