# T104 UX states, error boundaries, a11y baseline

**Files you may touch:** app/error.tsx, app/global-error.tsx, app/loading.tsx, app/not-found.tsx, app/**/loading.tsx, components/, app/globals.css

## Goal
Remove the most obvious prototype gaps without touching data flow.
## Acceptance
- error.tsx / global-error.tsx / loading.tsx for root and shop, cart, checkout, account.
- Audit all pages for: form labels, button names, focus-visible styles, keyboard use of CartDrawer (focus trap, Esc closes, restores focus), image alt text, color contrast on cream/ink palette.
- Fix findings in components only. Anything needing data changes goes in 'Needs from others'.
- No visual redesign.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
