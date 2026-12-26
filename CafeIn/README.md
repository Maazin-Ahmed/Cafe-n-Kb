# Cafe!n · Café & More

The five routes and custom 404 are static HTML with React hydration. Vite, TypeScript, React Router and Tailwind power the frontend. No backend or API keys are required.

## Deploy to Vercel

Use this directory as the project root, the Vite preset, Node 22, `npm ci`, `npm run build` and output directory `dist`. The included vercel.json routes clean URLs to the corresponding HTML files and configures caching and security headers. Do not add a catch-all homepage rewrite. Unknown URLs should serve 404.html.

The default build is ready for a non-indexed preview. For the live deployment, set these two public variables **only in Production** and rebuild.

- `VITE_SITE_ORIGIN` is the confirmed HTTPS site origin without a trailing slash or path.
- `VITE_CONTENT_APPROVED=true` enables indexing, canonical links, absolute sharing URLs and the sitemap after approval.

Verify the production domain in Search Console and submit /sitemap.xml after publication. No deployment has been performed.

## Local checks

Use `npm ci` followed by `npm run dev`. Run `npm run lint`, `npm test` and `npm run preview` to check the static build. Run `npm run test:browser` with Chrome and permission to start local processes and a loopback server. This checks 14 widths and saves screenshots at five representative widths. Keep copies before revising the design.

## Content

- `src/data/business.ts` holds contact, landmark and Google links. The café is next to Filli Bites in Kausar Baugh, Pune. The current directions URL targets that landmark. Verify the Google pin before replacing this destination and its label in VisitDetails and Contact. Add confirmed hours as readable lines. Opening hours and a verified embed are currently unavailable.
- `src/data/menu.ts` holds 50 rows in five groups, with both prices for milk and chicken biryani. Update the price regression test in scripts/dom.mjs when the approved menu changes. The original poster is public/menu.png.
- `src/data/gallery.ts` holds original poster artwork details. The gallery identifies the artwork source. See docs/asset-inventory.md in the workspace for provenance.
- `docs/preview.html` in the workspace is a standalone review snapshot. It uses in-memory navigation and a system serif fallback. Use Vite preview to check real routes.
