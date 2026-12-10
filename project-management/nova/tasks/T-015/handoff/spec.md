# T-015 hand-off · Tag Input and Counter Input

Design approved 2026-12-10 by Hamna Amir ("Approve"), with two choices (questions.md › Answered, 2026-12-10): a tag longer than the box keeps the ellipsis; a disabled field's tags hide their cross, as UI SDK does. Design QA went FULL once (PASS, three 🟡). D-Y1 is the ellipsis choice. D-Y2 and D-Y3 were fixed in the mock after approval:
- **D-Y3:** a disabled or read-only field's tags hide their cross, and the "A disabled tag keeps its cross" entry left Added beyond Figma.
- **D-Y2:** the last Don't under Do and don't now holds a tag wider than the box, so the ellipsis shows on the page.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-015/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-015/index.html?page=<tag-input|counter-input>. Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (84), all of the approved mock:
- `<component>-<section>-web-{light,dark}.jpg` at 1440 × 900: 20 for Tag Input and 20 for Counter Input.
- `<component>-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`): 20 for each.
- `tag-input-states-disabled-web-at-390-{light,dark}.jpg` and `tag-input-do-and-dont-long-tag-web-at-390-{light,dark}.jpg`: the Disabled sample (no crosses) and the long-tag Don't (the ellipsis) at 390, which the section-top shots don't reach.
- Light is Gray Blue. Dark is Slate Purple.
- The sections, for both components: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference.
- Taken at the gate. After D-Y2 and D-Y3 the Tag Input set was shot again and diffed with the gate copies; 6 were replaced: states, do-and-dont and added-beyond-figma at 1440, light and dark. The API reference shots also diffed, but only by a sub-pixel text shift with the same content, so the gate copies stay. The Counter Input files didn't change, so its shots are the gate's.

## Applies to both

- **Tokens and text styles only.** No token is added or changed. The 1 px inside line (`::after` border) and the forced-colours outline use plain `1px` / `var(--spacing-2)`, as in the Text Input.
- **web.css resets:** both CSS files are **unlayered** on purpose, so they beat UI SDK's layered web.css: the editor's own box and 80 px height and its grey token chip (Tag Input); the 32 px step buttons, 4rem text box and the 50% disabled fade (Counter Input). Keep both unlayered.
- **Sizes in rem** (24 px = 1.5rem, 20 px = 1.25rem).
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`TagInputPicture`, `CounterInputPicture`), never inert live components (lesson T-008). Each picture in a table sits in a span with `role="img"` and an `aria-label`, as in the mock.
- **One text style:** Paragraph/Small, which is `font-family-inter`, `font-size-14`, `line-height-20`, `font-weight-400`, `letter-spacing-minus-0-6`, `font-variation-settings: 'opsz' var(--font-opsz-inter)`.
- **The box, both components:** the Text Input's box. Its states, each setting `--_bg`, `--_edge`, `--_shadow`, `--_text` and `--_ph` on the box, all Figma's except the last two rows:

| State | Trigger | Fill | Edge | Shadow | Text | Placeholder |
|---|---|---|---|---|---|---|
| Default | — | bg/white-0 | stroke/soft-200 | regular-shadow/x-small | text/strong-950 | text/soft-400 |
| Hover | `@media (hover: hover)` `:hover`, or `[data-preview='hover']` | bg/weak-50 | transparent | none | | text/sub-600 |
| Focus | `:has(<editor or control>:focus)`, or `[data-preview='focus']` | bg/white-0 | stroke/strong-950 | components/buttons/important-focus | | text/soft-400 |
| Error | `[data-invalid]`, or `:has(<editor or control>:is([data-invalid], [aria-invalid='true']))` | bg/white-0 | state/error/base | regular-shadow/x-small (kept) | | |
| Disabled | `[data-disabled]`, or `:has(<editor or control>[data-disabled])`; `cursor: not-allowed` | bg/weak-50 | transparent | none | text/disabled-300 | text/disabled-300 |
| Error with focus (added) | Error + Focus | | state/error/base | components/buttons/error-focus | | |
| Forced colours (added) | `@media (forced-colors: active)` + focus | | | | | `outline: var(--spacing-2) solid; outline-offset: var(--spacing-2)` |

  States are written `:where(…)` so each weighs one class and the later rule wins: hover, focus, error, error with focus, disabled. `--_none: 0 0 transparent` is the "no shadow".
