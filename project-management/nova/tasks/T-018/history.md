# T-018 history

## 2026-12-10

### Design rework
Rework change list:
- D-O1 → switch-page/SwitchPage.tsx:307, Added beyond Figma › Hover on a mouse only now reads "UI SDK’s switch has no hover look; Figma’s Hover is shown only where there is a mouse, as the Button’s, so on a phone a tapped switch doesn’t keep its hover look." (read live on the mock)
- D-Y1 → no change, as Check's fix says (none on this card). Follow-up for Nova: a shell card can give the docs Playground's on/off controls the AlignUI Switch once Switch is built. Noted in spec.md.
Also touched: none
Pre-check:    D-O1 ✓ (copy true of UI SDK: web.css draws no switch :hover; the hover look is Figma's, the mouse-only limit the crew's; lint clean) · D-Y1 ✓ n.a. (no change) · no-sideways-scroll n.a. (one sentence, shorter than before, in a section that wraps; 390 shots show it wrapping in the column) · keyboard and walk n.a. (no control changed)
Shots retaken: 6 of 40 (16 retaken around the change and diffed at threshold 40: added-beyond-figma × 4 and built-on 1440 × 2 replaced; contrast, built-on 390 and api-reference matched and stay)

### Design QA, 2026-12-10
CHECK · T-018
## Design QA · 2026-12-10
Mode: FULL
Verdict: PASS WITH NOTES
🔴 Blocking (0)
🟠 Important (1)
- D-O1 · Added beyond Figma › Hover on a mouse only says "UI SDK shows hover on every device", but UI SDK draws no hover for its switch at all (web.css `[data-slot="switch"]` has no :hover rule; only checked and disabled). The hover look is Figma's, and the mouse-only limit is the crew's (team answer 2026-12-04, Button), so the line misstates the base (standing rule "Helper text is true"; Acceptance 5) · evidence: src/screens/design-preview/T-018/switch-page/SwitchPage.tsx:307, read live; node_modules/@ui-sdk/core/dist/web.css:664-682 · fix: replace that sentence with "UI SDK's switch has no hover look; Figma's Hover is shown only where there is a mouse."
🟡 Polish (1)
- D-Y1 · subjective · the Playground's own "Disabled" control is the docs' UI SDK switch (square, grey), so the Switch page shows two different switches side by side and a reader may take the control for the component · evidence: handoff/switch-playground-web-at-390-dark.jpg · fix: none on this card; once Switch is approved, a shell card can give the docs Playground's on/off controls the AlignUI Switch.
Added beyond Figma, judged against lesson T-008 (team asked, or needed to work):
- Focused · team asked: brief + T-009 answer (a missing focus look takes the Button's ring). Live: Tab + Space gives :focus-visible and track box-shadow = 2 px bg/white-0 gap + 4 px alpha/primary-alpha-10 (#FFF/#335cff·10% light, #0E121B/#784DEF·10% dark); 1.13:1 flagged on the page ✓
- Hover on a mouse only · team asked: 2026-12-04 "Keep, list it" (Button), and the all-components answer to list each added behaviour. The hover look itself is Figma's ✓ (copy: D-O1)
- Reduced motion · needed: standing design rule (Motion) and WCAG 2.3.3. Live with reduce on: thumb transition-property background-color, box-shadow (translate dropped), knob drops scale ✓
- Right to left · needed: the draft slides the thumb with translate, and UI SDK's switch.md:465 asks for it reversed under dir=rtl (UI SDK's own thumb uses margin-inline-start:auto). Live in a dir=rtl wrapper: knob off x 16, on x 4 ✓
- Forced colours · needed: the draft drops UI SDK's 1 px border and draws the track and knob with fill and box-shadow only, which forced colours remove; team kept the same rule on Button (2026-12-04) ✓. Rendering not seen (see Unverified)
- Read the CSS for anything else: cursor not-allowed, the 44 px coarse-pointer ::after (data-slot="switch" kept, @media (pointer: coarse)) and the first-line centring in a label are UI SDK's; opacity 1 on disabled follows Figma. Nothing else added.
Checklist: A1 ✓ (5 acceptance items each on a section: Playground, States + Every state light/dark, Built on, Added beyond Figma, API reference) A2 ✓ (Figma colours exact, plain shadow and 200 ms kept, focus = Button ring, pairs and ring flagged, swt- prefix) A3 n/a (new component) A4 ✓ (no invented terms; one false claim: D-O1) A5 ✓ (Usage: at once vs Checkbox, name the setting, label wrap) B6 ✓ (tokens only; knob shadow plain as Figma; page text from text-style primitives, as built pages do) B7 ✓ (draft on UI SDK Switch + SwitchThumb, every Figma variant) B8 ✓ (mock in T-018 folder, no src/components/ui/Switch*) B9 ✓ (8 Figma variants + Focused, light Gray Blue and dark Slate Purple measured live: track, knob, dot colours and rects equal 385-4086.md, e.g. Hover On dark track/dot #5b2cc9, Pressed knob 10 at (5,5)/(17,5), Disabled bg/white-0 + 1 px stroke/soft-200, no dot; empty/loading/error n/a for a switch) C10 ✓ (role switch, Space flips, Enter submits the form and never flips (toggle-control.js:151), label press flips once, bridge setChecked on the Playground moves its Active picker to "on", disabled refuses "takes nothing") C11 ✓ (32 × 20 passes 2.5.8 by spacing, stated; contrast recomputed: 1.19, 1.53, 1.13:1 flagged; on pairs ≥ 3:1) C12 ✓ (200 ms ease-out, interruptible transitions, reduced motion) D13 ✓ D14 ✓ (D-Y1)
Width walk (iframes, 320/390/721/1025/1440 × 100/150/200% × light/dark, 30 runs): page scrollWidth = clientWidth in all; only the clipped contrast probes (.fc-probes, 1 × 1 clip-path, same on the built Checkbox page) and code blocks scrolling inside their own box run past; every switch grows with text (32×20 → 48×30 → 64×40).
Unverified: forced-colours rendering (Orca's set media has no forced-colors; judged from the CSS); real :hover and :active on a pointer (Orca's pointer can land off the emulated width), judged from the pictures and the CSS.

### Build job notes
Job 1/3 (code and tests): drafts promoted, page moved with imports fixed, registry after checkbox-label, shell CONTENT, App.test PICTURE_PAGES row + rail list, Switch.test.tsx (7 tests: role, ref, Space/Enter, disabled, label press, form off/on/reset, hidden track, picture has no control). Tests broken: track aria-hidden removed → red; root class renamed → Switch.test and App.test red; restored, green. design-preview/T-018/ kept: T-019's mock imports SwitchDraft (delete it once T-019 no longer needs it).
Live (Orca tab, /design-system/switch, real route): bridge setChecked true on Playground "Dark mode" → aria-checked true, Active picker "on", code shows defaultChecked; back to false → off; "Disabled, off" lists disabled, setChecked refused ("takes nothing"); live switch 32 × 20.
Job 2/3 (live walk, proofs) and 3/3 (pre-check), real route in Orca's tab; scripts in spikes/T-018/build2. design-preview/T-018/ deleted (only that folder; grep: nothing in src or T-019 imports it, T-019's mock uses the built Switch.tsx and SwitchPage).

