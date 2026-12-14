# T-019 hand-off · Dropdown Items and Inline Select

Design approved 2026-12-10 by Hamna Amir ("Approve"). Design QA: FULL, PASS WITH NOTES (6 🟠, 3 🟡), all fixed before the gate; PARTIAL re-check 1, PASS, 0 findings. Nothing in the design changed after approval.

Build from this spec. Start the components and pages from the approved mock's code (src/screens/design-preview/T-019/). Where the mock and this spec differ, follow the spec: the differences are the five lines right below. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-019/index.html?page=dropdown-items (or `?page=inline-select`). Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload shows the real site ("No page here"), so open the preview's own address again instead.

## Where this spec differs from the mock

None changes how a component looks or behaves.

1. **File name: `DropdownItems.tsx`, not `DropdownItem.tsx`.** The mock's comments and code samples say `@/components/ui/DropdownItem`. docs-coverage.test.ts turns a component's file name into its page's slug: `DropdownItem.tsx` gives `dropdown-item`, the page is `/design-system/dropdown-items` (the card's address), so the test would fail. `DropdownItems.tsx` gives `dropdown-items`. The exports keep their names (`DropdownItem`, `DropdownContent`…). So every sample imports from `'@/components/ui/DropdownItems'`, in three places: the Dropdown Items header, its Playground code, and the Inline Select's Playground code (both types). The pictures still show the old path.
2. **The Dropdown Items summary in the registry.** The mock's main.tsx says "…with a search row on top and a button or small print under it." The button row is a picture only (decided 2026-12-10). Use: "The rows of a select’s list, with a search row on top and small print under it."
3. **Right icon "Arrow" in the Playground code:** the sample uses `<ArrowRightIcon />` but doesn't import it. Add it to the `@/components/ui/DropdownItems` import while Arrow is picked (a sample must be copy-paste, 2026-12-04).
4. **Search row in the Playground code:** the sample uses `query` and `setQuery` but doesn't declare them. Add `const [query, setQuery] = useState('')` above `const items` while Search row is on, as the Tag Input's sample does for its cities.
5. **Inline Select API table:** `value` and `defaultValue` say `T | null`. The component's type is `string | null`; write that.

Sample icons, flags, logos and photos (`GlobeIcon`, `FranceFlag`, `jamesPhoto`…) stay unimported in the samples: they stand for the reader's own, as on the other pages.

## Pictures in this folder (96), all of the approved mock

- `<page>-<section>-web-{light,dark}.jpg` at 1440 × 900 and `<page>-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone). Light is Gray Blue. Dark is Slate Purple.
- `dropdown-items` (52): playground, playground-open, states, state-table, parts, extra-rows, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference.
- `inline-select` (44): playground, playground-open, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference.
- A shot shows its section from the top, and whatever follows it. The two `playground-open` sets have the list open, opened as a mouse would, so no keyboard ring shows.
- All are the gate's; none was taken for this hand-off.

## The mock's pictures against the built components

The mock already imports the built Checkbox, Switch, Badge, Avatar, Button and Link Button from src/components/ui. Their files are older than the first shot and haven't changed since. Checked on 2026-12-14, on the running mock in light Gray Blue and dark Slate Purple: each one drawn in a row was compared with the same one outside a row (size, colours, shadow, radius, padding, text style, transitions). **Nothing differs in how they are painted.**

What a reader could still take for a difference:

| Where | In the mock | The built component |
|---|---|---|
| Button row picture (`extra-rows`) | Button, Neutral Stroke X-Small, stretched to the row (268 × 32 in a 284 row); its label wraps when the list is too narrow | Hugs its label (148 × 32) and stays on one line. The stretch and wrap are `.al-dropdown-footer[data-kind='button']` rules; Button is not changed |
| Checkbox and Switch in a row | `CheckboxPicture` and `SwitchPicture`: spans drawn from the row's state | Real controls. In a row they are never `<Checkbox>` or `<Switch>`: an option may hold nothing pressable |
| The same, on the row under the pointer or the keys | Drawn in their **Hover** look, for the keyboard too | By keyboard they show their own focus look (the Checkbox's blue box, the Switch's ring). In a row neither shows: the row has the ring |
| The Switch mark while pressed | Its Pressed look (10 px knob) shows only when the press lands on the mark itself, not elsewhere on the row (its CSS uses `:active`) | Pressed wherever the switch is pressed |
| Disabled row with a mark | Follows the row: unchecked or off unless the row is chosen | Figma's Disabled variant draws the mark On. The row's own state wins |
| Disabled row with the Button (Large) | Would be drawn disabled | Figma still draws it enabled |
| Avatar in a row | Live rows use the real `Avatar`, pictures `AvatarPicture`; both 20 or 40, no status, hidden from screen readers | Named by its person (`role="img"`). The row's label names it here, so its wrapper is `aria-hidden` |
| The rail, under the fold in every 1440 shot | Content Divider's page landed while the shots were being taken | The order to build is under "Registry and shell" |

`CheckboxPicture` and `SwitchPicture` say "Not for product screens" in their comments. A Dropdown Items row is the one exception (decided 2026-12-10): add that to both comments. Nothing else in those files changes.

## Applies to the whole task

- **Tokens and text styles only.** No token is added or changed. Figma's plain shadows equal `regular-shadow-medium` (list) and `regular-shadow-x-small` (circle), so the tokens are used. Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07): 200 ms ease-out, the 0.48 opacity of a disabled picture.
- **Sizes in rem,** so rows, list and icons grow with the text size. Rows have a minimum height, never a fixed one.
- **Unlayered CSS** on purpose: it must beat UI SDK's layered web.css (its popup, its items, its boxed select trigger with a drawn chevron, 0.5 opacity when disabled). Keep it unlayered.
- **UI SDK's `::before` on the trigger stays free.** On a touch screen it is the Inline Select's 44 px touch area. Only `::after` (UI SDK's drawn chevron) is switched off.
- **Private variables** (`--_…`) are inherited into what a row holds. The built components set their own before using them, so nothing leaks today; keep the names as in the mock.
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`DropdownItemPicture`, `DropdownSearchPicture`, `InlineSelectPicture`), never inert live components (lesson T-008). Each sits in an element with `role="img"` and an `aria-label`, as in the mock.
- **Back closes every sample list** (lessons T-005, T-008): each sample Select and Inline Select has `open`, `onOpenChange` and `useOnBack`. Keep it on every one.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. Pairs below AA and focus rings under 3:1 are flagged on the page, read live (2026-12-04).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009). Here it is the Neutral Button's (`important-focus`).
  - The row is the control. A Checkbox or Toggle in it is its chosen mark, never pressed on its own (2026-12-10).
  - Figma's Button on a row, and its button row under the list, are docs pictures only. The Dropdown menu (no. 42) gets both (2026-12-10).
  - Nothing beyond Figma and UI SDK unless the component can't work without it, each listed under Added beyond Figma (lesson T-008).
  - The page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefixes `ddi-` (`.ddi-page`) and `ils-` (`.ils-page`). Both are free in src; page-css.test.ts guards them.
- **Breaks:** container queries only, in rem (`@container (max-width: 45rem)` for Parts and the Usage terms). The components use `(hover: hover)`, `(pointer: coarse)`, `(prefers-reduced-motion: reduce)` and `(forced-colors: active)`. No px media queries.

### Where the files go

| Mock | Build |
|---|---|
| components/DropdownItemDraft.tsx | src/components/ui/DropdownItems.tsx (imports `./dropdown-items.css`) |
| components/dropdown-item-draft.css | src/components/ui/dropdown-items.css |
| components/InlineSelectDraft.tsx | src/components/ui/InlineSelect.tsx (imports `./inline-select.css`) |
| components/inline-select-draft.css | src/components/ui/inline-select.css |
| components/dropdown-icons.tsx | src/components/ui/dropdown-icons.tsx (lower case, so docs-coverage doesn't count it as a component) |
| dropdown-items-page/ (5 files) | src/screens/design-system/dropdown-items/ |
| inline-select-page/ (3 files) | src/screens/design-system/inline-select/ |

- DropdownItems.tsx exports: `DropdownItem`, `DropdownContent`, `DropdownSearch`, `DropdownEmpty`, `DropdownFooter`, `ArrowRightIcon`; for docs `DropdownItemPicture`, `DropdownSearchPicture`; types `DropdownItemProps`, `DropdownItemSize`, `DropdownItemType`, `DropdownItemMark`, `DropdownItemPictureState`.
- InlineSelect.tsx exports: `InlineSelect`; for docs `InlineSelectPicture`; types `InlineSelectProps`, `InlineSelectType`, `InlineSelectPictureState`.
- No `Draft` name is left in the component files. Rewrite the "DRAFT (T-019)" comments as the other components' are.
- Fix the imports, as the other pages do: '../docs-parts.tsx', '../route.ts', '../field-docs/ContrastFlags.tsx', '../docs-pages.ts' (outlines), '../../../components/ui/<Component>.tsx'.
- samples.tsx: '../tag/sample-pictures.tsx' (ApexLogo, MondayLogo, UnitedStatesFlag), '../text-input/sample-pictures.tsx' (Mastercard), and the photos' glob `'../avatar/samples/*-photo.webp'`, **with the same path in the key `photo()` builds** (a mismatch shows initials instead of photos and no error).
- InlineSelectPage.tsx takes its samples from '../dropdown-items/samples.tsx' and '../dropdown-items/sample-pictures.tsx'.

### Registry and shell

- docs-pages.ts, Components: both entries go right after `switch` and before `content-divider` (component list nos. 31 and 35, between 27 and 37). Copy them from the mock's main.tsx, with the summary in line 2 of the differences above.
  - `dropdown-items`, "Dropdown Items", `DROPDOWN_ITEMS_OUTLINE`
  - `inline-select`, "Inline Select", summary "A select with no box that sits in a line of text, like a currency or a language.", `INLINE_SELECT_OUTLINE`
- DocsShell's CONTENT: add `'dropdown-items': DropdownItemsPage` and `'inline-select': InlineSelectPage`, with their imports. **Edit the real DocsShell.tsx; don't copy DocsShellDraft.tsx over it:** the draft is older and has no Content Divider page.
- **Cleanup:** when it lands, src/screens/design-preview/T-019/ goes, whole. Nothing else imports it. Delete only that folder, never design-preview/ itself (lesson T-008).

### Tests to add

- **Move the mock's five tests** (T-019.test.tsx) beside the built pages: Back closes a Dropdown Items list; Back closes an Inline Select; a row is one option with nothing pressable in it; no picture takes focus; no live list has a button row.
- **Page, in App.test.tsx:** neither page fits `PICTURE_PAGES` (one component per snippet). `inline-select` fits `FIELD_PAGES`, since both its imports are from `@/components/ui`: `{ slug: 'inline-select', title: 'Inline Select', name: 'InlineSelect', component: InlineSelect, live: '.al-inline-select[role="combobox"]', control: { switch: 'Disabled' }, before: ['defaultValue="USD">'], after: ['defaultValue="USD" disabled>'] }`. `dropdown-items` also imports from `@ui-sdk/react/select`, which that test refuses, so it gets its own, as Checkbox Label's: every `@/components/ui` import resolves; Caption under the list adds `DropdownFooter` to the import and the code; Mark › Checkbox adds `multiple` and `mark="checkbox"`; Arrow imports `ArrowRightIcon`; Search row declares `query`.
- **DropdownItems** (new DropdownItems.test.tsx):
  - Each row is `role="option"`, named by its text; its picture, mark and check are `aria-hidden`.
  - Choosing a row sets `aria-selected` and shows its check; with `multiple` the list stays open and a second press removes the row.
  - A disabled row is skipped by the arrows and can't be chosen.
  - Search filters the rows; no match shows "No results"; Clear empties it and focus is back in the field.
  - A Small row with a `description` doesn't show it.
  - The pictures render no option, button or input.
- **InlineSelect** (new InlineSelect.test.tsx):
  - `role="combobox"`, named by its `aria-label`; its value is the row's `label` ("FRA") while its row is named "French".
  - Country shows the chosen row's flag while closed, and after another is chosen. Wait a tick after the render before looking for it (see the component's notes).
  - Typing a letter while closed picks the row by its name. Disabled doesn't open.
  - With `name` in a form it submits the value, and a reset returns to `defaultValue`.

## Dropdown Items · mock: components/DropdownItemDraft.tsx, dropdown-item-draft.css

Figma: "Dropdown Items [1.1]" 379:6629 (6 types × 5 states × 2 sizes) and "Dropdown Misc Items [1.1]" 414:8031 (Search in 4 states, Button, Caption). Reads: tasks/T-019/figma/379-6629.md, 414-8031.md. Component list no. 31.

Components, on UI SDK's Select (`@ui-sdk/react/select`), unchanged:

| Component | UI SDK part | Own props |
|---|---|---|
| `DropdownItem<T>` | `SelectItem` (its state function draws the marks) | `value`, `children` (string), `size` small · large, `type` basic · country · avatar · provider · brand · company, `media`, `avatar` `{ name, src? }`, `sublabel`, `description` (Large only), `badge`, `shortcut`, `mark` checkbox · switch, `check`, `trailingIcon`, `disabled`, `label`, `className` |
| `DropdownContent` | `SelectContent` | all of SelectContent's; `sideOffset` 10, `align` "start" |
| `DropdownSearch` | `SelectInput` | SelectInput's (no `className`), `query`, `onClear`, `placeholder` "Search...", `clearLabel` "Clear search" |
| `DropdownEmpty` | `SelectEmpty` | SelectEmpty's; `children` "No results". Goes before the `SelectList` |
| `DropdownFooter` | a `div` outside the list | a div's. The caption only |

Defaults are Figma's: Small, Basic, no extra parts. `check` wins over `trailingIcon` when both are given. A row without `media` (or an avatar row without `avatar`) starts with its text.

Use: UI SDK's `Select` › a trigger › `DropdownContent` › [`DropdownSearch`, `DropdownEmpty`] › `SelectList` of `DropdownItem`s › [`DropdownFooter`]. Give the Select its rows as `items` (`{ value, label, disabled }`) too, so the trigger has a name before the list opens and the agent bridge reads each row by its name.

### Row layout

`display: flex; flex-wrap: wrap; align-items: center; box-sizing: border-box`, text `font-family-inter`, 14/20, 400, `letter-spacing-minus-0-6` (Paragraph/Small).

| | Small | Large |
|---|---|---|
| Height (min) | 2.25rem (36) | 3.5rem (56) |
| Padding | spacing-8 | spacing-8 |
| Gap, column / row | spacing-8 / spacing-4 | spacing-12 / spacing-4 |
| Radius | radius-8 | radius-10 |
| Label weight | 400 | 500 |
| On a touch screen | 2.75rem (44) min, UI SDK's | its own 56 |

Keep the touch rule on `.al-dropdown-item[data-slot='select-item']` and after the base rule. The Large rule has the same weight and comes later, so Large stays 56.

Parts, start to end, in Figma's order:

1. **Checkbox mark** (`mark="checkbox"`): `CheckboxPicture` Medium (20), `aria-hidden`.
2. **Media**, in UI SDK's `SelectItemIcon` (out of the row's name, and copied into a trigger's `SelectValueIcon`). Avatar: the `Avatar`, 20 or 40, in an `aria-hidden` span, not a `SelectItemIcon`.

   | Type | Small | Large |
   |---|---|---|
   | basic | 1.25rem icon, icon/sub-600 | the same, in the circle |
   | country | 1.25rem flag | 1.25rem in the circle |
   | provider | 1.625 × 1.25rem card | 2 × 1.5rem in the circle |
   | brand, company | 1.25rem logo | 1.5rem in the circle |
   | avatar | Avatar 20 | Avatar 40, no circle |

   The circle: 2.5rem, radius-full, bg/white-0, 1 px inside stroke/soft-200 + regular-shadow-x-small (no shadow when disabled).
3. **Text**, `flex: 1 1 8ch`, column, gap spacing-4. Title line: label + sublabel (12/16, text/soft-400), wrapping, gap 0 / spacing-4. Large adds the description (12/16, text/sub-600). All `overflow-wrap: anywhere`.
4. **End parts**, together in `.al-dropdown-item-ends` (flex, wraps, end-aligned, `margin-inline-start: auto`, the row's gap):
   - Badge: `Badge` Lighter Blue Medium; on a disabled row Gray and `disabled`.
   - Shortcut: a `kbd`, radius-4, bg/white-0, 1 px inside stroke/soft-200, padding spacing-2 / spacing-6, 12/16 500, text/sub-600. It resets border, margin and min sizes, since the docs shell styles every `kbd`.
   - Toggle mark (`mark="switch"`): `SwitchPicture`, `aria-hidden`.
   - Check (check-line) or right icon, 1.25rem, icon/sub-600, `aria-hidden`. The check is `hidden` until its row is chosen. A group holding only an unshown check is `display: none`, so it takes no room.

With less than 8 characters of room for the text, the end parts move to a second line at the row's end.

### Row states

Each sets the row's variables.

| State | Trigger | Look |
|---|---|---|
| Default | — | bg/white-0, text/strong-950, icon/sub-600 |
| Hover | UI SDK's `data-highlighted`, or `[data-preview='hover']` | bg/weak-50; marks drawn in their Hover look |
| Selected | UI SDK's selected state | As Default; its check, checkbox or toggle is on |
| Selected hover | both | bg/weak-50 and the mark on, hovered |
| Focused (added) | `.al-dropdown-content[data-modality='keyboard']` and `data-highlighted`, or `[data-preview='focus']` | bg/weak-50 + `box-shadow-components-buttons-important-focus` |
| Disabled | `data-disabled`; `cursor: not-allowed`, opacity stays 1 | bg/white-0, all text text/disabled-300, icons icon/disabled-300, flag, logo and avatar at 0.48 |

- The ring is on the keyboard's row only, so a mouse never shows it.
- `.al-dropdown-item[data-slot='select-item']:focus-visible { outline: none }`: UI SDK focuses the row itself, and the docs shell's outline must not double the ring.

### List frame, search, No results, caption

- **`DropdownContent`:** 18.75rem (300) wide, `max-inline-size: min(18.75rem, var(--available-width, 100vw))`, `max-block-size: var(--available-height)`, scrolls inside itself. Padding spacing-8, radius-16, bg/white-0, 1 px inside stroke/soft-200 + regular-shadow-medium, 10 px from its trigger. Rows spacing-4 apart.
- **`DropdownSearch`:** 2.25rem min, padding and gap spacing-8, no radius, bg/white-0. Icon search-2-line 1.25rem, field 14/20, Clear close-line 1.25rem at the end.

  | State | Fill | Icon | Text |
  |---|---|---|---|
  | Default | bg/white-0 | icon/soft-400 | placeholder text/soft-400 |
  | Hover (mouse) | bg/weak-50 | icon/sub-600 | placeholder text/sub-600 |
  | Active (holds text) | bg/white-0 | icon/sub-600 | text/strong-950, Clear icon/soft-400 |
  | Active hover | bg/weak-50 | icon/sub-600 | as Active |

  The field asks for 3 characters (`flex: 1 1 3ch`), then Clear moves to the next line. Clear is a `button` named by `clearLabel`, there only while `query` has text. Its `pointerdown` is prevented, so focus never leaves the field; a press runs `onClear` and focuses the field. Its own focus: the Neutral ring, radius-4.
- **`DropdownEmpty`:** padding spacing-8, 14/20, text/soft-400. UI SDK empties it while rows match, and `:empty` drops the padding, so it takes no room.
- **`DropdownFooter`:** padding spacing-8, 14/20, text/soft-400, `data-kind="caption"`.
- The `.al-dropdown-footer[data-kind='button']` rules draw the docs picture only. Keep them with the comment that says so; `DropdownFooter` has no `kind`.

### Behaviour (UI SDK's, proven on the mock and through window.__uiAgent)

- A press, Enter or Space chooses. Pick-one closes and gives focus back to the trigger; `multiple` stays open and each press adds or removes.
- ↓ ↑ move and wrap at the ends, Home and End jump, letters find a row, all skipping disabled rows. The list opens on the chosen row. Esc closes without choosing. Tab closes the list and moves on, so it never stops on Clear.
- Search filters while the arrows still move; Space types a space; closing empties it. No match: "No results", announced politely (`role="status"`).
- The list flips above its trigger near the bottom of the screen and never passes the screen's edge.
- Agent bridge: reads the rows by name while closed; `setValue` takes a name or a value; a disabled row is refused.

### Motion

- Row and search: `background-color 200ms ease-out` (Figma's Dissolve).
- **Under the keyboard none:** `.al-dropdown-content[data-modality='keyboard'] .al-dropdown-item { transition: none }`. The fill would trail fast arrow presses.
- A Toggle mark slides as the built Switch does (200 ms). The check appears at once. The list opens and closes as UI SDK's does; nothing is added.
- Reduced motion: row and search change at once.

### Forced colours (added)

The highlighted row gets `outline: 2px solid Highlight; outline-offset: -2px`, the list `border: 1px solid CanvasText`. The marks bring their own rules.

Tokens: bg/white-0, bg/weak-50, text/strong-950, text/sub-600, text/soft-400, text/disabled-300, icon/sub-600, icon/soft-400, icon/disabled-300, stroke/soft-200, spacing-2, -4, -6, -8, -12, radius-4, -8, -10, -16, -full, font sizes 12 and 14, line heights 16 and 20, weights 400 and 500, regular-shadow-x-small, regular-shadow-medium, components-buttons-important-focus.

Sizes not tokens: 2.25, 2.75 and 3.5rem rows, 1.25rem icons and flags, 1.625 × 1.25 and 2 × 1.5rem cards, 1.5rem logos, 2.5rem circle, 18.75rem list, 10 px offset, 8ch and 3ch, 1 px edges, 0.48.

## Inline Select · mock: components/InlineSelectDraft.tsx, inline-select-draft.css

Figma: "Inline Select [1.1]" 332:4537, 8 variants (Icon, Country × Default, Hover, Active, Disabled). Read: tasks/T-019/figma/332-4537.md. Component list no. 35. Figma draws no open list: it is the Dropdown Items in the Select page's frame (Added beyond Figma).

Component: new `InlineSelect` on UI SDK's Select, pick-one only.
- Props: `type` icon · country (default icon), `icon` (Icon type; leave out for none), `children` (the rows), `value` / `defaultValue` (`string | null`), `onValueChange(value, details)`, `aria-label` or `aria-labelledby`, `className`; every other Select prop passes through: `open`, `defaultOpen`, `onOpenChange`, `disabled`, `readOnly`, `required`, `name`, `form`, `placeholder`… Not `multiple` or `items`.
- Rows: Small `DropdownItem`s with `check`, as **direct children** (an array is fine). It reads their props to build the Select's `items`, each named by its text ("French"), and shows the chosen row's `label` ("FRA") through `SelectValue`'s function child. With any other child in between, `items` is left out and UI SDK reads the rendered rows.
- Structure: `SelectTrigger.al-inline-select[data-type]` › [`span.al-inline-select-icon` | `SelectValueIcon.al-inline-select-flag`] + `span.al-inline-select-text` › `SelectValue.al-inline-select-value` + `span.al-inline-select-chevron` (both arrows, one shown). Then `DropdownContent` › `SelectList` › the rows.
- UI SDK puts the closed list in the page, hidden, one tick after the first render (read on the mock: 0 rows at first, all of them a tick later, and still there after closing; no `keepMounted` is set). The flag is copied from its row, so it arrives with it. The value (ENG) is there from the first render, since it comes from `items`.

Layout: no box. `inline-flex`, centred, 1.25rem (20) min high, as wide as its content up to 100%, no padding or border, radius-4 (for the ring), 14/20 400, `vertical-align: middle`.
- Icon: 1.25rem icon, spacing-4, then the text. Country: 1rem flag, spacing-6, then the text.
- Text: value, spacing-2, 1.25rem chevron (arrow-down-s-line closed, arrow-up-s-line open). The value wraps (`overflow-wrap: anywhere`).

| State | Trigger | Icon type | Country type |
|---|---|---|---|
| Default | — | icon icon/soft-400, value text/sub-600, chevron icon/sub-600 | value text/strong-950, chevron icon/sub-600 |
| Hover | `@media (hover: hover)` `:hover`, or `[data-preview='hover']` | icon icon/sub-600, value text/strong-950, chevron icon/strong-950 | chevron icon/strong-950 |
| Active | `[data-open]` | as Hover, chevron up | as Hover, chevron up |
| Focused (added) | `:focus-visible`, or `[data-preview='focus']` | + important-focus ring, `outline: none` | the same |
| Disabled | `[data-disabled]`; opacity stays 1, `cursor: not-allowed` | icon and chevron icon/disabled-300, value text/disabled-300 | the same, flag at 0.48 |

- Keep the focus rule's weight (`:is(…):not([data-disabled])`), so the docs shell's outline doesn't draw a second ring (lesson T-012).
- `.al-inline-select::after { content: none }` removes UI SDK's drawn chevron.
- **Forced colours** (added): focus is `outline: 2px solid Highlight; outline-offset: 2px`.

Behaviour (UI SDK's): a press, Enter, Space or ↓ opens on the chosen row; Esc, a press outside or a choice closes it with focus back on the value; letters choose while closed ("g" → DEU); `name`, `required`, reset and a disabled fieldset work as any Select. On a touch screen it can be pressed 44 px high. Agent bridge: `setValue` "French" or "fr"; a name that isn't a row is refused; a disabled one takes nothing.

Motion: `color 200ms ease-out` on the icon, the value and the chevron (Figma's Dissolve). The chevron swaps at once. Reduced motion: none.

Tokens: icon/soft-400, icon/sub-600, icon/strong-950, icon/disabled-300, text/sub-600, text/strong-950, text/disabled-300, spacing-2, -4, -6, radius-4, font size 14, line height 20, weight 400, components-buttons-important-focus. Sizes not tokens: 1.25rem height, icon and chevron, 1rem flag, 0.48.

## Dropdown Items page · mock: dropdown-items-page/

Sample data is all in samples.tsx (`LISTS`, `FIGMA_TEXT`, `MEDIA_CODE`), pictures in sample-pictures.tsx. Text is the mock's, word for word, but for the import path (difference 1).

- **Header:** "Dropdown Items", the mock's lede, import block `import { DropdownContent, DropdownItem, DropdownSearch, DropdownEmpty, DropdownFooter } from '@/components/ui/DropdownItems'`.
- **Playground:** four pickers: Size, Type, Mark (None: pick one · Checkbox: pick several · Toggle: turn several on), Right icon (Check · Arrow · None; disabled while a Mark is picked). Then seven switches: Sublabel, Description (Large), Badge on the first row, Shortcut, Search row, Caption under the list, Last row disabled. Opens on Small, Basic, no mark, Check, all off. The trigger is UI SDK's own in `.dp-control.ddi-trigger` (the AlignUI Select is no. 32). With a Mark the Select is `multiple`. The list is keyed by type and mark, so it starts over when either changes.
- **States:** six cells, each a picture of the row's state over a live list to try it in: Default and hover · Selected · Selected with a checkbox · Selected with a toggle · Focused · Disabled. Cells at least 15rem. Then **Every state** (`#state-table`): a block per size, a card per type (14.5rem min, wrapping), each with the six states. These rows show `check`, because Figma's Selected looks like Default without a mark.
- **Parts** (`#parts`): nine rows, name and note beside the pictures: Checkbox, Sublabel, Description, Badge, Shortcut, Toggle, Right icon, Right icon check, Button. Checkbox, Toggle and check also show chosen. Button is drawn here only. Stacked under a 45rem container.
- **Search, button and caption rows** (`#extra-rows`): Search in four states, No results, the button row (picture), the caption.
- **Usage:** Sizes, Types, One or several, Search and caption; then Use / Avoid.
- **Do and don't:** one type per list / mixed types; checkboxes for several / checkboxes for one.
- **Accessibility:** seven key rows, five notes, then **Colour pairs below AA** (`#contrast`) with eleven probes. Read on the mock on 2026-12-14: light Gray Blue flags 7 of 11, dark Slate Purple 6 of 11; the ring is 1.14:1 light.
- **Built on · Added beyond Figma · API reference:** as the mock. Added beyond Figma has nine items, in this order: Focus ring on the keyboard’s row · The checkbox and toggle follow the row · Figma’s buttons are pictures here · Text that wraps, parts that move down · The list grows with text · Clear search is a button · No results · Reduced motion · Forced colours.

