# T-016 hand-off · Checkbox and Checkbox Label

Design approved 2026-12-10 by Hamna Amir ("Approve"). D-Y2 answered at the gate (questions.md › Answered, 2026-12-10): **no error look**. A required box left unticked gets the browser's own message, and nothing is added. Design QA went FULL once (PASS WITH NOTES: D-O1 and three 🟡). D-O1, D-Y1 and D-Y3 were fixed in the mock after approval:
- **D-O1:** the Link Button (`action`) shows only with a `description`, as Figma draws it. The Playground still opens on Figma's defaults (Link Button on, Description off), so it opens with no link, a combination Figma has. The link appears once Description is turned on.
- **D-Y1:** the Checkbox page's colour pairs list has a new row, "Focus, checked: change from unfocused": primary-darkest against primary-base, so the small focus change on a checked box shows as a number.
- **D-Y3:** "Long labels wrap" under Added beyond Figma has a picture now: a narrow row where the label, the description and the link each wrap.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-016/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-016/index.html?page=<checkbox|checkbox-label>. Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (80), all of the approved mock:
- `<component>-<section>-web-{light,dark}.jpg` at 1440 × 900: 20 for Checkbox and 20 for Checkbox Label.
- `<component>-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`): 20 for each.
- Light is Gray Blue. Dark is Slate Purple.
- The sections, for both components: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. A shot shows its section from the top, and whatever follows it on the screen.
- Taken at the gate. After D-O1, D-Y1 and D-Y3 both sets were shot again and diffed with the gate copies (threshold 40). 30 were replaced. Checkbox: accessibility and contrast, at both widths, light and dark (8). Checkbox Label: playground, usage, do-and-dont, added-beyond-figma and api-reference at both widths, light and dark (20), and state-table at 1440, light and dark (2), whose foot shows the new Usage text. Checkbox's built-on, added-beyond-figma and api-reference and Checkbox Label's built-on and contrast at 1440 also diffed, but only by a sub-pixel text shift with the same content, so the gate copies stay. The other 50 are the gate's.

## Applies to both

- **Tokens and text styles only.** No token is added or changed. Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07): the face's 1.5 px inset, its 2.6 px radius and its shadow `0 2px 2px 0 rgb(27 28 29 / 0.12)`.
- **Sizes in rem** (20 px = 1.25rem, 16 px = 1rem), so the box grows with the text size.
- **Unlayered CSS** on purpose, so it beats UI SDK's layered web.css (its 1rem box and its column layout for a field). Keep both files unlayered.
- **UI SDK's `::after` stays.** The checkbox's own `::after` is UI SDK's 44 px touch area under a coarse pointer, so the box is drawn with child spans, never with `::before`/`::after`.
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`CheckboxPicture`, `CheckboxLabelPicture`), never inert live components (lesson T-008). Each picture sits in a span with `role="img"` and an `aria-label`, as in the mock.
- **Text styles:** Paragraph/Small (`font-size-14`, `line-height-20`, `font-weight-400`, `letter-spacing-minus-0-6`), Label/Small (the same at `font-weight-500`), Paragraph/X Small (`font-size-12`, `line-height-16`, `font-weight-400`, `letter-spacing-0`). All `font-family-inter` with `font-variation-settings: 'opsz' var(--font-opsz-inter)`.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. The pairs below AA are flagged on the page, read live, focus looks under 3:1 included (2026-12-04).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009). Not needed here: Figma draws Focused.
  - Nothing beyond Figma and UI SDK unless the team asked for it or the component can't work without it, each listed under Added beyond Figma (lesson T-008).
  - **No error look** for a required Checkbox Label (2026-12-10, D-Y2). No FieldError and no invalid style. `required` blocks the form, and the browser shows its own message.
  - Each page has a Playground with a code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefixes are unique: Checkbox `cbx-`, Checkbox Label `cbl-` (classes `.cbx-page`, `.cbl-page`). Both are free in src today, and page-css.test.ts guards them.
- **Page template:** header + import · Playground · States (live samples, then every Figma variant as pictures) · Usage · Do and don't · Accessibility (keys, screen reader notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Outlines: checkbox-outline.ts and checkbox-label-outline.ts, each with one level-3 entry under States (`state-table`) and one under Accessibility (`contrast`).
- **Breaks:** each page's narrow break is `@media (width < 45em)`. The components use `(hover: hover)` and `(forced-colors: active)` only. No px media queries.

