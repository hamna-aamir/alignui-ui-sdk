# T-001 history

## Design QA · 2026-12-02
Mode: FULL
Verdict: PASS WITH NOTES
🔴 Blocking (0)
🟠 Important (2)
- D-O1 · Every `<code>` chip on the page (token names, aliases, collection names, about 470 of them, in both mode columns) takes its background from UI SDK's `code` default, `--ui-muted` (light-dark(oklch(0.967 0 0), oklch(0.226 0 0))), not from an AlignUI token, so the docs page for colour tokens shows an off-system grey that also stays pure grey under Slate · evidence: node_modules/@ui-sdk/core/dist/web.css:101-104; orca eval on `.cp-page code` → background oklch(0.967 0 0) light, oklch(0.226 0 0) in the Dark column · fix: in colours-page.css give `.cp-page code` a token background (e.g. `var(--bg-weak-50)`, or none) and colour, until T-004 maps --ui-muted to AlignUI tokens.
- D-O2 · The copy buttons on token names are below the 24 px web minimum (standing design rule "Touch targets"; WCAG 2.2 2.5.8): `.cp-copy` 21 px tall at 1440 and at 390 (162 buttons) · evidence: orca eval getBoundingClientRect, cp-copy min 127×21 at both widths · fix: `min-block-size: calc(var(--cp-s) * 6)` (24 px) on `.cp-copy`, content centred.
🟡 Polish (2)
- D-Y1 · The five flag links in the Semantic callout are 15 px tall (inline in a list, so WCAG's inline exception arguably covers them; subjective) · evidence: orca eval, A min 138×15 · fix: block padding to reach 24 px, or leave as inline text.
- D-Y2 · The copy-failed message says "Select the name and copy it", but the `var(--…)` name exists only as the content of the copy button, and browsers do not readily start a text selection inside a button (not tried with a real pointer; subjective) · evidence: ColoursPage.tsx:276, TokenName at ColoursPage.tsx:72-79 · fix: name a selectable source in the message (e.g. show the var() text in the status line itself so it can be selected there).
Checklist: A1 ✓ (7/7 criteria visible; values-vs-Figma unverified, see below) A2 ✓ (questions.md answers: Gray+Blue default, site-wide, slips kept and flagged, social/overlay raw, gradients out) A3 n/a (no existing screen) A4 ✓ (no invented terms; shell copy is the stand-in's) A5 ✓ (flag list jumps to the row; copy on click) B6 ✗ D-O1 (no raw colour in authored code: grep finds none outside colors.draft.css) B7 ✓ (only UI SDK SegmentedControl/Field, in the stand-in) B8 ✓ (mock in its task folder, colors.draft.css a draft, src/theme and src/components/ui untouched) B9 ✓ (all 137 semantic tokens have Light and Dark; 539 declarations = 189 + 2×12 + 2×137 + 4×13; copy done/failed states) C10 ✓ C11 ✗ D-O2 (text contrast: 0 failures over 16 mode/neutral/theme combos, computed in the browser from the rendered token colours incl. oklch) C12 ✓ (no motion of ours; segmented indicator 200 ms UI SDK default) D13 ✓ D14 ✓ (impeccable detector clean on ColoursPage.tsx and MockFrame.tsx)
Evidence (text, shots: none): 351/351 tokens on the page (162 table rows + 189 ramp steps, no duplicates); faults at 1440 and 390: none (no horizontal scroll; only the visually hidden table captions clip, on purpose); flag links (3 of 5 tried) land the row 24 px from the top at 390, note + marker in the flagged mode only; the 5 slip declarations in colors.draft.css match figma-slips.ts; html data-theme=purple, neutral=slate, mode=dark → Primary base #7D52F4, bg/white-0 Dark #0E121B, then back; lint 0, typecheck 0, test 2/2.
Unverified: colors.draft.css against the AlignUI Figma file (names and 351 values in every mode): this Check session had no Figma tool (figwright not loaded in this Orca profile, official Figma MCP not signed in); asked Nova (ops), no answer, so Pixel's own live check (5,616 values, 0 mismatches) stands unconfirmed by Check. shots: none · visual-only items not checked. impeccable critique ran in one context (Orca job, no subagents), not its usual two.
Recommend full audit next: no; a PARTIAL that adds the Figma value comparison once Figma can be read.

## 2026-12-02 · Design: rework, pre-check and hand-off fixes (finished)
Rework change list:
- D-O1 → colours-page.css (`.cp-page code` drops UI SDK's --ui-muted chip: no background or padding, colour inherited from the token text; prose code in `.cp-page-head p`, `.cp-layers span`, `.cp-note`, `.cp-flag` gets a chip on var(--bg-weak-50))
- D-O2 → colours-page.css (`.cp-copy` min-block-size calc(var(--cp-s) * 6) = 24 px, align-items center)
- D-Y1 → colours-page.css (`.cp-callout a` inline-flex, min-block-size 24 px; the list gap 4 px → 0 so the list keeps its rhythm)
- D-Y2 → ColoursPage.tsx (useCopy keeps the button that copied; a failed copy no longer times out; new CopyStatus: the status line plus a read-only field holding the var(), focused and selected, and Close; Close or Esc returns focus to that button; a browser without navigator.clipboard counts as failed), colours-page.css (`.cp-live` wrapper, `.cp-live-fix` field and Close, 24 px each, focus ring stroke-white-0, text centred per design rule "Status and retry messages are centred")
Also touched: none
Pre-check:    D-O1 ✓ (orca eval at 1440 and 390: 491 code elements, 0 with an oklch background; 473 none, 18 prose chips = --bg-weak-50, which follows Slate and Dark: rgb(34,37,48) = the resolved token) · D-O2 ✓ (162 .cp-copy, min height 24 at 1440 and 390) · D-Y1 ✓ (5 flag links, min height 24 at both widths) · D-Y2 ✓ (clipboard made to reject: field shows var(--bg-white-0), focused, selection 0–17 of 17; still there after 2.6 s; Esc → focus back on "Copy var(--bg-white-0)"; Close → focus back on "Copy var(--text-strong-950)") · steps on the touched screens: acceptance 7/7 unchanged (no colour value added: chips and status use tokens only) · states: copy done, copy failed ✓ (new shot) · standing rules: none yet in lessons.md; design rules "Touch targets" ✓, "Status and retry messages are centred" ✓ · system ✓ (contrast from tokens: prose chip text sub-600 on weak-50 #5C5C5C/#F7F7F7 6.4:1, field text strong-950 on white-0, Close and status white-0 on strong-950) · keyboard ✓ (new stops: field, Close, in that order; Esc leaves; focus ring in CSS, not seen in a shot) · walked ✓ (fail, then copy another token: the new status replaces it; no horizontal scroll at 390) · lint 0, typecheck 0, test 2/2
Shots retaken: 11 of 13, plus 1 new (14 in all)
Hand-off fixes (station 4, after approval; no QA round, as Nova decided):
- D-O3 → colours-page.css (`.cp-section` is a size container; `.cp-ramp-grid` repeat(auto-fill, minmax(288px, 1fr)); base palette 12 → 6 → 4 columns by @container at 724 and 340 px, replacing the 720 px viewport query for ramps; one class so the alpha ramps keep 5 columns)
- D-Y3 → colours-page.css (`.cp-live:has(> p:empty)` no padding, no background instead of display: none)
Also touched: at 1024 the base palette now shows 6 columns: its 12 were 45 px wide and every hex overflowed (same cause as D-O3)
Pre-check:    D-O3 ✓ (orca eval at 721, 900, 1024, 1440, 390: 0 of 189 steps under 24 px, min 52.9; 0 hex overflowing; 0 of 167 copy buttons/flag links under 24 px at 721 and 900; 1440 and 390 step widths same as approved, 79.3/58.7 and 53.0/65.2; no horizontal scroll) · D-Y3 ✓ (empty region 0 × 0, transparent, role=status aria-live=polite in the tree; Copied and copy-failed both seen after the change) · lesson 2026-12-02 (widths above each breakpoint) ✓ · lint 0, typecheck 0, test 2/2

## 2026-12-02 · Design QA (finished)
## Design QA
QA passes: 2 · fails: 0 · last full: 2026-12-02 · re-checks since full: 1
CHECK · T-001
## Design QA · 2026-12-02
Mode: PARTIAL (re-check 1, since full pass 2026-12-02)
Verdict: PASS WITH NOTES
Findings re-verified:
| id | was | now |
| D-O1 | 🟠 | fixed · evidence: 491 `.cp-page code`; non-prose background transparent, 18 prose chips = --bg-weak-50 (#F7F7F7 light, #222530 dark Slate); 0 code elements under 4.5:1; 1440 and 390 |
| D-O2 | 🟠 | fixed · evidence: 162 `.cp-copy`, min height 24 at 1440 and 390 |
| D-Y1 | 🟡 | fixed · evidence: 5 flag links, min height 24 at 1440 and 390 |
| D-Y2 | 🟡 | fixed · evidence: clipboard rejecting, and absent: field holds the var(), focused, fully selected, still there after 3 s; Esc and Close return focus to the token that was copied; field/Close 26 px at 1440, 26/24 at 390; text 18.7:1 light and dark; success message leaves on its own |
🔴 Blocking (0)
🟠 Important (1)
- D-O3 · New, outside the change list. Alpha-ramp copy buttons are narrower than 24 px at viewports between the 720 px breakpoint and about 900 px (standing design rule "Touch targets"; WCAG 2.2 2.5.8) · evidence: orca eval on `.cp-step`: width 721 → 189 buttons under 24 px, min 10.8; 900 → 66, min 22.7; 1024, 1440 and 390 → none (the target devices pass). The breakpoint follows the viewport, so the docs shell's sidebar would likely widen the range (not seen: the shell is T-005's) · fix: in colours-page.css let `.cp-ramp-grid` drop columns by available width, e.g. `grid-template-columns: repeat(auto-fill, minmax(calc(var(--cp-s) * 60), 1fr))`, and give the 12-column ramps the 6-column layout while a step would be under 24 px (a container query).
🟡 Polish (1)
- D-Y3 · `.cp-live` is `display: none` while its status paragraph is empty, so the live region is not in the accessibility tree before "Copied …" is written and some screen readers may not announce it (WCAG 2.2 4.1.3; subjective, no screen reader tried) · evidence: colours-page.css `.cp-live:has(> p:empty)` · fix: keep the region rendered and hide only its look when empty (no padding, no background).
Checklist: B6 ✓ (no hex/rgb/oklch in colours-page.css or ColoursPage.tsx) B9 ✓ (copy done and copy failed seen; dark and light) C10 ✗ D-Y3 C11 ✗ D-O3; all other items carried
Figma comparison (unverified last pass): ✓ figwright get_variable_defs, read only, file "Align UI ✦ Design System [2.0] (Copy) UISDK". 351 COLOR variables = 351 code names, 0 missing, 0 extra, naming rule holds; 539 values over every collection mode (189 + 137×2 + 13×4 + 12×2), aliases compared as aliases: 0 mismatches (a deliberately altered copy was caught). Alpha compared to two decimals, the file's stated rule. 0 official Figma calls.
Mechanical: lint 0 · typecheck 0 · test 0 (2/2)
Unverified: focus rings with real Tab and screen-reader announcements (not tried). shots: none · visual-only items not checked.
Recommend full audit next: no; D-O3 is outside the rework (target widths pass), a PARTIAL covers it if it goes back.

## 2026-12-02 · Build: job 1 verification and tests broken once
Verified: job 1 only · dev :3400/design-system/colours in Orca at 1440: 189 steps, 162 token rows, red-500 #FB3748, bg-white-0 Dark #171717, state-white-dark Dark #3FDEC9 (teal/400 slip kept); html set to dark/slate/purple → Primary caption "Purple", primary-base #7D52F4, page bg #0E121B; 390: no horizontal scroll
Tests broken once: slip value changed in colors.css → red; trailing-slash strip removed → red; focus return on Esc removed → red; no-clipboard check removed → red; all put back, 14/14

## 2026-12-02 · Build: checklist
Checklist:
- Screens and states: Colours page, every hand-off state at 1440 and 390, light and dark, Slate + Purple, flags (Orange), copied, copy failed, plus widths 721/741/900/1024: the 22 job 2 .txt files; job 3 re-read at 390/721/741/900/1024/1440 (colours-precheck-web-light.txt). Empty, loading, error n.a.: tokens are bundled CSS, nothing loads.
- Design system: colours tokens only (src/theme/colors.css, 351 tokens; grep finds no colour value elsewhere in src but a doc comment and test inputs); no component needed in src/components/ui (page parts stay page-local per spec); draft promoted (colors.draft.css → src/theme/colors.css), mock screen moved to src/screens/design-system/colours/, design-preview/T-001 deleted, no *Draft name left (grep).
- Platform and accessibility: design-rules Touch targets ✓ (0 under 24 px at 6 widths); contrast from tokens as approved (Copied 10.9:1, focus ring 17.9:1, prose chips 6.4:1); copy status is a polite live region rendered while empty (D-Y3); failed copy keeps a focused, selected field and returns focus on Close/Esc; no motion of ours; focus ring in CSS, real Tab not seen (orca's Tab does not trigger :focus-visible).
- Feel pass: back: a link to #token-* and history back return to the page (colours-feel-web-light.txt); last row reachable, nothing cut at an edge, no horizontal scroll at 390 (precheck .txt); helper text true: Primary lede follows data-theme; colour meanings from tokens only; keyboard dismiss, sheets, uploads n.a. (no input, sheet or upload on the page).
- Checks: lint 0 · typecheck 0 · test 14/14 (4 files) · build ✓ · e2e: not run, no CI.
- Shots: shots: none · a .txt per state, 23 files, faults none in each.

## 2026-12-02 · Build: rework (B-O1, B-Y1, B-Y2, finished)
Rework change list:
- B-O1 → src/screens/design-system/colours/colours-page.css · ramp container breakpoints 724px/340px → 45.25rem/21.25rem; new rem steps only enlarged text reaches: base 3 cols < 15rem, 2 < 11rem, alpha 3 a row < 18rem; `.cp-ramp-grid` minmax(min(100%, 18rem)); stacked table media 720px → 45em; stacked row's two value cells one a line < 15rem (the 390/200% overflow left after the ramps were fixed came from them: 2 × 237 px in 359) · evidence: shots/colours-rework-b-o1-web-light.txt
- B-Y1 → src/screens/design-system/colours/colours-page.css · `counter-reset: layer` deleted
- B-Y2 → src/screens/design-system/colours/ColoursPage.test.tsx · new test: data-theme=pink, data-neutral=beige, data-mode=sepia → Blue primary table, "Gray neutral and Blue theme" lede, neutral cells data-mode light
Also touched: project-management/nova/tasks/T-001/shots/colours-rework-b-o1-web-light.txt (new proof)
Pre-check: B-O1 ✓ 390 at 200%: page 375 = viewport (was 584), 0 hexes spill (was 123), 0 steps under 24 px; at 100% 320/390/721/741/900/1024/1440 keep their columns, min steps (51/53/59…) and thead state from the earlier proof: no visible change; 1440 at 200% clean · B-Y1 ✓ grep `counter` in colours-page.css: none · B-Y2 ✓ broken once (pick() returning the raw value) → red, put back → green · standing rules: none in lessons.md; lessons 2026-12-02 ✓ (rem/em breakpoints, 390 at 200% walked; widths above each breakpoint 721/741/900 walked) · used twice / hostile input n.a. (CSS and one test) · checks: lint ✓ (0) typecheck ✓ test ✓ (15 tests, 4 files) · not fixed, outside B-O1: at html 200% 721/741 overflow 11/5 px (unstacked table; a real browser text setting stacks it via the 45em media query, html font-size can't) and 320 at 200% 10 px (a flagged alpha row's value cell); no CSS layout test (jsdom has no layout)

## 2026-12-02 · Log
- 2026-12-02 · INTAKE opened from R-001
- 2026-12-02 · station 1 · Pixel · model: opus · scope: colour tokens light+dark, foundations page colour section 1440
- 2026-12-02 · scope change mid-design: R-002 approved, colour section becomes the Colours docs page content inside T-005's docs shell; Pixel told
- 2026-12-02 · team answered Pixel's 4 questions (questions.md): Gray+Blue, site-wide switch (T-005), slips copied and flagged, social/overlay raw, gradients to T-003
- 2026-12-02 · station 1 done · Pixel · 23% · 229k context · 11.9M processed · 78 calls · pre-check gate passed · 5a: not needed · plain CSS custom properties, no new library
- 2026-12-02 · station 1 · Pixel · Colours page designed (tokens + page content); ready for DESIGN QA
- 2026-12-02 · station 1 round 2 · Pixel · answers applied: slips flagged on the page, Neutral/Theme preview follows the site-wide control (stand-in in MockFrame); 13 shots; ready for DESIGN QA
- 2026-12-02 · station 1 round 2 done · Pixel · 13% · 132k context · 3.5M processed · 35 calls · pre-check gate passed (7/7)
- 2026-12-02 · station 2 · Check · model: opus · mode: FULL · first review at this station
- 2026-12-02 · station 2 · Check asked Nova (ops): no Figma tool in this session (figwright not loaded, official Figma MCP not signed in), so colors.draft.css can't be compared with Figma yet
- 2026-12-02 · station 2 done · Check · Design QA FULL: PASS WITH NOTES · 🔴0 🟠2 🟡2 · Figma comparison unverified (no answer to ops question; decided to finish without it)
- 2026-12-02 · station 2 done · Check · 13% · 130k context · 3.8M processed · 38 calls · PASS WITH NOTES 🔴0 🟠2 🟡2 · Figma comparison unverified (no Figma tool; fixed: keep check: figwright)
- 2026-12-02 · station 3 · Nova · D-O1, D-O2, D-Y1, D-Y2 back to Pixel; then Check PARTIAL (sonnet) adds the Figma value comparison and re-checks the fixes
- 2026-12-02 · station 1 rework · Pixel · D-O1, D-O2, D-Y1, D-Y2 fixed in the mock; 11 shots retaken + 1 new (copy failed); ready for Check PARTIAL
- 2026-12-02 · station 1 rework done · Pixel · 13% · 127k context · 2.9M processed · 31 calls · pre-check gate passed
- 2026-12-02 · station 2 · Check · model: sonnet · mode: PARTIAL · re-check 1 · D-O1, D-O2, D-Y1, D-Y2 + Figma value comparison (unverified last pass)
- 2026-12-02 · station 2 done · Check · 11% · 113k context · 1.4M processed · 16 calls · PASS WITH NOTES 🔴0 🟠1 🟡1 · Figma: 351 names, 539 values, 0 mismatches
- 2026-12-02 · station 3 · Nova · all 7 acceptance items have evidence; D-O3 and D-Y3 are invisible fixes at no target width: they go into the hand-off (Pixel fixes them in the mock while writing it), not another QA round
- 2026-12-02 · station 4 · design approved by Hamna Amir · hand-off: Pixel, model opus, with D-O3 + D-Y3
- 2026-12-02 · station 4 · Pixel · D-O3 + D-Y3 fixed in the mock (checked at 721, 900, 1024, 1440, 390); hand-off written: spec.md + 17 images
- 2026-12-02 · hand-off done · Pixel · 15% · 154k context · 4.2M processed · 38 calls · D-O3, D-Y3 fixed in the mock
- 2026-12-02 · 5a: not needed · plain CSS custom properties and a React page, as the mock already does
- 2026-12-02 · station 5 · Build · model: opus · job 1/3 code and tests · shell not built yet: page mounts at /design-system/colours with a plain pathname switch, T-005 wraps it later
- 2026-12-02 · station 5 job 1/3 done · Build · tokens in src/theme/colors.css, page in src/screens/design-system/colours, lint/typecheck/14 tests/build green; mock folder kept for jobs 2-3
- 2026-12-02 · job 1/3 done · Build · 12% · 118k context · 2.8M processed · 28 calls · all green
- 2026-12-02 · station 5 · Build · model: opus · job 2/3 proof (text) · delete src/screens/design-preview/T-001/ once the hand-off images are confirmed to cover it (it is the mock; the record is handoff/)
- 2026-12-02 · station 5 job 2/3 · Build · text proof done (22 files, faults none); asked Nova: T-005 mock imports T-001, deletion paused
- 2026-12-02 · station 5 job 2/3 done · Build · text proof 22 files, faults none; T-001 mock files kept (T-005 imports them), job 3 deletes them
- 2026-12-02 · job 2/3 done · Build · 14% · 140k context · 4.3M processed · 39 calls · job 3 waits for Pixel to repoint T-005's imports
- 2026-12-02 · station 5 · Build · model: opus · job 3/3 checks, delete T-001 mock, report
- 2026-12-02 · station 5 job 3/3 done · Build · T-001 mock deleted (nothing imported it), lint/typecheck/14 tests/build green, whole-task pre-check and checklist filled; ready for BUILD QA
- 2026-12-02 · job 3/3 done · Build · 9% · 93k context · 2.0M processed · 25 calls · pre-check gate passed
- 2026-12-02 · station 6 · Check · model: opus · mode: FULL · first review
