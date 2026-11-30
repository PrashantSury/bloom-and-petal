# T402 SEO, performance, legal, cookies

**Files you may touch:** app/**/page.tsx (metadata only), app/sitemap.ts, app/robots.ts, app/opengraph-image*, components/, public/, app/privacy/, app/terms/, app/delivery/, app/faq/

## Goal
Be findable, fast and compliant.
## Acceptance
- generateMetadata per page (title, description, canonical, OG/Twitter); JSON-LD Product schema on product pages and Organization on home; sitemap.ts (includes DB products) and robots.ts.
- Replace external hero/product images with next/image sizes + blur placeholders; host images on your own storage/CDN or keep Unsplash only for demo, and state which in your report.
- Lighthouse targets on mobile: Performance >=90, Accessibility >=95, SEO >=95, Best Practices >=95. Fix what is in scope; list the rest.
- Replace placeholder Privacy/Terms/Delivery text with structured drafts and a banner telling the owner to have them legally reviewed. Add a cookie notice if any non-essential cookies/analytics are used.

## Report back (use this template)
- Branch / commits:
- What changed:
- Checks run (typecheck / lint / test / build):
- Needs from others:
- Bugs found / follow-ups:
