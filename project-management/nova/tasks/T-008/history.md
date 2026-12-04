# T-008 · history

## Design QA · 2026-12-04 · first review (moved)
CHECK · T-008
Mode: FULL (first review) · scope: Button component and its docs page, 1440, light and dark
Verdict: FAIL
🔴 Blocking (1)
- D-R1 · In the live States row, all five buttons show their label in the docs' grey caption colour, not the button's. Default, Hover, Focus and Pending read "Save" at #5C5C5C on primary-base #335CFF in light (#A3A3A3 on #4D82FF in dark), about 1.6:1, so it can hardly be read. Disabled shows #5C5C5C instead of text/disabled-300 #D1D1D1, so it looks enabled. Every other live button and all 384 pictures are right. Cause: `.dp-states span { color: var(--text-sub-600) }` (src/screens/design-system/docs-page.css:300, the StateGrid caption rule) also hits `.al-button-label`, which sets no colour of its own (components/button-draft.css:33). Only the icons set their colour, at line 48. So any screen with a `span` colour rule above a Button will repaint its label: acceptance 1 fails. Pixel's shots button-states-web-light/dark show it too. · evidence: orca eval of `#states button.al-button .al-button-label`, light and dark (see Checks) · fix: give the label its own colour in the component, strong enough to beat a page rule (`.al-button .al-button-label { color: var(--_fg) }`, specificity 0,2,0). Also narrow the template rule to the caption (`.dp-states li > span`) on Build's change list. Then read the five live labels again in light and dark.
🟠 Important (1)
- D-O1 · The hand-off shots button-states-web-light.jpg and button-states-web-dark.jpg are out of date. They show the old state table: label and icon-only side by side, with the Ghost column running past the frame (to x≈1172; the frame ends at ≈1137). Pixel replaced that layout while reviewing. The live page and button-state-table-web-*.jpg show the stacked cells. The team approves from these pictures. · fix: retake both after D-R1.
🟡 Polish (3)
- D-Y1 · The Overview row and the sidebar still offer "UI SDK theming · Soon: How UI SDK's components take the AlignUI look". That page was R-003 requirement 1, which the team dropped on 2026-12-04 ("No global UI SDK theme"). It is an older registry entry (src/screens/design-system/docs-pages.ts:63), not this task's change, but this task redrafts the Overview. · fix: Nova decides whether the entry goes (product call). Outside this task's change.
- D-Y2 · For the 390 job (out of scope here): short Example labels cut off with an ellipsis. "Save changes" at 320 with 150% and 200% text and at 390 with 200%; "Export" and "Delete" too at 320 with 200%; light and dark. The page itself doesn't scroll sideways. · fix: in the 390 pass, let the example stage give each button its full label (wrap the row, or a smaller sample) before it truncates.
- D-Y3 · subjective: In Do and don't, the Do card stacks Cancel above Save changes at 1440, while the Don't card puts two buttons side by side. The pair differs in layout as well as in emphasis, which blurs the lesson. · fix: show the Do pair side by side (Cancel, then Save changes), like the Don't card.
Not counted (with the team, as briefed):
- Pending: the mock keeps UI SDK's default. Read live: data-pending, aria-busy and aria-disabled at 50 ms; filter opacity(0.6) from about 150 ms; same label, cursor progress; back to normal at about 2 s; hover is off while pending.
- Focus on a disabled button that keeps focus (focusableWhenDisabled): the mock adds the kind's focus ring over the disabled look (button-draft.css:239). On Stroke, Lighter and Ghost it shows no focus stroke.
- Team decision, not a finding: the Filled focus ring is 1.13–1.15:1 in light and 1.09–1.30:1 in dark. On Filled, a keyboard user barely sees focus outside forced colours. It is flagged live on the page, as decided.
Checks:
- Figma read live (figwright, 0 official calls): get_node 129:1422, variables and styles. Byte-identical to Pixel's 09:25 read.
- All 384 variants (3 kinds × 4 styles × 4 states × 4 sizes × icon-only on/off), in light and dark (Gray, Blue), each picture against Figma: height, width (icon-only), radius, padding, gap, fill, 1 px inside stroke, effect, label colour and type (Inter 14/20, 500, −0.084 px, padding 4/4), icon colour and 20×20. All 768 match, with variables resolved per mode. 32 live buttons match too, apart from D-R1.
- Contrast computed on its own from the Figma values: the page's list matches mine. Light: 10 pairs below AA (Error text 3.19–3.66, rings 1.13–1.15). Dark: 11 (white on primary 3.53, Error 3.95–4.32, rings 1.09–1.30). Primary text on alpha/primary-alpha-10 is 4.50, which passes.
- Behaviour: bridge lists 45 entries (the 5 States buttons are c36–c40; Disabled reads disabled). Pressing Pending through act goes pending, then settles. The Size switch moves by ArrowRight. 40 tab stops in main; 0 of 107 pictures can take focus (pairs are role img).
- Standing rule no-sideways-scroll ✓: 320, 390, 719, 721, 1023, 1025, 1279, 1281 and 1440 × 100, 125, 150 and 200% × light and dark, in same-origin iframes. The tab has a classic scrollbar (clientWidth = width − 15). 72/72 have scrollWidth = clientWidth; no element ends past its parent. Code blocks scroll sideways inside, as the approved template (T-005) designed. No px media or container queries; no raw colours in the mock.
- lint exit 0 · typecheck exit 0 · test 68/68 (exit 0)
Checklist: A1 ✗ (D-R1, acceptance 1 on the live states) A2 ✓ A3 ✓ A4 ✓ (D-Y1 is older) A5 ✓ B6 ✓ B7 ✓ B8 ✓ (mock in its task folder; src/components/ui untouched) B9 ✓ (component page: empty, loading and error n.a.; every token has a dark value) C10 ✓ C11 ✓ (28 px minimum; contrast computed, below-AA pairs flagged as decided) C12 ✓ (no motion; Figma draws none) D13 ✓ D14 ✓ · lessons ✓ · Skills used ✓ (WCAG cited)
Unverified:
- shots: none · visual-only items not checked beyond Pixel's pictures and one screenshot of mine.
- Live :hover and :focus-visible were not triggered. The Orca tab has no window focus, and its pointer lands wrong under viewport emulation: a click at 1440 landed at x 1497. Both looks are proved by the CSS rule the 384 pictures share.
- Forced colours not emulated.
- impeccable critique ⚠️ degraded, single context (the Orca job allows no subagents). Detector `detect --json src/screens/design-preview/T-008` → []; no overlay injected.

