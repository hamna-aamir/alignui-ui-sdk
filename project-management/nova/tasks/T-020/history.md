# T-020 history

## 2026-12-15 · tidy at station 9 COMMIT

### Design QA · 2026-12-15 (full pass, whole block; D-Y1 fixed by the page line, approved at the design gate)
## Design QA · 2026-12-15
CHECK · T-020
Mode: FULL
Verdict: PASS WITH NOTES
🔴 Blocking (0)
🟠 Important (0)
🟡 Polish (1)
- D-Y1 · Unchecking fades in 200 ms where Figma's prototype says 250 ms (Active → Default). This is a departure from Figma, but the page doesn't list it under Added beyond Figma; only the hand-off notes name it. The brief says every way the card differs from Figma is listed on the page. · evidence: choice-card-draft.css:43 (200 ms on the card) and :153 (250 ms only while checked); figma/261-3896.md › Prototype; the Added beyond Figma section has 6 items, none about the duration · fix: add a line under Added beyond Figma ("Unchecking fades in 200 ms, not Figma's 250: CSS takes the duration from the state it goes to"), or have the team accept it at the design gate.
Checklist: A1 ✓ (all 5 acceptance items are on the page: the 24 variants under Every type and state measured live, 360×72, padding 16, gap 14, radius 12, fills, edges, shadows and text colours match the Figma read for Default, Hover, Active and Disabled; bridge reads "Weekly summary (Optional) New" with setChecked; tokens; Playground, States, Usage; Built on and Added beyond Figma) A2 ✓ (Figma's colours exact; 1 px strokes and Spotify #1ED760 are the allowed plain values; the Button's focus ring, listed; pairs below AA flagged live: dark Slate Purple 2 of 7; cbc- prefix; the Radio and Switch Cards are not built, and choice-card is the shared frame) A3 n.a. (a new component) A4 ✓ (Figma's words, demo names and alignui.com addresses; the Badge text "New" shows as NEW through Badge Small's capitals, as the Badge page says) A5 ✓ (the whole card toggles: a real mouse press on the description, sublabel, badge and box each toggles once, and elementFromPoint on the description hits the label's press area) B6 ✓ (no hex or rgb in the drafts or page CSS; only 1 px strokes) B7 ✓ (Checkbox, Badge, Key Icon and Avatar used as built; FieldLabel and FieldDescription from UI SDK) B8 ✓ (git status: only T-020 files in src changed) B9 ✓ (default, hover, active, focus, disabled checked and unchecked, long label, group and indeterminate; empty, loading and error n.a.; dark tokens read live) C10 ✓ (the label names the checkbox, the description sets aria-describedby, the picture is aria-hidden; each live card holds one pressable element, its checkbox button: 15 of 15; Enter matches UI SDK's checkbox.md:995) C11 ✓ (target: the whole card; contrast flags computed live) C12 ✓ (fades on background-color and box-shadow only, 200/250 ms ease-out, focus at once; with the pointer on the card the box takes its own Hover: card #F5F7FA, box 234→202) D13 ✓ D14 ✓ (no generic kit; the motion has a purpose) · lessons: one control ✓ · console: 0 errors or warnings on load, after presses and after the Type list (only Vite debug lines); the only label>button nesting is the shared Playground switch (valid) ✓ · opens with nothing chosen: Basic, unchecked, Label empty with its placeholder ✓ · nothing beyond Figma or UI SDK that isn't needed: with the wrap turned off, the text column drops to 0 px at 320 @200%, so the wrap is needed; forced colours follow the other 18 components ✓ · names at 320 and 390, 100 and 200%: sw = cw, nothing past its card, no name broken; only the unbroken addresses wrap (synergy.alignui.com, james@ and sophia@alignui.com), as no-sideways-scroll asks ✓ · typecheck, lint and the 4 T-020 tests pass
Unverified: focus ring live (Orca's tab has no window focus, so :focus-visible can't match; the CSS is read and matches the Primary Button's token)

### Build QA · 2026-12-15 finding B-Y1 (not sent back; lesson written)
- B-Y1 · The Space test passes on the click alone: it fires `fireEvent.click(box)` after the Space keyDown and keyUp and checks the state only after that, so it would stay green if Space did nothing (lesson T-018). It copies Checkbox.test.tsx:24-35, as spec.md asked, and Space works live (below). · evidence: src/components/ui/CheckboxCard.test.tsx:61-71 · fix: assert `aria-checked` between the keyUp and the click, with a comment that jsdom has no native Space→click, or rename the test to "Enter never toggles it". Test only; the same fix would apply to Checkbox.test.tsx.

### Log lines before the last 5
- <ISO time> · INTAKE opened
- 2026-12-14 · NOVA · card opened from R-003 (no. 23), next in the approved order; Hamna asked for auto mode
- 2026-12-14 · NOVA · station 1 DESIGN · Pixel · model: opus · 5a: not needed · UI SDK Checkbox, as T-016 already uses
- 2026-12-14 · PIXEL · paused at Nova's request: Figma read saved, mock built and partly checked; what is left is numbered in Design
- 2026-12-14 · NOVA · paused by Hamna (33% · 334k context · 7.5M processed · 33 calls) · on resume: Pixel finishes the numbered list in Design, from item 1
- 2026-12-15 · NOVA · resumed after the pause · station 1 DESIGN · Pixel · model: opus · finish the numbered Left list
- 2026-12-15 · PIXEL · station 1 done: walk re-run clean at 320/390, dark and phone looked at, focus ring proven from CSS, Back and console per Type clean, self-review (reduced-motion rule removed), 40 hand-in pictures in handoff/
- 2026-12-15 · NOVA · Pixel done · 18% · 179k context · 9.7M processed · 74 calls · pre-check gate passed
- 2026-12-15 · NOVA · station 2 DESIGN QA · Check · model: opus · mode: FULL · first review at this station
- 2026-12-15 · NOVA · Check done · 13% · 129k context · 4.9M processed · 49 calls · PASS WITH NOTES, D-Y1 only
- 2026-12-15 · NOVA · station 3 · 5/5 acceptance with evidence; D-Y1 (200 ms unchecking not listed on the page) goes to the gate; Pixel adds its line with the hand-off · station 4 DESIGN GATE: asked Hamna
- 2026-12-15 · NOVA · design approved by Hamna · hand-off: Pixel · model: opus · add D-Y1's line on the page
- 2026-12-15 · PIXEL · hand-off written: D-Y1 line on the page, spec.md + 42 pictures (40 gate shots reused, 2 added) in tasks/T-020/handoff/
- 2026-12-15 · NOVA · hand-off done · 16% · 157k context · 4.0M processed · 35 calls · D-Y1 listed on the page
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 1/3 code and tests · 5a: not needed (UI SDK Checkbox, as T-016)
- 2026-12-15 · NOVA · Build job 1/3 done · 12% · 118k context · 3.2M processed · 33 calls · lint, typecheck, 300 tests green
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 2/3 text proof (shots: none)
- 2026-12-15 · BUILD · job 2/3 done: 10 text proofs in tasks/T-020/shots/, 0 misses, 0 faults, console clean, real page = mock (0 style differences)
- 2026-12-15 · NOVA · Build job 2/3 done · 15% · 152k context · 5.7M processed · 50 calls · 10 text proofs, 0 misses
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 3/3 checks, pre-check (whole task), report
- 2026-12-15 · BUILD · job 3/3 done: lint, typecheck, 300 tests green; pre-check 5/5 for the whole task; Back on the real route goes back a page with the list closed, as on Checkbox Label and Dropdown Items
