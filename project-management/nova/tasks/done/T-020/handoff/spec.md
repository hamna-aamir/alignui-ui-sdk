# T-020 hand-off · Checkbox Card

Hamna Amir approved the design on 2026-12-15 ("Approve"). Design QA ran one FULL pass: PASS WITH NOTES, with one 🟡 and nothing else. That one, D-Y1, was fixed in the mock after approval:
- **D-Y1:** unchecking fades in 200 ms, but Figma's prototype says 250. The page didn't list this under Added beyond Figma. It does now, as a new item ("Unchecking fades in 200 ms") just before "Touch and forced colours". The CSS didn't change.

Build from this spec. Start the component and its page from the approved mock's code (src/screens/design-preview/T-020/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-020/index.html?page=checkbox-card. Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/checkbox-card shows the real site, so open the preview's own address again instead.

Pictures in this folder (42), all of the approved mock:
- `checkbox-card-<section>-web-{light,dark}.jpg` at 1440 × 900 (20), and `checkbox-card-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`) (20). Light is Gray Blue. Dark is Slate Purple.
- The sections: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. Each shot starts at the top of its section and shows whatever comes after it on the screen.
- Taken at the gate. After D-Y1, built-on, added-beyond-figma and api-reference were shot again at both widths, in light and dark (12), and diffed against the gate copies (threshold 40). Built-on and added-beyond-figma came out the same: the new item sits below the fold. Api-reference differed only by a sub-pixel shift, with the same content. All 40 gate copies stay.
- Two pictures are new and show the D-Y1 item: `checkbox-card-added-beyond-figma-end-web-light.jpg` (1440, the end of the section) and `checkbox-card-added-beyond-figma-end-web-at-390-dark.jpg` (390).
- No picture has the Playground's Type list open. That list is the shell's own PlaygroundSelect, unchanged.

## Applies throughout

- **Tokens and text styles only.** No token is added or changed. The plain values are 1 px strokes (there's no 1 px token, and the built components do the same) and the Spotify sample logo's `#1ED760`, a plain Figma value as the social logos are (2026-12-02, 2026-12-07).
- **Sizes in rem**, so the card grows with the text size.
- **Unlayered CSS** on purpose, so it beats UI SDK's layered web.css, which lays a field out as a column. Keep choice-card.css unlayered.
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`CheckboxCardPicture`), never inert live components (lesson T-008). Each sits in a `span.cbc-picture` with `role="img"` and an `aria-label`, as in the mock. None of them can be pressed or focused.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. Pairs below AA and focus rings under 3:1 are flagged on the page, read live (2026-12-04).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009). That applies here: Figma draws no focus for the card.
  - Nothing beyond Figma and UI SDK unless the team asked for it or the component can't work without it. Each such thing is listed under Added beyond Figma (lesson T-008).
  - Each page has a Playground with a code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefixes are unique: `cbc-` (class `.cbc-page`). No other page uses it, and page-css.test.ts guards it.
  - The Radio Card (26) and the Switch Card (29) are **not** built here. choice-card is the frame they'll share later, so keep it free of anything checkbox-only.
