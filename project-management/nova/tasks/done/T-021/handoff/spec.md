# T-021 hand-off · Radio and Radio Label

Hamna Amir approved the design on 2026-12-15 ("Approve"). On the fades question she chose "Fade both": the Radio keeps Figma's fades, and the Checkbox gets its own on a separate card (T-023). **Don't touch the Checkbox here.**

Design QA ran one FULL pass: PASS WITH NOTES, with one 🟡 and nothing else. That one, D-Y1, was fixed in the mock after approval:
- **D-Y1:** the Radio page said a heading can name the group, but a heading on its own names no RadioGroup. UI SDK names a group only through a field label, a legend, or `aria-label` / `aria-labelledby` (radio.md › Usage and › Fieldset and Legend). Two lines on the Radio page changed (RadioPage.tsx; no CSS, no component):
  - Usage › Groups now reads: "…and name the group with a field label (`FieldLabel`), a legend (`FieldSet` and `FieldLegend`), `aria-label`, or `aria-labelledby` pointing at a heading: a heading alone names nothing."
  - API reference › RadioGroup props › `aria-label` now reads: "The group's name, when no field label or legend names it. To name it with a heading, point aria-labelledby at the heading instead."
  - The built Checkbox page says the same wrong thing (checkbox/CheckboxPage.tsx:219). That's outside this card; Nova has it.

Build from this spec. Start the components and pages from the approved mock's code (src/screens/design-preview/T-021/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-021/index.html?page=radio (or `?page=radio-label`). Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/radio shows the real site, so open the preview's own address again instead.

Pictures in this folder (80), all of the approved mock:
- `<radio|radio-label>-<section>-web-{light,dark}.jpg` at 1440 × 900 (40), and `<radio|radio-label>-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`) (40). Light is Gray Blue. Dark is Slate Purple.
- The sections: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. Each shot starts at the top of its section and shows whatever comes after it on the screen.
- Taken at the gate. After D-Y1, all 40 Radio shots were taken again and diffed against the gate copies (threshold 40); see "Shots after D-Y1" at the end for which were replaced. The 40 Radio Label shots didn't change (its page didn't).
- No picture has a Playground list open: both Playgrounds have switches and a text field only.

## Applies throughout

- **Tokens and text styles only.** No token is added or changed. The plain values are 1 px strokes and outlines (no 1 px token; the built components do the same), the face's shadow `0 2px 4px -2px rgb(27 28 29 / 0.12)` (Figma's, a plain value with no style or variable, 2026-12-02 and 2026-12-07), and the face's 1.5 px and the ring's 2 px insets in rem (Figma's geometry, no spacing token fits 1.5).
- **Sizes in rem**, so the radio grows with the text size (20 px at 100%, 40 at 200%).
- **Unlayered CSS** on purpose, so it beats UI SDK's layered web.css (which lays a field out as a column). Keep radio.css and radio-label.css unlayered.
- **Dark:** only the tokens differ. The dot is bg/white-0, which follows dark mode, as Figma's does (not static-white like the Checkbox's check). In dark Slate Purple it is #0E121B on a #8C71F6 ring.
- **Docs pictures are spans** with the component's classes (`RadioPicture`, `RadioLabelPicture`), never inert live components (lesson T-008). Each sits in a `span.rdo-picture` / `span.rdl-picture` with `role="img"` and an `aria-label`. None can be pressed or focused.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. Pairs below AA and focus rings under 3:1 are flagged on the page, read live (2026-12-04).
  - A focus look Figma lacks takes the Button's focus ring (T-009). **Not used here:** Figma draws the Radio's own Focused look, so it is that, colour only, with no outside ring.
  - Nothing beyond Figma and UI SDK unless the team asked or the component can't work without it. Each such thing is under Added beyond Figma (lesson T-008).
  - Each page has a Playground with a code block that follows its controls. AlignUI components import from `'@/components/ui/<Component>'` (2026-12-04). The group is UI SDK's own `RadioGroup`, imported from `'@ui-sdk/react/radio'` (AlignUI has no group: Figma draws none).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefixes are unique: `rdo-` (`.rdo-page`) and `rdl-` (`.rdl-page`). No other page uses them; page-css.test.ts guards it.
  - The Radio Card (26) is **not** built here. It is its own card later, on the `choice-card` frame T-020 made.
