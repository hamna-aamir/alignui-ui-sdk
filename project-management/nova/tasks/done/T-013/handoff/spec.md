# T-013 hand-off · Digit Input and Inline Input

Design approved 2026-12-08 by Hamna Amir ("Approve"). Design QA went FULL (FAIL: D-R1, D-O1 to D-O6, D-Y1, D-Y2), then re-check 1 (PASS WITH NOTES: D-O7, D-Y3). All eleven were fixed in the mock, and Nova checked the last two before the gate. Each fix is listed where it applies. Two more fixes are made at hand-off (H1, H2). They change no look and no behaviour.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-013/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-013/index.html?page=<digit-input|inline-input>. Add `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (88), all of the approved mock. They were taken at the gate and reworks, and each rework diffed them and replaced the ones that differed:
- `<component>-<section>-web-{light,dark}.jpg` at 1440 × 900: 22 for Digit Input and 22 for Inline Input.
- `<component>-<section>-at-390-web-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`): 22 for each component.
- Light is Gray Blue. Dark is Slate Purple.
- The sections, for both components: top, playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference.

## Applies to both

- **Tokens and text styles only.** No token is added or changed. The 1 px strokes and the forced-colours 1 px outlines are written as plain `1px`, as in the shipped components.
- **web.css resets:** unlayered rules in each component's CSS reset UI SDK's defaults: the 32 px box, border, padding, radius, muted colours, slot joins, outline ring and the 50% disabled fade. The drafts already do this. Keep both CSS files unlayered.
- **Sizes in rem**, as the Button's (24 px = 1.5rem).
- **Dark:** only the tokens differ.
- **Each part sets its own colour at two classes**, so no docs rule repaints a live component (lesson T-008). The parts are the digit box, the inline field, its icon and the button icons.
- **Docs pictures are spans** with the component's classes (`DigitBoxPicture`, `InlineInputPicture`). Never use inert live components for pictures: they join the agent bridge (lesson T-008). Each picture in a table sits in a span with `role="img"` and an `aria-label`, as in the mock.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Keep Figma's colours exactly, and flag the pairs below AA on the page, read live. This includes focus rings under 3:1 (2026-12-04).
  - Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07).
  - When Figma has no focus look, use the Button's matching focus ring and list it under Added beyond Figma (T-009).
  - Add a behaviour beyond Figma only when the team asked for it or the component can't work without it, and list it under "Added beyond Figma" (lesson T-008).
  - Each page has a Playground with one code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - The page CSS prefix must be unique: Digit Input `dgp-`, Inline Input `ilp-`. Both are free. Pages in use: bp, cbp, fbp, lp, sp, gp, avp, tgp and the others; T-012's mock uses lbl, hnt, pws, tin, ccn, txa and fc. page-css.test.ts guards it.
- **Page template:** header + import · Playground · States (live samples, then every state as pictures, as the Figma set) · Usage · Do and don't · Accessibility (keys, screen reader notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. The outlines are digit-outline.ts and inline-outline.ts. Each has one level-3 entry under States (`state-table`) and one under Accessibility (`contrast`).
- **Breaks:** each page's narrow break is `@media (width < 45em)`. Each component also uses `(hover: hover)`, `(forced-colors: active)` and, for the Digit caret, `(prefers-reduced-motion: reduce)`. No px media queries.

### Where the files go
- components/DigitInputDraft.tsx → src/components/ui/DigitInput.tsx.
  - Exports `DigitInput`, `DigitInputProps`, `DigitBoxPicture` and `DigitBoxState`.
- components/digit-input-draft.css → src/components/ui/digit-input.css.
- components/InlineInputDraft.tsx → src/components/ui/InlineInput.tsx.
  - Exports `InlineInput`, `InlineInputProps`, `InlineInputPicture` and `InlineState`.
  - It imports `CompactButton` and `CompactButtonPicture` from './CompactButton.tsx'.
- components/inline-input-draft.css → src/components/ui/inline-input.css.
- **H1 (hand-off fix: parts and dependencies, lesson T-007).** The draft imports its pencil, check and close icons from the docs page's sample-icons.tsx. A component in src/components/ui never imports from a screen.
  - Move `PencilIcon`, `CheckIcon` and `CloseIcon` into InlineInput.tsx as private functions, as Tag.tsx keeps its own `CloseIcon`. They are Figma's pencil-line 41:1889, check-line 41:8365 and close-line 41:8373: a 20 × 20 viewBox in currentColor, `aria-hidden`, with paths copied as they are.
  - inline-page/sample-icons.tsx keeps only `UserIcon` (user-3-line 41:9247), the page's sample Left Icon.
- digit-page/ → src/screens/design-system/digit-input/: DigitInputPage.tsx, digit-outline.ts and digit-page.css.
- inline-page/ → src/screens/design-system/inline-input/: InlineInputPage.tsx, inline-outline.ts, inline-page.css and sample-icons.tsx.
  - page-css.test.ts globs `./*/*-page.css`, so `digit-page.css` and `inline-page.css` are found under those names.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../appearance.ts', '../route.ts', '../playground-code.ts', '../button/contrast.ts' and '../../../components/ui/DigitInput.tsx'.

### Registry and shell
- docs-pages.ts, Components: add `digit-input`, then `inline-input` right after it. Copy the label, summary, outline and keywords from the mock's main.tsx:
  - `{ slug: 'digit-input', label: 'Digit Input', group: 'components', written: true, summary: 'One box per digit, for a one-time code like a sign-in or verification code.', outline: DIGIT_INPUT_OUTLINE, keywords: ['digit', 'otp', 'one-time code', 'one-time password', 'verification', 'pin', 'code', 'two-factor', '2fa'] }`
  - `{ slug: 'inline-input', label: 'Inline Input', group: 'components', written: true, summary: 'A field with no box, edited in place, with Save and Cancel while you edit.', outline: INLINE_INPUT_OUTLINE, keywords: ['inline', 'edit in place', 'editable', 'text field', 'input', 'rename', 'pencil', 'save', 'cancel'] }`
- **Where they go.** Follow the component list's order: these are nos. 17 and 18, after group 2's nos. 9 to 16. Today the last component entry is `tag` (no. 8), so they go right after Tag, before `component-page-template`. If T-012's pages (Label to Text Area, nos. 9 to 14) land first, Digit Input and Inline Input go after the last of them. The mock put them after Button Group only because Avatar and Tag hadn't landed when it was made. The rail order is not part of the design.
- DocsShell's CONTENT: add `'digit-input': DigitInputPage` and `'inline-input': InlineInputPage`, with their imports. DocsShellDraft.tsx has them.
- docs-coverage: DigitInput.tsx → `digit-input` and InlineInput.tsx → `inline-input`, which matches the slugs.
- **Cleanup:** when both land, src/screens/design-preview/T-013/ is no longer used and goes, whole. Nothing else imports it: a grep of src outside it finds no "T-013". Delete only that folder, never design-preview/ (lesson T-008: T-012's mock is there).

## Digit Input · mock: components/DigitInputDraft.tsx, digit-input-draft.css, digit-page/

Figma: "Digit Input [1.1]" 429:5172, with 6 variants (State: Default, Hover, Focus, Filled, Disabled, Error) and no other property. Read: tasks/T-013/figma/429-5172.md. The component list (no. 17) says it builds on OTP Input.

Component: new `DigitInput` on UI SDK's OTP Input (`@ui-sdk/react/otp-input`: `OTPInput`, `OTPInputGroup`, `OTPInputSlot`), unchanged.
- `maxLength`: how many boxes, one `OTPInputSlot` each. Default **4**, as every Figma example draws (UI SDK's default is 6).
- `invalid`: sets `aria-invalid` on the input (Figma Error). A caller's own `aria-invalid` also works: `aria-invalid={invalid || props['aria-invalid'] || undefined}`.
- `className`: added to the root after `al-digit-input`.
- Every other OTP Input prop passes through: `value`, `defaultValue`, `onValueChange`, `onValueCommit`, `pattern`, `disabled`, `readOnly`, `required`, `name`, `form`, `autoComplete`, `inputMode`, `controller` and the aria props. `children` and `className` are taken out of the type (`Omit`).
- `textAlign="center"` is always set.
- Naming: it has no label. The caller gives `aria-label` or `aria-labelledby`. It reads as one text field with one name; the boxes are hidden from assistive technology by UI SDK.
- Also `DigitBoxPicture` (`state`: default | hover | focus | filled | disabled | error | error-focus; `char`), for docs only. It is a span with `data-preview`, `data-filled`, `data-disabled`, `data-active` and `data-fake-caret` (focus and error-focus with no char).

Structure:
- Root `OTPInput.al-digit-input`: `display: flex; inline-size: 100%`. The component fills its container.
- `OTPInputGroup.al-digit-input-group`: flex, `flex: 1`, `gap: var(--spacing-10)` (Figma's examples use a raw 10 between boxes; spacing-10 is the same), `min-inline-size: 0`.
- `OTPInputSlot.al-digit-input-box` × maxLength: `flex: 1 1 0`, so the boxes share the row equally.
- **Hover from the pointer.** The field's one native input lies over every box, so CSS alone can't tell which box is hovered.
  - `onPointerMove` finds the box under the pointer by its bounding rect and sets `data-hover` on that slot. This happens only when `pointerType === 'mouse'`.
  - `onPointerLeave` clears it.
  - Both handlers call the caller's own `onPointerMove` / `onPointerLeave` after.

The box:
- `display: grid; place-items: center`.
- `min-block-size: calc(var(--line-height-32) + var(--spacing-16) * 2)`: 64 tall, empty or filled.
- `padding: var(--spacing-16) 0`.
- `grid-template-columns: minmax(1ch, auto)`. This is the phone job's floor; see "Boxes narrow to their digit" below.
- `border: 0; border-radius: var(--radius-10)`. Also set `radius-10` on `:is(:first-child, :last-child)` and `margin-inline-start: 0` on `+ .al-digit-input-box`, because UI SDK joins its slots and rounds only the ends.
- `opacity: 1; outline: none`.
- `background: var(--_bg)`.
- `box-shadow: inset 0 0 0 1px var(--_stroke), var(--_shadow)`: Figma's 1 px inside stroke, then the state's shadow.
- Text: Title/H5 Title, which is `font-family-inter-display`, `font-size-24`, `line-height-32`, `font-weight-500`, `letter-spacing-0`, `font-variation-settings: normal`. Add `font-variant-numeric: tabular-nums`.
- Colour `var(--_text)`, set at two classes: `.al-digit-input-box.al-digit-input-box`.

States (each sets `--_bg`, `--_stroke`, `--_shadow` and `--_text`; all are Figma's except the last row):

| State | Trigger | Fill | Edge | Shadow | Digit |
|---|---|---|---|---|---|
| Default | — | bg/white-0 | stroke/soft-200 | regular-shadow/x-small | text/strong-950 |
| Hover | `@media (hover: hover)`, `[data-hover]:not([data-active], [data-disabled])` | bg/weak-50 | transparent | none | text/strong-950 |
| Focus | UI SDK's `[data-active]` (the box typing goes to, only while focused) | bg/white-0 | stroke/strong-950 | components/buttons/important-focus, `z-index: 1` | text/strong-950 |
| Filled | a digit in it | as Default | | | text/strong-950 |
| Disabled | `[data-disabled]` | bg/weak-50 | transparent | none | text/disabled-300 |
| Error | `.al-digit-input:has([aria-invalid='true'])`, every box | bg/white-0 | state/error/base | regular-shadow/x-small | text/strong-950 |
| Error with focus (added) | invalid + `[data-active]` | bg/white-0 | state/error/base | components/buttons/error-focus | text/strong-950 |

- **The caret.** Figma draws the caret as "|" in the box's text style. It shows on `[data-fake-caret]:empty::after` with `content: '|'`. Reset UI SDK's caret box (`inline-size`/`block-size: auto; background: none`). It blinks: `animation: al-digit-input-caret 1s step-end infinite`, at 50% opacity 0. It holds still under `prefers-reduced-motion: reduce` and in pictures (`[data-preview]`).
- **Disabled:** `opacity: 1`, which undoes web.css's fade. `.al-digit-input:has(input:disabled) { cursor: not-allowed }`. UI SDK takes disabled boxes out of the tab order.
- **Forced colours:** each box gets `outline: 1px solid; outline-offset: -1px`, and the active box gets `outline-width: var(--spacing-2); outline-offset: 0`.
- **Picture previews:** `[data-preview='hover']` takes Hover's values. `[data-preview='focus']` joins `[data-active]`, `[data-preview='error' | 'error-focus']` join Error, and `[data-preview='error-focus']` joins Error with focus.
- **Measured** against the Figma read in light and dark: each picture is 80 × 64 with radius 10, and every fill, edge, shadow and text colour matches.

Behaviour (all UI SDK's, unchanged; proven on the mock):
- One tab stop. Digits fill boxes in turn, and anything else is ignored: typing "4a7" gives "47".
- Backspace deletes the last digit. ← and → move between boxes, and Home and End go to the ends.
- A paste fills every box, with dashes and spaces left out.
- `onValueCommit` runs once every box is filled.
- The default `autocomplete` is "one-time-code", and phones show a number pad.
- A form reset empties it.
- **Agent bridge:** it joins by its name with setValue and clear. As a one-time code, UI SDK reports its value as "[redacted]". The bridge proved `setValue "12-34"` → 1234.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, stroke/strong-950, state/error/base, text/strong-950, text/disabled-300, regular-shadow/x-small, components/buttons/important-focus, components/buttons/error-focus, radius-10, spacing-16/10/2, line-height-32, font-family-inter-display, font-size-24, font-weight-500, letter-spacing-0.

Plain values, on purpose: `1ch` (the box's narrowest), the 1 px stroke, and the caret's 1 s blink.

### Digit Input page (digit-input/, prefix dgp-)
- **Sample data** in one constant at the top: `SAMPLE = { email: 'james@alignui.com', code: '4709', name: 'Verification code' }`.
- **Header:** title "Digit Input", the lede as in the mock, and the import `import { DigitInput } from '@/components/ui/DigitInput'`.
- **Field width on the page** (`.dgp-field`): `inline-size: min(100%, calc(var(--dgp-count) * 5.40625rem + (var(--dgp-count) - 1) * var(--spacing-10)))`. That is 86.5 px a box, as Figma's 376 px example row, never wider than the column. This rule is for the docs page only, not the component.
- **Playground:**
  - Controls: Boxes (maxLength): "4 (default)" or "6". Name (aria-label), placeholder "Verification code". The switches Error (invalid) and Disabled.
  - It opens with 4 boxes, the name "Verification code", no error and not disabled.
  - The live field is keyed by count, so changing the count remounts it.
  - With Error on, it shows `aria-describedby` and the text "That code has expired. Request a new one." in state/error/base.
  - The code follows `codeOf()`. It writes `maxLength` only when it isn't 4, then `aria-label`, then `invalid` and `aria-describedby="code-error"` when the error is on, `disabled`, and `onValueCommit={verify}`. Above it goes the comment `// verify(code) runs once every box is filled.`; under it, with Error on, `<p id="code-error">…</p>`.
- **States:**
  - Six live fields of four boxes, a row each (Default, Hover, Focus, Filled 4709, Disabled 4709, Error 4709 with its error text), each with how to see it.
  - Then "Every state, box by box" (#state-table): seven `DigitBoxPicture`s at 5rem wide. Filled, Disabled and Error show "2". The last is "Error with focus", marked "Added beyond Figma".
- **Usage:**
  - The terms Boxes, Width, Name and Error, as in the mock.
  - Use: a one-time code; a short PIN.
  - Avoid: long numbers, passwords, and anything read back (use a Text Input).
- **Do and don't** (two columns, one under 45em):
  - Do: a verification sample, "Enter verification code / We've sent a code to james@alignui.com", named by `aria-labelledby` and described by `aria-describedby`. Don't: bare boxes.
  - Do: four boxes for a four-digit code. Don't: eight boxes for a card number (`dgp-long`).
  - **D-Y2 (fixed):** under 45em, the Don't sample's eight boxes wrap four to a row, with a row gap of spacing-10 and `flex: 1 0 calc((100% - var(--spacing-10) * 3) / 4 - 1px)`, so nothing scrolls out of sight. It stays one row at 721 @100%.
- **Accessibility:**
  - Keys table: **D-Y1 (fixed)** the first key is "0–9", then Backspace, ← →, Home End, ⌘V or Ctrl+V, Tab.
  - Three notes: one field with one name; `autocomplete="one-time-code"`; error marked invalid plus aria-describedby, so the red edge is not the only sign.
  - **"Colour pairs below AA" (#contrast)** is read live from hidden probes (DigitBoxPicture in default, hover, focus, error and error-focus, showing "2"). It follows the header's mode, neutral and theme. Pairs:
    - The digit on its box, at 4.5:1.
    - The box edge against the page (Default, Error), at 3:1.
    - The focus edge against the page, at 3:1.
    - **D-O2 (fixed):** in Error with focus the edge stays red, so the focus ring's outer layer (alpha/red/alpha-10) is probed against the page at 3:1. Focus's dark edge shows focus on its own, so its ring is not probed.
    - Hover needs no contrast, and Disabled is exempt.
    - In the mock: Light Gray Blue flags 2 of 10 (the Default edge stroke/soft-200 at 1.19:1, and the Error with focus ring at 1.15:1). Dark Slate Purple flags 2 of 10 (the ring at 1.08:1).
  - The table's columns are Box (with a 3rem specimen), Colour, On and Contrast.
- **Built on:**
  - "UI SDK's OTP Input (`@ui-sdk/react/otp-input`) … every behaviour below is UI SDK's, unchanged."
  - Six items: one field, many boxes; typing, pasting, autofill; only digits (`pattern`); knows when it's complete (`onValueCommit`); works in forms; usable by agents.
  - **D-O5 (fixed)**, the agents item exactly: "In development it joins UI SDK's agent bridge with its name, so an agent can find it, fill it and clear it. As a one-time code, UI SDK hides the code itself from agents: once filled, it reads as “[redacted]”."
  - Then "AlignUI adds the look …", with "Five things … listed under Added beyond Figma" linking to #added-beyond-figma.
- **Added beyond Figma** (five items):
  1. Error with focus, with a picture.
  2. A blinking caret, with a picture.
  3. Forced colours.
  4. Boxes narrow to their digit (the phone job). Figma pads each box 8 px at the sides. Here, where the row is narrower than the digits plus that padding (320 px at 150% text or more), a box narrows to its digit, down to 1ch. Everywhere else it looks exactly as Figma.
  5. Hover on a mouse only.
- **API reference:**
  - The lede: "The first two are AlignUI's; the rest are UI SDK's OTP Input's own."
  - The props, with the mock's wording: maxLength, invalid, aria-label, aria-labelledby, aria-describedby, value, defaultValue, onValueChange, onValueCommit, pattern, disabled, readOnly, required, name, form, autoComplete, inputMode, controller.
- **Phone, D-O6 (fixed):** under 45em the Playground stage (`.dp-playground .dp-playground-stage`), the small stages (`.dp-stage[data-size='small']`) and the Do and don't stages pad `calc(var(--s) * 1)` at the sides, scoped under `.dgp-page`. Without this, four boxes' digits and gaps end 22 px past their row at 320 @200%.
  - The Do and don't stages keep `overflow-x: auto` as a last guard. Nothing scrolls at the walked widths.
  - Under 45em the States list, Do and don't, Added beyond Figma rows and Usage terms go to one column. `.dgp-boxes` pads `calc(var(--s) * 4)`, and `.dgp-ratio` wraps.

## Inline Input · mock: components/InlineInputDraft.tsx, inline-input-draft.css, inline-page/

Figma: "Inline Input [1.1]" 429:5195, with 6 variants (State: Default, Hover, Focus, Filled, Disabled, Error). Its properties are Edit Text, Left Icon, Pick Left (user-3-line) and Button. Read: tasks/T-013/figma/429-5195.md. The component list (no. 18) says it builds on Input and needs Compact Button (no. 2, shipped in T-009).

Component: new `InlineInput` on UI SDK's `InputGroup` + `Input` (`@ui-sdk/react/input`), unchanged, with its own edit state.
- `value`: a controlled field's text.
- `defaultValue`: the text it starts with when uncontrolled, and the text a form reset puts back, controlled or not. **No default.** D-O7: it must stay `undefined` when not passed.
- `onValueChange(value)`: runs on every change. That is typing, Cancel putting the old text back, a form reset, and an agent or controller setting it.
- `onValueCommit(value)`: runs when an edit ends with changed text kept: Save, Enter, or leaving the field. It also runs when an agent or controller sets the text while nobody is editing. It never runs on Cancel or a form reset.
- `icon`: ReactNode, 20 px (Figma Left Icon / Pick Left). None when unset.
- `buttons`: boolean, default true (Figma Button). It shows the pencil, and Cancel and Save while editing.
- `invalid`: sets `aria-invalid` (Figma Error).
- `aria-label` or `aria-labelledby` is **required by the type** (`Named`).
- `className`.
- Every other Input prop passes through: `placeholder`, `disabled`, `readOnly`, `name`, `type`, `controller`, `aria-describedby` and the rest. `autoComplete` defaults to `'off'`.
- `value`, `defaultValue`, `onValueChange`, `className`, `aria-label` and `aria-labelledby` are taken out of Input's type and given again.
- Also `InlineInputPicture` (`state`: default | hover | focus | filled | disabled | error | error-focus | focus-after-edit; `text`, `placeholder`, `icon`, `buttons`), for docs only. It is all spans: the text is a span with `data-placeholder` when empty, and the buttons are Compact Button classes on spans.

Structure:
- `InputGroup.al-inline-input` carries `data-editing`, `data-filled`, `data-invalid`, `data-disabled` and `data-readonly`, and `onBlur={leave}`.
- `span.al-inline-input-icon`, `aria-hidden`, when there is an `icon`.
- `Input.al-inline-input-field` with `value={text}`, always controlled inside.
- While not editing, `buttons` on and not read-only: `span.al-inline-input-edit`, `aria-hidden`, holding `CompactButtonPicture variant="ghost"` with state `disabled` when disabled, else `default`, and the pencil.
  - It is a span, not a button: out of the tab order and hidden (team Q3, "Pointer only").
  - On `pointerdown` it calls preventDefault, starts the edit and focuses the field.
- While editing with `buttons` on: `span.al-inline-input-actions` holds two real `CompactButton variant="ghost"` (size large, 24 px). They are `.al-inline-input-cancel` with `aria-label="Cancel"` and the close icon, then `.al-inline-input-save` with `aria-label="Save"` and the check icon (team Q4).
  - Each calls preventDefault on `onPointerDown`, so pressing it doesn't blur the field first.
  - Each `onClick` marks the field `data-settling`, then cancels or saves.

Layout and sizes (Figma: 300 × 36 in the set; the component fills its container):
- `display: flex; align-items: center; gap: var(--spacing-8)`, `inline-size: 100%; min-inline-size: 0`, `position: relative`.
- Padding: `var(--spacing-8) var(--_end) var(--spacing-8) var(--spacing-10)`, which makes it 36 tall.
  - `--_end` is `calc(var(--spacing-6) * 2 + 1.5rem)` = 36 beside one button.
  - While editing it is `calc(var(--spacing-6) * 2 + 1.5rem * 2 + var(--spacing-4))` = 64.
  - The end padding stays as Figma's even with `buttons={false}` (approved).
- `border: 0; border-radius: var(--radius-8); outline: none`.
- `box-shadow: inset 0 0 0 1px var(--_stroke), var(--_shadow)`.
- Text: Paragraph/Small, which is `font-family-inter`, `font-size-14`, `line-height-20`, `font-weight-400`, `letter-spacing-minus-0-6`, `'opsz' var(--font-opsz-inter)`. `cursor: text`.
- Icon: `flex: none`, 1.25rem square, with the svg at 100%. Colour `var(--_icon)`, set at two classes.
- Field (`.al-inline-input .al-inline-input-field`): `flex: 1; min-inline-size: 0`, bare: no margin, padding, border, outline, background or shadow, `opacity: 1`. `font: inherit`, plus letter-spacing and variation inherited. Colour `var(--_text)`. `::placeholder` is `var(--_placeholder)` at opacity 1.
- **No text-overflow ellipsis** (Figma's truncation is off, and lesson T-008): long text scrolls inside the input. Only the picture's span clips (`overflow: hidden; white-space: nowrap`).
- Buttons: `position: absolute`, with `inset-block-start` and `inset-inline-end` at `var(--spacing-6)`, `display: flex; gap: var(--spacing-4)`. The pencil span has `cursor: pointer`, or `not-allowed` when disabled.
- **Button icon tint.** Figma tints the nested buttons' icons icon/soft-400, where the Ghost default is icon/sub-600. Use `.al-inline-input :is(.al-inline-input-edit, .al-inline-input-actions) .al-compact-button:not(:hover, :active, :focus-visible, [data-disabled]) { --_icon: var(--_button) }`, with `--_button` = icon/soft-400. In Error, Cancel's `--_button` is icon/sub-600, as Figma. Hover, press and focus keep the Compact Button's own colours.

States (each sets `--_bg`, `--_stroke`, `--_shadow`, `--_icon`, `--_text` and `--_placeholder`; the base is a transparent fill and edge, no shadow, icon/soft-400, text/strong-950 and placeholder text/soft-400):

| State | Trigger | Fill | Edge | Shadow | Icon | Text / placeholder |
|---|---|---|---|---|---|---|
| Default | empty, not editing | none | none | none | icon/soft-400 | placeholder text/soft-400 |
| Hover | `(hover: hover)` `:hover:not([data-editing], [data-invalid], [data-disabled], [data-readonly])` | bg/weak-50 | none | none | empty: icon/sub-600 | empty: placeholder text/sub-600 |
| Filled | `[data-filled]`, not editing | none | none | none | icon/strong-950 | text/strong-950 |
| Focus (editing) | `[data-editing]` | bg/white-0 | stroke/strong-950 | components/buttons/important-focus | icon/strong-950 | text/strong-950 |
| Error | `[data-invalid]`, editing or not | bg/white-0 | state/error/base | regular-shadow/x-small | icon/strong-950 | text/strong-950 |
| Error while editing (added) | `[data-invalid][data-editing]:not([data-preview='error'])` | bg/white-0 | state/error/base | components/buttons/error-focus | icon/strong-950 | text/strong-950 |
| Focus after Save or Cancel (added) | `:not([data-editing]):has(.al-inline-input-field:focus-visible)` | as Default/Filled | as Default/Filled | components/buttons/important-focus (error-focus when invalid) | as Default/Filled | as Default/Filled |
| Disabled | `[data-disabled]` | none | none | none | icon/disabled-300 | text and placeholder text/disabled-300; `cursor: not-allowed`; pencil in Compact's Disabled |
| Read-only (added) | `[data-readonly]` | as Filled | | | | `cursor: default`; no hover, no pencil |

- **D-O1 (fixed):** Error while editing keeps the red edge and takes components/buttons/error-focus. A picture of Figma's Error (`data-preview='error'`) keeps the x-small lift.
- **Forced colours:** while editing or in error, `outline: 1px solid; outline-offset: -1px`. With focus-visible, `outline: var(--spacing-2) solid; outline-offset: 0`.
- **Picture previews:** `[data-preview='hover']` takes Hover's fill, icon and placeholder values. `focus-after-edit` takes important-focus.
- **Measured** against the Figma read in light and dark: each picture is 300 × 36. Padding is 10 / 36 / 64. The text is 226 / 198 wide, and the buttons sit at x 270 and 242, y 6. Every colour matches.

Behaviour (team Q1 to Q4, 2026-12-07; and the rework):
- **Starting an edit.** A pointer press on the field, the pencil, a focus by Tab, or the first keystroke (`onBeforeInput`) starts editing. It remembers the text from before.
  - Not when disabled or read-only, and not when the focus was put back by Save or Cancel (`data-settling`).
- **Save (✓) and Enter** end the edit and keep the text. They call `onValueCommit` only if the text changed, and focus stays on the field. Enter calls preventDefault, so it doesn't submit the form.
- **Cancel (×) and Esc** end the edit and put the old text back through `onValueChange`. They never commit, and focus stays on the field. Esc calls preventDefault and stopPropagation, so a dialog around the field hears only the next Esc.
- **A caller's `onKeyDown` runs first.** If it calls preventDefault, Enter and Esc do nothing.
- **Leaving the field** (focus moves outside the group, by Tab or a click) keeps the text and commits it if it changed. Moving focus to Cancel or Save is not leaving.
- **After Save or Cancel** the field shows Default or Filled plus the focus ring until typing or a click starts a new edit.
- **D-R1 (fixed), agent and controller.** Input's `onValueChange` passes `details.reason`.
  - A change with reason `"imperative"` (the agent bridge, or a `controller`) while no edit is open runs `onValueCommit` at once, if the text changed.
  - During a person's edit it only edits. Cancel and Save join the bridge while editing, and the person's Save or Cancel decides.
- **D-O3 and D-O7 (fixed), form reset**, as UI SDK's Input does it. The field is controlled inside, so UI SDK can't. Listen to the field's `form` `reset` event, and read the result in a `setTimeout`, as UI SDK's afterReset does:
  - If `event.defaultPrevented`, change nothing; an open edit stays open.
  - Else end any edit, and set the target to `defaultValue ?? (uncontrolled ? '' : the current text)`.
  - If the target differs from the text, call `onValueChange(target)`. Never commit.
  - So a controlled field with no `defaultValue` keeps the app's text.
- **D-O4 (fixed), read-only.** `readOnly` passes to Input. No edit starts, and it has no pencil and no hover. It is still focusable and submitted, and focus shows the neutral ring as after Save. The bridge lists it with no actions.
- **`buttons={false}`:** no pencil and no Cancel or Save, but Enter and Esc still save and cancel.
- **Disabled:** UI SDK's. No edit, Tab skips it, and it is left out of the form.
- **Nothing moves:** state swaps are instant, as Figma.

Tokens: bg/white-0, bg/weak-50, stroke/strong-950, state/error/base, text/strong-950, text/sub-600, text/soft-400, text/disabled-300, icon/soft-400, icon/sub-600, icon/strong-950, icon/disabled-300, regular-shadow/x-small, components/buttons/important-focus, components/buttons/error-focus, radius-8, spacing-10/8/6/4/2, the Paragraph/Small values (font-family-inter, font-size-14, line-height-20, font-weight-400, letter-spacing-minus-0-6, font-opsz-inter). The Compact Button brings its own tokens.

Plain values, on purpose: the 1 px stroke, and 1.5rem / 1.25rem for the button and icon sizes in the end-padding calc (Figma's 24 and 20, which are sizes, not spacing).

### Inline Input page (inline-input/, prefix ilp-)
- **Sample data** in one constant at the top: `SAMPLE` holds name "Full name", placeholder "Enter full name...", value "James Brown", and three `details` (Full name / James Brown, Occupation / Marketing Manager, Email / empty with "Enter email address...").
- **Header:** title "Inline Input", the lede as in the mock, and the import `import { InlineInput } from '@/components/ui/InlineInput'`.
- **Field width on the page** (`.ilp-field`, `.ilp-picture`): `min(100%, 18.75rem)`, which is Figma's 300. This rule is for the docs page only.
- **Playground:**
  - Controls: Name (aria-label), Placeholder, and the switches Left icon, Buttons, Error (invalid) and Disabled.
  - It opens on Figma's defaults: Left icon and Buttons on.
  - Under the field, a `role="status"` line reads "Nothing saved yet." or "Saved “<text>”." from `onValueCommit`.
  - The code follows `codeOf()`. It writes `aria-label`, `placeholder`, `icon={<UserIcon />}`, `buttons={false}` when off, `invalid` with `aria-describedby="name-error"`, `disabled`, and `onValueCommit={saveName}`.
  - Above the code go comments on UserIcon and on saveName. Under it, with Error on, `<p id="name-error">Enter your full name.</p>`.
- **States:**
  - Six live fields (Default, Hover, Focus (editing), Filled, Disabled, Error with "Enter your full name."), each with how to see it.
  - Then "Every state, as Figma draws it" (#state-table): eight `InlineInputPicture`s. The last two are marked "· added beyond Figma": Error while editing, and Focus after Save or Cancel.
- **Usage:**
  - The terms Editing, Saving, Buttons and Name.
  - **D-Y3 (fixed):** Saving reads "… and when an agent changes the text while nobody is editing …".
  - Figma's guideline quote on the Button property, with its caption.
  - Use: one detail in place; a rename.
  - Avoid: a form sent with one button; long text (Text Area); picking (Select).
- **Do and don't:**
  - Do: Figma's Account Setup details with a `dt` label each, named by `aria-labelledby`, with `buttons={false}`.
  - Don't: the same without labels.
  - The rows wrap (`.ilp-details > div` with flex-wrap; dt `flex: 0 0 calc(var(--s) * 24)`, dd `flex: 1 1 12rem`), so the field goes under its term on a phone at large text.
- **Accessibility:**
  - Keys: Tab, Enter, Esc, Typing, as in the mock (Tab: "… starts editing (not when read-only) …").
  - Four notes: what a screen reader hears; the pencil is pointer only and the left icon is hidden; error plus aria-describedby; Cancel and Save are 24 px (2.5.8).
  - **"Colour pairs below AA" (#contrast)** is read live from hidden `InlineInputPicture` probes: default, hover, filled, focus, error, error-focus and focus-after-edit. Pairs:
    - Text or placeholder on the field, at 4.5:1.
    - Each pencil, Cancel and Save icon on the field, at 3:1.
    - The Focus and Error edges against the page, at 3:1.
    - **D-O2 (fixed):** the ring's outer layer against the page where the ring is the only sign of focus: Error while editing (alpha/red/alpha-10) and Focus after Save or Cancel (alpha/slate/alpha-16), at 3:1.
    - The same pair found in several states is one row that names every state.
    - The left icon (decoration) and Disabled are left out.
    - In the mock: Light Gray Blue 7 of 22, Dark Slate Purple 3 of 22. The rings read 1.14 to 1.28:1.
- **Built on:**
  - "UI SDK's Input in an InputGroup … with two AlignUI Compact Buttons for Cancel and Save" (linking to compact-button).
  - Five items: a real text field; the whole row focuses it; disabled; works in forms (the D-O7 wording: "unless the reset is cancelled; a controlled field with no defaultValue keeps its text"); readable by agents (the D-R1 wording).
  - Then "AlignUI adds …", with "Seven things … listed under Added beyond Figma".
- **Added beyond Figma** (seven items, in this order):
  1. Focus after Save or Cancel, with a picture.
  2. Error while editing, with a picture (D-O1).
  3. Error while not editing.
  4. Read-only, with a live read-only field "James Brown" (D-O4).
  5. An agent's change is saved (D-R1).
  6. Forced colours.
  7. Hover on a mouse only.
- **API reference:**
  - The lede: "The first seven are AlignUI's; the rest are UI SDK's Input's own."
  - The rows, with the mock's wording: value, defaultValue, onValueChange, onValueCommit, icon, buttons, invalid, aria-label, aria-labelledby, aria-describedby, placeholder, disabled, readOnly, name, type.
  - **H2 (hand-off fix):** add a last row: `controller` · `InputController` · "Reads, sets, clears or focuses it from elsewhere. Create one with `createInputController()`. A change it makes while nobody is editing is saved (onValueCommit runs)." The prop already passes through, and Usage, Built on and onValueCommit all name "a controller", so the table must list it. Nothing else changes.
- **Phone:** under 45em, the Playground stage and the small stages pad `calc(var(--s) * 1)` at the sides, scoped under `.ilp-page`.
  - Without it, at 320 @200% Figma's fixed icon, paddings and two buttons (204 px) left the field 0 px while editing. With it, the field is 34 px editing and 90 px idle; at 390 @200% it is 104 / 160.
  - The ring stays inside the stage.
  - `.ilp-pictures` pads `calc(var(--s) * 4) calc(var(--s) * 1)`, and its rows go to one column.
  - The States list, Do and don't, Added beyond Figma rows and Usage terms go to one column, and `.ilp-ratio` wraps.

## What Build proves (from the acceptance and the design-QA proofs)

- **Digit Input, in tests** (a new src/components/ui/DigitInlineInput.test.tsx):
  - It renders 4 boxes by default and `maxLength` boxes when set.
  - It is one textbox with its name.
  - `invalid` sets `aria-invalid="true"`.
  - Typing "4a7" gives "47".
  - `onValueCommit` runs with the whole code once every box is filled.
  - Disabled leaves the tab order.
  - `data-hover` is set for a mouse pointer and never for touch. Mock `getBoundingClientRect` in jsdom.
  - `DigitBoxPicture` is a span with no role of its own.
- **Inline Input, in tests:**
  - Focus starts editing: `data-editing`, and buttons named "Cancel" and "Save". The pencil is `aria-hidden` and not focusable.
  - Enter saves: `onValueCommit` is called once with the new text, focus stays on the field, and a surrounding form's submit is not called.
  - Esc cancels: `onValueChange` gets the old text, there is no commit, and a parent's keydown doesn't see the Esc.
  - Clicking Save or Cancel does the same and keeps focus. There is no commit when the text is unchanged.
  - Blur outside the group commits changed text. Moving focus to Cancel or Save doesn't.
  - **D-R1:** `createInputController().setValue('Ann Lee')` while not editing commits "Ann Lee". While editing it doesn't commit until Save.
  - **D-O3 / D-O7:** the five reset cases from spikes/T-013/r4/reset-out.json:
    - uncontrolled with a defaultValue → the defaultValue, the edit ended, no commit;
    - uncontrolled with none → '';
    - controlled with none → text kept, no onValueChange;
    - controlled with a defaultValue → the defaultValue through onValueChange;
    - a cancelled reset → nothing changes, and an open edit stays open.
  - **D-O4:** read-only never edits, and has no pencil.
  - `buttons={false}`: no buttons, but Enter and Esc still work.
  - Disabled: no edit, out of the tab order.
  - The type requires `aria-label` or `aria-labelledby`. A `@ts-expect-error` line is enough.
- **Live, in Orca's browser** (never Playwright or headless; rules/orca-browser-for-testing):
  - Every state of both sets is computed against the tables above, in light Gray Blue and dark Slate Purple.
  - Through `window.__uiAgent`, act on every claim in Built on and Accessibility (lesson T-013):
    - Digit: setValue "1234", read "[redacted]", clear.
    - Inline: setValue while idle → "Saved “…”"; after a click, setValue → no save, then press Save → saved; press Cancel → the old text.
  - Real keys at 1440: Tab, Enter, Esc, Tab → Cancel → Save → out.
  - The no-sideways-scroll walk on both pages (lessons › Standing rule): 320, 390 and the width just above 45em (721), and 1025, × 125/150/200% × light/dark, with a classic scrollbar. Confirm the Digit Don't sample wraps to two rows under 45em, and the Inline field is wider than 0 while editing at 320 @200%.
  - The contrast sections read the counts above in Light Gray Blue and Dark Slate Purple.
- `pnpm lint`, `typecheck` and `test` stay green. That includes page-css.test.ts (dgp-, ilp-) and docs-coverage (DigitInput.tsx → digit-input, InlineInput.tsx → inline-input).

## Team answers and Nova's decisions for this task

- 2026-12-08 · Design approved: "Approve".
- Q1 · Inline × and ✓ · "✓ saves, × cancels": ✓ and Enter keep the new text; × and Esc put back the old text; both end editing.
- Q2 · leaving the field mid-edit · "Keep it": Tab away or a click elsewhere keeps the typed text (and commits it).
- Q3 · the pencil · "Pointer only": out of the tab order and hidden from screen readers.
- Q4 · names for × and ✓ · "Cancel and Save".
- Digit Input's default is 4 boxes, as every Figma example (Pixel, from the Figma read; in the approved design).
- 2026-12-04 · AlignUI pairs below AA · "Keep Figma exact" (flag them, rings included). Long text · no ellipsis (Inline scrolls inside its input). Behaviours Figma doesn't draw · only when asked or needed, and listed. Playground on every page; snippets from `'@/components/ui/<Component>'`.
- Known, not T-013's: the docs shell sets no scroll-padding, so Shift+Tab at 320 @200% can put a control under the pinned bars (WCAG 2.4.11). It is routed separately as a shell job.
