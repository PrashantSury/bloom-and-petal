# T501 Staging, production deploy, backups, rollback

**Files you may touch:** docs/RUNBOOK.md, .github/, Dockerfile, scripts/, vercel.json or equivalent

## Goal
Ship safely. Ask the orchestrator which host the owner chose (Vercel + Neon/Supabase is the simplest).
## Acceptance
- Staging and production environments with separate DBs/keys; migrations run on deploy; protected main branch + required checks.
- Automated daily DB backups and a documented, tested restore. Uptime monitor on /api/health. Alerting to email/Slack.
- Custom domain, HTTPS, www redirect, email SPF/DKIM/DMARC checklist for the sending domain.
- RUNBOOK: deploy, rollback (previous deployment + migration down strategy), incident checklist, secrets rotation.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
