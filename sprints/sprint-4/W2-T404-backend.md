# T404 Data safety and API hardening

**Files you may touch:** lib/server/, prisma/, app/api/, docs/api/

## Goal
Close the gaps the reviewer and load test found.
## Acceptance
- Audit every API route for Zod validation, authZ, pagination limits, N+1 queries, missing indexes (add indexes via migration).
- Stock-reservation expiry job for unpaid orders. Soft delete for users, GDPR-style export/delete endpoints for account data.
- Fix all BLOCKER items from the sprint-4 security-reviewer run and the T403 report.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
