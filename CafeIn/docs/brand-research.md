# Cafein | Phase 0 research and design proposal

26 December 2026 · Awaiting approval · No implementation started

## Business evidence

The client identifies the business as a café named **Cafein** and supplied both links below as official references. Use that spelling for the working wordmark. Exact public styling, account ownership and listing details remain independently unverified.

| Source | Research outcome | Permitted conclusion |
| --- | --- | --- |
| Client brief | Names Cafein and prioritizes in-person visits from mobile search, Maps and Instagram | Design for people deciding what to order and how to visit. Customer demographics remain unknown. |
| [Instagram @cafein_07](https://www.instagram.com/cafein_07/) | Direct page unavailable. Exact handle, URL and site searches returned no matching results. | Client-supplied profile reference only. No bio, posts, logo, promotions or image rights verified. |
| [Google Business share link](https://share.google/r4Kggpb7xgmZWCmnQ) | Browser could not open it. Local DNS lookup failed and an exact token search returned no match. | Destination unresolved. Keep this reference out of directions links until the pin is checked. |
| Project workspace | No visible app, package manifest, menu, brand files or photographs. Git did not recognize the empty .git directory. | Plan a new frontend after approval. Preserve existing directories. |

No business facts were independently corroborated online. Access failures do not establish that the profiles are missing. No login restrictions were bypassed. No other similarly named business was used. Confirm the listing against the client’s street address and at least one other identifier such as the phone or linked profile before importing details.

## Client handoff checklist

1. **Visit details first.** Supply a direct Maps place URL or listing screenshot, complete postal address, entrance or landmark if relevant, public phone, weekly hours including closed days and holiday exceptions. Verify the arrival pin on a phone. Confirm WhatsApp separately.
2. **Menu.** Supply a dated menu photo, PDF or spreadsheet with categories, item names, INR prices, descriptions, availability, dietary and allergen details where documented. Identify any business-designated signatures. Include direct ordering or delivery URLs if active.
3. **Brand.** Confirm display spelling, logo artwork, colours and Instagram profile. Share the bio, current promotions with expiry dates, audience insights and approved story or food philosophy if available.
4. **Photography.** Supply originals and website usage approval covering photographer credits and recognizable guests. Interiors, exterior, seating, lighting, products and atmosphere remain unknown.
5. **Optional evidence.** Provide attributable review links and approved excerpts if wanted. Confirm the production domain and preferred social preview before publishing.

## Proposed visual direction

Build the first impression around a single photograph of a table with the room visible beyond it. This lets a visitor picture sitting down while seeing what is served. Select the final crop after reviewing real images. Pair it with a left-aligned Newsreader headline and a compact text wordmark. Use the rhythm of a printed café menu for the rest of the site, with aligned prices, generous margins and few borders.

Working headline for layout review only, “Meet at Cafein.” Refine the supporting line around a verified offering or local detail. Avoid invented neighbourhoods, product claims and origin stories.

| Provisional token | Value | Intended use |
| --- | --- | --- |
| background | #F7F3EC | Main page and light button text |
| surface | #EDE5DA | Visit section and quiet supporting areas |
| text | #24201C | Headings and body |
| text-muted | #6D6259 | Secondary information |
| accent | #8B5035 | Primary action, active links and focus |
| border | rgba(36, 32, 28, 0.08) | Decorative separators only |

Calculated normal-text contrast on background and surface respectively is 14.62 and 12.96 for text, 5.36 and 4.75 for muted text, 5.76 and 5.10 for accent. All exceed 4.5 to 1. Use opaque boundaries for controls and visible focus outlines. Recheck after brand confirmation.

Use licensed, self-hosted WOFF2 where available. Newsreader 400–500 for editorial headings, DM Sans 400–500 for body and controls. Use sentence case, fluid type with clamp(), 16–18px body text and roughly 1.6 line height. Use a four-point grid, shared 1280px maximum content width, 16–64px gutters, 48–64px mobile and 96–128px desktop section spacing. Keep photographs square-cornered and buttons 48px high with 8px corners. Underline active navigation. Limit transitions to user interactions and respect reduced motion.

## Routes and customer journeys

| Route | Purpose and behavior |
| --- | --- |
| / | Introduce Cafein, preview the menu and help visitors plan a visit. |
| /menu | Linkable category filters, compact rows, INR prices and optional search for longer menus. Announce result counts and provide reset. Show only documented dietary markers. |
| /about | Approved introduction, room photograph and visit link. Omit unsupported history. |
| /gallery | Editorial grid with real image categories, keyboard and touch controls, Escape and focus return. |
| /contact | Address, hours, call, Instagram, directions and click-to-load map when verified. Gate WhatsApp and delivery independently. |
| Unmatched paths | Custom recovery page linking home and to the menu. |

### Homepage sequence

1. Compact header with wordmark, five route links and directions once verified.
2. Split hero with text on the left and a larger photograph on the right, roughly 75% of the desktop viewport. Stack naturally on phones. Give Explore menu priority and keep Get directions quiet.
3. Menu preview with photographs linking to specific category filters.
4. Three or four signature items only with business confirmation.
5. A short introduction to the room paired with an interior image.
6. Four to six distinct photographs and a link to the gallery.
7. Attributable reviews only when supported by original sources.
8. Visit Cafein with opening times, address, contact links and prominent directions.
9. Concise footer with navigation, confirmed details and copyright.

When data is missing, label development placeholders explicitly, omit unsupported sections and hide unavailable actions. Keep /contact reachable through navigation. Never route directions to a guessed search result. Defer a mobile action bar until verified actions and usability testing justify it.

## Photography brief

Request one hero with landscape and portrait crop options, an entrance view that helps visitors recognize the location, one wide seating view, one image per confirmed menu category and four to six additional gallery frames. Seek natural light, true colour and space around the subject for narrow screens. Avoid repeating frames on the homepage. Use a clearly marked layout placeholder until rights are documented. Any licensed stand-in must be labeled as representative and removed before launch.

Record source, rights, placement, true subject, filename, dimensions and optimization in the asset inventory. Generate responsive WebP or AVIF with explicit dimensions, sizes and srcset. Prioritize the hero and lazy-load below the fold. Aim below 400 KB desktop and 200 KB mobile for the hero, 150 KB for food and 100 KB for gallery thumbnails.

## Implementation plan after approval

1. **Foundation and homepage.** Recheck workspace, then scaffold React, Vite and TypeScript with Tailwind CSS, React Router, Lucide React, ESLint and Prettier. Centralize tokens and typed business data. Build shared navigation with focus management, skip link, footer, responsive image component and homepage. Review desktop and mobile renders.
2. **Menu and about.** Add typed categories and items, URL-based filtering, conditional search, empty states and verified story content. Test direct category links, reset, navigation and responsive scanning.
3. **Gallery and contact.** Add typed image records, accessible lightbox, verified contact actions and optional map. Test keyboard, touch, focus return and outgoing destinations.
4. **Readiness.** Generate route-specific HTML metadata for social crawlers, verified CafeOrCoffeeShop data, favicon, robots and sitemap. Gate indexing and canonical URLs on confirmed production settings. Configure Vercel routing, caching and headers. Test direct loads and refreshes. Complete README, design system, asset inventory, testing report and all 20 design audit entries. Seek approval before major revisions.
5. **Client sign-off.** Replace placeholders, reconcile prices and visit details, check usage rights, address feedback and repeat production checks. Deployment requires separate approval.

At each applicable phase run lint, TypeScript, build, Git checks and browser tests. Exercise every implemented route at 320, 360, 375, 390, 414, 480, 640, 768, 820, 1024, 1280, 1440, 1920 and 2560px. Save screenshots at 390, 768, 1024, 1440 and 1920px under docs/screenshots/. Record actual accessibility, network, console and Lighthouse observations separately from field targets.

## Phase 0 review

Node v22.22.3 and npm 12.2.1 are available. Git status and diff checks were unavailable because the workspace is not recognized as a repository. No package scripts, pages or rendered baseline exist for lint, TypeScript, build, browser checks or screenshots. The only project file added in this phase is this research document. Next step is client approval of the provisional direction and Phase 1 scope.

## Handoff update

Phase 0 was approved. The client subsequently authorized the remaining development phases together. A follow-up check of both supplied links and the exact handle still yielded no independently attributable information. Client approval of assets, factual content and release is outstanding. The original research above records the pre-build workspace.

## Client poster update — supersedes prior content gaps

The client supplied [the menu](../public/menu.png) and [order artwork](sources/order-poster.png). The wordmark reads CAFE!N, with Café & More and the line “Good food. Good mood. Good times.” The order poster confirms phone and WhatsApp on 7517388458 and the location next to Filli Bites, Kausar Baugh, Pune. Use country code +91. The menu confirms 50 rows in five categories. Both chicken biryani prices are retained without assigning sizes. The digital version normalizes a few obvious spelling errors. Confirm the unusual printed names Chessie masala omelette and Jerra rice at the next menu revision.

The [new Google share URL](https://share.google/GUHiej4EQ7xKSWj2I) was inaccessible here and local DNS also failed. The exact pin, opening hours, postal details and customer reviews remain unverified. Contact links to the supplied Google reference. Directions use the named landmark and the site directs customers to call for hours. No unverified delivery platform, dietary claims, review scores or map embeds were added.