- **Page template:** header + import · Playground · States (live samples, then the pictures under `#state-table`) · Usage · Do and don't · Accessibility (keys, notes, "Colour pairs below AA" read live under `#contrast`) · Built on · Added beyond Figma · API reference. Outlines: radio-outline.ts and radio-label-outline.ts, 10 entries each, the same ids; `state-table` and `contrast` are level 3. The Radio's state-table title is "Every state", the Radio Label's "Every state" too.
- **Breaks:** each page's narrow break is `@media (width < 45em)`; the Radio's state table also has `@container (width < 30rem)`. The components use `(hover: hover)` and `(forced-colors: active)` only. No px media queries.
- **Don't touch** src/components/ui/checkbox* (T-023 is on it) or src/screens/design-system/docs-parts.tsx (T-022 is on it). The pages import docs-parts as they are.

### Where the files go
- components/RadioDraft.tsx → src/components/ui/Radio.tsx. It exports `Radio`, `RadioProps`, `RadioPicture` and `RadioPictureState`, and imports `./radio.css`.
- components/radio-draft.css → src/components/ui/radio.css.
- components/RadioLabelDraft.tsx → src/components/ui/RadioLabel.tsx. It exports `RadioLabel`, `RadioLabelProps` and `RadioLabelPicture`, and imports `./Radio.tsx` and `./radio-label.css`.
- components/radio-label-draft.css → src/components/ui/radio-label.css.
- radio-page/ → src/screens/design-system/radio/ (RadioPage.tsx, radio-outline.ts, radio-page.css). radio-label-page/ → src/screens/design-system/radio-label/ (RadioLabelPage.tsx, radio-label-outline.ts, radio-label-page.css).
  - page-css.test.ts globs `./*/*-page.css`, so it finds both stylesheets under those names.
  - `slugForComponent('Radio.tsx')` is `radio` and `slugForComponent('RadioLabel.tsx')` is `radio-label`, which match the slugs, so docs-coverage passes.
- Drop every `Draft` name (`RadioDraft as Radio`, `RadioPictureDraft as RadioPicture`, `RadioLabelDraft as RadioLabel`, `RadioLabelPictureDraft as RadioLabelPicture` become plain imports) and the `DRAFT (T-021)` comment lines at the top of each file. Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', '../../../components/ui/<Component>.tsx'.
- Badge and Link Button are used as built. Nothing in them changes.

### Registry and shell
- docs-pages.ts, Components: add two entries right after `checkbox-card` (component list nos. 24 and 25, opening Group 4), with imports of `RADIO_OUTLINE` from './radio/radio-outline.ts' and `RADIO_LABEL_OUTLINE` from './radio-label/radio-label-outline.ts'. Copy them from the mock's main.tsx:
  - `{ slug: 'radio', label: 'Radio', group: 'components', written: true, summary: 'A round button for picking one option from a list; picking another clears it.', outline: RADIO_OUTLINE, keywords: ['radio', 'radio button', 'option', 'choose one', 'single choice', 'select', 'group', 'radio group', 'form', 'plan'] }`
  - `{ slug: 'radio-label', label: 'Radio Label', group: 'components', written: true, summary: 'A Radio with its label, and an optional sublabel, badge, description and link, the radio before or after the text.', outline: RADIO_LABEL_OUTLINE, keywords: ['radio label', 'radio', 'radio button', 'label', 'option', 'choose one', 'single choice', 'description', 'sublabel', 'badge', 'flip', 'settings', 'preference'] }`
- DocsShell's CONTENT: add `radio: RadioPage` and `'radio-label': RadioLabelPage` after `'checkbox-card'`, with their imports. DocsShellDraft.tsx already has them, and that is its only difference from DocsShell.
- The rail then reads Checkbox Card › Radio › Radio Label › Switch.
- **Cleanup:** once both components and pages land, nothing uses src/screens/design-preview/T-021/ and nothing else imports it, so delete that whole folder. Delete only that folder, never design-preview/ itself (T-022 has its own folder there).

