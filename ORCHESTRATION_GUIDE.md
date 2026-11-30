# Working on Bloom & Petal with Codex

Open this repository in Codex and start a fresh thread after changing root `AGENTS.md`. Codex reads that file as project guidance. Refer to the role guide and sprint brief by path in your prompt so Codex knows which work you want.

1. Pick a brief in `sprints/sprint-N/`. A filename such as `W1-T101-devops.md` means wave 1, task T101, DevOps role.
2. Ask Codex to compare the brief with the current code, then assign the changes you want. Read the matching role guide in `docs/roles/` for the specialist's responsibilities.
3. Review the resulting diff and check results. Sprint implementation reports belong in `progress/T<id>.md`.
4. Finish prerequisite work before starting a dependent task. Use each sprint's `EXIT.md` to review the sprint as a whole.

## First prompt: Review T101

> Review `sprints/sprint-1/W1-T101-devops.md` and `docs/roles/devops.md`. Compare the acceptance criteria with the current repository. Identify what's already done, what's missing, and any conflicts in the allowed files. Report your findings before editing.

## Next prompt: Implement the T101 baseline

> Implement the first pass of T101 in this repository. Read `AGENTS.md`, `sprints/sprint-1/W1-T101-devops.md`, and `docs/roles/devops.md`. This assignment extends T101's allowed files to include `.nvmrc`, `package-lock.json`, `app/api/health/route.ts`, and `progress/T101.md`.
>
> Pin a supported Node version in `.nvmrc` and `package.json` and use it in CI. Add working `typecheck` and `format` scripts. Add Postgres 16 for local development using Docker Compose, with placeholder values for `DATABASE_URL`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` in `.env.example`. Ignore the local `.env` file and retain the example. Add `GET /api/health` returning HTTP 200 and JSON `{"status":"ok"}`. Add Dependabot and baseline CI for install, typecheck, lint, and build.
>
> Preserve the Next.js major version. Check the production dependency audit and document any findings that have no 14.2.x fix, along with upgrade options. Record the enforced audit gate as pending if known vulnerabilities would make it fail. Defer the working `test` and `test:e2e` scripts and CI test step until T103 supplies Vitest and Playwright. Record that handoff and the required script edits in `progress/T101.md`.
>
> Run the available verification commands, validate the health response and Compose configuration if the necessary tools are available, and record the results and any remaining blockers in `progress/T101.md`. Leave the changes in the workspace for review.

## Sprint 1 handoff

T101, T102, and T103 all touch `package.json`. When assigning T103, explicitly include the npm test scripts and lockfile in its scope, and coordinate enabling the CI test step once the scripts pass. T102 calls for `lib/server/money.ts` outside its allowed paths. Resolve that scope gap when assigning T102.

Use the owner decisions in [the production plan](docs/PRODUCTION_PLAN.md) when scheduling hosting, payment, and delivery work. Its audit table is the kit author's snapshot. Check the live repository and current advisories before relying on individual findings or dependency versions.