### Log
- 2026-12-10 · NOVA · card opened from R-003 (no. 27), Hamna's pick for the Synergy sign-up screen
- 2026-12-10 · NOVA · station 1 DESIGN · Pixel · model: opus · scope: Switch page, 1440 then 390
- 2026-12-10 · PIXEL · Figma read (figwright, 0 official calls), mock built and walked; ready for design QA
- 2026-12-10 · NOVA · Pixel done (29% · 292k context · 20.9M processed · 107 calls) · pre-check gate passed · station 2 DESIGN QA · Check · FULL (first review) · model: opus · 5a: not needed · UI SDK Switch, plain
- 2026-12-10 · CHECK · design QA FULL: PASS WITH NOTES · 🔴0 🟠1 🟡1 (D-O1 false UI SDK hover line; D-Y1 Playground's docs switch)
- 2026-12-10 · NOVA · Check design QA FULL: PASS WITH NOTES, D-O1 (page wording) + D-Y1 (14% · 135k context · 5.8M processed · 57 calls) · station 3: both go to Pixel with the hand-off
- 2026-12-10 · NOVA · design approved by Hamna. Pixel: D-O1, D-Y1, then hand-off · model: opus
- 2026-12-10 · PIXEL · D-O1 fixed (Added beyond Figma hover line), D-Y1 no change; 6 of 40 shots retaken; hand-off written: tasks/T-018/handoff/spec.md
- 2026-12-10 · NOVA · hand-off done (13% · 132k context · 2.6M processed · 28 calls) · D-Y1 follow-up card (docs Playground on the AlignUI Switch) not opened: nobody asked · Build starts after T-015's commit (shared files)
- 2026-12-10 · NOVA · station 5 BUILD · Build job 1/3 (code and tests) · model: opus
- 2026-12-10 · BUILD · job 1/3 done: Switch and /design-system/switch in, lint/typecheck/256 tests green; design-preview/T-018 kept for T-019
- 2026-12-10 · NOVA · Build job 1/3 done (12% · 116k context · 3.2M processed · 35 calls) · jobs 2-3 next; design-preview/T-018 kept until T-019 is off it