### Tests to add
- **Component** (src/components/ui/Radio.test.tsx): move the eight component tests from the mock's T-021.test.tsx (three Radio, five Radio Label) and fix their imports. They cover: the ref and `aria-label` reach the radio; ring hidden; a press checks and unchecks the one before, a second press never unchecks, Enter never checks; disabled refuses a press; the Radio Label's name is label + sublabel + badge and its description describes it; a press on the label checks once and on the description never; the action shows only with a description and pressing it never checks; flip keeps the radio first in the DOM; disabled marks the row and the radio; a named group submits the one value and a reset puts back `defaultValue`.
  - **Also add keyboard tests that send only the key, no click** (lesson T-020): Space checks a focused unchecked radio; ArrowDown moves the check to the next radio and ArrowUp back; a disabled radio is skipped by the arrows. Break each once on purpose (assert the wrong value) to see it go red, then put it back.
- **Page** (src/screens/design-system/radio/RadioPage.test.tsx, as CheckboxCardPage.test.tsx): move the mock's page test. Both pages render with no console error, no picture can be pressed or focused, the Playground radio starts unchecked, and `.rdo-table [role="img"]` counts 8.
- **App.test.tsx:**
  - In the rail order list, add `'/design-system/radio'` and `'/design-system/radio-label'` after `'/design-system/checkbox-card'`.
  - **Neither page can be a `PICTURE_PAGES` row:** every Radio snippet also imports `RadioGroup` from `'@ui-sdk/react/radio'`, so the "every import is @/components/ui/<Name>" check fails. Give each its own test, as Checkbox Label's, but let the import check accept `'@ui-sdk/react/radio'` as well (and check `RadioGroup` is exported from it):
    - `/design-system/radio` opens with the title "Radio"; `#content button.al-radio[role="radio"]` is there; every snippet's imports resolve; the Playground code (group "Radio playground code") contains `import { Radio } from '@/components/ui/Radio'`, `<RadioGroup aria-label="Delivery speed">` and `aria-label="Express delivery"`, with no `defaultValue` and no `disabled`; turning on `Checked` adds `defaultValue="express"`; turning on `Disabled` adds `disabled`.
    - `/design-system/radio-label` opens with the title "Radio Label"; `#content .al-radio-label` is there; every snippet's imports resolve; the Playground code contains `import { RadioLabel } from '@/components/ui/RadioLabel'`, `import { Badge } from '@/components/ui/Badge'` and `name="diet"`, with no `action=` and no `LinkButton`; turning on `Description` adds `description=`, `action={<LinkButton variant="primary" size="small">` and the LinkButton import.

## Radio · mock: components/RadioDraft.tsx, radio-draft.css

Figma: "Radio [1.1]" 515:4242, 8 variants (State: Default, Hover, Focused, Disabled × Active: Off, On). One size, 20. No text. Read: tasks/T-021/figma/515-4242.md. Component list no. 24.

