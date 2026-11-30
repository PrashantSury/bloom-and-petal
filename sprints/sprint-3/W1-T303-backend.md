# T303 Minimal admin: products, stock, orders

**Files you may touch:** app/admin/, lib/server/admin.ts, app/api/admin/, docs/api/admin.md, tests

## Goal
The owner must be able to run the shop without touching the DB.
## Acceptance
- role=ADMIN only (middleware + server check). Product CRUD with image URL/upload, price, stock kg, featured flag.
- Orders list with filters and status updates (Processing -> Arranged -> Out for delivery -> Delivered), triggers customer email.
- Keep UI simple and consistent with existing Tailwind tokens.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
