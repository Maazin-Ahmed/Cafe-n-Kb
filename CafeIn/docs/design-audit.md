# Cafein design audit

26 December 2026 · Historical review build before client artwork

The findings cover the source, exported assets and rendered DOM. Browser startup was blocked, so visual judgments require confirmation at the specified widths. A pass here describes the inspected implementation. It does not certify production readiness.

| Rule | Status | Route | Component and file | Finding | Proposed correction or verification |
| --- | --- | --- | --- | --- | --- |
| 1. No hue gradients | Pass | All | Theme, src/styles.css | The palette uses warm neutral fills and one brown accent. No gradients found. | Retain tokens during brand approval. |
| 2. Solid text | Pass | All | Headings, src/styles.css | Headings and italic emphasis use solid colours. | Recheck legibility with final fonts. |
| 3. No glows | Pass | All | Controls, src/styles.css | Outlines and hairlines provide separation. No glow shadows found. | Retain the focus outline. |
| 4. No decorative blobs | Pass | /, /menu, /about, /gallery | Photo, src/components/Photo.tsx | Rectangular images carry the composition. No floating objects or orbs. | Replace the labeled studies with approved images. |
| 5. No interface emoji | Pass | All | Header and Footer, src/components/Layout.tsx | Text labels and Lucide controls are used. | Preserve accessible button names. |
| 6. No promotional badge | Pass | / | Hero, src/pages/Home.tsx | The headline starts the composition. The image disclosure is a caption. | Remove disclosures only when imagery is replaced. |
| 7. Café-specific headlines | Pass | All | Home, About and Contact, src/pages/ | Meet at Cafein and Visit Cafein identify the venue. Utility pages name the visitor task. | Review the supporting copy against the client’s voice. |
| 8. No hype | Pass | All | Copy, src/pages/ | No superlative product, origin or popularity claims. | Check new client copy before publishing. |
| 9. Asymmetric alignment | Pass | /, /about, /contact | Hero and split layout, src/styles.css | Left-aligned copy and a larger hero image set the hierarchy. | Confirm the layout at tablet widths. |
| 10. One primary CTA | Pass | All | Header, Home and Contact, src/components/Layout.tsx and src/pages/ | Each section has at most one filled action. Secondary links use text. | Recheck when directions become available. |
| 11. Authentic reviews | Pass | / | Home and schema, src/pages/Home.tsx and src/Metadata.tsx | Reviews, ratings and totals are omitted. | Include only attributable reviews with original links. |
| 12. Four-point spacing | Pass | All | Shared layout, src/styles.css | Primary gaps, padding and gutters follow the four-point grid. | Verify rendered boundaries and wrapping. |
| 13. Restrained radii | Pass | All | Buttons and photographs, src/styles.css | Buttons and images use 8px corners. Category controls use underlines. | Maintain the same token scale. |
| 14. Type personality | Pass | All | Fonts, index.html and src/styles.css | Newsreader and DM Sans are specified. Newsreader delivery remains unverified. | Test font loading and obtain approved local font files. |
| 15. No invented statistics | Pass | All | Menu and Gallery, src/pages/Menu.tsx and src/pages/Gallery.tsx | Counts reflect filtered records or lightbox position only. | Keep counts derived from current data. |
| 16. Natural labels | Pass | All | Navigation and filters, src/components/Layout.tsx and src/styles.css | Sentence case and normal interface tracking are used. | Check smaller captions at 320px. |
| 17. Functional icons | Pass | All | Controls, src/pages/ and src/components/ | Controls use arrows, search, location and close symbols. The cup belongs to the provisional mark. | Confirm the logo with the client. |
| 18. No filler cards | Pass | /, /menu, /contact | Menu and visit details, src/pages/ | A composition of images, compact rows and text columns replaces repeated feature panels. | Keep optional sections hidden until sufficient data exists. |
| 19. No automatic motion | Pass | All | Interactions, src/styles.css | Colour transitions use 160ms and the requested easing. Reduced motion disables them. No autoplay. | Verify with OS reduced motion enabled. |
| 20. Memorable photography | Fail | /, /gallery | Hero and gallery, src/pages/Home.tsx and src/data/gallery.ts | The composition is implemented, but generated studies cannot establish Cafein’s real atmosphere or the final photographic impact. | Obtain approved hero and gallery originals, review crops and capture browser comparisons before sign-off. |

**Original result** — 19 implementation passes and one unresolved photographic requirement. No major redesign was made after this audit. Obtain approval before a major revision and preserve before and after screenshots.

## Current deployment candidate

The client requested the supplied brand and menu update. Rules 1–19 still pass source and DOM review with the new navy and cream palette, branded wordmark, menu rows, contact actions, new hero headline and poster gallery. Rule 20 remains open for genuine venue photography. The hero and gallery now feature identified artwork from the client instead of development studies. No newly invented photography is used. Visual validation and viewport screenshots remain blocked by the local browser restrictions.