Component: new `Radio` on UI SDK's Radio (`@ui-sdk/react/radio`: `Radio`, `RadioIndicator`). Used inside UI SDK's `RadioGroup` as it is.
- Props: every UI SDK Radio prop except `children` (`RadioProps = Omit<ComponentProps<typeof UiRadio>, 'children' | 'className'> & { className?: string }`), so `value`, `disabled`, `ref`, `aria-label`, `aria-labelledby` and the rest pass through.
- Structure: `UiRadio.al-radio` (a button with the radio role, plus UI SDK's hidden native radio), holding:
  - `span.al-radio-ring[aria-hidden="true"]`, which holds `span.al-radio-face`.
  - `RadioIndicator.al-radio-dot` with **`keepMounted`**, so the dot can fade out as well as in.
- Also `RadioPicture` (`state`: default | hover | focus | disabled, and `checked`: boolean), docs only: the same markup as spans, with `data-preview` (hover or focus), `data-disabled`, and `data-checked` / `data-unchecked` on the radio and on the dot.

Layout (Figma: a 20 × 20 frame; the ring 16 at 2 in; unchecked, a 13 face 1.5 in from the ring's edge; checked, an 8 dot at 6 in):
- Radio: `position: relative; display: inline-block; flex: none; box-sizing: border-box; inline-size: 1.25rem; block-size: 1.25rem; min-inline-size: 0; margin: 0; padding: 0; border: 0; border-radius: var(--radius-full); outline: none; background: none; vertical-align: middle`.
- Ring: `position: absolute; inset: 0.125rem; border-radius: var(--radius-full); background: var(--_ring); pointer-events: none`.
- Face: `position: absolute; inset: 0.09375rem; display: block; border-radius: var(--radius-full); background: var(--bg-white-0); box-shadow: 0 2px 4px -2px rgb(27 28 29 / 0.12); opacity: var(--_face)`.
- Dot: `position: absolute; inset: 0.375rem; display: block; inline-size: auto; block-size: auto; border-radius: var(--radius-full); background: var(--bg-white-0); opacity: var(--_dot); pointer-events: none`.
- The radio's `::after` stays UI SDK's: on a touch screen it is the 44 px area a finger can press. Don't override it.

States. Each sets `--_ring`, `--_face` (1 shows the face) and `--_dot` (1 shows the dot). Keep this order in the CSS:

| State | Selector | `--_ring` | face / dot |
|---|---|---|---|
| Default, unchecked | `.al-radio` | bg/soft-200 | face 1, dot 0 |
| Default, checked | `[data-checked]` | primary-base | face 0, dot 1 |
| Hover, unchecked | `@media (hover: hover)` `:hover:not([data-disabled])`, or `[data-preview='hover']` | bg/sub-300 | (as default) |
| Hover, checked | `[data-checked]:hover:not([data-disabled])` (in the same media query), or `[data-checked][data-preview='hover']` | primary-dark | (as default) |
| Focused, unchecked | `:is(:focus-visible, [data-preview='focus']):not([data-disabled])` | primary-base | (as default) |
| Focused, checked | `[data-checked]:is(:focus-visible, [data-preview='focus']):not([data-disabled])` | primary-darkest | (as default) |
| Disabled | `[data-disabled]` | bg/soft-200 | face 0; dot as checked or not. `opacity: 1; cursor: not-allowed` |

- Focus is keyboard only (`:focus-visible`) and wins over hover (it comes after).
- Disabled, unchecked: the soft-200 disc alone, no face. Disabled, checked: the soft-200 ring round the white dot. Both are Figma's.
- `opacity: 1` on disabled overrides any UI SDK fade.
- **Forced colours (added)**, `@media (forced-colors: active)`:
  - Ring: `outline: 1px solid CanvasText; outline-offset: -1px`.
  - Checked ring: `forced-color-adjust: none; background: Highlight; outline-color: Highlight`. Checked dot: `forced-color-adjust: none; background: HighlightText`.
  - Disabled ring: `outline-color: GrayText`; disabled and checked: `background: GrayText`.
  - Focus (`:focus-visible` on the radio): `outline: var(--spacing-2) solid CanvasText; outline-offset: var(--spacing-2)`.

Behaviour (UI SDK's Radio and RadioGroup, unchanged; proven on the mock and through window.__uiAgent):
- Tab enters the group on the checked radio, or the first enabled one when none is checked; Tab again leaves it (one stop). The arrow keys move the check, skip disabled radios and wrap (`loop`, default true). Space checks. Enter sends the form and never changes the choice. A disabled group is skipped.
- A press checks; a second press never unchecks. Only another radio in the group unchecks it.
- Forms: the group's `name` submits the checked value, `required` blocks the form, a reset returns to `defaultValue`, and a disabled fieldset disables the group.
- Agent bridge: each group is listed by its name with its radios' names and values; `setValue` by a radio's label checks it (proven on the Radio Label Playground: "Vegan (Gluten-free) New" checked the radio, and the Checked switch and the code followed). A disabled group refuses ("takes no setValue now").

Tokens: bg/soft-200, bg/sub-300, bg/white-0, primary-base, primary-dark, primary-darkest, radius-full, spacing-2 (forced colours only).

## Motion (the Radio)

From Figma's prototype (dissolve, ease-out, 200 ms between states; into Hover on an unchecked radio at once), checked against emil-design-eng. Hamna chose to keep these fades ("Fade both").
- Ring, face and dot: `transition: background-color 200ms ease-out, opacity 200ms ease-out`. Only those two properties, never `all`.
- Into Hover on an unchecked radio at once: `@media (hover: hover) { .al-radio[data-unchecked]:hover:not([data-disabled]) :is(.al-radio-ring, .al-radio-face, .al-radio-dot) { transition-duration: 0s } }`.
- Focus shows at once: `.al-radio:focus-visible :is(.al-radio-ring, .al-radio-face, .al-radio-dot) { transition-duration: 0s }`. So a key press on a focused radio changes it at once too; no keyboard action animates.
- **Leaving Hover on an unchecked radio fades** (200 ms), where Figma changes back at once: a CSS fade takes its length from the state it ends in. Listed under Added beyond Figma.
- **No reduced-motion rule.** Colours and opacity change and nothing moves (WCAG 2.3.3 is about motion), as the Switch's and the Checkbox Card's fades. Decided in the self-review and approved at the gate.
- The Checkbox stays as it is on this card (T-023 gives it fades).

## Radio Label · mock: components/RadioLabelDraft.tsx, radio-label-draft.css

Figma: "Radio Label [1.1]" 515:4282, 8 variants (Active Off/On × Description Off/On × Flip Off/On). Booleans: Sublabel, Badge, Link Button, all on (the link drawn only with Description On). Figma's own text: "Label", "(Sublabel)", "NEW", "Insert the checkbox description here." (Figma's, copied from the Checkbox Label; kept and named on the page), "Link Button". No hover, focus or disabled variants on the row, and no prototype. Read: tasks/T-021/figma/515-4282.md. Component list no. 25.

Component: new `RadioLabel` on UI SDK's Field (`@ui-sdk/react/field`: `Field`, `FieldLabel`, `FieldDescription`), holding the `Radio`. It is the built Checkbox Label exactly, with the Radio in place of the Checkbox (diffed line for line at design QA). Differences from CheckboxLabel.tsx:
- `RadioLabelProps = Omit<RadioProps, 'className' | 'aria-label' | 'aria-labelledby'> & Parts` (no `size`: the Radio has one size).
- `<Radio {...radio} />` with no `size`. `RadioLabelPicture` takes `checked?: boolean` (no indeterminate) and renders `<RadioPicture state checked />`.
- Own props (`Parts`): `children` (the label, the radio's name), `sublabel`, `badge`, `description`, `action` (shown only with a description), `flip`, `className`. `disabled` goes on the Field, which disables the radio. `value` and the rest go to the Radio, `ref` included.
- Structure: `Field.al-radio-label[data-flip]` holding the `Radio`, then `div.al-radio-label-content` holding `div.al-radio-label-text` (`FieldLabel.al-radio-label-title[data-description]` with `span.al-radio-label-name`, `span.al-radio-label-sublabel` when given, then the badge; then `FieldDescription.al-radio-label-description` when given), then `div.al-radio-label-action` when there is a description and an action.
- The CSS is checkbox-label.css with checkbox → radio. Keep its comments' Figma reference as "Radio Label [1.1]" (515:4282), read 2026-12-15.

Layout (Figma: 300 wide, horizontal, gap 8, top aligned):
- Row: `display: flex; flex-direction: row; align-items: flex-start; gap: var(--spacing-8); min-inline-size: 0`, Inter with `font-variation-settings: 'opsz' var(--font-opsz-inter)`. Flip: `.al-radio-label[data-flip] > .al-radio { order: 1 }` (on screen only; the radio stays first in reading and Tab order).
- Content: column, `flex: 1 1 0; align-items: flex-start; gap: var(--spacing-10); min-inline-size: 0`.
- Text: column, `align-self: stretch; gap: var(--spacing-4); min-inline-size: 0`.
- Title: `align-self: flex-start; max-inline-size: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--spacing-4); min-inline-size: 0; min-block-size: var(--line-height-20); margin: 0; padding: 0`, Paragraph/Small (`font-size-14`, `line-height-20`, `font-weight-400`, `letter-spacing-minus-0-6`), `overflow-wrap: anywhere`. With a description, `font-weight-500` (Label/Small). It hugs its text, so a press beside the text doesn't check the radio.
- Name: `min-inline-size: 0; color: var(--_name)` (text/strong-950).
- Sublabel and description: Paragraph/X Small (`font-size-12`, `line-height-16`, `font-weight-400`, `letter-spacing-0`), `margin: 0; color: var(--_sub)` (text/sub-600), `overflow-wrap: anywhere`.
- Action: `display: flex; max-inline-size: 100%; min-inline-size: 0`. The Link Button inside may wrap: `flex: 0 1 auto; max-inline-size: 100%; justify-content: flex-start; white-space: normal; text-align: start; overflow-wrap: anywhere`.
- **Disabled (added):** `.al-radio-label[data-disabled] { --_name: var(--text-disabled-300); --_sub: var(--text-disabled-300) }`, the Label's disabled look. The radio takes its own Disabled. The Badge and the Link Button are the caller's, so the caller passes `disabled` to them too.
- **Long labels wrap (added):** the label wraps under itself, the sublabel and badge follow it, and the radio stays beside the first line. The Link Button wraps too.
- The Badge in Figma is Light, Blue, Small (16) ("NEW" is the Badge's uppercase CSS of "New"). The Link Button is Primary, Small, no icons.

Behaviour (UI SDK's Field, unchanged):
- The name is label + sublabel + badge text ("Vegan (Gluten-free) New"); the description is read after it, through `aria-describedby`.
- A press on the label checks the radio once. A press on the description or the space beside the text does nothing. A press on the link never checks the radio.
- Tab: into the group as the Radio, then to each link in the list, then out. A disabled row is skipped (its link keeps its own state).
- Hover and focus show on the radio only (the Radio's own looks); the label's hover reaches its radio.

Tokens: text/strong-950, text/sub-600, text/disabled-300, spacing-8/10/4, font-family-inter, font-opsz-inter, font-size-14/12, line-height-20/16, font-weight-400/500, letter-spacing-minus-0-6, letter-spacing-0; Paragraph/Small, Label/Small, Paragraph/X Small. The Radio, Badge and Link Button bring their own.

## Radio page · mock: radio-page/

Sample data is the `SAMPLE` constant at the top of RadioPage.tsx, in one place: the Playground's group "Delivery speed" with "Express delivery" (`express`); Figma's Examples diets (Vegetarian, Non-vegetarian, Vegan) under "Choose your dietary preference"; plans (Monthly, Yearly); channels (Email, Text message, Phone call); "Email me product news". Copy every string as it is in the mock.

Sections:
- **Header:** the lede, and the import of both `RadioGroup` (`'@ui-sdk/react/radio'`) and `Radio` (`'@/components/ui/Radio'`).
- **Playground:** a single Radio in a `RadioGroup aria-label="Delivery speed"`, centred. Controls: Checked, Disabled. It opens with nothing chosen (unchecked, enabled). The code follows `codeOf`: both imports, the comment line "// A Radio on its own has no text: aria-label names it. With text beside it, use the Radio Label.", then `<RadioGroup aria-label="Delivery speed"[ defaultValue="express"]>` round `<Radio value="express"[ disabled] aria-label="Express delivery" />`.
- **States:**
  - Live, in this order: Default (two radios, the second checked), Hover (the same), Focused (two radios, **none checked**, so the unchecked focus can show), Disabled (a disabled group, the second checked), One from a list (the diet list, nothing picked). Each group has its own name ("Default", "Hover", …), each radio "<name>, first|second".
  - Then **Every state** (`#state-table`): one table, "Radio (20)", rows Default, Hover, Focused, Disabled × columns Unchecked, Checked: 8 `RadioPicture`s. Under `@container (width < 30rem)` each state becomes a row of its two pictures, each named under it.
- **Usage:** a term list (With text · Groups · The first choice · How many), with Groups in its **D-Y1 wording** (above), then Use / Avoid as the mock. Avoid points to the Checkbox, the Checkbox Label and the Switch.
- **Do and don't:** Do: Billing (Monthly checked) "Use radios for a choice of one…"; Don't: Notify me by (Email checked) "…Use Checkbox Labels."; Do: the diet list "Give every option its own radio, in one group with a name."; Don't: one radio "Email me product news" "Use one radio for a yes… Use a Checkbox Label." Two to a row, stacked under 45em.
- **Accessibility:**
  - Keys: Tab, Arrow keys, Space, Enter, as the mock.
  - Four notes (group and radio names, hidden ring and dot, Figma's focus and how small it is on a checked radio, the 20 px target and 2.5.8 by spacing).
  - **Colour pairs below AA** (`#contrast`): `ContrastFlags` with seven probes: the ring unchecked (bg/soft-200), unchecked hover (bg/sub-300), unchecked focused (primary-base), checked (primary-base), checked hover (primary-dark), checked focused (primary-darkest), each on bg/white-0, plus the bg/white-0 dot on each checked ring, plus the checked focused ring against the checked unfocused ring (10 pairs). Read live at design QA: light Gray Blue flags 3 of 10, dark Slate Purple 7 of 10 (in dark, the dot on the Hover and Focused rings is 2.36 and 1.90:1).
- **Built on:** as the mock: UI SDK's Radio and RadioGroup, six bullets, then what AlignUI adds.
- **Added beyond Figma**, in this order, text only: Hover on a mouse only · Fades, with two exceptions (leaving Hover fades; focus shows at once) · Forced colours.
- **API reference:** "Radio props" (value, disabled, aria-label) and "RadioGroup props" (value, defaultValue, onValueChange, disabled, readOnly, required, name, form, loop, controller, aria-label), with the `aria-label` row in its **D-Y1 wording** (above).

### Docs only (Radio page)
- `.rdo-row`: the live state's two radios in a row, `gap: var(--spacing-12) var(--spacing-24)`. `.rdo-list`: a column 12 apart, `min(100%, calc(var(--s) * 75))` wide (Figma's Examples frame).
- States grid cells at least `min(100%, calc(var(--s) * 60))`.
- Under 45em: Do and don't stacks, the Usage terms stack, and the stages' padding drops, as the mock's radio-page.css.

## Radio Label page · mock: radio-label-page/

Sample data is the `SAMPLE` constant at the top of RadioLabelPage.tsx: the Playground's "Vegan", "(Gluten-free)", "New", its description and "See the menu" under "Choose your dietary preference"; the three diets with descriptions; the two delivery speeds; the theme list; the narrow and long labels; and `figma` (Figma's own text). Copy every string as it is in the mock.

Sections:
- **Header:** the lede, and the import of `RadioGroup` and `RadioLabel`.
- **Playground:** one Radio Label in a `RadioGroup aria-label="Choose your dietary preference" name="playground-diet"`. Controls: Label (text, placeholder "Vegan"), Checked, Sublabel, Badge, Description, Link Button, Flip, Disabled. It opens as Figma's defaults: unchecked, Sublabel, Badge and Link Button on, Description, Flip and Disabled off (so no link shows until Description is on). The code follows `codeOf`: the RadioGroup and RadioLabel imports; the Badge import while Badge is on; the LinkButton import while Description and Link Button are on; then `<RadioGroup aria-label="Choose your dietary preference" name="diet"[ defaultValue="vegan"]>` round `<RadioLabel` with, in this order, `value`, `sublabel`, `badge={<Badge variant="light" color="blue"[ disabled]>New</Badge>}`, `description`, `action={<LinkButton variant="primary" size="small"[ disabled]>See the menu</LinkButton>}`, `flip`, `disabled`, and the label as children. With Disabled on, the live Badge and Link Button are disabled too.
- **States:**
  - Live, in this order, each in its own named group: Unchecked, Checked, Hover and focus (with the Badge), With description and link, Flipped (checked), Disabled (checked, with a disabled Badge), Long label, In a group ("Your diet", the three diets with descriptions, nothing picked).
  - Then **Every state** (`#state-table`): Figma's 8 variants as `RadioLabelPicture`s in Figma's text, Description off then on × Unchecked, Checked, Unchecked flipped, Checked flipped, each named under it. The intro says the description line is Figma's Checkbox Label text and links to the Radio's state table for hover, focus and disabled.
- **Usage:** a term list (Label · Sublabel and badge · Description · Link · Flip), then Use / Avoid as the mock. Avoid points to the Checkbox Label, the Switch, and the Radio Card (plain text: no page yet).
- **Do and don't:** Do: delivery speeds with descriptions and a "Delivery times" link; Don't: the detail crammed into the label; Do: the theme list all flipped; Don't: mixed sides.
- **Accessibility:**
  - Keys: Tab, Arrow keys, Space, Enter, as the mock.
  - Five notes.
  - **Colour pairs below AA** (`#contrast`): `ContrastFlags` with three text probes (Label text/strong-950, Sublabel and Description text/sub-600, on bg/white-0). Read live at design QA: 0 of 3 flagged in both appearances.
- **Built on:** as the mock: UI SDK's Radio in a Field, four bullets, then what AlignUI adds.
- **Added beyond Figma**, in this order, each with a picture beside its text: Disabled (a disabled, checked picture with a disabled Badge) · Long labels wrap (`rdl-picture-narrow`, the narrow sample with a wrapping link).
- **API reference:** "Radio Label props", 8 rows: children, sublabel, badge, description, action, flip, value, disabled. The group's props are on the Radio page.

### Docs only (Radio Label page)
- As the mock's radio-label-page.css: samples and lists `min(100%, …)` wide, the variant list as many to a row as fit, and under 45em Do and don't and Added beyond Figma stack and the stages' padding drops.

## Proven at design QA (both pages)
- 320, 390, 721, 1025 and 1440 × 100/125/150/200% × light and dark, with a classic scrollbar: sw = cw everywhere, nothing runs past its container, no word breaks mid-word, 0 console entries (spikes/T-021/walk.out, and Check's own walk).
- Keys read from activeElement on the live pages; hover by a real mouse; the bridge's setValue reaching the Playground's switch and code.
- After D-Y1: the Radio page's console still 0, and the changed lines wrap inside their rows at 390.

## DS changes
New: the `Radio` (with `RadioPicture`) and `RadioLabel` (with `RadioLabelPicture`) components, and radio.css and radio-label.css. The group is UI SDK's `RadioGroup`, unchanged. Badge and Link Button are unchanged. No token or text-style change.

## Shots after D-Y1
All 40 Radio shots were taken again in the same appearances (light Gray Blue, dark Slate Purple; 1440 × 900 and 390 × 844 --mobile; h1 Radio, sw = iw, section top 81 / 126, 0 open lists, 0 console entries: spikes/T-021/retake.out) and diffed against the gate copies (PIL, threshold 40). Each one that differed was looked at.
- **Replaced (10):** radio-usage-web-{light,dark} and radio-usage-web-at-390-{light,dark} (the Groups line); radio-api-reference-web-{light,dark} (the RadioGroup `aria-label` row); radio-state-table-web-{light,dark} (the Usage section shows under the table at 1440); radio-added-beyond-figma-web-{light,dark} (the RadioGroup table under it, whose columns moved about 3 px with the longer row).
- **Kept (30):** playground, states and do-and-dont at both widths, and state-table and added-beyond-figma at 390, came out the same. Accessibility, contrast and built-on at both widths, and api-reference at 390, differed only by a sub-pixel shift of the same content (the changed row is below the fold at 390).
- The 40 Radio Label shots are the gate's: its page didn't change.
- The new lines were walked at 320 and 390 × 200% × light and dark with a classic scrollbar: sw = cw, no Usage or API cell past its box, 0 console entries.