## Inline Select page · mock: inline-select-page/

Samples: `CURRENCIES` (USD, EUR, GBP, JPY, the full name as the sublabel) and `LANGUAGES` (ENG English, FRA French, DEU German, AUT Austrian German, each with its flag), in the Dropdown Items' samples.tsx. `.ils-line` is the sentence around it: Paragraph/Small, text/sub-600.

- **Header:** "Inline Select", the mock's lede, `import { InlineSelect } from '@/components/ui/InlineSelect'`.
- **Playground:** Type (Icon · Country), Left icon (Icon type), Disabled. Opens on Icon, icon on, USD: "Show prices in [USD]"; Country: "Language [ENG]". Each code sample imports `InlineSelect` and `DropdownItem`.
- **States:** five live cells, named "Currency, default", "Currency, hover", "Language, active", "Language, focused", "Currency, disabled", so no two controls share a name. Then **Every state** (`#state-table`): a card per type, five states, Figma's US flag and "USD".
- **Usage** (Icon, Country, Its list, Its name; Use / Avoid), **Do and don't** (four pictures), **Accessibility** (four key rows, a link to the Dropdown Items' keys, three notes), as the mock.
- **Colour pairs below AA** (`#contrast`): six probes. Read on 2026-12-14: light Gray Blue flags 2 of 6 (left icon 2.52:1, ring 1.14:1), dark Slate Purple 1 of 6 (ring 1.28:1).
- **Built on · Added beyond Figma · API reference:** as the mock, with the types in difference 5. Added beyond Figma: Focused · Its list · Hover on a mouse only · Reduced motion · Forced colours.

### Docs only, both pages
The samples and their pictures, the contrast probes and the three `…Picture` components are docs parts, never product code. Real flags and logos arrive with R-001.

## To check at build QA
Not proven at design QA: the 44 px rows and the Inline Select's 44 px touch area, since Orca's browser doesn't report a coarse pointer. Check them on a touch device or the simulator.

## DS changes
Two new components, Dropdown Items and Inline Select, with their CSS and dropdown-icons.tsx. Checkbox, Switch, Badge, Avatar, Button and Link Button don't change (one comment line each in Checkbox.tsx and Switch.tsx). No token or text-style change.
