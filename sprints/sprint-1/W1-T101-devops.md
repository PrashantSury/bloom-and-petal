# T101 Repo, CI, env, security patches

**Files you may touch:** .github/, .env.example, package.json, next.config.mjs, Dockerfile, docker-compose.yml, scripts/, .gitignore, README.md

## Goal
Make the repo safe and reproducible.
## Acceptance
- Add scripts: `typecheck` (tsc --noEmit), `test`, `test:e2e`, `format`. Pin Node via `.nvmrc` and `engines`.
- Upgrade `next` and `eslint-config-next` to the latest patched 14.2.x so `npm audit --omit=dev` shows no critical/high. If impossible without a major bump, document options in progress/T101.md and do not bump major.
- Add .github/workflows/ci.yml (install, typecheck, lint, test, build, npm audit --audit-level=high) and Dependabot config.
- docker-compose.yml with Postgres 16 for local dev; `.env.example` listing DATABASE_URL, AUTH_SECRET, NEXT_PUBLIC_SITE_URL (more added later).
- Add `/api/health` returning `{status:'ok'}`.
- Remove .next/ and node_modules/ from version control (.gitignore check).

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
