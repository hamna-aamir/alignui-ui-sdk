# T-009 · history

## Design QA · 2026-12-04 (FULL, 1440)
CHECK · T-009 · Compact Button and its page, 1440, light and dark
Mode: FULL (first review)
Verdict: PASS WITH NOTES
🔴 Blocking (0)
🟠 Important (3)
- D-O1 · Modifiable: the page quotes Figma's note that it lets you "tailor the button's color to your preferences", but the component gives no way to do that. Its icon is fixed to neutral/slate/0 at two classes, and there is no prop, no Playground control and no API row for a colour. The team's answer (questions.md, 2026-12-04) says "as drawn, and as its own guideline note for Modifiable says". The job line reads that as "note quoted". The note says the colour can be changed. · evidence: compact-button-draft.css `[data-variant='modifiable']` block; CompactButtonPage.tsx `cp-figma-note` figure and API reference table · fix: a product question for Nova to ask the team (below). Either (a) Modifiable takes its colour from where it sits (`currentColor`, default white), with an API row and a Playground note; or (b) it stays white only, and the caption under the quote says the colour can't be changed in code yet. Link Button (no. 3) will need the same answer.
- D-O2 · Untrue copy under Added beyond Figma › Forced colours: "Figma draws the edge as a shadow". Figma draws a 1 px inside stroke (tasks/T-009/figma/189-3646.md: "Stroke 1 px INSIDE"). It is this CSS that draws it as an inset shadow. Breaks the design rule "Helper text is true". · evidence: CompactButtonPage.tsx:409 · fix: "Here the edge is drawn as an inset shadow, and forced colours (Windows contrast themes) remove shadows and fills. So there…"
- D-O3 · A behaviour beyond Figma and UI SDK that no one asked for and the page doesn't list: hover shows only under `@media (hover: hover)`. UI SDK's own rule is a plain `:hover:not([data-disabled])` (node_modules/@ui-sdk/core/dist/web.css:265), and Figma's prototype goes Default → Hover on hover. This goes against the team rule of 2026-12-04 and lesson T-008 (no unasked behaviours; list each one). · evidence: compact-button-draft.css "States" `@media (hover: hover)` block. The approved src/components/ui/button.css:212 has the same gate, also unlisted. · fix: drop the gate and keep UI SDK's `:hover`, or ask the team and list it under Added beyond Figma on both pages. One question covers the Button and the Compact Button.
🟡 Polish (3)
- D-Y1 · Every Playground snippet uses `<CloseIcon />` (or Copy, Arrow right) but never imports it. The Compact Button always has an icon, so no snippet pastes and runs as it is, and the team asked for copy-paste code (2026-12-04). The Button page's icon-only snippet does the same, and icons arrive with R-001. · evidence: CompactButtonPage.tsx `codeOf` · fix: Nova decides. Add an icon import line once R-001 sets a path, or a one-line comment naming where the icon comes from.
- D-Y2 · compact-page.css sets `font-weight: 600` 4× and `500` 1× as raw values. 600 isn't an AlignUI weight (typography.css has 400, 500 and 550). This copies docs-page.css's existing practice, so it's a docs-wide matter, not just this page. · evidence: compact-page.css:55, 89, 127, 217, 242 · fix: a text style or `--font-weight-*`, in a docs-wide sweep.
- D-Y3 · "Focus on a disabled button" says it stays focusable "so it can say why it's unavailable", but neither the sample nor the API reference shows how. UI SDK pairs focusableWhenDisabled with `aria-describedby` (button.md:212-217). · evidence: CompactButtonPage.tsx Added beyond Figma item 3, API table · fix: give the live sample an `aria-describedby` reason and add one line to the focusableWhenDisabled API row.
Open question for Nova (blocks D-O1): Compact Button Modifiable: should its icon colour be changeable in code, as Figma's guideline note says ("tailor the button's color"), for example by taking the colour of the text around it (white by default)? Or should it stay white only, with the page saying so?
Evidence:
- Values, light: the 64-variant table read live from computed styles against the tokens. Large 32/32 and Medium 32/32 match the Figma read in fill, icon (read on the icon span), edge, shadow, box 24/20, icon 20/18 and radius 6/999.
- Values, dark: the same table matches 32/32. All 18 live samples have their tokens' default or disabled colours, light and dark, and each spinner matches its icon colour.
- Live interaction: hover on a live sample gave bg/weak-50 and icon/strong-950. Pressing Pending gave pending, aria-busy and aria-disabled at 0.4 s: spinner on, icon at opacity 0, still 24 px wide, label "Copy" kept. At 1.5 s pending had ended and "Copying" had been announced.
- Bridge: lists every live sample by its aria-label, and the 2 disabled ones with no actions. Acting on Style (modifiable) and Pending (on) changed the live button and the code. A label of `Close "x" {a} <b>` gave valid JSX (`aria-label={"…"}`).
- Contrast: the page's own read says all 15 pairs pass AA in Light Gray Blue, Light Slate Green, Dark Gray Blue, Dark Slate Purple and Dark Gray Orange. My own sums from the computed colours agree; the lowest is icon/sub-600 on bg/white-0 at 6.7:1.
- Medium spacing in Do and don't: 4.00 px and 0.00 px, as the captions say.
- no-sideways-scroll: walked 320, 390, 719, 721, 1023, 1025, 1279, 1281 and 1440 × 100/125/150/200% text × light and dark, with a classic 15 px scrollbar: 72 of 72 have scrollWidth equal to clientWidth. Only the shared code block scrolls inside itself, at 721 px and below (for the 390 job). The CSS uses rem and em queries only.
- Mock: lives in src/screens/design-preview/T-009 and the real src/components/ui is untouched. DocsShellDraft is the real DocsShell plus one CONTENT line and its import.
- Checks: eslint on the mock exits 0, `pnpm typecheck` exits 0. The impeccable detector on the mock finds nothing ([]).
Checklist: A1 ✓ A2 ✗ (D-O1, D-O3) A3 ✓ (new page) A4 ✗ (D-O2) A5 ✓ B6 ✓ (colours all tokens; D-Y2 weights) B7 ✓ B8 ✓ B9 ✓ C10 ✓ C11 ✓ (24 px; Medium by the spacing exception, stated and shown) C12 ✓ (Button's approved spinner timings, reduced motion) D13 ✓ D14 ✓
Unverified:
- The keyboard focus look (Active on :focus-visible, and the ring on a disabled button that keeps focus). Orca's tab has no window focus, so I checked these from the CSS rules and Pixel's pictures only.
- Forced colours, not emulated in Orca.
- Figma values. I compared them with Pixel's saved read (189-3646.md, 12:38Z) and did not read the file live again (tool: code).
- The impeccable browser overlay was not run.
- shots: none · I looked at 3 of Pixel's pictures for visual-only items.
- Outside this card: the shell's Mode, Neutral and Theme controls report ok:false on bridge act and apply late. URL parameters work.