## Design QA · 2026-12-04 · re-check 1 (moved)
CHECK · T-008
Mode: FULL (rule 5: the component page template changed; re-check 1) · Button page, Overview, template · 1440, light and dark
Verdict: PASS WITH NOTES
Findings re-verified:
| id | was | now |
| D-R1 | 🔴 | fixed · computed, light and dark: the five State labels read rgb(255,255,255) on primary, Disabled rgb(209,209,209) / rgb(92,92,92) = text/disabled-300; all 34 live buttons match Figma (fill, shadow, label and icon colour, type), 0 mismatches |
| D-O1 | 🟠 | fixed · handoff/button-states-web-light/dark.jpg show the stacked state table and own-colour labels, as the live page does |
| D-Y1 | 🟡 | fixed · no "theming" in the sidebar, the Overview or any page text, light and dark |
| D-Y3 | 🟡 | fixed · Do beside Don't; Cancel and Save changes share one row (same top) |
| D-Y2 | 🟡 | open, with the 390 job (not re-checked) |
🔴 Blocking (0)
🟠 Important (1)
- D-O2 · "Added beyond Figma" lists two of the three things the mock adds. A long label in a narrow container is cut with an ellipsis, which Figma doesn't draw (its buttons hug the label), and the page never says so. R-003 requirement 4: the page lists each one. · evidence: components/button-draft.css `.al-button { max-inline-size: 100% }` and `.al-button-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap }`; a live button cloned into a 90 px box stayed 90 px, label 101 px of text in 70 px; no "truncat" or "ellips" in ButtonPage.tsx or pages-draft.tsx · fix: a third entry, "Long labels" (Figma shows no limit; in a narrower space the label ends in "…" and stays the button's full name; one narrow live sample), and "Two looks" under Built on becomes "Three".
🟡 Polish (2)
- D-Y4 · subjective: on a focused disabled button the team's ring is the only focus cue, in every style, and it is as faint as the Filled ring (same tokens: 1.09–1.30:1 dark, 1.13–1.15:1 light). The entry says "so people using a keyboard can see where they are"; in the dark picture the primary ring is barely visible, and the below-AA list names Filled only. The ring stays (team decision). · fix: one sentence in that entry: the ring is faint, see Colour pairs below AA.
- D-Y2 · carried for the 390 job: short Example labels truncate at 320 to 390 with 150 and 200% text.
Checks:
- Figma re-read live (figwright, 0 official calls): set, variables and styles byte-identical to the first read.
- 384 state pictures × light and dark (Gray, Blue) against Figma: height, icon-only width, radius, padding, gap, fill, stroke and effect, label colour and type, icon colour and size: 0 mismatches. Labelled widths see Unverified.
- Added beyond Figma: Pending pressed: data-pending, aria-busy, aria-disabled at 40 ms; opacity(0.6) at 440 ms; "Saving" announced by 1.3 s; back at 2.5 s. Disabled-focus pictures: disabled colours plus each kind's ring, both modes. Tab moves focus to the live focusableWhenDisabled button (aria-disabled). The link from Built on points at the section.
- Overview lists Button under Components; the template has Built on and Added beyond Figma in its page and On this page, light and dark.
- Contrast list re-reads: light 10 of 39 below AA, dark 11 of 39, as before. 43 tab stops in main, none inside a picture. Bridge: 47 entries.
- Standing rule no-sideways-scroll ✓: 3 pages × 320, 390, 719, 721, 1023, 1025, 1279, 1281, 1440 × 100/125/150/200% × light/dark, classic scrollbar (15 px): 216/216, nothing past its parent, no sideways scroller outside code blocks; no px media queries.
- lint exit 0 · typecheck exit 0 · test 68/68 (exit 0)
- impeccable critique ⚠️ DEGRADED: single-context (the job allows no subagents); `detect --json src/screens/design-preview/T-008` → []; no overlay, no snapshot, no scores; no craft 🔴.
Checklist: A1 ✓ A2 ✗ (D-O2) A3 ✓ A4 ✓ A5 ✓ B6 ✓ B7 ✓ B8 ✓ B9 ✓ C10 ✓ C11 ✓ C12 ✓ D13 ✓ D14 ✓ · lessons ✓ · Skills used ✓
Unverified:
- Live :hover and :focus-visible: the Orca tab has no window focus (:focus-visible stayed false after Tab). Proved from the CSS the pictures share.
- Forced colours not emulated. Neutral and theme other than Gray, Blue not re-compared.
- Labelled buttons are 119.3 px wide against Figma's 121 (Medium, "Button"): the text itself renders 43.3 px against 45, the same in the project's `.text-label-small`, so it is not the component's CSS.
Recommend full audit next: omit
