# T-012 hand-off · Label, Hint Text, Password Strength, Text Input, Character Counter and Text Area

Design approved 2026-12-08 by Hamna Amir ("Approve"). Design QA went FULL once (PASS WITH NOTES: D-O1, D-O2, D-Y1, D-Y2). All four were fixed in the mock, and Nova checked them before the gate. Each fix is listed where it applies. So are the phone pass's four overflow fixes and the earlier rounds' fixes. Two more fixes are made at hand-off (H1, H2). They change no look and no behaviour.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-012/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-012/index.html?page=<label|hint-text|password-strength|text-input|character-counter|text-area>&mode=light&neutral=gray&theme=blue. Change `mode=dark`, add `&text=125|150|200` and a `#section` as needed. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (260), all of the approved mock. They were taken at the gate and in the rework, and the rework diffed them and replaced the ones that differed. None were retaken at hand-off: no mock file changed after its shot in a way a shot can show. (The rework's three later files are the D-O1 ring, already retaken, D-Y1's screen-reader-only text and D-Y2's one word.)
- `<component>-<section>-web-{light,dark}.jpg` at 1440: Label, Hint Text, Password Strength, Character Counter and Text Area 20 each, Text Input 24.
- `<component>-<section>-at-390-web-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`): 22 each, Text Input 26. These add `top`.
- Light and dark are both Gray Blue.
- The sections: top (390 only), playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. Text Input also has types and later-types.
- The rail differs between shots: some were taken before Digit Input and Inline Input joined it. The rail is not part of the design.

## Applies to all six

- **Tokens and text styles only.** No token or text style is added or changed. The only plain values are Figma's, bound to no variable, which the team kept (2026-12-02, 2026-12-07):
  - the 1 px lines and the forced-colours 1 px outlines;
  - the Label's 1 px gap;
  - the Password Strength bars' 4 px height (0.25rem) and 1.2 px corners;
  - the Text Area's 112 px floor (7rem).
- **web.css resets:** unlayered rules in each component's CSS reset UI SDK's defaults: its input box and 32 px height, border, padding, radius, outline ring, muted colours, the Meter track and its 12rem floor, the Textarea box and the 50% disabled fade. The drafts already do this. Keep all six CSS files unlayered.
- **Sizes in rem**, as the Button's (20 px = 1.25rem).
- **Dark:** only the tokens differ.
- **Each part sets its own colour at two classes** (`.al-x .al-x-part`), so no docs rule repaints a live component (lesson T-008).
- **A list item or kbd that is a component part sets its own display, direction, gap, border, min sizes and margin** (lessons T-012):
  - Password Strength's `.al-password-strength-rule` names `flex-direction: row`. Without it, `.dp-states li` stacked it.
  - The Text Input shortcut `kbd` resets the docs shell's `.ds-site kbd` border, 20 px min height and margin.
- **Each inner control names `:focus-visible { outline: none }`.** This covers `.al-text-input-control` and `.al-text-area-control`. Without it, the docs shell's `.ds-site :focus-visible` outline beat the reset on import order and drew a ring around the text inside a focused field (fixed at the gate, lesson T-012).
- **Docs pictures are spans** with the component's classes: `LabelPicture`, `HintTextPicture`, `PasswordStrengthPicture`, `TextInputPicture`, `CharacterCounterPicture` and `TextAreaPicture`. Never use inert live components for pictures: they join the agent bridge (lesson T-008). Each picture in a table sits in a span with `role="img"` and an `aria-label`, as in the mock.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Keep Figma's colours exactly, and flag the pairs below AA on the page, read live. This includes focus rings under 3:1 (2026-12-04).
  - Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07).
  - When Figma has no focus look, use the Button's matching focus ring and list it under Added beyond Figma (T-009).
  - Add a behaviour beyond Figma only when the team asked for it or the component can't work without it, and list it under "Added beyond Figma" (lesson T-008).
  - Hover shows on a mouse only, `@media (hover: hover)`, as on the Button (2026-12-04). It is listed on the Text Input and Text Area pages.
  - Each page has a Playground with one code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04). A snippet is copy-paste complete: every name it uses but doesn't define gets a comment (H2).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Long text: no ellipsis on a live field, which scrolls inside its input. Only the docs pictures in the Text Input state table clip with an ellipsis, as a typed value would show.
  - The page CSS prefix must be unique: Label `lbl-`, Hint Text `hnt-`, Password Strength `pws-`, Text Input `tin-`, Character Counter `ccn-`, Text Area `txa-`. The shared contrast reader uses `fc-`.
    - All are free. In use today: avp, bp, cbp, cp, dgp, dp, fbp, fp, gp, ilp, lp, sp, tgp, tp.
    - page-css.test.ts guards it.
- **Page template:** header + import · Playground · States (live samples, then every state as pictures, as the Figma set) · Usage · Do and don't · Accessibility (screen reader notes, keys where there are any, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference.
  - Each outline has one level-3 entry under States (`state-table`) and one under Accessibility (`contrast`).
  - Text Input also has Types (`types`) before States, with a level-3 `later-types`.
- **Breaks:** each page's narrow break is `@media (width < 45em)`. The Label and Text Input tables stack under `@container (width < 40rem)`. The components use `(hover: hover)` and `(forced-colors: active)`. No px media queries.
- **Field width on the pages** (docs only, not the components): a field in a stage is `min(100%, calc(var(--s) * 75))`, Figma's 300. The Character Counter's is `calc(var(--s) * 100)`.

### Where the files go
- components/LabelDraft.tsx → src/components/ui/Label.tsx.
  - Exports `Label` and `LabelPicture`.
  - Its information mark stays a private `InfoMark`, as in the draft.
- components/label-draft.css → src/components/ui/label.css.
- components/HintTextDraft.tsx → src/components/ui/HintText.tsx.
  - Exports `HintText` (was HintTextDraft), `HintTextError` (was HintTextErrorDraft) and `HintTextPicture`.
- components/hint-text-draft.css → src/components/ui/hint-text.css.
- components/PasswordStrengthDraft.tsx → src/components/ui/PasswordStrength.tsx.
  - Exports `PasswordStrength`, `PasswordStrengthPicture`, the type `PasswordStrength` (as the draft names it) and `PasswordRule`.
  - **H1 (hand-off fix: parts and dependencies, lessons T-007 and T-013).** The draft imports `CheckCircleIcon` and `CloseCircleIcon` from field-icons.tsx, a docs sample file. A component in src/components/ui never imports from a screen.
    - Move both into PasswordStrength.tsx as private functions. They are Figma's select-box-circle-fill and close-circle-fill: a 24 × 24 viewBox in currentColor, `aria-hidden`, with paths copied as they are.
    - field-icons.tsx keeps its own copies for the Password Strength page's probes.
- components/password-strength-draft.css → src/components/ui/password-strength.css.
- components/TextInputDraft.tsx → src/components/ui/TextInput.tsx.
  - Exports `TextInput`, `PasswordTextInput`, `TextInputField`, `TextInputPicture`, `TextInputSize` and `TextInputPictureState`.
- components/text-input-draft.css → src/components/ui/text-input.css.
- components/CharacterCounterDraft.tsx → src/components/ui/CharacterCounter.tsx.
  - Exports `CharacterCounter` and `CharacterCounterPicture`.
- components/character-counter-draft.css → src/components/ui/character-counter.css.
- components/TextAreaDraft.tsx → src/components/ui/TextArea.tsx.
  - Exports `TextArea`, `TextAreaField`, `TextAreaPicture` and `TextAreaPictureState`.
  - It imports `CharacterCounter` and `CharacterCounterPicture` from './CharacterCounter.tsx'.
- components/text-area-draft.css → src/components/ui/text-area.css.
- components/field-icons.tsx → src/screens/design-system/field-docs/field-icons.tsx.
  - These are the docs' sample glyphs, exported from the file. Icons arrive with R-001. They never go into src/components/ui.
- field-docs/ → src/screens/design-system/field-docs/: ContrastFlags.tsx and field-contrast.css (`fc-`).
  - Reword their header comments to say they are shared by all six pages; they name three today.
- label-page/ → src/screens/design-system/label/: LabelPage.tsx, label-outline.ts and label-page.css.
- hint-text-page/ → src/screens/design-system/hint-text/: HintTextPage.tsx, hint-text-outline.ts and hint-text-page.css.
- password-strength-page/ → src/screens/design-system/password-strength/: PasswordStrengthPage.tsx, password-strength-outline.ts and password-strength-page.css.
  - It imports `EyeOffIcon` from '../text-input/sample-pictures.tsx'.
