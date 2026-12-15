# T-021 history

## 2026-12-15 · moved at station 9 COMMIT

### Design: open question (answered at the design gate: "Fade both")
- The built Checkbox doesn't fade, but its Figma prototype has the same 200 ms dissolves as the Radio's (read 2026-12-15, tasks/T-021/figma/515-4242.md › Prototype). Radio follows Figma, so a Checkbox and a Radio side by side in one form will differ (one snaps, one fades). Keep the Radio's fades and give the Checkbox its fades in a card of its own, or drop the Radio's to match the Checkbox?

### Design: rework change list (D-Y1)
- D-Y1 → radio-page/RadioPage.tsx: Usage › Groups names the group with a field label (FieldLabel), a legend (FieldSet and FieldLegend), aria-label, or aria-labelledby pointing at a heading ("a heading alone names nothing"); API reference › RadioGroup aria-label: "when no field label or legend names it. To name it with a heading, point aria-labelledby at the heading instead." (UI SDK radio.md › Usage, › Fieldset and Legend)
Also touched: none (no CSS, no component; the Radio Label page and checkbox/CheckboxPage.tsx:219 untouched)
Pre-check: D-Y1 ✓ (both lines read in the page; 320 and 390 × 200% × light/dark with a classic scrollbar: sw = cw, no Usage or API cell past its box, console 0; mock tests 9/9, typecheck 0, eslint on T-021 0)
Shots retaken: 10 of 80 (all 40 Radio shots retaken and diffed; the 10 whose content changed replaced, 30 kept as sub-pixel or the same)

