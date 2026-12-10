# T-017 hand-off · Content Divider

Design approved 2026-12-10 by Hamna Amir ("Approve"), with one change: on a narrow screen the side lines stay and the buttons wrap. Design QA (2026-12-10, PASS WITH NOTES) found D-O1: on phones with large text the button types lost their lines and the Button Group ran past the divider. It is fixed in the mock as she chose: every line keeps 16 px, and a Button Group wraps its buttons onto more rows (see "A Button Group wraps" below).

Build from this spec. Start the component and its page from the approved mock's code (src/screens/design-preview/T-017/). Where the mock and this spec differ, follow the spec. To open the mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-017/index.html?page=content-divider. You can add `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section`. A reload on /design-system/content-divider shows the real site, so open the preview's own address again instead.

Figma: "Content Divider [1.1]" 414:4401, 9 variants (one property, Type). Read: tasks/T-017/figma/414-4401.md.

## Pictures in this folder

All of the approved mock, with D-O1's fix in it. Every picture uses Gray Blue in light and Slate Purple in dark.
- `content-divider-<section>-web-{light,dark}.jpg`: 1440 × 900.
- `content-divider-<section>-web-at-390-{light,dark}.jpg`: 390 × 844 (phone).
- The sections are the outline below: `playground` (the top of the page), `states`, `type-table` (Every type), `usage`, `do-and-dont`, `accessibility`, `contrast`, `built-on`, `added-beyond-figma`, `api-reference`. That is 10 sections × 2 widths × light and dark = 40.
- `content-divider-wrap-{icon-button-group,text-button-group}-web-at-320-text-200-{light,dark}.jpg`: 4 at 320 × 780 with 200% text, Every type's two group types. They show D-O1's fix, which the gate didn't show: the lines kept (32 px at 200% text) and each group on three rows. Taken at this hand-off.
- Reused from the gate: 22. Retaken after D-O1's fix, each diffed with its gate copy and only the changed ones replaced: 18 (Added beyond Figma, API reference and States at both widths, Playground and Built on at 1440, whose lower edge shows the next section, and Do and don't at 390). That is 44 in all.

## Rules that hold here

- **Tokens and text styles only.** No token or text style is added or changed. The plain values are Figma's own, bound to no variable: the 1 px lines, Line Spacing's 1.5 px padding, and Solid Text's 20 px side padding (written 1.25rem). Plain Figma values stay plain (2026-12-02, 2026-12-07).
- **Dark:** only the tokens differ. Every colour used has a light and a dark value.
- **Sizes in rem.** The page's breaks are `@media (width < 45em)`. No px media queries.
- **Keep Figma's colours exactly,** and flag the pairs below AA on the page, read live in the mode, neutral and theme the reader picked (2026-12-04).
- **Nothing beyond Figma and UI SDK** unless the team asked for it or the component can't work without it, and each such thing is listed under Added beyond Figma (2026-12-04, lesson T-008). Here: words that wrap, lines that keep 16 px, a Button Group that wraps (team, 2026-12-10), and UI SDK's `decorative`.
- **Built on, in plain words** (R-003 requirement 4). Each component part sets its own colours (lesson T-008), so no page rule reaches inside it.
- **Page CSS prefix `cdv-`**, unused elsewhere; page-css.test.ts guards it. Component classes `al-content-divider`, `al-content-divider-line`, `al-content-divider-text`.
- **no-sideways-scroll** (lessons, Standing rules): nothing ends past its container, the divider's own box included. This was D-O1.
- **Button and Button Group are used as built.** The divider changes nothing in their files. Its own CSS sets how a Button Group sits inside it (below).

## Where the files go

- components/ContentDividerDraft.tsx → src/components/ui/ContentDivider.tsx. Exports `ContentDivider` (was ContentDividerDraft), `ContentDividerProps`, `ContentDividerType` and `ContentDividerPicture`.
- components/content-divider-draft.css → src/components/ui/content-divider.css.
- content-divider-page/ → src/screens/design-system/content-divider/: ContentDividerPage.tsx, content-divider-outline.ts, content-divider-page.css, divider-icons.tsx (docs sample icons only: AddLineIcon, ArrowLeftSIcon, ArrowRightSIcon).
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages have them: '../docs-parts.tsx', '../field-docs/ContrastFlags.tsx', '../playground-code.ts', '../route.ts', '../docs-pages.ts' (in the outline), '../../../components/ui/ContentDivider.tsx', '../../../components/ui/Button.tsx', '../../../components/ui/ButtonGroup.tsx'.

