# Bloom & Petal project guidance

Bloom & Petal is a flower storefront that sells by the kilogram. The current app is a Next.js App Router prototype using TypeScript, Tailwind, and localStorage for cart, accounts, and orders. See [README.md](README.md) for local development.

## Working on a task

- Use the user's request to determine scope. The [sprint briefs](sprints/) and [role guides](docs/roles/) apply when the user assigns a matching task. Use the brief's allowed files and acceptance criteria. If they conflict, describe the conflict and propose a scope adjustment.
- Reuse the existing components and Tailwind design tokens. Keep shared types, the future Prisma schema, and API documentation aligned when changing backend contracts.
- For assigned sprint implementation, record changes, checks, blockers, and follow-ups in `progress/T<id>.md`.

## Production requirements

The [production plan](docs/PRODUCTION_PLAN.md) and [target architecture](docs/ARCHITECTURE.md) describe planned work. Confirm version-sensitive dependencies and owner decisions when they affect the task.

- Compute prices, delivery fees, totals, and stock on the server from authoritative data. Store money in integer cents and weight in integer grams.
- Hash passwords with a suitable password hashing algorithm. Keep secrets and credentials out of client code and Git.
- Validate external input with Zod as server endpoints are introduced. Define server environment variables in `.env.example` and validate them at the server boundary.
- Preserve type safety and include relevant tests for new production logic and routes as the test infrastructure becomes available.

## Verification

- Use `npm run dev` for local development. The current npm scripts include `npm run lint` and `npm run build`. For a standalone TypeScript check, run `npx --no-install tsc --noEmit` with dependencies installed.
- Use the scripts in `package.json` as the source of truth. Run applicable checks and report failures or checks pending sprint tooling. The kit targets dedicated typecheck, unit test, and E2E commands.

See the [orchestration guide](ORCHESTRATION_GUIDE.md) for the local Codex workflow.