- text-input-page/ → src/screens/design-system/text-input/: TextInputPage.tsx, text-input-outline.ts, text-input-page.css, sample-pictures.tsx and samples/sleeping-face.png.
  - sample-pictures.tsx holds Figma's card placeholder (214:1291), Mastercard (214:1327), the Sleeping Face emoji (253:3653) and EyeOffIcon. EyeOffIcon is eye-line with a stroke across, the stand-in approved 2026-12-07 until R-001's icons.
  - These are docs sample art. They never go into src/components/ui.
- character-counter-page/ → src/screens/design-system/character-counter/: CharacterCounterPage.tsx, character-counter-outline.ts and character-counter-page.css.
- text-area-page/ → src/screens/design-system/text-area/: TextAreaPage.tsx, text-area-outline.ts and text-area-page.css.
- Each page CSS keeps its `<slug>-page.css` name, so page-css.test.ts (`./*/*-page.css`) finds it.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do:
  - '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../appearance.ts' and '../button/contrast.ts';
  - '../field-docs/ContrastFlags.tsx' and '../field-docs/field-icons.tsx';
  - '../../../components/ui/<Component>.tsx'.

### Registry and shell
- docs-pages.ts, Components: add the six right after `tag` and before `digit-input`, in this order: `label`, `hint-text`, `password-strength`, `text-input`, `character-counter`, `text-area`.
  - That is the component list's order: nos. 9 to 14, after Tag (no. 8) and before Digit Input (no. 17). T-013's spec places Digit Input and Inline Input after these pages too.
  - The mock's main.tsx says "after Tag, else after Button Group" only because Tag hadn't landed when it was written.
- Copy the label, summary, outline and keywords from the mock's main.tsx:
  - `{ slug: 'label', label: 'Label', group: 'components', written: true, summary: 'The name above a field, with a required mark, a sublabel, an information mark and an action.', outline: LABEL_OUTLINE, keywords: ['label', 'field label', 'form', 'name', 'required', 'optional', 'sublabel', 'asterisk', 'help'] }`
  - `{ slug: 'hint-text', label: 'Hint Text', group: 'components', written: true, summary: 'The line under a field that helps fill it, or says what went wrong.', outline: HINT_TEXT_OUTLINE, keywords: ['hint', 'help text', 'description', 'helper', 'error message', 'validation', 'field', 'form'] }`
  - `{ slug: 'password-strength', label: 'Password Strength', group: 'components', written: true, summary: 'A meter under a password field: how strong it is, and which rules it meets.', outline: PASSWORD_STRENGTH_OUTLINE, keywords: ['password strength', 'password', 'strength', 'meter', 'rules', 'security', 'sign up', 'form'] }`
  - `{ slug: 'text-input', label: 'Text Input', group: 'components', written: true, summary: 'A one-line text field in three sizes, with icons, a part before or after the text, and its label and hint.', outline: TEXT_INPUT_OUTLINE, keywords: ['text input', 'input', 'text field', 'field', 'form', 'email', 'password', 'search', 'website', 'url', 'card', 'emoji', 'placeholder'] }`
  - `{ slug: 'character-counter', label: 'Character Counter', group: 'components', written: true, summary: 'How many characters a field holds against its limit, with the grip that resizes it.', outline: CHARACTER_COUNTER_OUTLINE, keywords: ['character counter', 'counter', 'characters', 'limit', 'max length', 'count', 'resize', 'text area'] }`
  - `{ slug: 'text-area', label: 'Text Area', group: 'components', written: true, summary: 'A text field for more than one line, with the Character Counter in its corner, and its label and hint.', outline: TEXT_AREA_OUTLINE, keywords: ['text area', 'textarea', 'multi-line', 'message', 'comment', 'description', 'note', 'field', 'form'] }`
- DocsShell's CONTENT: add `label: LabelPage`, `'hint-text': HintTextPage`, `'password-strength': PasswordStrengthPage`, `'text-input': TextInputPage`, `'character-counter': CharacterCounterPage` and `'text-area': TextAreaPage`, with their imports. DocsShellDraft.tsx has them.
- docs-coverage: Label.tsx → `label`, HintText.tsx → `hint-text`, PasswordStrength.tsx → `password-strength`, TextInput.tsx → `text-input`, CharacterCounter.tsx → `character-counter` and TextArea.tsx → `text-area`, which matches the slugs. field-icons.tsx stays out of src/components/ui.
- **Cleanup:** when all six land, src/screens/design-preview/T-012/ is no longer used and goes, whole. Nothing else imports it: a grep of src outside it finds no "T-012". Delete only that folder, never design-preview/.

## Label · mock: components/LabelDraft.tsx, label-draft.css, label-page/

Figma: "Label [1.1]" 266:2814, with 2 variants (State: Normal 266:2813, Disabled 266:5178). Its properties are Edit Label, Required, Sublabel + Edit Sublabel, Information and Button. Read: tasks/T-012/figma/266-2814.md. The component list (no. 9) says it builds on UI SDK Label inside Field.

Component: new `Label` on UI SDK's `FieldLabel` (`@ui-sdk/react/field`), or UI SDK's `Label` (`@ui-sdk/react/label`) when given `htmlFor`, unchanged.
- `children`: the label text and the control's name (Figma Edit Label). Required.
- `required`: shows the mark (Figma Required). Inside a Field the mark also shows by itself when the control is required, because UI SDK marks the label `data-required`.
- `sublabel`: ReactNode after the label, like "(Optional)" (Figma Sublabel and Edit Sublabel). It is part of the name.
- `info`: boolean (Figma Information). Shows the information mark, hidden from screen readers.
- `action`: ReactNode at the end of the row (Figma Button), like `<LinkButton size="small">Help?</LinkButton>`. It sits outside the label, so it keeps its own name and a press on it never focuses the field.
- `htmlFor`: outside a Field, the id of the control it names. It then renders UI SDK's Label with `data-required` when `required`.
- `disabled`: the Disabled look (Figma State Disabled). **A disabled field leaves its label Normal**, as Figma's Text Input and Text Area draw it (Nova's decision 2026-12-07). Only the label's own `disabled` greys it.
- `className`: added to the row after `al-label`.
- Also `LabelPicture` (`state`: normal | disabled), for docs only.

Structure:
- `div.al-label`, with `data-disabled`. Inside it:
  - `FieldLabel.al-label-text` (or `UiLabel.al-label-text`), holding:
    - `span.al-label-name`;
    - `span.al-label-required`, `aria-hidden`, "*", `data-shown` when `required`;
    - `span.al-label-sublabel`, when there is a sublabel.
  - `span.al-label-info` holding `InfoMark` (info-custom-fill, 24 viewBox, even-odd), when `info`.
  - `span.al-label-action`, when there is an action.

Layout and text:
- Row: `display: flex; align-items: center; gap: 1px; min-inline-size: 0`.
- Label/Small: `font-family-inter`, `font-size-14`, `line-height-20`, `letter-spacing-minus-0-6`, `'opsz' var(--font-opsz-inter)`.
- `.al-label-text`: `inline-flex; flex-wrap: wrap; align-items: baseline; gap: 1px; min-inline-size: 0`, no margin or padding, `font: inherit; font-weight: var(--font-weight-500)`, `cursor: default`.
  - **Phone fix:** `overflow-wrap: anywhere`. At 320 @200% "(Optional)" ran 27 px under the information mark. Now a word breaks only when it is wider than the row ("(Optiona/l)" there, a 🟡 left as is).
- Name: text/strong-950. Required mark: primary-base, `display: none` until `[data-shown]` or `[data-required] > .al-label-required`. Sublabel: text/sub-600, weight 400 (Paragraph/Small).
- Information mark: `flex: none`, 1.25rem square, the svg at 100%, icon/disabled-300.
- Action: `flex: none; margin-inline-start: auto; padding-inline-start: var(--spacing-8)`.
- Disabled (`[data-disabled]`): name, mark and sublabel text/disabled-300, info icon/disabled-300.
- Each colour goes through a variable (`--_name`, `--_mark`, `--_sub`, `--_info`) set at two classes.

