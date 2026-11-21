# Selected work: Editorial Stage

Mode: Experience, with a Read-oriented project detail viewer. Audience: technical evaluators scanning six real projects. Scope: ProjectsSection, ProjectCarousel, ProjectCard, ProjectStage.module.css, ProjectDetailModal, and ProjectDetailModal.module.css only. Preserve project facts, assets, links, palette, existing fonts, navbar, and standalone case-study pages. User explicitly approved option 1, Editorial Stage; this completed local Work + modal replacement composition replaces the orbit carousel without replacing the site's brand or changing global tokens.

## Direction contract

THESIS: Make real project previews legible before decoration. Reject stacked, blurred orbit cards and duplicated feature lists.

OWN-WORLD: Milky paper, warm cream image stage, maroon actions, ink typography, restrained hairline separators. Inherit the existing palette and sans typography; no new font or dependency.

STORY: Scan a large real preview, understand project and role, explore all six named projects, then inspect screenshots or read the full case study.

FIRST VIEWPORT: Selected Works heading above a wide asymmetric stage. Preview left and story right use 1.5:1 columns; the story holds project title, type, description, role/team, stack, and View project. A six-item named project rail and previous/next counter sit below. At ≤760px, preview stacks above story. The named rail uses six columns above 1000px, three at 761–1000px, and two at ≤760px.

FORM: User-pinned Editorial Stage, first proposed option. No random seed: explicit user selection governs composition. Horizontal directional preview slide with shorter story displacement (500ms); gallery slide (300ms); detail/zoom entrance (280ms), detail close (200ms). Stage/gallery/entrance use exponential ease-out; detail close uses ease-in. Reduced motion disables animations/transitions and closes detail immediately. No autoplay, global arrow interception, decorative tilt, or image-darkening overlay.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Completion: Scoped implementation and documentation are complete. The independent review's keyboard focus finding was fixed, regression-tested, and scored resolved in the verdict pass (`ship`). No new shipping raster requires provenance.

## Interaction and states

- Scope arrows to the focused showcase; gallery/zoom arrows change images, not projects. No page-global keyboard handler. Previous/next wrap, named selection exposes the current project, and the counter announces updates. Empty project collections render no carousel; single-project navigation is disabled.
- Preserve the mounted ProjectCard and its preview/CTA buttons across project changes; only preview art and story content are keyed. This retains the same focused DOM control through successive arrow presses. Visible focus rings and controls of at least 44px do not depend on hover.
- Horizontal pointer drag/swipe changes projects without opening the modal; `touch-action: pan-y pinch-zoom` preserves vertical scrolling and pinch zoom. Gallery/zoom support horizontal touch gestures without treating vertical gestures as navigation.
- Native `showModal()` dialogs use the top layer, focus the close button initially, contain focus, and restore the trigger. Escape closes zoom first, then detail. Detail close restores the original page-scroll styles, including scrollbar compensation.
- Desktop detail uses 60/40 gallery and information, independently scrolling information, and persistent actions. At ≤900px it becomes fullscreen, single-column, single vertical scrolling content with a sticky close bar. Fullscreen zoom remains a separate contained viewer. Preserve thumbnails, captions, image navigation, case-study and optional live-demo links.
- Images use contain fitting, loading/error feedback, and gallery retry. Empty galleries show a message; previous/next disable for fewer than two images. Only verified content appears; no invented outcomes or duplicated feature lists.

## Assets and known exception

All imagery is pre-existing real project material. The existing supplied HikePass web landscape is reused unchanged; no new dependencies, shipping images, project data, or assets were introduced by this redesign. The existing IDAMAN-TSL second feature image is missing: retain the error state and Try again recovery rather than replacing the image or changing its data. Retry is a recovery affordance, not a repair of the missing source.

## Validation evidence and review status

- **Reported implementation checks**: `npm run build`, targeted ESLint for the four scoped TSX components, and TypeScript (`tsc`) passed. These results were supplied with the completed implementation; this documentation-only pass did not rerun them.
- **Saved browser evidence inspected**: `.impeccable/review/editorial-stage-check.cjs` runs Chromium against the actual full-app production server (`next start`), not an isolated fixture. `.impeccable/review/work-checks.json` records `passed: true` and no page errors for widths 360, 390, 900, 1440, and 1567px.
- **Recorded coverage**: six named projects, direct selection, wraparound and scoped keys; mouse drag and real touch swipe; vertical gestures without navigation/modal opening; no horizontal overflow; 44px showcase controls; modal sizing, gallery and case-study links; zoom-first Escape, focus containment/return, scroll unlock; optional live demo, failed-preview fallback, and reduced-motion stage animations. These are the saved test's assertions, not a claim of exhaustive accessibility or performance certification.
- **Focus regression**: the independent review's keyboard issue was fixed by retaining ProjectCard and its controls, with keys only on preview/story content. The saved check verifies that both the preview button and View project CTA retain the same focused DOM element through two successive ArrowRight presses.
- **Existing captures**: `.impeccable/review/work-desktop.png`, `.impeccable/review/work-user-1567.png`, `.impeccable/review/work-mobile.png`, `.impeccable/review/work-detail-desktop.png`, and `.impeccable/review/work-detail-mobile.png`. These are production-browser evidence, not shipping assets; this documentation pass did not regenerate or edit them.
- **Independent verdict**: `ship` after the verdict pass scored the sole P2 keyboard focus finding **resolved**. The reviewer checked the stable-control implementation, the saved two-successive-arrow regression, and all five recaptures. This closes the reviewed finding; it is not a new exhaustive audit of the entire site.

## Documentation boundary

The documentation write set is `DESIGN.md` and this brief only. The root document gains a concise surface-specific Components section; unrelated sections, global tokens/fonts/branding, and pre-existing drift remain untouched. `reference/document.md` requires sidecar regeneration when regenerating the root design system; this local merge is not a root-system regeneration or approved global system change, so no `.impeccable/design.json` is created.