### Where the files go
- components/CheckboxDraft.tsx → src/components/ui/Checkbox.tsx. Exports `Checkbox`, `CheckboxProps`, `CheckboxSize`, `CheckboxPicture`, `CheckboxPictureState`.
- components/checkbox-draft.css → src/components/ui/checkbox.css.
- components/CheckboxLabelDraft.tsx → src/components/ui/CheckboxLabel.tsx. Exports `CheckboxLabel`, `CheckboxLabelProps`, `CheckboxLabelPicture`. It imports from `./Checkbox.tsx`.
- components/checkbox-label-draft.css → src/components/ui/checkbox-label.css.
- checkbox-page/ → src/screens/design-system/checkbox/: CheckboxPage.tsx, checkbox-outline.ts, checkbox-page.css.
- checkbox-label-page/ → src/screens/design-system/checkbox-label/: CheckboxLabelPage.tsx, checkbox-label-outline.ts, checkbox-label-page.css.
  - page-css.test.ts globs `./*/*-page.css`, so both are found under those names.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', and '../../../components/ui/<Component>.tsx'.
- Badge and Link Button are used as built (`Badge`, `LinkButton`, `LinkButtonPicture`). Nothing in them changes.

### Registry and shell
- docs-pages.ts, Components: add `checkbox`, then `checkbox-label`, right after `payment-icon` (component list nos. 21 and 22 open Group 3). Copy from the mock's main.tsx:
  - `{ slug: 'checkbox', label: 'Checkbox', group: 'components', written: true, summary: 'A box people check or uncheck, in two sizes, with a mixed state for a partly checked list.', outline: CHECKBOX_OUTLINE, keywords: ['checkbox', 'check box', 'tick', 'check', 'select', 'multiple choice', 'indeterminate', 'mixed', 'select all', 'toggle', 'form'] }`
  - `{ slug: 'checkbox-label', label: 'Checkbox Label', group: 'components', written: true, summary: 'A Checkbox with its label, and an optional sublabel, badge, description and link, the box before or after the text.', outline: CHECKBOX_LABEL_OUTLINE, keywords: ['checkbox label', 'checkbox', 'label', 'agree', 'terms', 'consent', 'remember me', 'option', 'description', 'sublabel', 'badge', 'flip', 'settings'] }`
