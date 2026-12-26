# Phase 1 test report

26 December 2026 · Node 22.22.3 · npm 12.2.1 · Linux x64

## Executed

| Check | Outcome |
| --- | --- |
| npm run format | Passed after correcting the original lockfile exclusion glob |
| npm run lint | Passed |
| npm run build including TypeScript | Passed. Vite 7.3.8 emitted 76.85 kB gzip JavaScript and 3.38 kB gzip CSS. |
| Production bundle in jsdom 27.4.0 | Home, four temporary pages and unknown route mounted with one h1 each. Checked internal and Instagram hrefs, home image file presence, mobile open/select/close, footer navigation, active state and 404 recovery. Passed. |
| axe-core 4.11.4 in jsdom | Zero reported violations on six DOM states. Colour contrast disabled. Browser layout, computed visibility and native dialog behavior remain unverified. |
| npm run test:browser | Build passed. Chrome exited before page creation with socket operation denied. Firefox headless startup also failed. The sandbox rejected the request to run Playwright outside it. |
| git status --short and git diff --check | Unavailable. The empty read-only .git directory is not recognized as a repository. |

The one-off DOM harness ran from a temporary directory with scroll, matchMedia and native dialog methods simulated. It cannot measure layout. npm used locally cached packages due to DNS restrictions. npm warned about the deprecated ESLint 9 release and blocked esbuild's postinstall script. Lint and both builds worked with the available platform packages.

## Outstanding browser verification

Run `npm run test:browser` with local Chrome and permission to launch browser processes. The script builds and starts Vite preview, visits all six route states at 320, 360, 375, 390, 414, 480, 640, 768, 820, 1024, 1280, 1440, 1920 and 2560px, checks overflow and images, exercises menu navigation and records homepage screenshots at 390, 768, 1024, 1440 and 1920px in docs/screenshots/.

No screenshots were captured. Visual clipping, cropping, font delivery, network and console behavior, touch targets, keyboard focus, screen reader output, direct refresh on a deployment and external destinations still need browser review. Lighthouse and field metrics are unmeasured. No production deployment was attempted.

## Combined review of Phases 2–5

The following results supersede the Phase 1 route descriptions. No client release sign-off or deployment occurred.

| Phase | Changes and design decisions | Checks and results | Remaining work |
| --- | --- | --- | --- |
| 2 | Menu and About pages, menu records, responsive image component and shared CSS. The empty menu points visitors to Instagram. | ESLint, TypeScript, build and simulated DOM navigation passed. Final in-memory tests exercised eight test rows, URL category selection, case-insensitive search, no matches and reset. | Populate verified categories, prices, dietary facts, original document and approved story. |
| 3 | Gallery and Contact pages, visit details, header, footer and conditional homepage sections. Modal controls use a native dialog. | ESLint, TypeScript and build passed. DOM tests covered category selection, next, previous, wraparound, arrow key, close and focus return. A test-only contact record exercised call, WhatsApp, ordering and click-to-load map markup. | Replace generated studies. Verify destinations, real devices, native Escape and focus containment. |
| 4 | App, metadata, static rendering, build and browser scripts, Vercel configuration, social artwork, environment example, licensing and documentation. | Final lint, Prettier, TypeScript, client build, static render and npm test passed. All six HTML files had unique titles and descriptions, matching OG titles, one h1, noindex and valid local responsive image paths. Five public routes included parseable CafeOrCoffeeShop JSON-LD without ratings. | Browser screenshots, Lighthouse, field measurements, font loading and Vercel acceptance checks remain pending. |
| 5 | Release checks, client checklist and local review snapshot. | An attempted approved static render with incomplete data failed as intended. Default build succeeded. The offline snapshot navigated through five pages in jsdom. | Client data, image rights, feedback, browser QA, domain confirmation and release authorization remain outstanding. |

**Final measurements.** Vite emitted 250.33 kB of client JS (80.63 kB gzip) and 13.47 kB of CSS (4.18 kB gzip). The output directory is about 1.1 MiB including all responsive variants. The build uses a single small application bundle. Page HTML is statically generated and below-fold images load lazily. No LCP, CLS, INP or Lighthouse scores were measured.

**Test conditions.** The project test harness in scripts/dom.mjs runs the built client against six pre-rendered documents and two separately bundled in-memory fixtures. No fixture business records enter dist. All eight axe-core scans returned zero reported violations under jsdom with contrast disabled. matchMedia, scrolling and dialog methods are simulated. This result cannot establish WCAG conformance. Markup and source inspection found no application localhost destinations. React Router includes internal localhost fallback strings.

**Browser blocker.** The updated scripts/browser.mjs covers all six routes, refreshes, image decoding, overflow, console and network checks, keyboard controls and screenshots for each route. Chrome still failed at startup with setsockopt denied. The earlier approval policy rejected an elevated Playwright run. No real browser viewport, screenshots, live external links, direct production refresh, real map, screen reader session or visual comparison could be verified. The standalone HTML review copy is not a screenshot. Git status and diff checks failed at each applicable phase because the workspace has no usable Git metadata.

## Current deployment candidate — client menu and order poster

The earlier review entries describe previous builds. The current source contains the actual 50 menu rows. The fixture bundle was removed. A clean npm ci in a temporary directory succeeded from the local cache. Lint and TypeScript passed. Both the default and production-mode builds passed npm test. Production mode used an isolated test origin that is excluded from the release. Verified canonical links, structured menu URLs, five sitemap entries and 404 noindex. Default deployment stays noindex pending domain confirmation.

All six jsdom route scans passed with no axe findings under the limitations above. Tests verified all 50 price strings, the two dual-price rows, the 19-item breakfast link, 10 Friday items, case-insensitive search, no matches, reset, original menu file, landmark directions, Google reference, telephone, WhatsApp, gallery controls and 404 recovery. The standalone review copy navigated through all five pages in jsdom.

The default bundle measured 81.36 kB gzip JavaScript and 4.33 kB gzip CSS. Browser startup again failed on a blocked socket operation. No screenshot, Lighthouse result, production infrastructure test or live contact action is claimed. Git metadata is still unavailable.
