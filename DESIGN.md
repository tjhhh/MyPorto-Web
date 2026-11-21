# Design System: Architectural Monograph

<!-- impeccable:design-schema 1 -->

## World

- **Aesthetic**: Editorial Monograph × Architectural Rigor × Digital Craftsmanship × Brutalist Discipline.
- **Thesis**: Replaces generic developer portfolio templates and AI slop with an authored, high-tension publication experience. High-contrast typography, deep maroon lacquered fields, physical digital materials, and asymmetric Detail chapters.

## Color Tokens

- **Maroon Primary**: `#5A171F` — Dominant character identity, primary action buttons, 3D core material.
- **Maroon Dark**: `#351015` — Deep tonal contrast, container borders, hover targets.
- **Maroon Deep**: `#20070B` — Shadow depth, high-contrast ink.
- **Maroon Glow**: `#7B232E` — Interactive accent, pulsing telemetry, active borders.
- **Warm Beige**: `#D8C5A5` — Precision dividing hairlines, secondary labels, coordinate telemetry.
- **Pale Champagne**: `#EDE2CE` — Container fills, subtle tag backdrops.
- **Milky Off-White**: `#F7F4EE` — Light editorial canvas, tactile paper ground.
- **Obsidian Black**: `#12100E` — Deep space canvas for dark chapters, hero 3D container, navigation dock, terminal footer.
- **Obsidian Surface**: `#181513` — Card backgrounds, recessed viewports.
- **Ink Primary**: `#12100E` — High-contrast display type and headings.
- **Ink Secondary**: `#4A4440` — Body copy, reading measure (65–75ch).

## Brand Monogram

- **Selected mark**: MF Cut-Grotesk — upright, bold letterforms with diagonal terminal cuts. Keep the M and F distinct.
- **Palette**: `#FAFAFA` lettering on a `#171717` rounded-square field, independent of the site's maroon and beige palette. No gradients, glow, shadows, or extra ornaments.
- **Master**: `public/icon.svg`, shared by the navbar and footer through `BrandMonogram`. Preserve adjacent identity text and navigation behavior.
- **Exports**: Run `node scripts/generate-brand-icons.mjs` after editing the master. This regenerates `src/app/icon.svg`, `public/favicon.svg`, the 16/32/48px ICO, and the opaque 180px Apple touch PNG.

## Typography

- **Display**: `Playfair Display` (`--font-display`, serif) — Monumental headlines, sculptural chapter numerals, and authoritative editorial statements.
- **Sans**: `Plus Jakarta Sans` (`--font-sans`, grotesk) — Crisp structural UI, body narrative, high-density metadata.
- **Mono**: `JetBrains Mono` (`--font-mono`, monospaced) — Coordinates, timestamps, status indicators, commit telemetry, and technical tags.
- **Tracking Floor**: `-0.03em` on display headings; `+0.16em` on uppercase micro-metadata.

## Spacing & Elevation

- **Borders**: 1px solid hairlines in warm beige (`rgba(216, 197, 165, 0.35)`). Zero heavy drop shadows; depth is achieved through color blocking and crisp material transitions.
- **Radii**: Sharp, architectural 0px to 2px for frames and buttons. Rounded pills are banned for structural containers.
- **Grids**: Asymmetric editorial arrangements (e.g. 7-column / 5-column split), alternating visual dominance per chapter.

## 3D Artifact

- **Subject**: "The Polyhedral Talisman" — Procedural icosahedron with physical burgundy lacquer (`MeshPhysicalMaterial`), obsidian facets, and nested warm beige coordinate wireframe core.
- **Interaction**: Pointer spring tracking, drag-to-rotate, viewport visibility culling via `IntersectionObserver`, `prefers-reduced-motion` compliance.

## Motion Grammar

- **Easing**: Exponential ease-out `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Duration**: Fast, responsive transitions (200ms–350ms) for UI states; gentle slow ambient rotation (0.35 rad/s) for the 3D talisman.
- **Restraint**: Motion serves wayfinding and tactile feedback; no bouncing, no decorative scroll hijacking.

## Components

### Editorial Stage — Selected Works and project detail

User-approved option 1 is a local replacement composition, not a new visual world. Inherit existing palette, fonts, and branding; these rules apply only to the Work showcase and its modal. See [.impeccable/editorial-stage.md](.impeccable/editorial-stage.md) for scope and evidence.

- **The Preview-First Rule.** Show the real, uncropped preview on the left and project story/actions on the right (1.5:1 columns). At widths ≤760px, stack preview above story. Use a named project rail: six columns above 1000px, three at 761–1000px, two at ≤760px; mark the current project with a maroon hairline.
- **Detail composition**: Gallery/information split (60/40) on desktop, with independently scrolling information and persistent actions. At ≤900px, use fullscreen, single-column, single vertical scrolling content with a sticky close bar. Contain images rather than cropping them; retain captions, thumbnails, previous/next, zoom, and case-study links.
- **Local motion**: Directional stage changes (500ms), with shorter story displacement; gallery slides (300ms); detail/zoom entrance (280ms), detail close (200ms). Stage/gallery/entrance use the existing exponential ease-out; detail close uses ease-in. Reduced motion removes animations/transitions and closes detail immediately. No autoplay.
- **The Persistent-Control Rule.** Keep the preview and View project buttons mounted through project changes; key only preview art and story content. Scope arrow keys to the focused showcase or gallery/zoom, never the page. Horizontal swipe/drag preserves vertical scrolling (`pan-y`) and pinch zoom; a drag must not open details.
- **Dialog and focus**: Use native modal dialogs, close-button initial focus, focus containment and trigger restoration. Escape closes zoom before detail; restore the original page-scroll styles after detail closes. Keep visible focus rings and controls of at least 44px, independent of hover.
- **Existing evidence only**: Reuse real project assets, including the supplied HikePass web landscape, unchanged. Preserve loading/error states and gallery retry; add no dependency or shipping image.
