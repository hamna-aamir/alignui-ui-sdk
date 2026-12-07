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

## Design QA · 2026-12-04
CHECK · T-009 · Compact Button and its page, 390, light and dark
Mode: PARTIAL (re-check 1, since full pass 2026-12-04)
Verdict: PASS
Findings re-verified:
| id | was | now |
|---|---|---|
| D-O1 | 🟠 | fixed · live at 390 through the bridge: Primary gives button and icon rgb(51,92,255), code `color="var(--primary-base)"`; Text around it gives the parent's rgb(23,23,23), code `color="inherit"`; API row `color` present |
| D-O2 | 🟠 | fixed · CompactButtonPage.tsx:424 "Here the edge is drawn as an inset shadow, …" |
| D-O3 | 🟠 | fixed · "Hover on a mouse only" listed, same words as button/ButtonPage.tsx:415-417 (team kept it) |
| D-Y1 | 🟡 | fixed · snippet opens with "// CloseIcon stands for your own icon component …" (read live) |
| D-Y2 | 🟡 | fixed · no raw font-weight number left in compact-page.css |
| D-Y3 | 🟡 | fixed · CompactButtonPage.tsx:416-417 aria-describedby="cp-close-why"; focusableWhenDisabled API row says to point it at the reason |
🔴 Blocking (0)
🟠 Important (0)
🟡 Polish (0)
Evidence (390):
- no-sideways-scroll: own walk 320, 321, 360, 390, 430, 721, 1025, 1281 × 100/125/150/200% text × light/dark, classic 15 px scrollbar: 64/64 scrollWidth = clientWidth, nothing past the page edge, no text out of a control. Only code blocks scroll inside themselves (as on the Button page); the only box wider than its parent is the shell's full-bleed contents bar. CSS queries are em and rem only (spikes/T-009/check/walk390-check.txt).
- Selects open inside the screen: Style and Icon at 390 100% light, and Style, Size, Icon at 200% dark; no inner sideways scroll.
- Targets: only the 20 px Medium samples (spacing exception, stated on the page) and the 32 × 18 switch tracks, whose labels are 152 × 36, are under 24 px.
- Pictures: 12 of the 24 shots opened, every section once, light or dark: nothing clipped or overlapping; the state table reads as labelled rows.
- Checks: `pnpm lint` 0, `pnpm typecheck` 0, `pnpm test` 0 (12 files, 79 tests).
Checklist: B6 ✓ B9 ✓ C10 ✓ C11 ✓ (targets re-read; contrast carried, the dark 390 shot reads 15/15 pass) · others carried
Unverified:
- A real phone and the browser's own text-size setting: 390 was an emulated width and text size the preview's `?text` aid.
- Keyboard focus look and forced colours: as in the full pass (Orca can't show them).
- Pending on press was not pressed again at 390 (no file changed since the full pass; Pixel's 390 pre-check covers it).
- The Size select at 390 100% did not open on one Orca click (it opens at 200%); not treated as a fault.


## Design QA · 2026-12-07
CHECK · T-009 · Link Button and its page, 1440 and 390 (360, 320), light and dark
Mode: FULL
Verdict: PASS WITH NOTES (live Figma compare not done: see Unverified)
🔴 Blocking (0)
🟠 Important (1)
- D-O4 · The focus ring is below 3:1 and the page does not say so. Outer ring against the page: light neutral 1.14, primary 1.13, error 1.15:1; dark (Slate Purple) 1.28, 1.08, 1.08:1; the inner 2 px is the page colour. With underline on, Black, Primary and Error show only this ring on focus, while "Focus ring" says it lets keyboard users see where they are. "Colour pairs below AA" reads labels only. Brief: a pair below AA is flagged on its page; the Button page flags its ring (ButtonPage.tsx:202-207, 345, 397) · evidence: computed box-shadow on the Focus pictures; LinkButtonPage.tsx:189-215, 362, 397 · fix: keep the ring as approved ("Ring on all"); add the ring to the live contrast read (3:1, 1.4.11) and its lede, and say in "Focus ring" that it is faint, as the Button page does.
🟡 Polish (1)
- D-Y4 · (subjective) Usage › Modifiable reads as if Figma's guideline says "white by default … or inherit"; the guideline only says other colours can be applied · LinkButtonPage.tsx:19 · fix: attribute only the changeable colour to the guideline.
Evidence:
- 40 Medium pictures, computed styles, light Gray Blue and dark Slate Purple, against the saved read: 20 px, 14/20 -0.6% weight 500, gap 4, icons 20, colours and underline per state, ring on Focus only.
- Live: pending holds 122 px with a leading icon, grows 98 to 122 px without, spinner 20 px, label kept; code follows the controls and escapes quotes, braces and <; Modifiable Primary = --primary-base; disabled link aria-disabled and tabindex -1; Style select open, browser Back closes it, page kept.
- no-sideways-scroll: 320, 360, 390, 721, 1025, 1281, 1440 x 100/200% x light/dark: no page overflow, nothing past the edge; only code blocks and, at 320-360 @200%, the one-line stage and cells scroll inside themselves. Overlay scrollbar only.
- 6 of the 44 shots opened: nothing clipped or overlapping. pnpm lint 0, typecheck 0, test 0 (82).
Checklist: A1 ✓ A2 ✗ (D-O4) A3 ✓ (new page) A4 ✓ A5 ✓ B6 ✓ (icon sizes raw, declared) B7 ✓ B8 ✓ B9 ✓ C10 ✓ C11 ✗ (D-O4; 20/16 px targets use the inline or spacing exception, said on the page) C12 ✓ D13 ✓ D14 ✓
Unverified:
- Figma live: every get_node, screenshot and navigate_to_page call timed out (page not loaded; only get_metadata answered). Asked; the coordinator had stopped, so judged against the saved read of 2026-12-04. Any change made in Figma since, annotations, Small pictures against the file, and the page's first quoted guideline sentence (not in the saved read) are unchecked. To check: open Base Components > Button in Figma desktop and re-read 168:4889 and 2972:34659.
- Small (16) pictures not re-measured; keyboard focus on live controls (Orca cannot trigger :focus-visible) and forced colours: from CSS only.
- Agent bridge: live buttons listed; presses in this pass were DOM clicks.
- impeccable critique not run (checked by hand); classic scrollbar and 125/150% text not walked (Pixel's walk covers them); a real phone.

## Design QA · 2026-12-07 · Link Button PARTIAL re-check 1
CHECK · T-009 · Link Button rework 1 and the live Figma compare
Mode: PARTIAL (re-check 1, since full pass 2026-12-07)
Verdict: PASS
Findings re-verified:
| id | was | now |
| D-O4 | 🟠 | fixed · live: the ring is in "Colour pairs below AA" at 3:1 (light 1.14, 1.13, 1.15; dark Slate Purple 1.28, 1.08, 1.08, Modifiable 1.28), the lede names 1.4.11, "Focus ring" says it is faint and its link lands on #contrast without a reload, focus on the heading |
| D-Y4 | 🟡 | fixed · LinkButtonPage.tsx:19 gives the guideline only the changeable colour; matches the live guideline text |
🔴 Blocking (0)
🟠 Important (0)
🟡 Polish (0)
Evidence:
- Figma live (figwright, 0 official calls), 168:4889: all 80 variants match the saved read (20/16 high, gap 4, icons 20/16, text and icon variables, underline per state, no fill, stroke, effect or radius); properties and defaults match; no annotations. 2972:34659: both quoted guideline passages are in the file.
- Small (16) pictures, light: 40/40 are 16 px, 12/16 weight 500, gap 4, icons 16.
- Change list: 320, 390, 721, 1440 x 100/200% x light/dark: 16/16 no page overflow, nothing in #contrast, #added-beyond-figma or the Usage figure past the edge. No CSS or value changed for D-O4/D-Y4. lint 0, typecheck 0, test 0.
Checklist: A2 ✓ B6 ✓ B9 ✓ C10 ✓ C11 ✓ (ring below 3:1, kept by team decision and now flagged); other items carried
Unverified: keyboard focus on live controls (Orca cannot trigger :focus-visible) and forced colours: from CSS only; classic scrollbar not walked this pass; a real phone; Small colours measured at Medium only in the full pass (Figma's variables are identical across sizes).


## Design QA · 2026-12-07 · Fancy Button (D-O5, D-Y5 since fixed)
CHECK · T-009 · Fancy Button, 1440 and 390 (360, 320)
Mode: FULL
Verdict: PASS WITH NOTES
🔴 Blocking (0)
🟠 Important (1)
- D-O5 · In dark mode the Neutral kind's Hover and Focus fills look the same as Default: its fill is bg/strong-950 (#FFFFFF in dark) and the sheen is white, so hover shows nothing and keyboard focus is only the ring (1.30:1 Dark Gray, 1.28:1 Dark Slate). The page says "the sheen brightens" / "sheen turned upside down, brighter at the bottom" and never says this; "Focus fills + ring" was answered with no note of it (WCAG 2.4.7). · evidence: handoff/fancy-button-state-table-web-dark.jpg (Neutral column), computed --bg-strong-950 #FFFFFF, fancy-button-draft.css:109-125 · fix: keep Figma's colours; say it under Added beyond Figma › Focus and in the Neutral usage note, and Nova asks the team whether dark Neutral focus needs something more visible.
🟡 Polish (1)
- D-Y5 · (subjective) the second Don't reads as an instruction ("Give Cancel a loud kind too."), unlike the first, which describes the picture · evidence: FancyButtonPage.tsx Guidance item 4 · fix: "Cancel in a loud kind too. …".
Evidence:
- Figma live (figwright, 0 official calls): set 181:5291 (36 variants), intro and Guidelines identical to the saved read; no annotations; both quotes are in the file.
- Table pictures, Medium in 4 appearances, Small and X-Small in Dark Gray Blue: height, padding, radius, gap, icons, text style, fill, stroke, shadow and colours match; width 119/115/111 vs 121/117/113 is text rendering.
- Contrast read live: 9 of 16 below AA in the 4 appearances, all listed on the page. Focus = file's focus fill + kind ring; Basic = strong edge + neutral ring, as answered.
- 390: 19 live buttons; DOM press on Pending → data-pending, aria-busy, spinner 20 px, width 119 held, ends after 2 s; Back closes the Kind select, page kept; Table size X-Small → 32 px; contrast link no reload.
- no-sideways-scroll ✓ 320, 321, 390, 721, 1025, 1281, 1440 x 100-200% x light/dark, classic scrollbar: 56/56; only code blocks and, at 320/321 @200%, the Playground stage and a table cell scroll inside; no px queries. lint 0, typecheck 0, test 0.
- Note, not a finding of this page (Pixel's report, not re-run): the agent bridge's press does not start UI SDK's pending, here and on Link Button.
Checklist: A1 ✓ A2 ✓ A3 ✓ (new page) A4 ✓ A5 ✓ B6 ✓ B7 ✓ B8 ✓ B9 ✓ C10 ✗ D-O5 C11 ✓ (below-AA pairs Figma exact and flagged) C12 ✓ D13 ✓ D14 ✓
Unverified: keyboard focus on live controls (Orca cannot trigger :focus-visible) and forced colours: from CSS and pictures only; a real phone; 390 shots sampled (2 of 22 opened), 1440 sampled (4 of 22); impeccable critique not run, craft judged by hand.