### Design QA (FULL, PASS WITH NOTES; D-Y1 fixed)
CHECK · T-021
## Design QA · 2026-12-15
Mode: FULL
Verdict: PASS
🔴 Blocking (0)
🟠 Important (0)
🟡 Polish (1)
- D-Y1 · The Radio page says a heading can name the group, but a heading on its own names no RadioGroup. UI SDK names it only through a field label, a legend, or aria-label/aria-labelledby (radio.md › Usage: "Without a field, name it with aria-label or aria-labelledby"). Someone who follows the page as written ships an unnamed group · evidence: radio-page/RadioPage.tsx:194 ("name the group with a heading, a legend or aria-label"), :338 ("when no heading, legend or field label names it") · fix: say "a field label (FieldLabel), a legend (FieldSet and FieldLegend), or aria-label, or aria-labelledby pointing at a heading" in both places. The built Checkbox page says the same at checkbox/CheckboxPage.tsx:219, which is outside this card.
Checklist: A1 ✓ (all 5 acceptance items on the pages: Playground, States, Every state, Usage, Do and don't, Accessibility with live pairs, Built on, Added beyond Figma, API reference) A2 ✓ (Figma colours exact; Figma's own Focused look, so no Button ring; plain shadow kept plain; rdo-/rdl- used by no other CSS file; Radio Card not built; Figma's "checkbox description" text kept and named) A3 n.a. (new pages) A4 ✓ (demo diets and speeds; Badge "New" rendered uppercase as Figma's NEW by the Badge's CSS) A5 ✓ (the Playground and every list open with nothing chosen; a press on the text checks) B6 ✓ (grep of the four CSS files: only the face's 0 2 4 −2 #1B1C1D 12% shadow, a plain Figma value, plus 1px hairlines and the forced-colours outline) B7 ✓ (the Radio Label CSS is checkbox-label.css with checkbox→radio, diffed line for line; Badge and Link Button used as built) B8 ✓ (drafts only in design-preview/T-021; git status shows src/components/ui untouched; the docs-parts.tsx and docs-page.css changes belong to T-022) B9 ✓ (all 8 Radio states read live from computed styles in light Gray Blue and dark Slate Purple, each matching figma/515-4242.md: ring 16, face 13 @1.5, dot 8, soft-200/sub-300/primary-base/dark/darkest, disabled with no face; empty, loading and error don't apply) C10 ✓ (keys from activeElement: Tab lands on the first radio when none is checked, Space checks, ArrowDown moves the check, Enter changes nothing, Tab skips the disabled group; hover by a real mouse: unchecked sub-300 at 0 s, checked primary-dark; the bridge setValue "Vegan (Gluten-free) New" checked the radio and the Checked switch and code followed) C11 ✓ (20 px passes 2.5.8 by spacing: 44 px between radios on the Radio page, 32 px rows in the lists; the contrast flags read live 3 of 10 pairs in light Gray Blue and 7 of 10 in dark Slate Purple, and the 1.19:1 soft-200 pair checks by hand) C12 ✓ (fades of 200 ms ease-out, at once on entering Hover on an unchecked radio and under focus-visible, listed under Added beyond Figma) D13 ✓ D14 ✓. Standing rule no-sideways-scroll ✓ (my walk at 320, 390, 721, 1025 and 1440 × 100 and 200% × light and dark on both pages, with every Playground part and a long label on: scrollWidth equals clientWidth, 0 console entries. The only hits were UI SDK's hidden native inputs, the Link Button's hidden spinner and the code blocks, which scroll by design. At 320 and 390, 150 and 200%, no word breaks except at its hyphen. Media queries are in em.) Lessons: console read on every page (0) ✓, each component opened with nothing chosen ✓, nothing beyond Figma or UI SDK that isn't listed ✓, names at 320 with 200% text ✓. Mock tests 9/9, typecheck exit 0, eslint on T-021 exit 0.
Unverified: D13 and D14 were judged by hand from the gate pictures and the live pages; I didn't rerun the impeccable critique (Pixel's is in Skills used). I didn't recheck the 125% and 150% widths with a classic scrollbar; Pixel's walk.out covers them. I didn't run forced colours live (read from the CSS only).
Not a finding: the open question for Nova (the Radio fades and the built Checkbox doesn't) is a product choice for the team, and it doesn't block this pass.

### Build: rework change list (B-O1)
- B-O1 → src/screens/design-system/radio/radio-page.css, src/screens/design-system/radio-label/radio-label-page.css (each ends with `.rdo-page .dp-table kbd` / `.rdl-page .dp-table kbd { white-space: normal }`; overflow-wrap stays normal, so a key name never splits; docs-page.css untouched)
Also touched: none
Pre-check: B-O1 ✓ · standing rule no-sideways-scroll ✓ for the keys tables: spikes/T-021/rework1/walk.out, both pages at 320 and 390 × 150/200% × light/dark (16 runs) in iframes with a 15 px classic scrollbar on the real routes: document sw = cw (cw 305 and 375), no table past main, no `.dp-table-wrap` scrolls, "Arrow keys" white-space normal, Key column 98 to 130 px (it was 191). 390 @200%: radio-label clean; on Radio only `details.cancel()` (API table) breaks, with or without the rule (base390.out), a long code name allowed to break anywhere, as Checkbox's "CheckboxGroup’s". 320 @200%: words still break across the shell's narrow docs text (headings, API and keys tables), the same as the built Checkbox and Checkbox Label pages (base.out: Key column 125, the same kind of words), and fewer than before the fix (with the rule undone, the keys table overflows by 4 px and almost every word in it splits). That shell-wide 320 @200% wrapping is outside this card. Checks: lint exit 0, typecheck exit 0, test 38 files 322 passed. No test added: a one-line page CSS layout rule, proven by the walk. Not committed.

### Log lines before the last 5

- 2026-12-15 · NOVA · card opened from R-003 (nos. 24, 25), next in the approved order, at Hamna's ask to start more components
- 2026-12-15 · NOVA · station 1 DESIGN · Pixel · model: opus · 5a: decided after the first design
- 2026-12-15 · NOVA · figwright had no open file; Hamna opened it
- 2026-12-15 · PIXEL · figwright had no open file; asked Nova (ops); once the file was open, read both sets through figwright (--file), 0 official calls
- 2026-12-15 · PIXEL · station 1 done: mock of Radio and Radio Label pages, walk 80/80 clean, bridge and keys acted, 80 hand-in pictures; 1 open question (Checkbox fades)
- 2026-12-15 · NOVA · Pixel done · 34% · 342k context · 30.4M processed · 133 calls · pre-check gate passed · open for the gate: Radio fades vs the built Checkbox
- 2026-12-15 · NOVA · 5a: not needed · UI SDK Radio and RadioGroup, the same pattern as Checkbox (T-016)
- 2026-12-15 · NOVA · station 2 DESIGN QA · Check · model: opus · mode: FULL · first review at this station
- 2026-12-15 · NOVA · Check done · 16% · 160k context · 6.6M processed · 57 calls · PASS WITH NOTES, D-Y1 only
- 2026-12-15 · NOVA · station 3 · 5/5 acceptance with evidence; D-Y1 (a heading does not name the group) fixed with the hand-off · station 4 DESIGN GATE: asked Hamna, with the fades question
- 2026-12-15 · NOVA · design approved by Hamna; fades: both fade (Checkbox fades on T-023) · hand-off: Pixel · model: opus · fix D-Y1
- 2026-12-15 · PIXEL · D-Y1 fixed on the Radio page (2 lines); 10 of 80 shots retaken; hand-off spec.md written
- 2026-12-15 · NOVA · hand-off done · 178k context · D-Y1 fixed
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 1/3 code and tests · 5a: not needed
- 2026-12-15 · NOVA · Build job 1/3 done · 131k context · 315 tests green
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 2/3 text proof
- 2026-12-15 · NOVA · Build job 2/3 done · 190k context · 0 misses · question: "Vegetarian" splits at 320 @200% → Nova: rename the sample so no name breaks mid-word (as T-020 did), not a layout change
- 2026-12-15 · NOVA · station 5 BUILD · Build · model: opus · job 3/3
- 2026-12-15 · BUILD · job 3/3 done: diet samples renamed Veggie, Halal, Vegan, 320/390 × 150/200% re-walked with a classic scrollbar (no diet name breaks), feel pass, whole-task pre-check 5/5, lint/typecheck/321 tests green; not committed
- 2026-12-15 · NOVA · Build job 3/3 done · 108k context · pre-check gate passed (whole task)