- **Fields:** both sit in the existing `TextInputField` with `Label` above and `HintText` under it, as the Text Input. The field names it, describes it, and passes `disabled` and `invalid`. On its own, `aria-label` names it. The id and aria props go to the element that takes focus (the editor or the number field), and only the ones given, so the field's own label and hint links aren't overwritten with undefined.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly; the pairs below AA flagged on the page, read live, focus rings under 3:1 included (2026-12-04).
  - Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009).
  - Nothing beyond Figma and UI SDK unless the team asked for it or the component can't work without it, each listed under Added beyond Figma (lesson T-008).
  - Each page has a Playground with one code block that follows its controls; every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefixes unique: Tag Input `tgn-`, Counter Input `cin-` (classes `.tgn-page`, `.cin-page`). Both are free in src today. page-css.test.ts guards it.
- **Page template:** header + import · Playground · States (live samples, then every state in every size as pictures, as the Figma set) · Usage · Do and don't · Accessibility (keys, screen reader notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Outlines: tag-input-outline.ts and counter-input-outline.ts, each with one level-3 entry under States (`state-table`) and one under Accessibility (`contrast`).
- **Breaks:** each page's narrow break is `@media (width < 45em)`. The components use `(hover: hover)` and `(forced-colors: active)` only. No px media queries. Docs only: at 320 @200% the samples' stages scroll and the Counter's number keeps 4ch; the components keep UI SDK's sizing.

### Where the files go
- components/TagInputDraft.tsx → src/components/ui/TagInput.tsx. Exports `TagInput`, `TagInputProps`, `TagInputSize`, `TagInputPicture`, `TagInputPictureState`.
- components/tag-input-draft.css → src/components/ui/tag-input.css.
- components/CounterInputDraft.tsx → src/components/ui/CounterInput.tsx. Exports `CounterInput`, `CounterInputProps`, `CounterInputSize`, `CounterInputPicture`, `CounterInputPictureState`, `SubtractIcon`, `AddIcon` (the page's pictures use the icons).
- components/counter-input-draft.css → src/components/ui/counter-input.css.
- **CloseIcon:** the Tag Input draft copies Tag.tsx's private `CloseIcon` (Figma's close-fill, 16 px). Export it from Tag.tsx and import it in TagInput.tsx; delete the copy.
- tag-input-page/ → src/screens/design-system/tag-input/: TagInputPage.tsx, tag-input-outline.ts, tag-input-page.css.
- counter-input-page/ → src/screens/design-system/counter-input/: CounterInputPage.tsx, counter-input-outline.ts, counter-input-page.css.
  - page-css.test.ts globs `./*/*-page.css`, so both are found under those names.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', '../field-docs/field-icons.tsx', and '../../../components/ui/<Component>.tsx'.

### Registry and shell
- docs-pages.ts, Components: add `tag-input`, then `counter-input`, right after `text-area` (component list nos. 15 and 16, the last text inputs before Digit Input). Copy from the mock's main.tsx:
  - `{ slug: 'tag-input', label: 'Tag Input', group: 'components', written: true, summary: 'A field that turns what you type into tags: press Enter to add one, Backspace or its cross to remove it.', outline: TAG_INPUT_OUTLINE, keywords: ['tag input', 'tags', 'token input', 'tokens', 'chips', 'keywords', 'labels', 'multi value', 'add tags', 'skills', 'topics'] }`
  - `{ slug: 'counter-input', label: 'Counter Input', group: 'components', written: true, summary: 'A number field with minus and plus buttons, for a quantity you step up or down.', outline: COUNTER_INPUT_OUTLINE, keywords: ['counter input', 'counter', 'number input', 'number', 'stepper', 'quantity', 'spin button', 'increment', 'decrement', 'plus', 'minus'] }`
