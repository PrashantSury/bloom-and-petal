# Bloom & Petal: path to production

## Audit of the current project (Nov 2026)
| # | Finding | Risk | Fixed in |
|---|---|---|---|
| 1 | Auth is localStorage; passwords stored in plaintext; demo password `bloom123` ships in the client bundle | Critical | S2 |
| 2 | Orders, totals, delivery fee computed in the browser and trusted | Critical (price tampering) | S2 |
| 3 | No payments; checkout collects raw card fields in a form | Critical | S3 |
| 4 | `npm audit`: 1 critical + 1 high in the Next.js 14.2.35 dependency tree | High | S1 |
| 5 | Catalog is hardcoded in `lib/products.ts`; stock never decrements | High | S1-S2 |
| 6 | Contact form, newsletter, forgot-password do nothing | High | S2-S3 |
| 7 | No tests, no git repo, no CI, no env validation | High | S1 |
| 8 | No error/loading boundaries, no security headers, no rate limiting | Medium | S1, S4 |
| 9 | No SEO assets (sitemap, robots, JSON-LD, per-page metadata); remote Unsplash images | Medium | S4 |
| 10 | Privacy/Terms/Delivery pages are stubs; no admin to manage products/orders | Medium | S3-S4 |
| 11 | No monitoring, backups, staging, rollback plan | Medium | S4-S5 |

What is already good: clean App Router structure, TypeScript, Tailwind tokens, reusable components, typecheck passes, sensible UX flow.

## Sprint map
| Sprint | Theme | Waves |
|---|---|---|
| 1 | Foundation | W1: devops, backend (schema), qa (test infra), frontend (states/a11y) all parallel |
| 2 | Core backend + migration | W1: three backend tasks in parallel -> W2: frontend wiring -> W3: E2E |
| 3 | Payments, email, admin | W1: payments, email, admin in parallel -> W2: checkout UI + QA |
| 4 | Hardening | W1: headers/monitoring, SEO/perf, a11y+load tests -> W2: backend fixes |
| 5 | Launch | staging, backups, regression, polish in parallel |

Tasks live in `sprints/sprint-N/W<wave>-T<id>-<agent>.md`. Each lists owner, allowed files, acceptance criteria and a report template.
Exit criteria per sprint are in `sprints/sprint-N/EXIT.md`.

## Decisions the owner must make
1. Hosting: Vercel + managed Postgres (Neon/Supabase) is the least work.
2. Payments: Stripe, or Razorpay if the business collects payments in India. Prices are currently USD.
3. Delivery area, cut-off times, and delivery-fee rules (currently flat $14, free over $180).
4. Whether cash on delivery stays.
5. Real product photography vs. stock images.
6. Legal text for Privacy/Terms (needs review by a professional).