- DocsShell's CONTENT: add `checkbox: CheckboxPage` and `'checkbox-label': CheckboxLabelPage`, with their imports. DocsShellDraft.tsx has them.
- docs-coverage: Checkbox.tsx → `checkbox`, CheckboxLabel.tsx → `checkbox-label`, which match the slugs.
- **Cleanup:** when both land, src/screens/design-preview/T-016/ is no longer used and goes, whole. Nothing else imports it. Delete only that folder, never design-preview/ (T-017's mock is there).

### Tests to add
- **Checkbox page:** a `PICTURE_PAGES` row in App.test.tsx fits, since every snippet on the page imports only Checkbox: `{ slug: 'checkbox', title: 'Checkbox', name: 'Checkbox', component: Checkbox, live: 'button.al-checkbox[role="checkbox"]', control: 'Disabled', before: '<Checkbox aria-label="Select all invoices" />', after: '<Checkbox disabled aria-label="Select all invoices" />' }`. Check the `live` selector against the rendered element (UI SDK's Checkbox is a button with the checkbox role).
- **Checkbox Label page:** **not** a `PICTURE_PAGES` row. Its Playground code imports Badge too, and LinkButton once Description is on, so the "one component per page" check would fail (lesson T-012). Give it its own test: the page opens in the shell; `#content .al-checkbox-label` is there; the Playground code imports `@/components/ui/CheckboxLabel` and `@/components/ui/Badge` and has no `action=` and no LinkButton import at start; turning on the `Description` switch adds `description=` and `action={<LinkButton variant="primary" size="small">` and the LinkButton import.
- **Components** (a new Checkbox test file, as TagCounterInput.test.tsx): Space toggles and Enter doesn't; `defaultChecked="indeterminate"` reads `aria-checked="mixed"` and a press checks it; `disabled` → `data-disabled`, no change; `CheckboxLabel` is named by label + sublabel + badge text and described by its description; a press on the label toggles once, a press on the description doesn't; **with `action` and no `description`, no `.al-checkbox-label-action` renders (D-O1)**; with both, the link renders and pressing it doesn't toggle; `flip` keeps the box first in the DOM; `required` reaches the box (`aria-required` or the hidden input's `required`); in a `CheckboxGroup`, a `parent` CheckboxLabel is mixed with one of three checked.

## Checkbox · mock: components/CheckboxDraft.tsx, checkbox-draft.css, checkbox-page/

Figma: "Checkbox [1.1]" 227:2002, 24 variants (State: Default, Hover, Focused, Disabled × Active Off/On × Indeterminate Off/On, never both on × Size: Medium, Small). Read: tasks/T-016/figma/227-2002.md. Component list no. 21.

Component: new `Checkbox` on UI SDK's Checkbox (`@ui-sdk/react/checkbox`: `Checkbox`, `CheckboxIndicator`), unchanged.
- Props: own `size` ('medium' | 'small', default 'medium') and `className`; every other UI SDK Checkbox prop passes through: `checked` / `defaultChecked` (true, false or "indeterminate"), `onCheckedChange(checked, details)`, `disabled`, `readOnly`, `required`, `name`, `value`, `form`, `parent`, `controller`, `id`, aria props and `ref`. No `children`.
- Structure: `UiCheckbox.al-checkbox[data-size]` › `span.al-checkbox-frame[aria-hidden]` › `span.al-checkbox-box` › `span.al-checkbox-face`, then `CheckboxIndicator.al-checkbox-indicator` holding the mark (`svg.al-checkbox-mark`, `fill="currentColor"`, `aria-hidden`) from its state function: the dash when `state.indeterminate`, else the check.
- Marks are Figma's own paths, in the frame's own viewBox (copy the `CHECK` and `MARK` constants from the mock):
  - Check (both sizes): `M9.06066 1.06066L3.53033 6.59099L0 3.06066L1.06066 2L3.53033 4.46967L8 0L9.06066 1.06066Z`, evenodd, at `translate(5.46967 6.96973)` in the 20 box (Medium) and `translate(3.46967 4.96973)` in the 16 box (Small).
  - Dash: `M6 10.75V9.25H14V10.75H6Z` (Medium), `M4 8.75V7.25H12V8.75H4Z` (Small).
- Also `CheckboxPicture` (`size`, `state`: default | hover | focus | disabled, `checked`: boolean | "indeterminate"), docs only: the same markup as spans, with `data-preview`, `data-disabled`, `data-checked`, `data-indeterminate`, `data-unchecked`.

Layout:

| Size | Control (Figma's frame) | Box inset | Box | Face inset | Face radius |
|---|---|---|---|---|---|
| Medium | 1.25rem (20) | 0.125rem (2) | 16 | 0.09375rem (1.5, plain) | 0.1625rem (2.6, plain) |
| Small | 1rem (16) | 0.0625rem (1) | 14 | 0.09375rem (1.5, plain) | 0.1625rem (2.6, plain) |

- Control: `position: relative; display: inline-block; flex: none; box-sizing: border-box; inline-size` and `block-size: var(--_size); margin: 0; padding: 0; border: 0; border-radius: var(--radius-4); outline: none; background: none; vertical-align: middle`.
- Frame: absolute, inset 0, `overflow: hidden` (Figma's frame clips the face's shadow), `pointer-events: none`.
- Box: absolute, `inset: var(--_inset)`, `border-radius: var(--radius-4)`, `background: var(--_box)`.
- Face: absolute, inset 1.5 px, radius 2.6 px, `background: var(--bg-white-0)`, `box-shadow: 0 2px 2px 0 rgb(27 28 29 / 0.12)`, `display: var(--_face)`. It shows only on an enabled, unchecked box.
- Indicator: absolute, inset 0, `color: var(--_mark)`, `pointer-events: none`. The mark fills it (`inline-size: 100%; block-size: 100%`) with a class rule, so UI SDK's `[data-slot] > svg { width: 1rem }` doesn't reach it (lesson T-005).

States: each sets `--_box` (and `--_face: none` where the face hides). `--_mark` is always static/static-white.

| State | Trigger | Unchecked: box (face shown) | Checked and indeterminate: box |
|---|---|---|---|
| Default | — | bg/soft-200 | primary-base |
| Hover | `@media (hover: hover)` `:hover:not([data-disabled])`, or `[data-preview='hover']` | bg/sub-300 | primary-dark |
| Focused | `:is(:focus-visible, [data-preview='focus']):not([data-disabled])`; it wins over hover | primary-base | primary-darkest |
| Disabled | `[data-disabled]`; `opacity: 1; cursor: not-allowed`; no face | bg/soft-200 | bg/soft-200 |

- Checked or indeterminate: `:is([data-checked], [data-indeterminate])`, no face.
- Figma's focus look is colour only, with no ring outside the box. Keep it: it meets 2.4.7 (AA). The change on a checked box is small; see D-Y1 below.
- **Forced colours** (added): `@media (forced-colors: active)`: the box gets `outline: 1px solid CanvasText; outline-offset: -1px`; checked or indeterminate: `forced-color-adjust: none`, box `background: Highlight; outline-color: Highlight`, mark `color: HighlightText`; disabled: outline `GrayText`, and a checked disabled box fills `GrayText`; focus: `outline: var(--spacing-2) solid CanvasText; outline-offset: var(--spacing-2)` on the control.

Behaviour (UI SDK's, proven on the mock and through window.__uiAgent):
- Space toggles; Enter sends the form and never changes the box. A press on a mixed box checks it.
- `aria-checked` true, false or "mixed". The mark is hidden from screen readers.
- Disabled: out of the tab order, no change, not submitted.
- Forms: `name` / `value` submit while checked, `required` blocks the form (the browser's own message, no error look), a reset returns to `defaultChecked`, a disabled fieldset disables it.
- In a `CheckboxGroup`, `parent` makes it Select all: checked, unchecked or mixed from the list.
- Under a coarse pointer UI SDK's `::after` makes a 44 px touch area round a box that stands alone.
- Agent bridge: reads it by its name; `setChecked` true, false and "indeterminate" work.

Tokens: bg/soft-200, bg/sub-300, bg/white-0, primary-base, primary-dark, primary-darkest, static/static-white, radius-4, spacing-2 (forced-colours focus only).

Copy (sample, in `SAMPLE` at the top of the page): aria-label "Select all invoices"; invoices "March invoice", "April invoice", "May invoice" with March checked; channels "Email", "SMS", "Push notifications"; plans "Monthly", "Yearly".

### Checkbox page
- **Playground:** Size (Medium (20), Small (16)), Checked (Unchecked, Checked, Indeterminate), Disabled. It opens on Figma's defaults: Medium, unchecked, enabled. The code: `import { Checkbox } from '@/components/ui/Checkbox'`, a comment line ("A Checkbox on its own has no text: aria-label names it. With text beside it, use the Checkbox Label."), then `<Checkbox [size="small"] [defaultChecked | defaultChecked="indeterminate"] [disabled] aria-label="Select all invoices" />`.
- **States:** live Default, Hover, Focused, Disabled (three Medium boxes each: unchecked, checked, indeterminate), and "Indeterminate from a list" (the invoice list in a `CheckboxGroup` with a `parent` Select all, children indented 28 px, 12 under 45em). Then **Every state**: one table per size (Medium (20), Small (16)), rows Default, Hover, Focused, Disabled, columns Unchecked, Checked, Indeterminate, as pictures.
- **Usage:** With text · Sizes · Indeterminate · Groups, then Use / Avoid, as the mock.
- **Do and don't:** as the mock (channels Do, plans Don't, the mixed invoice list Do, and the mock's last Don't).
- **Accessibility:** keys (Tab, Space, Enter), four notes. The focus note ends "That change is small (its ratio is in the colour pairs below), so the edge of an unchecked box shows focus far more plainly than a checked one."
- **Colour pairs below AA** (`#contrast`): `ContrastFlags` with seven probes: box edge unchecked (bg/soft-200), unchecked hover (bg/sub-300), focus edge unchecked (primary-base), checked box (primary-base) with its check, checked hover (primary-dark) with its check, checked focused (primary-darkest) with its check, all on bg/white-0, and **the D-Y1 row**:
  - "Focus, checked: change from unfocused": an `edge` probe with `--_box` primary-darkest (`data-preview="focus"` on a checked box) inside a `cbx-probe-mark` filled primary-base (an unfocused checked box). `data-token="primary-darkest"`, `data-on="primary-base (the checked box, unfocused)"`. It is under 3:1 in every theme read (1.80:1 light Gray Blue, 2.73:1 dark Slate Purple per Check), so it always shows.
  - The section's paragraph adds: "The focus row on a checked box compares it with the same box unfocused, to show how small that change is: WCAG asks 3:1 for it only at AAA (2.4.13), and Figma's look meets AA (2.4.7)."
- **Built on:** as the mock.
- **Added beyond Figma:** Hover on a mouse only · Forced colours.
- **API reference:** as the mock (13 rows: size, checked, defaultChecked, onCheckedChange, disabled, readOnly, required, name, value, form, parent, controller, aria-label).

## Checkbox Label · mock: components/CheckboxLabelDraft.tsx, checkbox-label-draft.css, checkbox-label-page/

Figma: "Checkbox Label [1.1]" 231:4897, 8 variants (Active Off/On × Description Off/On × Flip Off/On). Booleans Sublabel, Badge and Link Button, all on by default; **the Link Button is drawn only with Description On**. Read: tasks/T-016/figma/231-4897.md. Component list no. 22.

Component: new `CheckboxLabel` on UI SDK's Field (`@ui-sdk/react/field`: `Field`, `FieldLabel`, `FieldDescription`) holding the Medium `Checkbox`.
- Own props: `children` (the label and the box's name), `sublabel`, `badge` (a Badge, Light, Blue, Small), `description`, `action` (a Link Button, Primary, Small), `flip`, `className`. Every Checkbox prop except `size`, `className`, `aria-label` and `aria-labelledby` passes to the box, `ref` and aria props included. `disabled` goes on the Field, which disables the box and marks the text parts.
- **`action` renders only when `description` is given** (D-O1, as Figma draws it). With no description, the action is dropped, in the component and in its picture: `{description && action && <div className="al-checkbox-label-action">{action}</div>}`.
- Structure: `Field.al-checkbox-label[data-flip]` › `Checkbox size="medium"`, then `div.al-checkbox-label-content` › `div.al-checkbox-label-text` › `FieldLabel.al-checkbox-label-title[data-description]` (`span.al-checkbox-label-name`, `span.al-checkbox-label-sublabel`, the badge) and `FieldDescription.al-checkbox-label-description`; then `div.al-checkbox-label-action`.
- Also `CheckboxLabelPicture` (the same parts plus `checked` and `state`), docs only, as spans with `data-disabled` on the row, title and description.

Layout:
- Row: `display: flex; flex-direction: row; align-items: flex-start; gap: var(--spacing-8); min-inline-size: 0`.
- Flip: `[data-flip] > .al-checkbox { order: 1 }`. The box moves only on screen; it stays first in the DOM, the reading order and the tab order.
- Content: `display: flex; flex: 1 1 0; flex-direction: column; align-items: flex-start; gap: var(--spacing-10); min-inline-size: 0`. The action sits 10 under the text.
- Text: column, `align-self: stretch`, `gap: var(--spacing-4)`. The description sits 4 under the title.
- Title: `display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--spacing-4); min-block-size: var(--line-height-20); margin: 0; padding: 0`, Paragraph/Small, `overflow-wrap: anywhere`. With a description (`[data-description]`) it is Label/Small (`font-weight-500`). The title row wraps as a sentence: a long label breaks inside itself, then the sublabel and the badge follow.
- Name: `color: var(--_name)`. Sublabel and description: Paragraph/X Small, `color: var(--_sub)`, `overflow-wrap: anywhere`, `margin: 0`.
- Action: `display: flex; max-inline-size: 100%; min-inline-size: 0`. Inside it the Link Button may wrap (added): `.al-checkbox-label .al-checkbox-label-action > .al-link-button { flex: 0 1 auto; max-inline-size: 100%; justify-content: flex-start; white-space: normal; text-align: start; overflow-wrap: anywhere }`. Only in this slot; the Link Button stays one line everywhere else (lesson T-016: it ran 13 px off the screen at 320 @200% before this).
- Disabled (added): `[data-disabled]` sets `--_name` and `--_sub` to text/disabled-300 (the Label's disabled look); the box takes the Checkbox's Disabled. The caller passes `disabled` to the Badge and the Link Button too.

Colours: `--_name` text/strong-950, `--_sub` text/sub-600; disabled both text/disabled-300. The Badge's and the Link Button's own come from their CSS.

Behaviour (UI SDK's Field, proven on the mock and through window.__uiAgent):
- The name is label + sublabel + badge text ("Email me product news (Optional) New"); the description is read after it through `aria-describedby`.
- A press on the label toggles the box once; a press on the description, the space beside the text, or the link doesn't.
- Tab: the box, then the link when there is one. Shift+Tab back. A disabled row's box is skipped.
- `required` reaches the box. Unticked on submit: the browser's own message (D-Y2).
- Works in a `CheckboxGroup`, as a list item with `value` or as Select all with `parent`.
- Agent bridge: reads the box by its label; `setChecked` works; a disabled row reports disabled and refuses a change.

Tokens: text/strong-950, text/sub-600, text/disabled-300, spacing-10/8/4, line-height-20/16, font-size-14/12, font-weight-400/500, letter-spacing-minus-0-6, letter-spacing-0, Paragraph/Small, Label/Small, Paragraph/X Small. The Checkbox's, Badge's and Link Button's own come from their CSS.

Copy (sample, in `SAMPLE` at the top of the page): label "Email me product news", sublabel "(Optional)", badge "New", description "A short email when we ship something, about once a month. Unsubscribe anytime.", action "See an example", terms "I agree to the Terms and Privacy Policy" with "Read the terms" and the description "We keep your data in the EU and never sell it.", long label "Share my usage data with the team so they can improve search, sorting and the suggestions in every workspace"; for the narrow picture "Share my usage data with the team", "So they can improve search." and "How we use your usage data"; Figma's own text for the variant pictures: "Label", "(Sublabel)", "NEW", "Insert the checkbox description here.", "Link Button".

### Checkbox Label page
- **Playground:** Label (text), Checked (Unchecked, Checked, Indeterminate), Sublabel, Badge, Description, Link Button, Flip, Disabled. It opens on Figma's defaults: unchecked, Sublabel, Badge and Link Button on, Description and Flip off. So it opens with no link (D-O1); turning on Description shows the description and the link. The lede says: "The Link Button shows under a description, as Figma draws it, so turn Description on to see it."
  - The code imports CheckboxLabel, Badge when Badge is on, and LinkButton **only when Description and Link Button are both on**. It writes `action={<LinkButton variant="primary" size="small"[ disabled]>See an example</LinkButton>}` only then too. Badge and LinkButton take `disabled` when Disabled is on.
- **States:** live Unchecked, Checked, Hover and focus, With description and link, Flipped, Disabled, Long label. Then **Every state**: Figma's eight variants as pictures, with Figma's text, the link drawn only in the Description on row.
- **Usage:** Label · Sublabel and badge · Description · Link · Flip, then Use / Avoid. The Link entry: "A Link Button, Primary, Small, under the description, for more detail, like the terms. It shows only with a description, as Figma draws it. Make it a real link when it opens a page. It is its own tab stop, and pressing it never checks the box."
- **Do and don't:** Do: the terms row (`required`, the description, "Read the terms"), caption "Put the link to the terms under its description, as its own control." Don't: every policy packed into the label. Do: "Email me product news (Optional)". Don't: "Don't email me product news".
- **Accessibility:** keys (Tab, Space, Enter), five notes, and the text colour pairs (`ContrastFlags`: label, sublabel, description on bg/white-0).
- **Built on:** as the mock.
- **Added beyond Figma**, in this order, each a picture beside its text:
  - Disabled (picture: disabled, checked, with sublabel, badge and description).
  - Indeterminate (picture: "Select all", mixed).
  - **Long labels wrap** (D-Y3; picture: `span.cbl-picture.cbl-picture-narrow`, `inline-size: min(100%, calc(var(--s) * 48))`, holding the narrow sample with sublabel, badge, description and a `LinkButtonPicture`, so the label, the description and the link each wrap). Text: "Figma's label and link are one line each. A longer label wraps under itself, the sublabel and badge follow it, and the box stays beside the first line. A Link Button, one line everywhere else, wraps here too, so a narrow row never runs off the screen." How to see it: "See Long label under States, or make the window narrow with Description on in the Playground."
- **API reference:** as the mock. The `action` row: "A Link Button under the description (Primary, Small in Figma), shown only with a description. Its own tab stop. Figma: Link Button."

### Docs only
- Under 45em the state, guidance and added-beyond stages take half padding (`calc(var(--s) * 3)`), and a Checkbox state's three boxes wrap; Checkbox's stages scroll inside themselves if they still can't fit.
- `cbl-picture` is `min(100%, calc(var(--s) * 75))` wide (Figma's 300), the narrow one `min(100%, calc(var(--s) * 48))`.

## Motion
None. Figma has no motion, and UI SDK's indicator animates only when CSS asks. Hover and focus change colour at once.

## DS changes
Two new components, Checkbox and CheckboxLabel, with their CSS. Badge and Link Button are unchanged. No token or text-style change.