### Registry and shell
- docs-pages.ts, under Components: add `content-divider` in component-list order (no. 37, the last shared piece before Group 7): after the last entry numbered below 37 that exists when this lands (today: checkbox-label), before component-page-template. Copy label, summary, outline and keywords from the mock's main.tsx, with `written: true`.
- DocsShell's CONTENT: add `'content-divider': ContentDividerPage` and its import. DocsShellDraft.tsx has it; every other line there is the real DocsShell as it was at design time, so add only this line (other builds land at the same time).
- **Test (App.test).** PICTURE_PAGES wants every snippet from one component, and the button types' snippets import Button or ButtonGroup too, so use FIELD_PAGES (each import from `@/components/ui/<Name>`, the page's own among them): `{ slug: 'content-divider', title: 'Content Divider', name: 'ContentDivider', component: ContentDivider, live: '.al-content-divider[role="separator"]', control: { switch: 'Decorative' }, before: ['<ContentDivider />'], after: ['<ContentDivider decorative />'] }`.
- **Cleanup:** once it lands, nothing uses src/screens/design-preview/T-017/, and that folder goes (only that folder).

## Content Divider · components/ContentDividerDraft.tsx, content-divider-draft.css

Components: a new `ContentDivider`. Line and Line Spacing are UI SDK's `Separator` (`@ui-sdk/react/separator`). Every other type is a `<div>` holding the words, or two decorative Separators with the words or the caller's Button or Button Group between them. Built Button and Button Group are used as they are.

