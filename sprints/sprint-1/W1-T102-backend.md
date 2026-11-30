# T102 Database schema, Prisma, seed

**Files you may touch:** prisma/, lib/server/db.ts, lib/env.ts, lib/types.ts, docs/API.md, package.json (prisma deps only)

## Goal
Move catalog and users/orders from localStorage/hardcoded data into Postgres.
## Acceptance
- Prisma schema: User (passwordHash, role), Address, Product (pricePerKgCents Int, stockGrams Int), ProductImage, Review, WishlistItem, Order (status enum, totals in cents, delivery date/slot, address snapshot), OrderItem (name/price snapshot), Subscriber (newsletter), ContactMessage, PasswordResetToken, Payment (stripe ids, status).
- Money is stored as integer cents; weight as integer grams. Provide helpers in lib/server/money.ts.
- `prisma/seed.ts` imports every product and review from lib/products.ts and creates a demo user with a hashed password (dev only; refuse to seed users when NODE_ENV=production).
- `lib/env.ts` validates env with Zod and fails fast at boot.
- Write docs/API.md as an index (links to docs/api/*.md, one file per area to avoid merge conflicts) and list listing planned endpoints (products, cart pricing, auth, orders, addresses, wishlist, contact, newsletter, checkout, webhook). Later tasks fill in details.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