- **Page template:** header + import · Playground · States (live samples, then Figma's 24 variants as pictures) · Usage · Do and don't · Accessibility (keys, notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Outline: checkbox-card-outline.ts, with one level-3 entry under States (`state-table`, "Every type and state") and one under Accessibility (`contrast`, "Colour pairs below AA").
- **Breaks:** the page's narrow break is `@media (width < 45em)`. The component uses `(hover: hover)` and `(forced-colors: active)` only. No px media queries.

### Where the files go
- components/CheckboxCardDraft.tsx → src/components/ui/CheckboxCard.tsx. It exports `CheckboxCard`, `CheckboxCardProps`, `CheckboxCardType` (re-exported from choice-card) and `CheckboxCardPicture`, and imports `./Checkbox.tsx` and `./choice-card.tsx`.
- components/choice-card-draft.tsx → src/components/ui/choice-card.tsx. It exports `ChoiceCardMedia`, `ChoiceCardTitle`, `ChoiceCardType` and `ChoiceCardLook`, and imports `./Avatar.tsx`, `./KeyIcon.tsx` and `./choice-card.css`.
  - The file name is lower case on purpose. It isn't a component of its own, so docs-coverage skips it (`/^[A-Z][^.]*\.tsx$/`) and it needs no page.
- components/choice-card-draft.css → src/components/ui/choice-card.css.
- checkbox-card-page/ → src/screens/design-system/checkbox-card/, with these files: CheckboxCardPage.tsx, checkbox-card-outline.ts, checkbox-card-page.css, samples.tsx and sample-pictures.tsx.
  - page-css.test.ts globs `./*/*-page.css`, so it finds the stylesheet under that name.
  - `slugForComponent('CheckboxCard.tsx')` is `checkbox-card`, which matches the slug.
- Drop every `Draft` name (`CheckboxCardDraft as CheckboxCard` and `CheckboxCardDraftPicture as CheckboxCardPicture` become plain imports). Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', '../../../components/ui/<Component>.tsx'.
- samples.tsx borrows other pages' docs samples. Their new paths are '../dropdown-items/sample-pictures.tsx' (GlobeIcon, SynergyLogo, AuroraLogo, PulseLogo, AmexLogo), '../key-icon/sample-icons.tsx' (UserLineIcon), '../tag/sample-pictures.tsx' (MondayLogo), '../text-input/sample-pictures.tsx' (Mastercard) and '../dropdown-items/samples.tsx' (`photo`).
- Checkbox, Badge, Key Icon and Avatar are used as built. Nothing in them changes.

### Registry and shell
- docs-pages.ts, Components: add `checkbox-card` right after `checkbox-label` (component list no. 23). Import `CHECKBOX_CARD_OUTLINE` from './checkbox-card/checkbox-card-outline.ts'. Copy the entry from the mock's main.tsx:
  - `{ slug: 'checkbox-card', label: 'Checkbox Card', group: 'components', written: true, summary: 'A card people check, pressable all over, with an icon, a person or a logo beside its label.', outline: CHECKBOX_CARD_OUTLINE, keywords: ['checkbox card', 'checkbox', 'card', 'choice card', 'option card', 'selectable card', 'multi-select', 'avatar', 'icon', 'payment', 'brand', 'company', 'logo', 'description', 'badge'] }`
- DocsShell's CONTENT: add `'checkbox-card': CheckboxCardPage` after `'checkbox-label'`, with its import. DocsShellDraft.tsx already has it, and that is its only difference from DocsShell.
- **Cleanup:** once the component and page land, nothing uses src/screens/design-preview/T-020/ and nothing else imports it, so delete that whole folder. Delete only that folder, never design-preview/ itself.

### Tests to add
- **Component** (src/components/ui/CheckboxCard.test.tsx): move the first three tests from the mock's T-020.test.tsx and fix their imports:
  1. The card is one checkbox. It is named by label + sublabel + badge ("James Brown (Owner) New") and described by its description. `ref` reaches the checkbox. The avatar isn't an image to a screen reader. There is one pressable element.
  2. A press on the label toggles it once. Disabled refuses the press and marks the card `data-disabled`.
  3. In a `CheckboxGroup`: the form gets the values, a `parent` card is mixed and then checked, a reset puts the values back, and a disabled group disables every box.
  - Also add: Space toggles and Enter doesn't (as Checkbox.test.tsx does), and `defaultChecked="indeterminate"` gives `aria-checked="mixed"`.
- **Page** (src/screens/design-system/checkbox-card/CheckboxCardPage.test.tsx, as DropdownItemsPage.test.tsx): move the fourth test. The page renders with no console error, no picture on it can be pressed or focused, and `.cbc-types li` counts 24.
- **App.test.tsx:**
  - In the rail order list, add `'/design-system/checkbox-card'` after `'/design-system/checkbox-label'`.
  - **Not** a `PICTURE_PAGES` row: at start the Playground code imports Badge too, so the "one component per page" check fails (lesson T-012). Give it its own test, as Checkbox Label's: `/design-system/checkbox-card` opens with the title "Checkbox Card"; `#content .al-choice-card` is there; every snippet's imports resolve; the Playground code (group "Checkbox Card playground code") contains `import { CheckboxCard } from '@/components/ui/CheckboxCard'`, `import { Badge } from '@/components/ui/Badge'` and `name="summary"`, with no `defaultChecked`; turning off the `Badge` switch removes `badge=` and the Badge import; turning on `Disabled` adds `disabled`.

## Checkbox Card · mock: components/CheckboxCardDraft.tsx, choice-card-draft.tsx, choice-card-draft.css

Figma: "Checkbox Card [1.1]" 261:3896, 24 variants (Type: Basic, Left Icon, Avatar, Card Provider, Brand, Company × State: Default, Hover, Active, Disabled). Booleans: Sublabel and Badge, both on. The description is always drawn. Read: tasks/T-020/figma/261-3896.md. Component list no. 23.

Component: new `CheckboxCard` on UI SDK's Field (`@ui-sdk/react/field`: `Field`, `FieldLabel`, `FieldDescription`), holding the built Medium `Checkbox`.
- Own props, typed as `ChoiceCardLook` in choice-card:
  - `children`: the label, and the box's name.
  - `description`: **required**, since Figma always draws one.
  - `type`: 'basic' | 'left-icon' | 'avatar' | 'provider' | 'brand' | 'company'. Default 'basic'.
  - `media`: what sits at the start for left-icon, provider, brand and company.
  - `avatar`: `{ name, src? }`, for avatar.
  - `sublabel`, `badge`, `className`.
- Every Checkbox prop except `type`, `size`, `className`, `aria-label`, `aria-labelledby` and `children` passes to the box, including `ref`, `checked`, `defaultChecked`, `onCheckedChange`, `readOnly`, `required`, `name`, `value`, `form`, `parent`, `controller` and aria props. `disabled` goes on the Field, which disables the box.
- Structure: `Field.al-choice-card`, holding:
  - `ChoiceCardMedia`, which renders nothing for basic or with no media.
  - `div.al-choice-card-body`, which holds `div.al-choice-card-text` and then `Checkbox size="medium"`.
  - Inside the text: `FieldLabel.al-choice-card-title` (`span.al-choice-card-name`, then `span.al-choice-card-sublabel` when given, then the badge), then `FieldDescription.al-choice-card-description`.
- `ChoiceCardMedia`: `span.al-choice-card-media[data-type][aria-hidden="true"]`, holding:
  - left-icon: `<KeyIcon size={40}>{media}</KeyIcon>` (Stroke, Gray, its defaults).
  - avatar: `<Avatar size={40} name src />`, or `AvatarPicture` in the picture.
  - provider, brand, company: `media` as given.
- **One control:** `label.al-choice-card-title::after` is absolute at `inset: 0` with `border-radius: inherit`, so the label's press area covers the whole card and a press anywhere toggles it once. Nothing pressable goes inside (Do and don't says so).
- Also `CheckboxCardPicture` (the look props plus `checked`: boolean | "indeterminate", and `state`: default | hover | focus | disabled), docs only. It is the same markup as spans, with `data-preview` and `data-disabled`, and `CheckboxPicture` for the box.

Layout (Figma: 360 × 72, padding 16, gap 14, top aligned, radius 12):
- Card: `position: relative; display: flex; flex-flow: row wrap; align-items: flex-start; gap: var(--spacing-12) var(--spacing-14); box-sizing: border-box; min-inline-size: 0; padding: var(--spacing-16); border-radius: var(--radius-12); background: var(--_fill); box-shadow: inset 0 0 0 1px var(--_line), var(--_shadow)`, Inter with `font-variation-settings: 'opsz' var(--font-opsz-inter)`, `font-size-14` / `line-height-20`, `text-align: start`. The card fills the width it is given. The docs samples cap it at `min(100%, 22.5rem)` (Figma's 360).
- Media: `display: flex; flex: none`, 2.5rem square (40). For provider, 2rem × 1.5rem (32 × 24). An `svg` child fills it (`display: block`, 100% each way).
- Body: `display: flex; flex: 1 1 calc(10ch + var(--spacing-14) + 1.25rem); flex-wrap: wrap; align-items: flex-start; gap: var(--spacing-12) var(--spacing-14); min-inline-size: 0`.
- Text: column, `flex: 1 1 10ch; align-items: flex-start; gap: var(--spacing-4); min-inline-size: 0`. The description sits 4 under the title.
- The box: `.al-choice-card-body > :not(.al-choice-card-text) { margin-inline-start: auto }`. It sits at the far end, level with the first line.
- **Wrap (added):** with under about 10 characters of room, the body (text + box) wraps under the media. If that still isn't enough, the box wraps under the text at the far end, 12 below. A name is never crushed to a few letters a line.
- Title: `display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--spacing-4); max-inline-size: 100%; min-inline-size: 0; min-block-size: var(--line-height-20); margin: 0; padding: 0`, Label/Small (`font-size-14`, `line-height-20`, `font-weight-500`, `letter-spacing-minus-0-6`), `overflow-wrap: anywhere`. The title row wraps as a sentence does.
- Name: `min-inline-size: 0; color: var(--_name)`.
- Sublabel and description: Paragraph/X Small (`font-size-12`, `line-height-16`, `font-weight-400`, `letter-spacing-0`), `margin: 0; color: var(--_sub); overflow-wrap: anywhere`.

States. Each state sets the custom properties. Every state rule weighs two classes (`.al-choice-card.al-choice-card:where(…)`), so the later rule wins. Keep this order:

| State | Trigger | `--_fill` | `--_line` | `--_shadow` | `--_name` / `--_sub` |
|---|---|---|---|---|---|
| Default | — | bg/white-0 | stroke/soft-200 | box-shadow-regular-shadow-x-small | text/strong-950 / text/sub-600 |
| Hover | `@media (hover: hover)` `:hover`, or `[data-preview='hover']` | bg/weak-50 | transparent | `0 0 transparent` | (default) |
| Active | `:has(.al-choice-card-body > :is([data-checked], [data-indeterminate]))` | bg/white-0 | primary-base | `0 0 transparent` | (default) |
| Focused (added) | `:has(:focus-visible)` or `[data-preview='focus']` | (as the state below it) | (as below) | box-shadow-components-buttons-primary-focus | (as below) |
| Disabled | `[data-disabled]`, or `:has(.al-choice-card-body > [data-disabled])` (a disabled group or field set marks the box, not the card) | bg/white-0 | stroke/soft-200 | `0 0 transparent` | text/sub-600 / text/soft-400; `--_cursor: not-allowed` |

- The media never changes, Disabled included. The box takes the Checkbox's own state looks. The Badge is the caller's, so on a disabled card the caller passes `disabled` to the Badge too. That gives the built Badge's Disabled look, which is what Figma's Disabled card shows.
- **Hover on a checked card (added):** Active comes after Hover, so a checked card keeps Active under the pointer. Only its box changes: the label's hover reaches its labelled control, so the box takes the Checkbox's own Hover.
- **Focused (added):** the Primary Button's focus ring (a 2 px gap in the page colour, then a 2 px ring in the theme colour) around the card. The box inside takes the Checkbox's own Focused. Focus comes from keyboard only (`:focus-visible`).
- **Indeterminate (added):** takes the Active edge.
- **Disabled unchecked (added):** the same card with the Checkbox's disabled, empty box.
- `--_cursor` is `pointer` (`not-allowed` when disabled), set on the label's `::after`.
- **Forced colours (added)**, `@media (forced-colors: active)`:
  - Card: `outline: 1px solid CanvasText; outline-offset: -1px`.
  - Active: `outline-color: Highlight`. Disabled: `outline-color: GrayText`.
  - Focus (`:has(:focus-visible)`): `outline: var(--spacing-2) solid CanvasText; outline-offset: var(--spacing-2)`.

Behaviour (UI SDK's Field and Checkbox, proven on the mock and through window.__uiAgent):
- The name is label + sublabel + badge text ("Weekly summary (Optional) New"). The description is read after it, through `aria-describedby`. The picture is `aria-hidden`.
- A press anywhere on the card (name, description, empty space, padding, badge, box) toggles it once.
- Tab reaches the card's checkbox. Each card in a group is its own stop, and a disabled card is skipped. Space toggles. Enter sends the form and never changes the card.
- Forms: `name` / `value` are submitted while checked, `required` blocks the form, and a reset returns to `defaultChecked`. In a `CheckboxGroup` the card is a list item with `value`, or Select all with `parent`.
- Agent bridge: reads the box by its label, and `setChecked` works. A disabled card refuses a change.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, primary-base, text/strong-950, text/sub-600, text/soft-400, box-shadow-regular-shadow-x-small, box-shadow-components-buttons-primary-focus, radius-12, spacing-16/14/12/4/2, font-family-inter, font-size-14/12, line-height-20/16, font-weight-500/400, letter-spacing-minus-0-6, letter-spacing-0; Label/Small, Paragraph/X Small. The Checkbox, Badge, Key Icon and Avatar bring their own tokens from their CSS.

## Motion

From Figma's prototype (dissolve, ease-out: 200 ms to and from Hover, 250 ms into Active), checked against emil-design-eng:
- The card: `transition: background-color 200ms ease-out, box-shadow 200ms ease-out`. Only those two properties, never `all`.
- Active sets `transition-duration: 250ms`, so checking fades in 250 ms.
- **Unchecking fades in 200 ms, not Figma's 250 (D-Y1, on the page under Added beyond Figma).** A CSS fade takes its duration from the state it ends in. Making the way out of Active 250 ms would slow every return to Default, leaving Hover included.
- Focused sets `transition: none`: the ring shows at once, since it answers a key. A key press on a focused card therefore changes it at once too.
- **No reduced-motion rule.** The fades change colour and nothing moves (WCAG 2.3.3 is about motion), as the Switch's colours do. This was decided in the design's self-review and approved at the gate.
- The box: the Checkbox's own, which changes at once.

## Checkbox Card page · mock: checkbox-card-page/

Sample data is in samples.tsx, in one place: `FIGMA` (Figma's own text: "Label", "(Sublabel)", "New", "Insert the checkbox description here.") and `TYPES`, one list of cards per type. The first card of each type is the Playground's. Copy every string as it is in the mock. The lists are:
- Basic, "Emails you get": Weekly summary, Product news.
- Left Icon, "Who can see this": Your team (UserLineIcon), Anyone with the link (GlobeIcon).
- Avatar, "Reviewers": James Brown (photo), Sophia Williams (initials).
- Card Provider, "Cards to keep on file": Mastercard, Amex.
- Brand, "Apps to connect": Spotify (sample-pictures.tsx, Figma's default Pick Brand), Monday.com.
- Company, "Workspaces to include": Synergy, Aurora, Pulse.

Sections:
- **Header:** the lede, and the import `import { CheckboxCard } from '@/components/ui/CheckboxCard'`.
- **Playground:**
  - Controls: Type (Basic, Left Icon, Avatar, Card Provider, Brand, Company), Label (text, with the type's first card's label as placeholder), Checked, Sublabel, Badge, Disabled.
  - It opens with nothing chosen: Basic, unchecked, Label empty, Sublabel and Badge on, Disabled off.
  - The code follows `codeOf`: the CheckboxCard import; the Badge import when Badge is on; then, for any type but Basic, a comment line naming what the picture is for that type ("// UserLineIcon is your own icon, 20 px, painted in currentColor."); then the props in this order: type, media / avatar, defaultChecked, sublabel, badge (`<Badge variant="light" color="blue"[ disabled]>New</Badge>`), description, disabled, name. The label is the children.
- **States:**
  - Live, in this order: Default (Left Icon), Hover (Basic + Badge), Active (Company, checked), Focused (Avatar), Disabled checked (Avatar + disabled Badge), Disabled unchecked (Basic), Long label (Left Icon, the mock's `LONG` text and a long description), In a group (Card Provider list in a `CheckboxGroup`, Mastercard checked).
  - Then **Every type and state** (`#state-table`): Figma's 24 variants as pictures, one block per type with Default, Hover, Active and Disabled under each other, in Figma's text. The Disabled ones have a disabled Badge.
- **Usage:** a term list (Basic · Left Icon · Avatar · Card Provider, Brand, Company · Label and sublabel · Description · Badge · Groups), then Use / Avoid, as the mock. Avoid points to the Checkbox Label and the Switch, and to a Radio.
- **Do and don't:**
  - Do: the Reviewers list, captioned "Name the group, and say in each description what tells the cards apart."
  - Don't: a Monthly / Yearly plan, both checked, captioned "…people can check both. Use a Radio."
  - Do: a card with words and one picture.
  - Don't: a picture of a card with a link in its description.
- **Accessibility:**
  - Keys: Tab, Space and Enter, as the mock.
  - Five notes.
  - **Colour pairs below AA** (`#contrast`): `ContrastFlags` with seven probes: Label and Sublabel/description on bg/white-0 and on bg/weak-50 (hover), Card edge (stroke/soft-200), Card edge active (primary-base) and Focus ring (alpha/primary-alpha-10), all on bg/white-0.
  - Read live at design QA: light Gray Blue flags 2 of 7 (edge 1.19:1, ring 1.13:1), and dark Slate Purple flags 2 of 7 (1.23:1, 1.08:1).
- **Built on:** as the mock: UI SDK's Checkbox in a Field, four bullets, then what AlignUI adds.
- **Added beyond Figma**, in this order (the first five with a picture beside their text, the last two as text only):
  1. Focused (picture: focused, unchecked and checked).
  2. Hover on a checked card.
  3. Disabled and unchecked.
  4. Long labels and narrow cards (picture: `cbc-picture-narrow`, `min(100%, 13rem)`, Synergy, laid out as the wrap rule above).
  5. Indeterminate ("All teams", "Two of the three teams are included.").
  6. **Unchecking fades in 200 ms (D-Y1)**. Text: "Figma's prototype fades into Active and out of it in 250 ms. Here checking takes 250 ms, and unchecking takes 200 ms, the same as leaving Hover. A fade in CSS takes its length from the state it ends in, so a 250 ms way out of Active would slow every way back to Default, leaving Hover too." How to see it: "Press a card with a mouse, then press it again."
  7. Touch and forced colours.
- **API reference:** as the mock, 19 rows. The first seven are AlignUI's (children, description, type, media, avatar, sublabel, badge). The rest are the Checkbox's (checked, defaultChecked, onCheckedChange, disabled, readOnly, required, name, value, form, parent, controller, ref).

### Docs only
- Samples, pictures and lists are `min(100%, 22.5rem)` wide. The state grid's cells are at least `calc(var(--s) * 80)`. The variant table's blocks are at least `calc(var(--s) * 75)`, as many to a row as fit.
- Under 45em:
  - Do and don't and Added beyond Figma stack.
  - Padding drops to `min(calc(var(--s) * 4), 5%)` on the variant table and the Playground stage, and to `min(calc(var(--s) * 3), 5%)` on the state, guidance and added stages.
  - The Usage terms stack.
- Proven at design QA: 320, 390, 721, 1025 and 1440 × 100/125/150/200% × light and dark, with a classic scrollbar. sw = cw everywhere, nothing runs past its card, and no word breaks. The D-Y1 item was read again at 1440, 390 dark and 320 @200%: nothing past its row.

## DS changes
New: the `CheckboxCard` component, plus `choice-card.tsx` and `choice-card.css`, the frame the Radio and Switch Cards will share. Checkbox, Badge, Key Icon and Avatar are unchanged. No token or text-style change.