Props (a union, so a wrong pairing doesn't type-check):
- `type`: `line | line-spacing | text-line | text | solid-text | icon-button | icon-button-group | text-button | text-button-group` (Figma Type, in Figma's order). Default `line`.
- `children`: the words (text-line, text, solid-text; Figma Edit Text), or the Button or Button Group (the four button types). Never on line and line-spacing.
- `decorative`: line and line-spacing only. UI SDK's own option: `role="none"`, so screen readers skip it. Default false.
- Any other div prop passes to the outer element, `ref` included (a Text or Solid Text that names a list takes an `id` for the list's `aria-labelledby`).

Structure and roles:
- Line, Line Spacing: `<Separator class="al-content-divider" data-type>`: `role="separator"`, `aria-orientation="horizontal"`, never focusable; with `decorative`, `role="none"`.
- Text & Line: `div.al-content-divider[data-type=text-line]` > decorative Separator `.al-content-divider-line`, `span.al-content-divider-text`, decorative Separator. The words are read; the lines are not.
- Text, Solid Text: `div.al-content-divider[data-type]` > `span.al-content-divider-text`. Read as their words.
- Button types: `div.al-content-divider[data-type]` > decorative line, the children, decorative line.
- `ContentDividerPicture`: the same markup as spans with no roles, for docs pictures only (the contrast probes). Not for product screens; it stays off the agent bridge.

Layout (every type fills its parent: `inline-size: 100%`, `box-sizing: border-box`, margin 0, and `min-inline-size: min-content`, so it is never narrower than its lines, gaps and middle at their smallest and nothing ends past its own box; past that it is its parent that overflows):

| Type | Height at 100% | Layout |
|---|---|---|
| Line | 1 | block, `block-size: 0`, `border-block-start: 1px solid stroke/soft-200`, background none |
| Line Spacing | 4 | block, `padding-block: 1.5px`; `::before` block with the 1 px top border |
| Text & Line | 12 | row, `gap: spacing-10`, `align-items: center`: line, words, line |
| Text | 24 | block, `padding: spacing-4 spacing-8`, words at the start |
| Solid Text | 28 | block, `padding: spacing-6 1.25rem`, `background: bg/weak-50`, words at the start |
| Icon Button, Text Button | 32 | row, `gap: spacing-10`, centred: line, the Button (`flex: none`), line |
| Icon Button Group, Text Button Group | 32 (one row) | row, `gap: spacing-10`, centred: line, the Button Group, line |

- **Lines** (`.al-content-divider-line`): `display: block; flex: 1 1 0; align-self: center; block-size: 0; border: 0; border-block-start: 1px solid stroke/soft-200; background: none; min-inline-size: spacing-16`. Both share what is left, so the middle sits in the centre. A line is a border, not a background, so Windows contrast themes still draw it. UI SDK's web.css draws a Separator as a 1 px background at 100% width; the component's CSS is unlayered and sets border, background, size and alignment itself.
- **16 px each, always** (spacing-16, so it grows with the text: 32 px at 200%; Added beyond Figma, team 2026-12-10): the middle gives way before a line does.
- **Words** (`.al-content-divider-text`): colour text/soft-400, Inter with `'opsz' var(--font-opsz-inter)`, weight 500, `text-transform: uppercase`, `overflow-wrap: anywhere`, margin 0.
  - Text & Line: Subheading/2X Small (font-size-11, line-height-12, letter-spacing-2), `text-align: center`, `flex: 0 1 auto; min-inline-size: 0`: it wraps and stays centred.
  - Text, Solid Text: Subheading/X Small (font-size-12, line-height-16, letter-spacing-4), `display: block; text-align: start`.
- The root sets `--_line: var(--stroke-soft-200)`, font family and opsz.
- The middle of a button type (`> :not(.al-content-divider-line, .al-content-divider-text)`): `flex: none`. A Button keeps its width, as anywhere (its label stays on one line, team 2026-12-04).

### A Button Group wraps (D-O1 · Added beyond Figma, team 2026-12-10)

When the row has no room for the group on one line (a phone, large text), its buttons wrap onto more rows. The lines keep 16 px and nothing ends past the divider's box.
- `.al-content-divider > .al-button-group { flex: 0 1 auto; flex-wrap: wrap }`: the group shrinks to what the lines and gaps leave, never below its widest button (its min-content).
- `.al-content-divider > .al-button-group > .al-button-group-item { flex: 1 0 auto }`: the buttons on each row grow to fill the group, so it stays one box with no gaps. On one row there is no free space, so nothing grows and the group looks exactly as built.
- The component marks where each button landed (`useWrappedGroup` in the draft): on the group `data-wrapped` when its buttons sit on more than one row; on each button `data-wrap-top` / `data-wrap-bottom` (on the first or last row) and `data-wrap-start` / `data-wrap-end` (first or last on its row). It reads the buttons' `offsetTop` in a layout effect and again from a ResizeObserver on the divider and on the group (a narrower window, larger text). Only attributes change, never the layout, so it cannot loop. Only for the two group types.
- With `data-wrapped`, the CSS (at `.al-content-divider > .al-button-group[data-wrapped] > .al-button-group-item`, which beats the Button Group's own end-item corners):
  - every button `border-radius: 0`; then the box's four corners from the marks: top+start → `border-start-start-radius`, top+end → `border-start-end-radius`, bottom+start → `border-end-start-radius`, bottom+end → `border-end-end-radius`, each `var(--_radius)` (the group's radius-8, radius-6 at 2X-Small).
  - a button below the first row, not disabled: `--_divider: inset 1px 0 0 stroke/soft-200, inset 0 1px 0 stroke/soft-200` (the leading line plus a top line, the 1 px between rows); in right-to-left `inset -1px 0 0` for the leading line. A disabled button draws neither, as in the Button Group.
- The lines stay vertically centred against the whole group (`align-items: center`), so on two rows they meet the line between the rows.
- Measured in the mock (Every type, Figma's samples): at 1440 and 390 with 100% text each group is on one row, as at the gate (Icon Button Group 96 × 32, Text Button Group 214 × 32). Text Button Group: two rows (2 + 1) at 390 @125–150% and 320 @125%, three rows at 320 @150% and both widths @200%. Icon Button Group: two rows at 390 @200%, three at 320 @200%. Lines never under 16 px (scaled with the text), and no child ends past its divider at 320, 390, 721, 1025 and 1440 × 100–200% × light and dark. The corners and the top line were read back from each button's computed style.
- One stage scrolls, and only there: at 320 @200% Every type's Text Button Group needs 247 px (two 32 px lines, two 20 px gaps, one 143 px "Button") and the stage gives 222. The divider stays whole and its stage scrolls 40 px inside itself; the page doesn't (scrollWidth = clientWidth). In a product screen at 320 the same divider has the page's width and fits.

States: none of its own. It never takes focus, has no hover or pressed look, and nothing moves. The Button and Button Group inside keep all theirs (hover, focus ring, disabled, pending).

Motion and behaviour: none. Tab passes a divider and stops only on a button inside one. UI SDK's agent bridge never lists a separator; it lists the buttons inside one, which an agent reads and presses as anywhere.

Copy: words are written as said ("Or", "Saved recipients"); the style shows them in capitals and a screen reader reads what was written.

## Content Divider page · content-divider-page/ (prefix cdv-)

Template: the Key Icon page. Outline (content-divider-outline.ts, copy as is): Playground · States, with Every type (#type-table) · Usage · Do and don't · Accessibility, with Colour pairs below AA (#contrast) · Built on · Added beyond Figma · API reference.

- **Header:** title "Content Divider", the lede as in the mock, and the import `import { ContentDivider } from '@/components/ui/ContentDivider'`.
- **Playground:**
  - Controls: Type (the nine, labelled with Figma's names: Line, Line Spacing, Text & Line Divider, Text Divider, Solid Text Divider, Icon Button, Icon Button Group, Text Button, Text Button Group); Text (Text & Line, Text, Solid Text and Text Button only; its placeholder is Figma's word: Or, Or, Amount & account, Add); the switch Decorative (Line and Line Spacing only).
  - It opens on Figma's default: Line, announced as a separator. Changing Type clears Text.
  - The live sample sits in `.cdv-frame` (`inline-size: 100%; max-inline-size: 30rem`, Figma's 480).
  - The button types' middles are as Figma draws them: Button Neutral Stroke X-Small (icon `AddLineIcon` named "Add", or the label); Button Group X-Small, named "Steps" (Previous, Add, Next icons) or "Actions" ("Button" × 3).
  - The code follows `codeOf()`: only the props that differ from the defaults, the words through `jsxText`, the Button or Button Group imports when used, and a comment that the icons stand for your own icon components.
- **States:** a StateGrid of four live samples: Line, Decorative line, Words between lines ("Or"), Button hover and focus (the Icon Button "Add"; it was a Text Button at the gate, which ran 2 px out of its narrow cell at 1440 @125%).
- **Every type (#type-table):** each of the nine with its Figma name and code (`<ContentDivider />` or `type="…"`), then a stage (`.dp-stage[data-size=small]`) holding the live divider in `.cdv-frame` with Figma's words.
- **Usage:** a term list of the nine (name, `type="…"`, the note in the mock's TYPES), then Use and Avoid as in the mock.
- **Do and don't** (two to a row, one under 45em): Do "Or" between Google and Email sign-in; Don't stacked dividers; Do the recipient list (Text Divider names it via `id` + `aria-labelledby`, Line Spacing between rows, decorative); Don't a Solid Text band per row.
- **Accessibility:** the seven notes as in the mock. **Colour pairs below AA (#contrast):** `ContrastFlags` with three probes (`ContentDividerPicture` with `data-check="text"`, `data-what`, `data-token="text/soft-400"`, `data-on` bg/white-0 or bg/weak-50): Text & Line, Text, Solid Text words, 4.5:1 target. Lines are left out, as the page says.
- **Built on:** Separator for the lines; words as plain text; the Button and Button Group linked to their pages; "AlignUI adds the look", linking to Added beyond Figma.
- **Added beyond Figma** (three items, each a sample beside what it adds and how to see it):
  1. Long words wrap (Text & Line in `.cdv-narrow`, 12rem): the words wrap and stay centred, the lines keep 16 px.
  2. **A Button Group wraps** (new, D-O1): Figma's Icon Button Group (Previous, Add, Next, named "Steps") in `.cdv-wrap` (`max-inline-size: 8rem`), so two buttons share a row and the third wraps at 1440 and 390; three rows at 320 @200%. The words as in the mock.
  3. A decorative line (`decorative`, UI SDK's own option).
- **API reference:** type, children, decorative, with the mock's wording.
- **Docs-only CSS** (content-divider-page.css): `.cdv-frame` (`inline-size: 100%; max-inline-size: 30rem; min-inline-size: min-content`); `.cdv-page .dp-stage { justify-content: safe center; overflow-x: auto }` (a stage scrolls inside itself, never the page); under 45em stages take `padding: calc(var(--s) * 4)`, Every type's and Added beyond Figma's stages `padding-inline: calc(var(--s) * 2)`, the sign-in sample cards (`.cdv-ways`) `padding: calc(var(--s) * 2)` so the Text & Line divider keeps its lines inside the card at 320 @200%, and stacked tables `align-items: start`.

DS changes: one new component, ContentDivider. No token changes. Button and Button Group unchanged.