Behaviour (UI SDK's, unchanged): names the control; a press focuses a text field; takes no focus itself; follows the field's required state.

Tokens: text/strong-950, primary-base, text/sub-600, icon/disabled-300, text/disabled-300, spacing-8, font-family-inter, font-size-14, line-height-20, font-weight-500/400, letter-spacing-minus-0-6, font-opsz-inter.

### Label page (label/, prefix lbl-)
- **Sample data** in one constant at the top: `SAMPLE = { label: 'Email address', sublabel: '(Optional)', action: 'Help?', placeholder: 'hello@alignui.com' }`.
- **Header:** title "Label", the lede as in the mock, and the import `import { Label } from '@/components/ui/Label'`.
- **Playground:**
  - It opens on Figma's defaults: Required, Sublabel and Information on, Action off, not disabled.
  - Controls: Label (text), Required, Sublabel, Sublabel text, Information, Action, Disabled.
  - The live sample is a TextInputField `name="email"` holding the Label and a `TextInput type="email"`. Required goes on the input. Disabled goes on both the field and the Label. The action is a Small Link Button "Help?" linking to `#usage`.
  - The code follows `codeOf()`: the Label import, the TextInput import, and the LinkButton import with the action. It writes `sublabel`, `info`, `action={<LinkButton size="small" onClick={openHelp}>Help?</LinkButton>}` and `disabled` on the Label, `disabled` on the field, and `required` on the TextInput.
  - **H2:** with the action on, put `// openHelp stands for your own handler: open help for this field.` above `<TextInputField`.
- **States:**
  - Two live fields, Normal and Disabled ("Full name", sublabel and info, placeholder "James Brown").
  - Then "Every part in both states" (#state-table): a table of six rows (Label only, Required, Sublabel, Information, Action, All on) × Normal and Disabled. The action is a `LinkButtonPicture` size small.
  - Under 40rem of its container, the table stacks with `data-label`s.
- **Usage:**
  - The terms Label, Required mark, Sublabel, Information and Action, as in the mock.
  - Use and Avoid lists as in the mock.
- **Do and don't:** short label vs instructions in the label; "(Optional)" vs the required mark with "(Optional)" on one field.
- **Accessibility:**
  - Four notes: a press focuses the field and Tab skips the label; label + sublabel are the name, and the mark is hidden ("required" comes from the control); the information mark is hidden; the action keeps its own name and focus.
  - **"Colour pairs below AA" (#contrast)** is read live from probes: the name text/strong-950, the mark primary-base and the sublabel text/sub-600, each on bg/white-0 at 4.5:1. The info mark (a hidden picture) and Disabled are left out.
- **Built on:** UI SDK's FieldLabel (UI SDK's Label in a Field), or UI SDK's Label with `htmlFor`. Three items: names its control; a press reaches the control; follows its field (required, not disabled). Then "AlignUI adds the look and the parts", linking to Link Button and to #added-beyond-figma.
- **Added beyond Figma** (one item): the required mark follows the control.
- **API reference:** children, sublabel, info, action, required, htmlFor, disabled, className, with the mock's wording.
- **Phone:** under 45em, Do and don't and the Usage terms go to one column, and `.lbl-matrix` pads `calc(var(--s) * 4)`.

## Hint Text · mock: components/HintTextDraft.tsx, hint-text-draft.css, hint-text-page/

Figma: "Hint Text [1.1]" 266:5284, with 3 variants (State: Default 266:5275, Error 266:5285, Disabled 266:5293). Its properties are Edit Hint and Icon. Read: tasks/T-012/figma/266-5284.md. The component list (no. 10) says it is Field's description and error.

Components:
- `HintText` on UI SDK's `FieldDescription`, unchanged. It is in the control's `aria-describedby`. UI SDK marks it `data-invalid` and `data-disabled` with its field.
- `HintTextError` on UI SDK's `FieldError`, with `data-error` and a render prop that writes a `<p {...parts}>`.
  - It shows only while the field is invalid, for its `match` (`"valueMissing"`, `"typeMismatch"`, `true`, …), and describes the control while it shows.
  - With no children it shows `state.message`, the browser's message.
- Props for both: `children`, `icon` (ReactNode, 16 px; Figma Left Icon / Pick Left), `className`, and every other FieldDescription or FieldError prop.
- Also `HintTextPicture` (`state`: default | error | disabled), for docs only.

Structure: `.al-hint-text` holds `span.al-hint-text-icon` (`aria-hidden`, when there is an icon), then `span.al-hint-text-label`.

Layout and colours:
- `display: flex; align-items: flex-start; gap: var(--spacing-4); min-inline-size: 0`, no margin or padding. The icon sits at the top of the first line.
- Paragraph/X Small: `font-family-inter`, `font-size-12`, `line-height-16`, `font-weight-400`, `letter-spacing-0`, opsz.
- Icon: `flex: none`, 1rem square, the svg at 100%.

| State | Trigger | Text | Icon |
|---|---|---|---|
| Default | — | text/sub-600 | icon/soft-400 |
| Error | `[data-error]` (HintTextError) or `[data-invalid]` (its field is invalid) | state/error/base | state/error/base |
| Disabled | `[data-disabled]` (its field is disabled) | text/disabled-300 | icon/disabled-300 |

Tokens: text/sub-600, icon/soft-400, state/error/base, text/disabled-300, icon/disabled-300, spacing-4, font-family-inter, font-size-12, line-height-16, font-weight-400, letter-spacing-0, font-opsz-inter.

### Hint Text page (hint-text/, prefix hnt-)
- **Sample data** in one constant: `SAMPLE = { hint: 'We’ll send the receipt here.', error: 'Enter an email address like hello@alignui.com.', label: 'Email address', placeholder: 'hello@alignui.com' }`.
- **Header:** title "Hint Text", the lede as in the mock, and the import `import { HintText, HintTextError } from '@/components/ui/HintText'`.
- **Playground:**
  - Controls: State (Default, Error, Disabled), Hint (text), Icon.
  - It opens on Figma's default: Default, with its icon.
  - The live sample is a TextInputField with a Label, an email TextInput and the HintText. Error sets the field's `invalid`, and Disabled its `disabled`.
  - The code follows `codeOf()`, with the icon comment it already writes.
- **States:**
  - Three live fields (Default, Error, Disabled).
  - Then "An error message": a real form with a required email field, two `HintTextError`s (`valueMissing` "Enter your email address." and `typeMismatch` with SAMPLE.error) and a Small Button "Subscribe".
  - Then "Every state" (#state-table): each state as two pictures, with the icon and without, using Figma's "This is a hint text to help user.".
- **Usage:**
  - The terms HintText, HintTextError and Icon.
  - Use and Avoid lists as in the mock.
- **Do and don't:** a fix-it error vs "Invalid input."; a hint true now vs a typing hint under a disabled field.
- **Accessibility:**
  - Three notes: read as the description; icon hidden and red never the only sign (1.4.1); a submit moves focus to the first invalid field.
  - **Contrast (#contrast)** pairs: Hint default text/sub-600 (4.5:1), Icon default icon/soft-400 (3:1), Hint error and Icon error state/error/base. All on bg/white-0. Disabled is left out.
- **Built on:** UI SDK's FieldDescription and FieldError. Three items: describes its control; follows its field; errors show when they should. Then "AlignUI adds the look", linking to Text Input and #added-beyond-figma.
- **Added beyond Figma** (one item): an error message of its own (HintTextError).
- **API reference:** children, icon, match (HintTextError only), className.
- **Phone:** under 45em, Do and don't, the matrix rows and the Usage terms go to one column, and `.hnt-matrix` pads `calc(var(--s) * 4)` at the sides.

## Password Strength · mock: components/PasswordStrengthDraft.tsx, password-strength-draft.css, password-strength-page/

Figma: "Password Strength [1.1]" 327:8202, with 4 variants (Strength: ⚪️ Empty 327:8201, 🔴 Weak 327:8239, 🟡 Moderate 327:8258, 🟢 Strong 327:8277), each 300 wide. Read: tasks/T-012/figma/327-8202.md. The component list (no. 11) says it builds on Meter.

Component: new `PasswordStrength` on UI SDK's `Meter` + `MeterTrack` (`@ui-sdk/react/meter`), unchanged.
- `strength`: `'empty' | 'weak' | 'moderate' | 'strong'` (Figma Strength). Required.
- `rules`: `{ label: ReactNode; met: boolean }[]`. Required. Figma draws three.
- `title`: ReactNode, default "Must contain at least;", as Figma.
- `label`: the meter's name, default "Password strength".
- `id` and `className`.
- The app decides the strength and which rules are met; the component only shows them. The page's `check()` is sample logic, not the component.
- Also `PasswordStrengthPicture`, for docs only: spans, no meter.

Structure:
- `div.al-password-strength` with `data-strength`. Inside it:
  - `Meter.al-password-strength-meter` with `value` = 0/1/2/3, `min={0} max={3}`, `aria-label={label}` and `getValueLabel` returning Empty, Weak, Moderate or Strong.
    - Inside it, `MeterTrack.al-password-strength-level` holds three `span.al-password-strength-bar` with `data-bar` 1 to 3 and `data-on` when `level ≥ n`.
  - `p.al-password-strength-title`.
  - `ul.al-password-strength-rules` with one `li.al-password-strength-rule` per rule, with `data-look`. Each holds:
    - `span.al-password-strength-mark`, `aria-hidden`;
    - `span.al-password-strength-text`: the label, then `span.al-password-strength-status` with ", met" or ", not met" (screen-reader only).
- The mark's look: `waiting` while Empty (every rule a grey tick), `met` (a green tick), `unmet` (a grey cross).

Layout and colours:
- Block: `flex column; gap: var(--spacing-8); padding: var(--spacing-6) 0 0`. Paragraph/X Small (font-size-12, line-height-16, weight 400, letter-spacing-0, opsz).
- Meter: `display: block; inline-size: 100%`, no margin or padding.
  - **Phone fix:** `min-inline-size: 0`. UI SDK's Meter keeps a 12rem floor, which is 384 px at 200% text and scrolled the page sideways from 150% at 390 and below.
- Level: `flex; gap: var(--spacing-8); inline-size: 100%`. Reset the track: no border, radius or background, and `overflow: visible`.
- Bar: `flex: 1; block-size: 0.25rem; border-radius: 1.2px` (plain Figma values). Its colour:
  - empty: bg/soft-200;
  - on: bar 1 state/error/base, bar 2 state/warning/base, bar 3 state/success/base.
- Title: text/sub-600, no margin.
- Rules: `flex column; gap: var(--spacing-8)`, no list style.
- Rule: `display: flex; flex-direction: row; align-items: flex-start; gap: var(--spacing-4); min-inline-size: 0` (the lesson above).
- Mark: 1rem square, `flex: none`, icon/soft-400; `[data-look='met']` state/success/base. The text is text/sub-600.
- The status span is visually hidden (`position: absolute`, 1px, `clip-path: inset(50%)`).
- Forced colours: each bar `border: 1px solid CanvasText`, and filled bars `background: CanvasText`.

Tokens: bg/soft-200, state/error/base, state/warning/base, state/success/base, text/sub-600, icon/soft-400, spacing-8/6/4, the Paragraph/X Small values.

### Password Strength page (password-strength/, prefix pws-)
- **Sample data:** `SAMPLE = { title: 'Must contain at least;', label: 'Password', hint: 'Choose a password you don’t use anywhere else.', placeholder: '••••••••••' }` and `RULES` = 'At least 1 uppercase', 'At least 1 number', 'At least 8 characters'.
- **Header:** title "Password Strength", the lede as in the mock, and the import `import { PasswordStrength } from '@/components/ui/PasswordStrength'`.
- **Playground:**
  - Controls: Strength (Empty, Weak, Moderate, Strong) and Title (text).
  - It opens on Empty.
  - Rules are met as Figma draws each strength: the first 0, 1, 2 or 3.
  - The code follows `codeOf()`: `strength`, `title` only when changed, and the rules array.
- **States:**
  - Four live samples, named "Password strength, <name> sample".
  - Then "Under a password field": a PasswordTextInput with LockIcon, a Hint Text and the PasswordStrength, checked by the sample as you type, with its code block (`FIELD_CODE`).
    - **H2:** in FIELD_CODE, add `// Icons stand for your own icon components (AlignUI’s icons are Remix Icon).` above `<TextInputField`.
  - Then "Every strength" (#state-table): four pictures, each with its Figma name.
- **Usage:**
  - The terms Strength, Rules and Where (linking to Text Input and Hint Text).
  - Use and Avoid lists as in the mock.
- **Do and don't:** every rule marked vs a rule people can't check; start Empty vs calling an empty field Weak.
- **Accessibility:**
  - Three notes: one meter read in words; rules a list with met or not met (1.4.1); it comes after the field and doesn't speak by itself.
  - **Contrast (#contrast)** pairs on bg/white-0:
    - title and rules text/sub-600, at 4.5:1;
    - grey marks icon/soft-400, the met mark state/success/base, the empty bar bg/soft-200, and bars 1 to 3 (error, warning, success), at 3:1.
- **Built on:** UI SDK's Meter, 0 to 3. Three items: is a meter; reads in words; follows your value. Then "AlignUI adds the look and the rules", linking to #added-beyond-figma.
- **Added beyond Figma** (two items): "met" and "not met" for screen readers; bars in forced colours.
- **API reference:** strength, rules, title, label, id, className.
- **Phone:** under 45em, Do and don't and the Usage terms go to one column, and `.pws-matrix` pads `calc(var(--s) * 4)` at the sides.

## Text Input · mock: components/TextInputDraft.tsx, text-input-draft.css, text-input-page/

Figma: "Text Input [1.1]" 266:5251, with 216 variants: Type (12) × State (Placeholder, Hover, Focus, Filled, Disabled, Error) × Size (Medium, Small, X-Small). Its properties are Label, Hint, Left Icon + Pick Left, Right Icon + Pick Right and Password Strength. Read: tasks/T-012/figma/266-5251.md. The component list (no. 12) says: Input inside Field; Password type on Password Input; Date type opens Date Picker.

Types live now: Basic, Email, Card, Website, Search, Password, Button, Emoji. **Types that come later** (each has its place already, so no change to the Text Input is needed when they land):
- Phone: waits for Compact Select for Input (no. 34). Its place is `prefix`.
- Amount: waits for no. 34 too. Its place is `suffix`.
- Dropdown: waits for Inline Select (no. 35). Its place is `trailing`.
- Date: waits for Date Picker (no. 55). It is the box as it is, with a calendar icon.

Components:
- **`TextInput`** on UI SDK's `InputGroup` + `Input` (`@ui-sdk/react/input`), unchanged.
  - `size`: `'medium' | 'small' | 'x-small'`, default medium (40, 36, 32).
  - `leadingIcon` and `trailingIcon`: ReactNode, 20 px, `aria-hidden` (Figma Left/Right Icon).
  - `trailing`: a picture at the end, shown as given and `aria-hidden` (the Card type's 32 × 24 card).
  - `shortcut`: a string shown in a `kbd`, `aria-hidden`. It is display only: the app binds the key and sets `aria-keyshortcuts`.
  - `prefix` and `suffix`: a part before or after the text with a line between (Website's "https://", Button's Button).
  - `className`, and every other Input prop (type, placeholder, value, defaultValue, onValueChange, ref, …). `size`, `prefix` and `className` are taken out of Input's type.
- **`PasswordTextInput`** on UI SDK's `PasswordInput`, `PasswordInputControl` and `PasswordInputToggle` (`@ui-sdk/react/password-input`), unchanged.
  - `hiddenIcon` and `shownIcon` are required.
  - `showLabel`: default "Show password". The toggle's name stays the same, and its pressed state says whether the password shows.
  - `placeholder` goes to the control. `size`, `leadingIcon` and `className` as TextInput.
  - Every other PasswordInput prop passes through: name, required, disabled, autoComplete, value, onValueChange, defaultValue.
- **`TextInputField`**: UI SDK's `Field` with `al-text-input-field` (flex column, gap spacing-4, min-inline-size 0). It takes Field's props (name, invalid, disabled); a function className is called with the state.
- Also `TextInputPicture` (`state`: placeholder | hover | focus | filled | disabled | error | error-focus; `text`), for docs only.

Structure:
- `InputGroup.al-text-input` with `data-size`, `data-prefix` and `data-suffix`. Inside it:
  - `span.al-text-input-addon[data-side=start]`, when there is a prefix.
  - `span.al-text-input-part` (`data-trailing` when there is a trailing picture), holding the leading icon, `Input.al-text-input-control`, the `kbd.al-text-input-shortcut`, the trailing icon and `span.al-text-input-trailing`.
  - `span.al-text-input-addon[data-side=end]`, when there is a suffix.
- PasswordTextInput: `PasswordInput.al-text-input[data-size]` > `.al-text-input-part` holding the leading icon, `PasswordInputControl.al-text-input-control` and `PasswordInputToggle.al-text-input-toggle` (`aria-label={showLabel}`).
  - The toggle's child is a function of `state.visible` that renders `span.al-text-input-icon[data-side=trailing]`, `aria-hidden`, with the shown or hidden icon.

Box (each state sets `--_bg`, `--_edge`, `--_shadow`, `--_part-bg`, `--_addon-bg`, `--_text`, `--_ph`, `--_icon`, `--_affix`, `--_key`, `--_key-bg`, `--_toggle`):
- `position: relative; display: flex; align-items: stretch; box-sizing: border-box; inline-size: 100%; min-inline-size: 0; block-size: auto`.
- No margin, padding, border or outline. `border-radius: var(--_r)`, `background: var(--_bg)`, `box-shadow: var(--_shadow)`, `cursor: text`.
- Paragraph/Small: font-family-inter, font-size-14, line-height-20, weight 400, letter-spacing-minus-0-6, opsz.
- Figma's 1 px inside line is `::after` (`inset: 0; border: 1px solid var(--_edge); border-radius: inherit; pointer-events: none`), drawn over the parts so a filled part never covers it.

Sizes (the height is the padding plus the 20 px line or icon):

| Size | Height | Radius | Padding (block / end / start) | Gap | Part padding | Start after a prefix |
|---|---|---|---|---|---|---|
| Medium | 40 | radius-10 | spacing-10 / spacing-10 / spacing-12 | spacing-8 | spacing-12 | spacing-12 |
| Small | 36 | radius-8 | spacing-8 / spacing-8 / spacing-10 | spacing-8 | spacing-10 | spacing-12 |
| X-Small | 32 | radius-8 | spacing-6 / spacing-6 / spacing-8 | spacing-6 | spacing-10 | spacing-10 |

- The text's part: `flex: 1; display: flex; align-items: center; gap: var(--_gap); min-inline-size: 0; padding: var(--_pb) var(--_pe) var(--_pb) var(--_ps); background: var(--_part-bg)`.
  - With a trailing picture, the block and end padding are 2 px less (`calc(... - var(--spacing-2))`), so the Card type stays 40, 36 and 32 tall.
- First and last children take the box's outer corners.
- The line between a part and the text: `border-inline-start` (with a prefix) or `border-inline-end` (with a suffix) `1px solid var(--stroke-soft-200)` on the text's part.
- Control: `flex: 1; min-inline-size: 0`, bare: no box, `font: inherit`, colour `var(--_text)`, `text-overflow: ellipsis; white-space: nowrap; overflow: hidden`. `::placeholder` and `[data-shows='placeholder']` are `var(--_ph)` at opacity 1.
- Icon: 1.25rem square, `flex: none`, `var(--_icon)`.
  - Size it with a class rule, as UI SDK's `[data-slot] > svg` would beat a width attribute (lesson T-005).
- Shortcut: Subheading/X Small (font-size-12, line-height-16, weight 500, letter-spacing-4). `padding: var(--spacing-2) var(--spacing-6); border-radius: var(--radius-4); background: var(--_key-bg); box-shadow: inset 0 0 0 1px var(--stroke-soft-200); color: var(--_key)`, plus the kbd resets.
- Addon: `flex; align-items: center; gap: spacing-8; background: var(--_addon-bg); color: var(--_affix); white-space: nowrap`.
  - The start addon pads `var(--_addon-p)` at the sides.
  - The end addon's child (the Button) is square on the text's side and takes the box's corners outside.
- Toggle: bare, `border-radius: var(--radius-4)`, `cursor: pointer`, `::before`/`::after` none. Its icon is `var(--_toggle, var(--icon-soft-400))`.
  - Focus-visible: `box-shadow: var(--box-shadow-components-buttons-important-focus)`. That is the Button's neutral ring, added beyond Figma.

States (`:where()` rules, so each weighs one class and the later rule wins; the order is Filled, Hover, Focus, Error, Error while typing, Disabled):

| State | Trigger | Fill | Edge | Shadow | Placeholder / icon / part text |
|---|---|---|---|---|---|
| Placeholder (default) | — | bg/white-0 | stroke/soft-200 | regular-shadow/x-small | text/soft-400 / icon/soft-400 / text/soft-400 |
| Filled | `[data-filled]` on the box or control | as default | | | icon/sub-600, part text/sub-600 |
| Hover, one box | `(hover: hover)` `:hover`, or `[data-preview='hover']` | bg/weak-50 | transparent | none | text/sub-600 / icon/sub-600 |
| Hover, with a part | as above, with a prefix or suffix | bg/white-0, the text's part bg/weak-50 | stroke/soft-200 | as default | as above |
| Focus | `:has(.al-text-input-control:focus)` or `[data-preview='focus']` (not when only its Button or eye has focus) | bg/white-0, part transparent | stroke/strong-950 | components/buttons/important-focus | text/soft-400 / icon/sub-600 / text/sub-600 |
| Error, one box | `[data-invalid]`, or a control `[data-invalid]` or `[aria-invalid='true']` | bg/white-0 | state/error/base | none | icon/sub-600, part text/sub-600 |
| Error, with a part | as above, with a prefix or suffix | bg/white-0 | state/error/base | components/buttons/error-focus (Figma draws the ring at rest) | as above |
| Error while typing, one box (added) | error + focus | bg/white-0 | state/error/base | components/buttons/error-focus | |
| **Error while typing, with a part (added, D-O1)** | error + focus, with a prefix or suffix | bg/white-0 | state/error/base | `0 0 0 var(--spacing-2) var(--bg-white-0), 0 0 0 var(--spacing-4) var(--state-error-base)` | |
| Disabled, one box | `[data-disabled]` on the box or control | bg/weak-50 | transparent | none | text, placeholder, part text and key text/disabled-300; icon and eye icon/disabled-300; key fill transparent; `cursor: not-allowed` |
| Disabled, with a part | as above, with a prefix or suffix | bg/white-0, each part bg/weak-50 | transparent | none | as above |

- The typed text is text/strong-950 in every state but Disabled.
- **D-O1 (fixed; team decision 2026-12-08, "decide" → Nova).** Figma draws Website and Button in error with the error-focus ring at rest, so focus showed only by the caret (WCAG 2.4.7). They keep Figma's look at rest. While the text has focus, the ring keeps the Button's error-focus shape (2 px white-0 gap, 2 px band), and its band turns from alpha/red/alpha-10 to state/error/base: 3.66:1 light, over 3:1 dark.
  - Proven live: Website at rest `#fff 0 0 0 2px, rgba(251,55,72,.1) 0 0 0 4px`, focused `#fff 0 0 0 2px, rgb(251,55,72) 0 0 0 4px`. Button the same.
  - Tab to the inner Button puts the box back to its rest ring, and the Button shows its own ring.
- **Forced colours:** `.al-text-input:has(.al-text-input-control:focus) { outline: var(--spacing-2) solid; outline-offset: var(--spacing-2) }`.
- **Measured** against the Figma read in light and dark: sizes 40, 36 and 32; radius 10, 8 and 8; padding 10,10,10,12 / 8,8,8,10 / 6,6,6,8; the field gap 4.

Behaviour (UI SDK's, unchanged; proven on the mock):
- A native input: type, inputMode, autoComplete, required and pattern work, and so does autofill.
- A press anywhere in the group (icons, the https:// part) focuses the text.
- The field names, describes, disables and invalidates it. Its errors show after a submit.
- Password: the toggle shows and hides the text, keeps the caret, reports `aria-pressed`, and hides the text again when the form is sent.
- Agent bridge: it joins by its label, so an agent can find it and fill it. The Password toggle joins by "Show password".

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, stroke/strong-950, state/error/base, text/strong-950, text/sub-600, text/soft-400, text/disabled-300, icon/soft-400, icon/sub-600, icon/disabled-300, regular-shadow/x-small, components/buttons/important-focus, components/buttons/error-focus, radius-10/8/4, spacing-12/10/8/6/4/2, the Paragraph/Small and Subheading/X Small values.

### Text Input page (text-input/, prefix tin-)
- **Sample data:** `TYPES` (eight types with label, Figma name, field, placeholder, filled value, icon and note), `SIZES`, `STATES` and `HINT` ("This is a hint text to help user."), as in the mock.
  - `SHORTCUT = { shown: '/', keys: '/' }`. Figma shows ⌘1, which browsers keep for their tabs, and ⌘K is the docs search. So the live Search sample binds "/" and shows "/".
  - The pictures keep Figma's ⌘1.
- **Header:** title "Text Input", the lede as in the mock, and the import `import { PasswordTextInput, TextInput, TextInputField } from '@/components/ui/TextInput'`.
- **Playground:**
  - It opens on Figma's defaults: Basic, Medium, Label and Hint on, Leading icon on, Trailing icon off, no error, not disabled.
  - Controls: Type, Size (Medium (40), Small (36), X-Small (32)), Placeholder, Label, Hint Text, Leading icon, Trailing icon, Error, Disabled. The trailing icon is ignored on Card, Search and Password.
  - The live field is keyed by type and placeholder.
  - Each type's live sample (`LiveInput`):
    - Card: controlled. Its picture is the Mastercard once anything is typed, else the grey card.
    - Search: binds "/" on the page, unless you are typing somewhere.
    - Button: a ghost neutral Button "Copy link" copies the value, and a status says "Link copied.".
    - Emoji: the Sleeping Face replaces the icon once typed.
    - Password: PasswordTextInput with EyeIcon and EyeOffIcon.
  - The code follows `codeOf()`, with its comments. **H2:** add one comment line to the notes for each name the snippet uses but doesn't define:
    - Card: `// number and setNumber are your own state, the card number as typed.`
    - Button: `// copy stands for your own handler: copy the link, then say so.`
    - Emoji: `// emoji is the one people picked, your own state; EmotionIcon shows until then.`
- **Types** (#types): eight live samples, each with its label, name and note. Then "Types that come later" (#later-types): the table of Phone, Amount, Dropdown and Date, as above.
- **States:**
  - Six live samples: Placeholder, Hover, Focus, Filled ("Emma Wright"), Disabled, and Error (field invalid, "Emma Wright").
  - Then "Every type in every state" (#state-table): a "Table type" SegmentedControl over the eight types, and a table of six states × three sizes of pictures. The Button type's suffix picture is a span with the Button's classes.
  - Under 40rem of its container, the table stacks.
  - A 🟡 left as noted: three Medium Website pictures cut "www.example.com" by 4 px with an ellipsis.
- **Usage:** a term per type, plus Sizes and Label and hint. Use and Avoid lists as in the mock.
- **Do and don't:** a Label above vs the placeholder as the label; "https://" as a part vs typed in.
- **Accessibility:**
  - The keys table: Tab; Typing; Space or Enter (the eye, the Button); "/" (this page only).
  - Six notes, including D-O1's: "Focus always shows. A field in error adds the red focus ring when you type in it; Website and Button, which Figma draws with that ring at rest, turn its outer band solid red instead (over 3:1), so focus never shows by the caret alone."
  - **Contrast (#contrast)**, read live from probes. Pairs:
    - text, at 4.5:1: the placeholder text/soft-400, the text text/strong-950, the shortcut text/soft-400, the hover placeholder text/sub-600 on bg/weak-50, and the part text text/soft-400;
    - icons, at 3:1: icon/soft-400 empty and icon/sub-600 filled;
    - edges, at 3:1: stroke/soft-200 at rest, stroke/strong-950 on focus, state/error/base in error;
    - rings, at 3:1: the focus ring alpha/slate/alpha-16.
    - **D-O2 (fixed):** also the rows "Focus ring, error" (alpha/red/alpha-10; a one-box field focused, and Website at rest) and "Focus ring, error with a part" (state/error/base, checked and not flagged).
    - In the mock: Light Gray Blue flags 7 of 14, and Dark Gray Blue 6 of 14.
- **Built on:** UI SDK's Input in an InputGroup in a Field, and Password Input for the Password type. Six items: a native text field; pressing the box focuses it; joins its field; show and hide a password; default or controlled; readable by agents. Then "AlignUI adds the look", linking to Button and #added-beyond-figma.
- **Added beyond Figma** (five items, in this order):
  1. Error while typing (a Basic error-focus picture).
  2. Error while typing, with a part (a Website error-focus picture; D-O1).
  3. The Password eye, shown and focused: a live PasswordTextInput with "hunter-42". The eye is struck through while shown, and its focus takes the Button's neutral ring.
  4. Hover on a mouse only.
  5. Forced colours.
- **API reference:** three tables with the mock's wording:
  - Text Input: size, leadingIcon, trailingIcon, trailing, shortcut, prefix, suffix, disabled, className.
  - Password Text Input: hiddenIcon, shownIcon, showLabel, size, leadingIcon, name.
  - Text Input Field: name, invalid, disabled.
- **Phone:**
  - Under 45em, Do and don't, the Added beyond Figma rows and the Usage terms go to one column, and `.tin-matrix` pads `calc(var(--s) * 4)`.
  - **Phone fix (docs only):** the stages of the States, Do and don't and Types samples scroll inside themselves (`overflow-x: auto`), and their controls keep `min-inline-size: 4ch`. At 320 @200% the samples with a part (Card, Website, Search, Password) squeezed the typed text to 0 px. This rule lives in text-input-page.css; the component keeps UI SDK's sizing.

## Character Counter · mock: components/CharacterCounterDraft.tsx, character-counter-draft.css, character-counter-page/

Figma: "Character Counter [1.1]" 435:5712, with 3 variants (State: Default 435:5713, Error 435:5717, Disabled 435:5721). Its properties are Number (default on) and Resize (default on). Read: tasks/T-012/figma/435-5712.md. The component list (no. 13) says it is Field's character count.

Component: new `CharacterCounter` on UI SDK's `FieldDescription` (`@ui-sdk/react/field`), unchanged.
- `count` and `max`: required.
- `number`: default true. Shows "count/max" (Figma Number).
- `resize`: default true. Shows the grip (Figma Resize).
- `className`.
- `data-over` when `count > max` (Figma Error). UI SDK marks it `data-disabled` with its field.
- The Text Area holds one and counts for you; the page tells people to use it there.
- Also `CharacterCounterPicture` (`state`: default | error | disabled), for docs only.

Structure: `FieldDescription.al-character-counter`, with a render prop that writes `<span {...parts}>`. Inside it:
- `span.al-character-counter-number`, holding:
  - `<span aria-hidden>{count}/{max}</span>`;
  - `span.al-character-counter-status` "{count} of {max} characters", screen-reader only.
- `span.al-character-counter-grip`, `aria-hidden`: a 12 × 12 svg with two 1 px strokes in currentColor (`M9.11111 2L2 9.11111M10 6.44444L6.44444 10`).

Layout and colours:
- `display: flex; align-items: center; justify-content: flex-end; gap: var(--spacing-6); min-inline-size: 0`, no margin or padding.
- Subheading/2X Small: font-size-11, line-height-12, weight 500, letter-spacing-2, opsz, `text-transform: uppercase`.
- Number: `white-space: nowrap`.
- Grip: 0.75rem square, `flex: none`.
- **D-Y1 (fixed):** `.al-character-counter-status` sets `text-transform: none`, so a screen reader hears "62 of 200 characters", not "62 OF 200 CHARACTERS". It is visually hidden as the Password Strength status is.

| State | Trigger | Number | Grip |
|---|---|---|---|
| Default | — | text/soft-400 | icon/soft-400 |
| Error | `[data-over]` (past the limit) | state/error/base | state/error/base |
| Disabled | `[data-disabled]` | text/disabled-300 | icon/disabled-300 |

- **Team answer 2026-12-08 ("Stop typing at the limit"):** the browser's `maxLength` stops typing and pasting at the limit. Error shows only when the app sets a longer text from code. It is kept as built, and the page says so (Usage › Error, Built on › The limit holds).

Tokens: text/soft-400, icon/soft-400, state/error/base, text/disabled-300, icon/disabled-300, spacing-6, font-size-11, line-height-12, font-weight-500, letter-spacing-2, font-family-inter, font-opsz-inter.

### Character Counter page (character-counter/, prefix ccn-)
- **Sample data** in one constant: `SAMPLE` with label "Bio", hint "Shown on your public profile.", the placeholder, `bio` (62 characters) and `over` (longer than 100). `MAX = { default: 200, error: 100, disabled: 200 }`.
- **Header:** title "Character Counter", the lede as in the mock, and the import `import { CharacterCounter } from '@/components/ui/CharacterCounter'`.
- **Playground:**
  - Controls: State (Default, Error, Disabled), Number, Resize. It opens on Default, Number and Resize on.
  - With Number on, the live sample is a TextAreaField (keyed by state) with a Label, a TextArea and a Hint Text. Error sets `invalid` and the over-long text with a limit of 100. Disabled disables the field.
  - With Number off, it is a grip-only picture.
  - The code follows `codeOf()`. **H2:** add `// bio is the text people wrote before, your own data.` and `// Icons stand for your own icon components (AlignUI’s icons are Remix Icon).` under its first comment.
- **States:**
  - Three live Text Areas: Default (200), Error (100, over-long), Disabled.
  - Then "Every state" (#state-table): a table of three parts (Number and grip, Number only, Grip only) × three states, as pictures.
- **Usage:**
  - The terms Number, Grip and Error. Error's wording is the team answer above.
  - Use and Avoid lists as in the mock.
- **Do and don't:** a limit the field enforces vs 62/20000; grey with a disabled field vs red for an error that isn't about length.
- **Accessibility:**
  - Three notes: read as "62 of 200 characters" with the field; the grip is a hidden picture and dragging is an extra; red is never the only sign.
  - **Contrast (#contrast)** pairs on bg/white-0 (the box): Count default text/soft-400 (4.5:1), Grip default icon/soft-400 (3:1), and Count past the limit state/error/base.
- **Built on:** UI SDK's FieldDescription, with the native `maxLength` on the Text Area. Three items: describes its control; follows its field; the limit holds. Then "AlignUI adds the look", linking to Text Area and #added-beyond-figma.
- **Added beyond Figma** (one item): a count that reads well aloud.
- **API reference:** count, max, number, resize, className.
- **Phone fix:** under 45em the state table stacks (`display: block`, thead hidden). Each cell is a wrapping flex row with its `data-label` before the picture. At 320 @200% the unstacked table pushed its pictures 9 px past the screen. Do and don't and the Usage terms go to one column.

## Text Area · mock: components/TextAreaDraft.tsx, text-area-draft.css, text-area-page/

Figma: "Text Area [1.1]" 435:5725, with 6 variants (State: Default 435:5726, Hover 435:7023, Focus 435:7066, Filled 435:7107, Disabled 435:7148, Error 435:7195). Read: tasks/T-012/figma/435-5725.md. The component list (no. 14) says it builds on Textarea inside Field.

Components:
- **`TextArea`** on UI SDK's `Textarea` (`@ui-sdk/react/textarea`), unchanged, inside AlignUI's box with the Character Counter.
  - `counter`: default true (Figma Counter). It needs `maxLength`.
  - `resizable`: default true. The box grows taller from its corner, and the counter shows the grip.
  - `maxLength`: passes to the Textarea, which caps the text.
  - `className`, and every other Textarea prop (placeholder, value, defaultValue, onValueChange, rows, …).
  - The count comes from `value` when controlled, else from its own state, updated in `onValueChange`. `defaultValue` goes to the Textarea only when uncontrolled.
  - Proven in Check's spike: a form reset brings the text and the counter back (5/200, 0/50).
- **`TextAreaField`**: UI SDK's `Field` with `al-text-area-field` (flex column, gap spacing-4, min-inline-size 0).
- Also `TextAreaPicture` (`state`: default | hover | focus | filled | disabled | error | error-focus; `text`, `count`, `max` default 200, `counter`, `resizable`), for docs only.

Structure:
- `div.al-text-area` with `data-resizable`, and an `onClick`: a press on the box's padding or the counter focuses the text, unless disabled.
- Inside it: `Textarea.al-text-area-control` (ref), then, when counted, `CharacterCounter.al-text-area-counter` with `count`, `max={maxLength}` and `resize={resizable}`.
- Because the counter is the field's FieldDescription, the control's `aria-describedby` names both the counter and the Hint Text (checked).

Box (each state sets `--_bg`, `--_edge`, `--_shadow`, `--_text`, `--_ph`):
- `position: relative; display: flex; flex-direction: column; gap: var(--spacing-8); box-sizing: border-box; inline-size: 100%; min-inline-size: 0; min-block-size: 7rem` (Figma's 112).
- `padding: var(--spacing-10) var(--spacing-10) var(--spacing-10) var(--spacing-12)`, no margin or border, `border-radius: var(--radius-12)`, `background: var(--_bg)`, `box-shadow: var(--_shadow)`, Paragraph/Small, `cursor: text`.
- The 1 px line is `::after`, as on the Text Input.
- **Resizing:** `[data-resizable] { resize: vertical; overflow: hidden }` and `::-webkit-resizer { background: transparent }`. The browser's corner mark hides behind Figma's grip.
  - Under a disabled control, `.al-text-area[data-resizable]:has(.al-text-area-control[data-disabled]) { resize: none }`. This was fixed at the gate: `[data-resizable]` outweighed the `:where()` Disabled rule.
- Control: `display: block; flex: 1; box-sizing: border-box; inline-size: 100%; min-inline-size: 0; min-block-size: 0; block-size: auto`, bare, `font: inherit`, `color: var(--_text)`, `resize: none; overflow-wrap: anywhere`, `:focus-visible { outline: none }`. `::placeholder` and `[data-shows='placeholder']` are `var(--_ph)` at opacity 1.
- Counter: `flex: none`, at the end of its row.

| State | Trigger | Fill | Edge | Shadow | Placeholder / text |
|---|---|---|---|---|---|
| Default | — | bg/white-0 | stroke/soft-200 | regular-shadow/x-small | text/soft-400 / text/strong-950 |
| Hover | `(hover: hover)` `:hover`, or `[data-preview='hover']` | bg/weak-50 | transparent | none | text/sub-600 |
| Focus | `:has(.al-text-area-control:focus)` or `[data-preview='focus']` | bg/white-0 | stroke/strong-950 | components/buttons/important-focus | text/soft-400 (kept on focus, as Figma) |
| Filled | text in it | as Default | | | text/strong-950 |
| Error | `[data-invalid]`, or a control `[data-invalid]` or `[aria-invalid='true']` | bg/white-0 | state/error/base | none | the counter stays Default |
| Error while typing (added) | error + focus | bg/white-0 | state/error/base | components/buttons/error-focus | |
| Disabled | `[data-disabled]` on the box or control | bg/weak-50 | transparent | none | text and placeholder text/disabled-300; counter disabled; `cursor: not-allowed`; no resizing |

- **Forced colours:** focus gets `outline: var(--spacing-2) solid; outline-offset: var(--spacing-2)`.
- **Measured** against the Figma read: 112 px tall, radius 12, padding 10,10,10,12, field gap 4. Every colour matches in light and dark.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, stroke/strong-950, state/error/base, text/strong-950, text/sub-600, text/soft-400, text/disabled-300, regular-shadow/x-small, components/buttons/important-focus, components/buttons/error-focus, radius-12, spacing-12/10/8/4/2, the Paragraph/Small values. The Character Counter brings its own tokens.

### Text Area page (text-area/, prefix txa-)
- **Sample data** in one constant: `SAMPLE` with label "Message", sublabel "(Optional)", the hint, the error "Write at least 20 characters.", the placeholder, a filled text, `short: 'Invoices'` and `max: 200`.
- **Header:** title "Text Area", the lede as in the mock, and the import `import { TextArea, TextAreaField } from '@/components/ui/TextArea'`.
- **Playground:**
  - Controls: Placeholder, Label, Hint Text, Counter, Resize, Error, Disabled. It opens on Figma's default: Label, Hint Text, Counter and Resize on.
  - The live field is keyed by error and counter. Error swaps the hint for the error text, and with no Label the TextArea gets `aria-label`.
  - The code follows `codeOf()`. **H2:** with the Hint Text on, put `// InformationIcon stands for your own icon component (AlignUI’s icons are Remix Icon).` above `<TextAreaField`, as the Hint Text page does.
- **States:**
  - Six live fields: Default, Hover, Focus, Filled, Disabled and Error ("Invoices", field invalid, the error hint).
  - Then "Every state" (#state-table): six whole-field pictures (LabelPicture, TextAreaPicture, HintTextPicture).
- **Usage:**
  - The terms Counter, Resize and Label and hint.
  - Use and Avoid lists as in the mock.
- **Do and don't:** a Label vs the placeholder as label; what to fix in the Hint Text vs a limit no one reaches.
- **Accessibility:**
  - Four notes: a native text area (Tab in, Enter new line, Tab on); described by the hint and "0 of 200 characters"; an error marks it invalid; the grip is a hidden picture.
  - **Contrast (#contrast)**, read live. Pairs:
    - edges: at rest stroke/soft-200, focus stroke/strong-950, error state/error/base;
    - text: the placeholder text/soft-400, the text text/strong-950, the hover placeholder text/sub-600 on bg/weak-50, the count text/soft-400;
    - the grip icon/soft-400;
    - rings: the focus ring alpha/slate/alpha-16.
    - **D-O2 (fixed):** also the row "Focus ring, error" (alpha/red/alpha-10).
    - In the mock: Light Gray Blue 6 of 10, and Dark Gray Blue 5 of 10.
- **Built on:** UI SDK's Textarea inside UI SDK's Field. Four items: a native text area; joins its field; the limit holds; controlled or not. Then "AlignUI adds the look", linking to Character Counter and #added-beyond-figma.
- **Added beyond Figma** (four items):
  1. Error while typing, with a picture.
  2. Resizing by the corner. **D-Y2 (fixed):** "never shorter than Figma's 112 px", not "narrower".
  3. Hover on a mouse only.
  4. Forced colours.
- **API reference:**
  - The lede says TextArea takes every prop of UI SDK's Textarea too.
  - Text Area: maxLength, counter, resizable, className.
  - Text Area Field: name, invalid, disabled.
- **Phone:** under 45em, Do and don't, the Added beyond Figma rows and the Usage terms go to one column.

## What Build proves (from the acceptance and the design-QA proofs)

- **Tests to keep green:**
  - **page-css.test.ts:** lbl-, hnt-, pws-, tin-, ccn- and txa- are unique.
  - **docs-coverage:** the six files map to their slugs.
  - **App.test.tsx, the rail test:** add the six hrefs after `/design-system/tag` and before `/design-system/digit-input`, in registry order.
  - Everything T-011 and T-013 added stays green.
- **App.test.tsx, a new `FIELD_PAGES` test.** `PICTURE_PAGES` doesn't fit these pages: their snippets import several components, and its check wants one.
  - Each page opens with its title, and the live selector is present.
  - Every `from '…'` in its code blocks is `@/components/ui/<Name>`, and each resolves to that export. The page's own component is among them.
  - Its Playground's code follows one control. The before and after strings must account for H2's comments:

| Page | Live | Control | Before → after |
|---|---|---|---|
| label | `.al-label label` | switch Disabled | `<TextInputField name="email">` → `<TextInputField name="email" disabled>` |
| hint-text | `.al-hint-text` | switch Icon | `<HintText icon={<InformationIcon />}>` → `<HintText>` |
| password-strength | `.al-password-strength [role="meter"]` | select Strength → Weak | `strength="empty"` → `strength="weak"` and `{ label: 'At least 1 uppercase', met: true },` |
| text-input | `.al-text-input input` | switch Error | `<TextInputField name="basic">` → `<TextInputField name="basic" invalid>` |
| character-counter | `.al-character-counter` | switch Resize | `<TextArea maxLength={200} defaultValue={bio} />` → `<TextArea maxLength={200} resizable={false} defaultValue={bio} />` |
| text-area | `.al-text-area textarea` | switch Counter | `<TextArea maxLength={200}` → `<TextArea counter={false}` |

- **Components, in tests** (a new src/components/ui/FieldParts.test.tsx):
  - **Label:**
    - In a Field, it names the control: `getByRole('textbox', { name: /^Email address\s?\(Optional\)$/ })`. The parts are spans in a flex row, so jsdom may join them with no space; the browser reads "Email address (Optional)".
    - A click on it focuses the control.
    - The mark shows when the control is required and is `aria-hidden`.
    - A disabled field leaves the label without `data-disabled`; `disabled` sets it.
    - The action is outside the `<label>`, and clicking it doesn't focus the field.
    - With `htmlFor`, it names a control outside a Field.
  - **Hint Text:**
    - It is in the control's `aria-describedby`.
    - The field's `invalid` gives it `data-invalid`, and `disabled` gives it `data-disabled`.
    - The icon is `aria-hidden`.
    - HintTextError is absent until the field is invalid. With `match="valueMissing"` it shows on a submit of an empty required field and describes the control.
  - **Password Strength:**
    - A `meter` named "Password strength", with `aria-valuetext` Empty, Weak, Moderate or Strong and value 0 to 3.
    - `data-on` on 0, 1, 2 or 3 bars.
    - One listitem per rule, whose text ends ", met" or ", not met".
    - While Empty, every mark is a tick.
    - The picture has no meter role.
  - **Text Input:**
    - `data-size` is medium by default.
    - The icons, shortcut and trailing picture are `aria-hidden`.
    - Clicking the prefix focuses the input.
    - In a Field with `invalid`, the input has `aria-invalid`.
    - PasswordTextInput: the toggle is a button named "Show password". Pressing it sets `aria-pressed="true"` and the input's type to text, and a form submit hides it again.
  - **Character Counter:**
    - The status reads "62 of 200 characters" in lower case (D-Y1: computed `text-transform: none` on the status).
    - `data-over` is set when count > max.
    - The grip is `aria-hidden`.
  - **Text Area:**
    - The counter follows typing (11/200).
    - `aria-describedby` names both the counter and the hint.
    - `maxLength` is on the textarea.
    - `resizable={false}` drops `data-resizable`.
    - A click on the counter focuses the textarea, unless disabled.
    - A form reset brings the defaultValue and the count back.
    - Controlled `value` drives the count.
- **Live, in Orca's browser** (never Playwright or headless; rules/orca-browser-for-testing):
  - Every state of all six sets, computed against the tables above, in light and dark. Sizes 40/36/32, radius 10/8/8, Text Area 112 px.
  - D-O1 live: Website and Button in error, at rest and with focus from a real click, read the box-shadow values above. Tab to the inner Button gives back the rest ring.
  - Through `window.__uiAgent`, act on every claim in Built on and Accessibility (lesson T-013):
    - Text Area setValue → the counter and describedby update; an over-limit setValue is refused;
    - Password Input setValue + toggleVisible → type text, aria-pressed true, hidden again on submit;
    - the Label Playground with Disabled + Required;
    - the Label action joins the bridge, and a press never focuses the field.
  - Real keys at 1440: Tab through each Playground; Space and Enter on the eye; "/" on the Text Input page.
  - The no-sideways-scroll walk on all six pages (lessons › Standing rule): 320, 390, the width just above 45em (721) and 1440, × 100/150/200% × light/dark, with a classic scrollbar.
    - Confirm the Password Strength meter at 360 @150% and 320 @200%.
    - Confirm the Counter table stacked at 320 @200%.
    - Confirm the Label "(Optional)" stays beside its mark at 320 @200%.
    - Confirm each Text Input part sample's text is wider than 0 at 320 @200% (read the control's width, not only scrollWidth; lesson T-012).
  - The contrast sections read the counts above for Text Input and Text Area in Light and Dark Gray Blue. The other four pages read the same rows as the mock in each mode.
  - Resizing is proven from computed `resize` per state (vertical; none when disabled or `resizable={false}`). Orca's mouse can't drag native resizing.
- `pnpm lint`, `typecheck` and `test` stay green.

## Team answers and Nova's decisions for this task

- 2026-12-08 · Design approved: "Approve".
- 2026-12-08 · D-O1, focus on errored Text Input boxes with a part · "decide" → Nova: keep Figma's look at rest, and add the stronger red ring on focus (the Button's error focus shape, its band state/error/base), under Added beyond Figma.
- 2026-12-08 · Character Counter at the limit · "Stop typing at the limit": maxLength stops it, and Error shows only for longer text set from code (as built).
- 2026-12-07 · Nova, from earlier answers ("do as we have in figma and like flag there", 2026-12-02; nothing beyond Figma unless needed):
  - The disabled label stays as Figma draws it (Normal).
  - The Error ring is as drawn: a single box has none, and a box with a part has error-focus at rest.
  - The eye-off stand-in is fine until R-001's icons.
  - The Emoji picker is left to a later card.
  - The information mark stays a picture until Tooltip (no. 43).
  - An empty focused field keeps its placeholder, as drawn.
- 2026-12-04 · AlignUI pairs below AA · "Keep Figma exact" (flag them, rings included). Hover only where there is a mouse · "Keep, list it". Behaviours Figma doesn't draw · only when asked or needed, and listed. Playground on every page. Snippets from `'@/components/ui/<Component>'`, copy-paste complete.
- Known, not T-012's: the docs shell sets no scroll-padding, so Shift+Tab at 320 @200% can put a control under the pinned bars (WCAG 2.4.11). It is routed separately as a shell job.