- DocsShell's CONTENT: add `'tag-input': TagInputPage` and `'counter-input': CounterInputPage`, with their imports. DocsShellDraft.tsx has them.
- docs-coverage: TagInput.tsx → `tag-input`, CounterInput.tsx → `counter-input`, which match the slugs.
- **Cleanup:** when both land, src/screens/design-preview/T-015/ is no longer used and goes, whole. Nothing else imports it. Delete only that folder, never design-preview/ (T-016's mock is there).

## Tag Input · mock: components/TagInputDraft.tsx, tag-input-draft.css, tag-input-page/

Figma: "Tag Input [1.1]" 428:4860, 18 variants (Size: Medium, Small, X-Small × State: Default, Hover, Focus, Filled, Disabled, Error). Read: tasks/T-015/figma/428-4860.md. Component list no. 15.

Component: new `TagInput` on UI SDK's Token Input (`@ui-sdk/react/token-input`: `TokenInput`, `TokenInputEditor`, `TokenInputToken`, `TokenInputTokenRemove`, `createTokenInputController`), unchanged.
- Props: `size` ('medium' | 'small' | 'x-small', default 'medium'), `value` / `defaultValue` (`string[]`), `onValueChange(tags, details)`, `placeholder`, `trailingIcon` (ReactNode, 20 px, `aria-hidden`), `disabled`, `readOnly`, `required`, `name`, `form`, `controller`, `className`, `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `ref` (to the editor).
- Each tag is a token `{ type: 'tag', value: text, label: text }`. `onValueChange` gets only the tags' labels and runs only when they change.
- **Enter makes a tag** (decided 2026-12-10): `onSubmit` turns each piece of typed text, split at new lines, trimmed, empties dropped, into a tag where it stands. A comma stays text. Shift+Enter starts a line, and Enter then makes one tag a line. Enter is `preventDefault`-ed, so a half-typed tag doesn't send the form.
- **Controlled:** after every change the caller's list is shown again, keeping what is being typed; a change the caller didn't take is put back.
- Duplicates are kept (UI SDK doesn't dedupe). The form submits Token Input's codec text, like `[@Berlin](tag:Berlin)`.
- `renderToken`: `<TokenInputToken className="al-tag al-tag-input-tag" data-variant="stroke" data-dismiss="">` holding `<span class="al-tag-text"><span class="al-tag-label">{label}</span><TokenInputTokenRemove className="al-tag-remove"><CloseIcon /></TokenInputTokenRemove></span>`: the built Tag (Stroke, with its cross) on Token Input's own token parts, as T-011's hand-off notes say.
- Structure: `div.al-tag-input[data-size][data-trailing]` › `TokenInput` › `TokenInputEditor.al-tag-input-editor` (with `placeholder`), then the optional `span.al-tag-input-icon`.
- Also `TagInputPicture` (`size`, `state`: placeholder | hover | focus | filled | disabled | error | error-focus; `tags`; `text`; `trailingIcon`), docs only: spans with `data-preview`, `data-invalid`, `data-disabled`; tags drawn as `TagPicture`, **with `dismiss` off when disabled**.

Layout:
- Box: `display: flex; align-items: flex-start; inline-size: 100%; min-inline-size: 0; border-radius: var(--_r)`; the 1 px inside line is an `::after` over the fill. `cursor: text`.
- The editor fills the box (`flex: 1`) and carries its padding, so pressing anywhere in the box puts the caret in it. `overflow-wrap: anywhere`. Its placeholder is `[data-empty]::before { content: attr(aria-placeholder) }`, one line with an ellipsis.

| Size | Height (one line) | Two lines | Radius | Padding block | Start | End | Gap to icon |
|---|---|---|---|---|---|---|---|
| Medium | 40 | 68 | radius-10 | spacing-10 | spacing-12 | spacing-10 | spacing-8 |
| Small | 36 | 64 | radius-8 | spacing-8 | spacing-10 | spacing-8 | spacing-8 |
| X-Small | 32 | 60 | radius-8 | spacing-6 | spacing-10 | spacing-6 | spacing-6 |

  X-Small starts 10 px in, as Figma draws it (the Text Input's is 8).
- **With tags:** the editor's `padding-block` drops by `spacing-4` and its `line-height` becomes `line-height-28`, so each line is a 24 px Tag with 2 px above and below, lines of tags sit 4 px apart, and one line stays 40, 36 or 32.
- Each tag's host (`[data-slot='token-input-host']`): `display: inline-block; margin-inline-end: var(--spacing-8); max-inline-size: calc(100% - var(--spacing-8)); vertical-align: top`. Without `vertical-align: top` one line grows to 41.
- The tag on the token part: `block-size: 1.5rem; margin: 0; border: 0; font-size: inherit; line-height: var(--line-height-16); vertical-align: middle; max-inline-size: 100%`, which puts UI SDK's grey chip back to the Tag.
- **A long tag ends in an ellipsis** (team, 2026-12-10): `.al-tag-text { min-inline-size: 0 }`, `.al-tag-label { overflow: hidden; text-overflow: ellipsis }`, `.al-tag-remove { flex-shrink: 0 }`. The cross stays inside the box. Screen readers read, and copying copies, the whole text. Measured: a tag in the 300 px Playground box ends 18 px inside it, cross inside.
- **A disabled or read-only field's tags hide their cross** (team, 2026-12-10, D-Y3), as UI SDK does: `.al-tag-remove:is([data-disabled], [data-readonly]) { display: none }`, and the tag takes the Tag's end padding without the dismiss icon: `.al-tag[data-dismiss]:has(.al-tag-remove:is([data-disabled], [data-readonly])) { padding-inline-end: var(--spacing-8) }`. UI SDK puts `data-disabled` / `data-readonly` on the remove part itself. Measured on Disabled under States: cross `display: none`, end padding 8 px. The disabled tags keep the Tag's Disabled look.
- **A selected tag** (added): `.al-tag[data-selected]:not([data-disabled])` takes the Tag's Active look: bg/white-0, stroke/strong-950, text/strong-950, icon/strong-950.
- Trailing icon: `span.al-tag-input-icon`, 20 × 20, `padding-block: var(--_pb); padding-inline-end: var(--_pe)`, colour icon/soft-400; the editor's end padding becomes the gap.

Behaviour (UI SDK's, proven on the mock and through window.__uiAgent):
- One tab stop; tags and crosses are not stops. Tab leaves. A disabled field is skipped.
- Backspace removes the tag before the caret, Delete the one after it, each announced "Removed tag …". ← and → step over a tag. ⌘Z restores.
- The cross (pointer only, `aria-hidden`) removes its tag. It keeps focus in a focused field; clicked from outside it removes the tag without moving focus (UI SDK's remove part).
- Each tag reads "Berlin tag".
- Agent bridge: reads the tags by label; `insert` and `removeToken` work. An agent insert at the caret can leave a " " text beside the tag (UI SDK's insert).
- A form reset returns to `defaultValue`.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, stroke/strong-950, state/error/base, text/strong-950, text/sub-600, text/soft-400, text/disabled-300, icon/soft-400, icon/strong-950, regular-shadow/x-small, components/buttons/important-focus, components/buttons/error-focus, radius-10, radius-8, spacing-12/10/8/6/4/2, line-height-28/20/16, Paragraph/Small. The Tag's own tokens come from tag.css.

Copy (sample, in `SAMPLE` at the top of the page): field "Cities", placeholder "Add tags...", tags Berlin, London, Paris, typing "Rome", hint "Type a city and press Enter.", error "Add at least one city."

### Tag Input page
- **Playground:** Size, Placeholder (shown when empty), Label, Hint Text, Trailing icon, Error, Disabled; the code block follows them.
- **States:** live Default, Hover, Focus, Filled, Disabled (two tags, no cross: "Disable its field: grey, the tags too, their cross hidden as UI SDK does, and Tab skips it."), Error; then every state in every size as pictures.
- **Do and don't:** Do: "Cities" with Berlin, London, Paris. Don't (D-Y2): "Notes" with the tags `Call the venue before Friday to confirm the table for eight and the late dinner menu` and `Book a table for 8`, so the first ends in "…"; caption "Use tags for sentences. They wrap the box line after line, and a tag wider than the box is cut short: use a Text Area."
- **Added beyond Figma**, in this order: Tags inside the box (2026-12-10) · Error while typing · A selected tag · A long tag ends in an ellipsis ("See the last Don't under Do and don't.") · Hover on a mouse only · Forced colours. "A disabled tag keeps its cross" is gone (D-Y3).
- **API reference:** as the mock; `readOnly` says "the crosses hide".

## Counter Input · mock: components/CounterInputDraft.tsx, counter-input-draft.css, counter-input-page/

Figma: "Counter Input [1.1]" 428:5656 (Size × State as the Tag Input). Read: tasks/T-015/figma/428-5656.md. Component list no. 16.

Component: new `CounterInput` on UI SDK's Number Input (`@ui-sdk/react/number-input`: `NumberInput`, `NumberInputGroup`, `NumberInputControl`, `NumberInputDecrement`, `NumberInputIncrement`), unchanged.
- Own props: `size` (default 'medium'), `placeholder`, `decrementLabel` (default "Decrease"), `incrementLabel` (default "Increase"), `className`, `id`, aria props and `ref` (to the number field). Every other Number Input prop passes through: `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `min`, `max`, `step`, `largeStep`, `format`, `disabled`, `readOnly`, `required`, `name`, `controller`.
- Structure: `NumberInput.al-counter-input[data-size]` › `NumberInputGroup.al-counter-input-box` › Decrement, `NumberInputControl.al-counter-input-control`, Increment.
- The step buttons are the built Compact Button, Ghost, Large: `className="al-compact-button al-counter-input-step" data-variant="ghost" data-size="large"`, with `aria-label`, each holding `span.al-compact-button-icon[aria-hidden]` with Figma's subtract-line / add-line (Remix, 20 × 20 viewBox, currentColor). Reset UI SDK's button: `margin: 0; border: 0; opacity: 1`; `cursor: not-allowed` when `[data-disabled]`. 24 × 24 in every size; icon sub-600, disabled-300 when off (the Compact Button's own).
- Also `CounterInputPicture` (`size`, `state`, `text`, `atMin`), docs only, its buttons drawn as `CompactButtonPicture`.

Layout:

| Size | Height | Radius | Padding | Gap |
|---|---|---|---|---|
| Medium | 40 | radius-10 | spacing-8 | spacing-8 |
| Small | 36 | radius-8 | spacing-6 | spacing-6 |
| X-Small | 32 | radius-8 | spacing-4 | spacing-4 |

- Box: `display: flex; align-items: center; gap: var(--_gap); padding: var(--_p); inline-size: 100%; min-inline-size: 0`, the 1 px inside line as an `::after`, `cursor: text`.
- The number: no box of its own, `flex: 1; min-inline-size: 0`, centred, one line, ellipsis, `font-variant-numeric: normal`, colour `--_text`, placeholder `--_ph` (`opacity: 1`). Its `:focus-visible` outline is off (the box draws focus); name the rule at two classes so the docs shell's ring doesn't win.

Behaviour (UI SDK's, proven on the mock and through window.__uiAgent):
- ↑ ↓ step 1; Shift, Page Up, Page Down step 10; Home and End go to min and max. Typing is clamped on Enter; letters are refused.
- Buttons "Decrease" / "Increase" with `aria-controls`, `tabIndex -1`; holding repeats. At `min` or `max` that button turns off (added: A button off at a limit).
- No spinbutton role: UI SDK's text field with `inputmode="numeric"`.
- Agent bridge: `setValue`, refusal past `max`, `increment`.

Tokens: as the box table above, plus spacing-8/6/4/2, radius-10/8, Paragraph/Small. The buttons' tokens come from compact-button.css.

Copy (sample, in `SAMPLE`): field "Guests", placeholder "2", value 2, min 1, max 8, hint "Tables seat between 1 and 8 guests.", error "Enter how many guests are coming.", Figma's picture text "16".

### Counter Input page
- **Playground:** Size, Placeholder (shown when empty), Label, Hint Text, Min and max, Error, Disabled.
- **States:** live Default, Hover, Focus, Filled, Disabled, Error, At its limit; then every state in every size as pictures.
- **Added beyond Figma:** A button off at a limit · Error while typing · Pressed buttons (the Compact Button's Active look) · Hover on a mouse only · Forced colours.
- **API reference:** as the mock.

## Motion
None added. Only UI SDK's and the Tag's and Compact Button's own.

## DS changes
Two new components, TagInput and CounterInput, with their CSS. Tag.tsx exports `CloseIcon`. No token or text-style change.
