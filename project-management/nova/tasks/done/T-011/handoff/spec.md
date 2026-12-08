# T-011 hand-off · Avatar and Tag

Design approved in advance 2026-12-07 by Hamna Amir ("t-011 apporved"). Design QA (2026-12-08, PASS WITH NOTES) left D-O1, D-O2, D-O3 and D-Y1, D-Y2, D-Y3. All six were fixed in the mock and checked by Nova before this hand-off. Each is listed where it applies.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-011/), but where the mock and this spec differ, follow the spec. Mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-011/index.html?page=<avatar|tag>, plus `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section`. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (104), all of the approved mock, taken at the rework and unchanged since:
- `<component>-<section>-web-{light,dark}.jpg` at 1440: Avatar 24, Tag 28.
- `<component>-<section>-at-390-web-{light,dark}.jpg` at 390 × 780 (phone): Avatar 24, Tag 28.
- Light and dark are both Gray Blue. Sections: Avatar top, playground, states, fill-table, status-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. Tag the same, without fill-table and status-table, plus hover-colours, removing, variant-table (Stroke) and variant-table-gray.

## Applies to both

- **Tokens and text styles only.** No token is added or changed. The only plain values are the ones listed per component; Figma has them bound to no variable, and the team kept them (below).
- **web.css resets:** UI SDK's default box (32 px), border, padding, radius, muted colours, overflow, hover and the 50% disabled fade are reset by unlayered rules in each component's CSS, as in the drafts. Keep both CSS files unlayered.
- **Sizes in rem**, as the Button's (80 px = 5rem).
- **Dark:** nothing differs but the tokens. The Avatar's colour primitives (gray/200, yellow/200 …) and static/static-white are the same value in both modes, as in Figma.
- **Team rules that hold here (questions.md, Answered, and Nova's decisions in the task Log):**
  - Keep Figma's colours exactly and flag the pairs below AA on the page, read live (2026-12-04, "Keep Figma exact").
  - Add a behaviour beyond Figma only when the team asked for it or the component can't work without it, and list it under "Added beyond Figma" (2026-12-04, narrowed by lesson T-008).
  - Long text: one line, the component grows with it, no ellipsis (2026-12-04).
  - Each page has a Playground with one code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - The page CSS prefix must be unique: Avatar `avp-`, Tag `tgp-`. Both are free today (in use: bp, cbp, cp, dp, fbp, fp, gp, lp, sp, tp), and page-css.test.ts guards it.
- **Page template:** header + import · Playground · States (live samples, then the full variant tables) · Usage · Do and don't · Accessibility (screen reader, keys, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. The outlines are avatar-outline.ts and tag-outline.ts.
- **Docs pictures are spans** with the component's classes (`AvatarPicture`, `TagPicture`). Never use inert live components for pictures: they join the agent bridge (lesson T-008). Each table cell wraps its picture in a span with `role="img"` and an `aria-label`, as the mock does.

### Where the files go
- components/AvatarDraft.tsx → src/components/ui/Avatar.tsx. Exports `Avatar` (was AvatarDraft), `AvatarPicture`, `AvatarProps` (was AvatarDraftProps), `AvatarSize`, `AvatarColor`, `AvatarTopStatus`, `AvatarBottomStatus`.
- components/avatar-draft.css → src/components/ui/avatar.css.
- components/avatar-status.tsx, avatar-initials.ts and avatar-status-names.ts → src/components/ui/, same names. They are lowercase, so docs-coverage doesn't take them for components.
- components/TagDraft.tsx → src/components/ui/Tag.tsx. Exports `Tag` (was TagDraft), `TagPicture`, `TagProps` (was TagDraftProps), `TagVariant`, `TagAvatar`, `TagRemoveDetails`. It imports `Avatar` and `AvatarPicture` from './Avatar.tsx'.
- components/tag-draft.css → src/components/ui/tag.css.
- avatar-page/ → src/screens/design-system/avatar/: AvatarPage.tsx, avatar-outline.ts, avatar-page.css, sample-logo.tsx and samples/ (48 WebP files, 440 KB: the 12 personas × photo, cutout, memoji and illustration, exported from Figma).
- tag-page/ → src/screens/design-system/tag/: TagPage.tsx, tag-outline.ts, tag-page.css and sample-pictures.tsx. Its James Brown photo comes from the Avatar page's samples: point the glob at '../avatar/samples/james-brown-photo.webp'.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do ('../docs-parts.tsx', '../button/contrast.ts', '../../../components/ui/Avatar.tsx').
- The persona pictures, the Synergy logo, the pushpin, the United States flag and the Monday.com and Apex logos are docs sample content. They never go into src/components/ui.

### Registry and shell
- docs-pages.ts, Components: add `avatar` after `button-group`, then `tag` after it. That is the component list's order (nos. 7 and 8, before group 2's text inputs). If a text-input page has landed first, Avatar and Tag still go right after Button Group, before it. Copy the label, summary, outline and keywords from the mock's main.tsx.
- DocsShell's CONTENT: add `avatar: AvatarPage` and `tag: TagPage` with their imports (DocsShellDraft.tsx has them).
- **Cleanup:** when both land, src/screens/design-preview/T-011/ is no longer used and goes, whole. Nothing else imports it: T-012's and T-013's mocks don't.

## Avatar · mock: components/AvatarDraft.tsx, avatar-draft.css, avatar-status.tsx, avatar-initials.ts, avatar-status-names.ts, avatar-page/

Figma: "Avatar [1.1]" 245:18786 (648 variants), "Top Status [1.1]" 245:18697, "Bottom Status [1.1]" 245:18721. Read: tasks/T-011/figma/245-18786.md.

Components: new `Avatar` on UI SDK's Avatar (`@ui-sdk/react/avatar`: `Avatar` root, `AvatarImage`, `AvatarFallback`), unchanged. Every UI SDK Avatar prop passes through (`onLoadingStatusChange`, `render`, …).
- `name`: the person's name. It names the Avatar, and the initials come from it. Leave it out only for someone with no name: the person icon shows.
- `src`: the picture (a photo, or a cut-out, memoji or illustration over the colour).
- `size`: `80 | 72 | 64 | 56 | 48 | 40 | 32 | 24 | 20` (Figma Size). Default 80.
- `color`: `gray | yellow | blue | sky | purple | red`. Default gray.
- `initials`: letters to show in place of the name's.
- `topStatus`: `verified | pin | favorite | add | remove | notification`.
- `bottomStatus`: `online | offline | busy | away | company`.
- `company`: `{ name: string; logo: ReactNode }`, for `bottomStatus="company"` (Figma Pick Company).
- `fallbackDelay`: UI SDK's fallback `delay`, in ms.
- Also `AvatarPicture` (`showing`: image | fallback; `preview`: focus), for docs only.

Structure:
- The root is UI SDK's Avatar (a span, or the element given by `render`) with `al-avatar`, `data-size` and `data-color`. It is the circle (radius-full), always painted in its colour. Figma's Image fill has no colour, but a photo covers it once loaded, and while it loads the initials show on the colour.
- Inside: `AvatarImage` (`al-avatar-image`, `alt=""`) when there is a `src`; `AvatarFallback` (`al-avatar-fallback`, `aria-hidden`) holding the initials or the person icon; then the status badges.
- The root has `overflow: visible`, so a badge can stand past its edge. The picture and the fallback clip themselves to radius-full; the image uses `object-fit: cover`.

Naming (D-O2, fixed):
- The root carries the name, so it reads the same with the picture, while it loads and after it fails. When it is not rendered as something else and has a label, it gets `role="img"` and `aria-label` = the name, then each status in words, comma-separated: "Natalia Nowak, Verified, Away".
- The status words are Figma's names: Verified, Pin, Favorite, Add, Remove, Notification, Online, Offline, Busy, Away. Company says the company's own name.
- The `<img>` has `alt=""`, and the fallback and the badges are `aria-hidden`. There is no visually hidden copy of the name, so it is said once.
- With no name and no status it has no role and no label: a picture with nothing to say (an empty seat).
- Rendered as a button (`render={<button type="button" aria-label="…" />}`): no role or label from the Avatar. The button's own `aria-label` names it, as UI SDK's avatar.md says.
- Proven in the mock's bridge snapshot: named Avatars with a picture, without one, through a load and after a failure all read the name.

Initials (avatar-initials.ts):
- The first letter of the name's first and last words, uppercased: "James Brown" → "JB". `initials` overrides them.
- Two letters from 40 up, one from 32 down ("J"), as Figma draws them.

Sizes (Figma Size). Each size gives the box, the badge size, how far a badge stands out past the trailing edge, and the initials' text style:

| Size | Box | Badge | Out | Initials |
|---|---|---|---|---|
| 80 | 5rem | 2rem | 0.5rem | Title/H5 Title |
| 72 | 4.5rem | 2rem | 0.5rem | Title/H5 Title |
| 64 | 4rem | 1.75rem | 0.5rem | Title/H5 Title |
| 56 | 3.5rem | 1.5rem | 0.375rem | Label/Large |
| 48 | 3rem | 1.25rem | 0.375rem | Label/Large |
| 40 | 2.5rem | 1.125rem | 0.375rem | Label/Medium |
| 32 | 2rem | 1rem | 0.375rem | Label/Small |
| 24 | 1.5rem | 0.75rem | 0.25rem | Label/X Small |
| 20 | 1.25rem | 0.625rem | 0.25rem | Label/X Small |

- The text styles by their tokens:
  - Title/H5 Title: Inter Display, font-size-24, line-height-32, weight 500, letter-spacing-0.
  - Label/Large: Inter, 18/24, letter-spacing-minus-1-5.
  - Label/Medium: Inter, 16/24, letter-spacing-minus-1-1.
  - Label/Small: Inter, 14/20, letter-spacing-minus-0-6.
  - Label/X Small: Inter, 12/16, letter-spacing-0.
  - All are weight 500. The Inter ones take `'opsz' var(--font-opsz-inter)`.
- The initials are set at two classes (`.al-avatar .al-avatar-initials`), so no page rule on a span repaints them (lesson T-008). They stay on one line (nowrap).

Colours:

| color | Behind (`--_bg`) | Initials (`--_fg`) |
|---|---|---|
| gray | neutral/gray/200 | static/static-black |
| yellow | yellow/200 | yellow/950 |
| blue | blue/200 | blue/950 |
| sky | sky/200 | sky/950 |
| purple | purple/200 | purple/950 |
| red | red/200 | red/950 |

Measured equal to Figma's hex: #EBEBEB/#171717, #FFECC0/#624C18, #C0D5FF/#122368, #C0EAFF/#124B68, #CAC0FF/#351A75, #FFC0C5/#681219.

Person icon (Figma's Icon fill, no name): an 80 × 80 viewBox SVG filling the circle, clipped by the fallback.
- Body: an ellipse, cx 40, cy 78, rx 32, ry 24, at fill-opacity 0.72.
- Head: a circle, cx 40, cy 32, r 16, at opacity 0.9.
- Both are filled static/static-white.
- 0.72 and 0.9 are Figma's fill and layer opacities, plain values (no opacity tokens).

Statuses (avatar-status.tsx; copy it as it is):
- Each badge is a 32 × 32 viewBox SVG that scales with the Avatar (Figma's constraints: Scale). Every fill is a token: the white edge bg/white-0, the mark icon/white-0, and the colour a state/* base.
- Placement: absolute, `inset-inline-end` = minus the size's Out (it mirrors in RTL). Top statuses sit at the top, bottom statuses at the bottom.
- The dots: Online state/success/base, Offline state/faded/base, Busy state/error/base, Away state/away/base. Each is a 20 px edge at 6,6 round a 12 px dot at 10,10.
- Notification: state/error/base, a 16 px edge at 8,8 round a 12 px dot.
- The discs, each a 28 px edge at 2,2 round a 24 px colour at 4,4 with its mark: Pin state/feature/base, Favorite state/success/base, Add state/faded/base, Remove state/error/base.
- Verified: state/verified/base, Figma's badge shape in its white edge, with a check. Figma's export sat 2 px right in a 36 px box, so it is moved back into 32. So are the disc marks.
- Company: a 28 px white edge, then the company's `logo` at 24 px at 4,4 (inset 12.5%), round and clipped.
- Shadow on every badge: `filter: drop-shadow(0 2px 4px rgb(27 28 29 / 0.04))`. This is Figma's effect, a style from outside the file with no token. It is written once, as a plain value (Nova, Q1, 2026-12-07, as social/* on 2026-12-02).
- Add and Remove are pictures only, not buttons (Nova, Q3: as Figma draws them).
- Measured: 99/99 badges at Figma's size and position in all 9 sizes.

States:
- **Picture:** loaded; UI SDK hides the `<img>` until it loads, then it covers the colour.
- **No picture:** the initials on the colour, or the person icon with no name.
- **Loading:** the fallback (initials or icon) on the colour, as UI SDK's Avatar does. `fallbackDelay` holds the fallback back; a cached picture doesn't flash it.
- **Picture fails:** the fallback stays.
- **As a button** (`render`; Nova Q2, listed under Added beyond Figma):
  - `cursor: pointer`.
  - On `:focus-visible`, `outline: none` and `box-shadow: var(--box-shadow-components-buttons-important-focus)`, the Button's neutral focus ring.
  - No hover look: Figma draws none.
- **Forced colours, as a button with focus:** an outline in CanvasText, 2 px, offset 2 px. Write the 2 px as `var(--spacing-2)`, as the other components' forced-colours outlines do: the mock has a plain 2px, which is the same value.
- Nothing moves.

Tokens: radius-full; neutral/gray/200, yellow|blue|sky|purple|red/200 and /950, static/static-black, static/static-white; bg/white-0, icon/white-0, state/verified|feature|success|faded|error|away/base; components/buttons/important-focus; font-family-inter-display, font-family-inter, font-size-24/18/16/14/12, line-height-32/24/20/16, font-weight-500, letter-spacing-0/minus-1-5/minus-1-1/minus-0-6, font-opsz-inter.

Plain values, on purpose: the status shadow (above), and the icon's 0.72 and 0.9.

### Avatar page (avatar-page/, prefix avp-)
- **Header:** title "Avatar", the lede as in the mock, and the import `import { Avatar } from '@/components/ui/Avatar'`.
- **Playground:**
  - Controls: Person (Figma's 12 personas; picking one sets Colour), Fill (Image, Solid background, Memoji, Illustration, Initials, Icon), Size (9, "80 px" …), Colour (6), Top status (None + 6), Bottom status (None + 5), and the switch "Picture fails to load".
  - It opens on Figma's defaults: James Brown, Image, 80, Gray, no status.
  - The code follows `codeOf()`. It writes `size` and `color` only when they aren't the defaults; it leaves `name` out for Icon; with a picture it writes `src={photoUrl|cutoutUrl|memojiUrl|illustrationUrl}`, or `missingPicture` when the picture fails. Company adds `company={{ name: "Synergy", logo: <SynergyLogo /> }}`. A comment line explains the Icon fill and the failing picture.
- **D-Y1 (fixed):** the Fill names are the component list's: "Image" and "Solid background" (were Photo and Photo on colour). Usage still shows Figma's names beside each.
- **States:** a StateGrid of five live samples, in sky, Emma Wright:
  - Picture: photo and cut-out at 40.
  - No picture: initials and, with no name, the icon, at 40.
  - Loading: a picture of the fallback at 56, with how to see it live (slow the network).
  - Picture fails: at 56, with a src that doesn't exist.
  - Focus: a button Avatar at 56 named "Emma Wright’s profile".
- **D-Y2 (fixed):** the States stages in a row share one height (`.avp-page #states .dp-states li { display: grid; grid-row: span 3; grid-template-rows: subgrid }`), so the captions start level.
- **"Every fill in every size" (#fill-table):**
  - A Person select (the shared PlaygroundSelect; it closes on browser Back).
  - Then a table: the six fills down, the nine sizes across, for all 648 variants.
  - Each cell is an `AvatarPicture` in `.avp-picture`, padded so a status past the edge and its shadow stay in view.
- **"Every status in every size" (#status-table):** 6 top + 5 bottom statuses down, each with "Top" or "Bottom" under its name, the nine sizes across, on James Brown's photo. Company uses Synergy.
- **D-O1 (fixed):** both tables sit in `.avp-matrix` (`container-type: inline-size`, `overflow-x: auto`).
  - Under `@container (width < 48.75rem)` each row stacks into labelled cells that wrap. The header row is hidden, and each cell shows its size from `data-label`.
  - The fill table is 48.0–48.5rem wide at every text size from 100 to 200%, so the break sits just above it. Write it in rem, never em: a container query's em is the docs' 13 px text (lesson T-008).
  - Measured: 0 overflow at 1440, 1281, 1025, 721, 390, 360 and 320 × 100/125/150/200%.
- **Usage:**
  - A term list: each fill with its note and "Figma: Image / Solid BG / Memoji / Illustration / Text / Icon", then Colour, Size and Status.
  - Use: showing who someone is; whether they are around; a guest or an empty seat.
  - Avoid: a company on its own (use its logo); an action (put a Button beside it, or make the Avatar a button); many people (Avatar Group, which comes later).
- **Do and don't:**
  - Do: name each person (three with initials). Don't: three nameless icons.
  - Do: say the status in words beside it (Wei Chen, Online). Don't: two statuses at 24.
- **Accessibility:**
  - Four notes: the name read once in every state; statuses in words; no name means nothing to say; not a control unless `render` makes it a button.
  - A key table, as a button: Tab, Enter, Space.
  - "Colour pairs below AA" (#contrast), read live in the picked mode, neutral and theme. The probes are hidden pictures:
    - The initials at 80 (3:1, large text) and 56 (4.5:1) on each colour.
    - The icon's body and head on each colour (3:1).
    - Each status colour on its white edge (3:1), and each mark on its colour (3:1).
    - The focus ring against the page (3:1; the stronger of its two layers counts).
  - In the mock: Light Gray Blue flags 13 of 34, Dark Gray Blue 7, Dark Slate Purple 7. The initials pass everywhere.
- **Built on:**
  - "UI SDK's Avatar (`@ui-sdk/react/avatar`): its root, image and fallback. Every behaviour below is UI SDK's, unchanged."
  - Five items: a real image (and the naming, D-O2); initials until it loads; a delay if you want one; tells you how loading went; works as a button.
  - Then "AlignUI adds the look …", with a link to Added beyond Figma.
- **Added beyond Figma** (three items):
  - Statuses in words.
  - Focus, as a button: a picture plus a live button Avatar to Tab to.
  - Forced colours.
- **API reference:** name, src, size, color, initials, topStatus, bottomStatus, company, fallbackDelay, onLoadingStatusChange, render, with the mock's wording. The lede says the first nine are AlignUI's and the rest are UI SDK's.
- **Breaks:** the page's narrow break is `@media (width < 45em)`; at `(width < 20em)` the table's frame gives its side padding and border to the pictures. No px media queries.

## Tag · mock: components/TagDraft.tsx, tag-draft.css, tag-page/

Figma: "Tag [1.1]" 431:16147 (96 variants). Read: tasks/T-011/figma/431-16147.md.

Components: new `Tag`, built from UI SDK core (UI SDK has no Tag).
- The tag is a span, shown only: it takes no focus, keys or presses.
- Its dismiss icon is UI SDK's `Button` (`@ui-sdk/react/button`) with `al-tag-remove` and `aria-label="Remove <text>"`.
- Props:
  - `children`: string, the tag's text (Figma Edit Text). Required.
  - `variant`: `stroke | gray` (Figma Style). Default stroke.
  - `sublabel`: string, grey text after the label, like "(4)".
  - `icon`: a 16 px icon in currentColor (Figma Left Icon).
  - `avatar`: `{ name; src?; color? }` (Figma Avatar). It renders the `Avatar` at size 20, scaled to 16.
  - `flag`: a 16 px round flag (Figma Country).
  - `logo`: a 16 px logo (Figma Brand and Company).
  - `onRemove`: shows the dismiss icon (Figma Dismiss Icon On).
  - `fieldRef`: where focus goes when no other tag is left.
  - `disabled`: disables the tag and its Remove button.
  - `className`.
- Only one leading part shows, in the order icon, avatar, flag, logo. The leading wrapper is `aria-hidden`: the text must say what the picture shows.
- Also `TagPicture` (`dismiss`; `state`: default | hover | active), for docs only. It shows a state through `data-preview`.

Removal (D-O3, fixed; component list no. 8: "reports the tag's removal as a change"):
- `onRemove(text: string, details: TagRemoveDetails)`, where `TagRemoveDetails = ChangeDetails<'remove-press'>` from `@ui-sdk/core`.
- The click calls core's `dispatch({ options: () => ({ onRemove }) }, 'onRemove', children, { reason: 'remove-press', event: event.nativeEvent })`. That gives `reason`, `event`, `source` (mouse, touch, pen, keyboard, virtual, agent), `cancel()` and `canceled`.
- The Tag is controlled by the app's list, so `cancel()` changes nothing: the tag stays while it is in the list, as core says of a controlled component. The app removes the tag in `onRemove`.
- Read live: a bridge press reports source `agent`; Enter and Space report `keyboard`. Orca's synthetic clicks read `virtual`; a real mouse reads `mouse`, proven from the code (lesson T-011).

Focus recovery (brief; component list no. 8):
- One `createFocusRecovery` from `@ui-sdk/core` serves every Tag. Each Tag with `onRemove` binds its root (`recovery.bind(el, { key: children, props })`) in a layout effect.
- When a tag leaves while its Remove button had focus, focus goes to the next tag's enabled Remove button; else the one before it; else `fieldRef.current`.
- The list of Remove buttons is taken on the button's focus and on its press, while the tag is still on the page. The scope is the tag's parent, or the list when each tag sits in an `li`.
- Walked: Research → Remove Marketing, Sales (last) → Remove Marketing, Marketing → Remove Design, Design (the only one left) → the field.

Layout and sizes:
- inline-flex, 24 px tall (1.5rem), radius-6, white-space nowrap. No ellipsis: a tag is as wide as its text, as Figma.
- Padding, by Figma:
  - With a leading part: spacing-4 at the top, bottom and start, and spacing-8 at the end.
  - Basic (no leading part): the start is spacing-8.
  - With the dismiss icon: the end is spacing-4.
- Gap: spacing-4 between the leading part and the text group; spacing-2 when there is no leading part.
- The text group (`al-tag-text`, inline-flex) holds the label, the sublabel and Remove, spacing-2 apart, as Figma's "Text" frame.
- Figma's 1 px inside stroke is `box-shadow: inset 0 0 0 1px <edge>`.
- Leading part: 16 px (1rem). An icon takes the tag's icon colour; a picture keeps its own colours. The Avatar inside is size 20 with `--_size: 1rem`.
- Remove: 16 × 16 px (1rem), no box, padding, border or fill, radius-4 corners. The cross is Figma's close-fill (Remix), 16 px, in currentColor. Set `height`, `min-inline-size: 0` and `opacity: 1` against web.css.
- Label: Label/X Small (Inter, 12/16, weight 500, letter-spacing-0). Sublabel: Paragraph/X Small (12/16, weight 400), text/soft-400 in every state.
- Each part (label, sublabel, leading part, Remove) sets its own colour at two classes (lesson T-008).
- Measured: 96/96 variants equal Figma in light Gray Blue, dark Gray Blue and dark Slate Purple.

States (each style sets its default and hover values; the state rules swap them in):

| | Stroke | Gray |
|---|---|---|
| Default | bg/white-0, edge stroke/soft-200, label text/sub-600, Remove icon/soft-400, icon icon/soft-400 | bg/weak-50, no edge, label text/sub-600, Remove icon/soft-400, icon icon/soft-400 |
| Hover | bg/weak-50, no edge, Remove icon/sub-600 | bg/white-0, edge stroke/soft-200, Remove stays icon/soft-400 |
| Active | bg/white-0, edge stroke/strong-950, label text/strong-950, Remove and icon icon/strong-950 | the same |
| Disabled | bg/weak-50, no edge, label text/disabled-300, Remove and icon icon/disabled-300 | the same |

- **Hover** is the pointer over the tag (`:hover`, not on a disabled tag), as in the approved draft. A Left Icon turns icon/sub-600 on hover only when the tag has no dismiss icon; with one, it stays soft-400.
- **Figma's two hover quirks are kept and flagged** (Nova Q5, from "do as we have in figma and like flag there", 2026-12-02):
  - A Left Icon stays soft-400 on hover when the tag has the dismiss icon.
  - Gray's dismiss icon stays soft-400 on hover.
  - The page flags both (below).
- **Active** (Nova Q4: as the Compact Button's "Pressed + focus", 2026-12-04) shows while its Remove button is pressed or has keyboard focus: `:has(.al-tag-remove:active)`, `:has(.al-tag-remove:focus-visible)`. Never while disabled. A tag without the dismiss icon never shows Active, and it is not a prop. The Remove button itself has `outline: none`: the tag's Active look is its focus.
- **Disabled:** Remove is disabled (UI SDK: it can't be pressed, and Tab skips it) with `cursor: not-allowed`. An avatar, flag or logo fades to `opacity: 0.48`; an icon doesn't. 0.48 is Figma's layer opacity, a plain value (no opacity tokens).
- **Forced colours:**
  - The tag gets `outline: 1px solid` with `outline-offset: -1px`.
  - Remove on focus gets `outline: var(--spacing-2) solid CanvasText` with offset 0.
- Nothing moves: state swaps are instant, as Figma.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, stroke/strong-950, text/sub-600, text/strong-950, text/disabled-300, text/soft-400, icon/soft-400, icon/sub-600, icon/strong-950, icon/disabled-300, radius-6, radius-4, spacing-2/4/8, Label/X Small and Paragraph/X Small values (font-family-inter, font-size-12, line-height-16, font-weight-500/400, letter-spacing-0, font-opsz-inter).

Plain values, on purpose: the 0.48 disabled picture opacity. The sample flag and logos keep Figma's plain colours (Apex's circle is blue/500), but they are docs content.

Bridge: each enabled Remove joins UI SDK's agent bridge as a button "Remove <text>" with press; a disabled one doesn't. An Avatar in a tag does not join: the leading picture is aria-hidden, and UI SDK leaves aria-hidden parts out of the bridge; the tag's text names the person (build QA B-Y1). Pictures are spans, out of the tab order and the bridge.

Inside Tag Input later (D-Y3, for group 2's card, not built now):
- Inside Tag Input a Tag is drawn by Token Input's `renderToken`. `TokenInputToken` takes the Tag's look (the `al-tag` classes and data attributes, as `TagPicture` does), and its dismiss icon becomes `TokenInputTokenRemove`, not the Tag's Remove Button.
- Token Input then owns removal and focus: its remove part is a span hidden from assistive technology, Backspace removes, focus stays in the editor, and the removal comes as `onValueChange` with `details.removed`.
- So the Tag's Button, `onRemove` and focus recovery are for tags outside a Token Input (filters, chosen items). Keep the look reusable without them (`TagPicture`'s markup and the `al-tag` CSS).

### Tag page (tag-page/, prefix tgp-)
- **Header:** title "Tag", the lede as in the mock, and the import `import { Tag } from '@/components/ui/Tag'`.
- **Playground:**
  - Controls: Type (Basic, Left icon, Avatar, Country, Brand, Company; picking one sets Figma's default picture and text: Design, Pinned, James Brown, United States, Monday.com, Apex), Style, Text (empty means the type's text), and the switches Sublabel ("(4)"), Dismiss icon and Disabled.
  - It opens on Figma's defaults: Basic, Stroke, Design, no sublabel, no dismiss.
  - Removing it shows "<text> was removed." and a Primary underlined LinkButton "Show it again". That button is the tag's `fieldRef`, so it takes focus when the tag goes. Pressing it brings the tag back and focuses its Remove button.
  - The code follows `codeOf()`: `variant` only when gray, the type's picture prop, `sublabel="(4)"`, `onRemove={(text) => remove(text)}`, `disabled`.
- **Sample dismiss icons (build QA B-Y3):** outside the Playground and Removing tags, the samples' dismiss icons only show the look and remove nothing; the States, Do and don't and Added beyond Figma ledes say so.
- **States:** a StateGrid, Stroke and Gray side by side:
  - Default (with dismiss).
  - Hover (Left icon, no dismiss).
  - Active (with dismiss: press and hold, or Tab).
  - Disabled (with dismiss).
  - Sublabel.
- **Hover colours callout (#hover-colours):**
  - It has a warning edge (state/warning/base), as the Colours page's slips.
  - It holds the two quirks, each with pictures and its tokens: "kept exactly as Figma has them".
  - In both variant tables, the 7 Hover cells they touch are marked: `td[data-as-figma]` gets a warning outline round the picture and the line "As in Figma, see Hover colours". These are the Left icon + dismiss cells in Stroke and Gray, and every Gray + dismiss row.
- **"Removing tags" (#removing):**
  - Four filters (Design, Research, Marketing, Sales), each in an `li` of a `ul`, in a box labelled "Filters".
  - The box stands in for the field until Tag Input exists (Nova Q6): `role="group"`, `aria-labelledby`, `tabIndex={-1}`, and it is each tag's `fieldRef`.
  - With none left, the box says "No filters. Focus is on this box, the field the tags belonged to."
  - Under the tags, `.tgp-field-change` shows the last removal: 'Last removal reported: "Research", reason remove-press, source agent.' Before any removal it says "Each removal is reported as a change: the text, the reason and how it happened." (D-O3)
  - "Put them all back" is a Primary underlined LinkButton. It is disabled while all four are there, with `focusableWhenDisabled`, so it keeps focus when it disables itself. It also clears the last-removal line.
- **"Every type, style and state" (#variant-table):**
  - An h4 per style (Stroke, Gray), each with its table: the six types, without and with the dismiss icon, down (each row notes "No dismiss icon" or "Dismiss icon"); Default, Hover, Active and Disabled across. That is all 96 variants.
  - Each table sits in `.tgp-matrix` (`container-type: inline-size`, `overflow-x: auto`), and under `@container (width < 45rem)` stacks into labelled cells.
  - Each style's block and the callout carry the sections' scroll margin (`calc(var(--docs-header-offset, 0px) + var(--s) * 6)`), so links and scrollIntoView clear the pinned header and the On this page bar.
- **Phone fixes:**
  - Every Tag sample stage scrolls inside itself and centres safely, so a tag wider than its stage starts at its start (a tag never wraps; the Social Button's precedent).
  - The Do and don't stages take the 16 px phone padding, as the Button page.
  - By design, three things scroll inside themselves: the "don't" stage ("Everything the design team worked on") from 125% at 320, a variant table by 6 px at 320 @200% with a classic scrollbar (James Brown with the dismiss icon, 247 px in 241), and the "do" stage "United States" by 11 px at 320 @200% (one tag, which never wraps; build QA B-Y2).
- **Usage:**
  - A term list: each type with "Figma: <name>" and its note, both styles, Dismiss icon and Sublabel.
  - Use: filters someone set; labelling an item; people, places or tools picked in a form.
  - Avoid: an action (Button or Link Button); switching a filter on and off (Toggle or Checkbox); typing tags in (Tag Input, later).
- **Do and don't:**
  - Do: a word or two. Don't: a sentence (drawn as a picture).
  - Do: name what the flag shows. Don't: mix styles or add an icon to one tag in a row.
- **Accessibility:**
  - Five notes: a tag is text; Remove is named "Remove <text>" and works by Tab, Enter and Space; focus recovery; a disabled Remove is skipped; the 16 px Remove passes WCAG 2.5.8 by spacing.
  - A key table: Tab, Enter, Space.
  - "Colour pairs below AA" (#contrast), read live from hidden probes: Stroke and Gray in Default, Hover and Active.
    - The label and the sublabel at 4.5:1.
    - The dismiss icon at 3:1.
    - The Active edge against the page at 3:1.
    - Disabled is exempt, and pictures aren't read.
  - In the mock: Light Gray Blue flags 9 of 20, Dark Gray Blue 6, Dark Slate Purple 6.
- **Built on:**
  - "UI SDK has no Tag, so it is built from UI SDK core."
  - Five items: a real button; disabled properly; focus that doesn't get lost; removal reported as a change (D-O3); readable by agents.
  - Then "AlignUI adds the look …", with a link to Added beyond Figma.
- **Added beyond Figma** (four items):
  - The dismiss icon's name.
  - Focus, as Active: a picture plus a live Gray "Research" tag to Tab to.
  - Focus moves when a tag goes, linking to #removing.
  - Forced colours.
- **API reference:** children, variant, sublabel, icon, avatar, flag, logo, onRemove (with the details signature), fieldRef, disabled, with the mock's wording.
- **Breaks:** the page's narrow break is `@media (width < 45em)`, and the 20em frame rule is as the Avatar page's. No px media queries.

## What Build proves (from the acceptance and the design-QA proofs)

- **Avatar, in tests:**
  - initialsOf gives two letters from 40 up and one from 32 down, and `initials` overrides.
  - The label is the name plus the status words (Company: the company's name).
  - The root gets `role="img"` and an `aria-label` only when it isn't `render`ed and has a label.
  - The `<img>` has `alt=""`, and the fallback and badges are `aria-hidden`.
  - A failed `src` keeps the fallback.
- **Tag, in tests:**
  - Remove is named "Remove <text>".
  - A disabled tag disables Remove.
  - `onRemove` gets the text and details with reason "remove-press", a source and `cancel`.
  - Focus recovery goes to the next Remove, then the one before, then `fieldRef`.
  - A tag without `onRemove` has no button.
- **Live, in Orca's browser:**
  - Bridge labels for named Avatars with a picture, without one, while loading and after a failure.
  - A bridge press on "Remove Research" removes it and reports source agent.
  - Focus recovery walked with Tab and Enter.
  - The no-sideways-scroll walk on both pages (lessons Standing rule), with 0 overflow in both Avatar tables at 125%.
- `pnpm lint`, `typecheck` and `test` stay green, including page-css.test.ts (avp-, tgp-) and docs-coverage (Avatar.tsx → avatar, Tag.tsx → tag).

## Team answers and Nova's decisions for this task

- 2026-12-07 · Design · approved in advance: "t-011 apporved".
- Q1 · the status shadow (0 2 4, #1B1C1D at 4%) has no token · a plain value written once, as in Figma (social/* 2026-12-02, the Social brand values 2026-12-07).
- Q2 · focus on a button Avatar (Figma draws none) · the Button's neutral focus ring, listed under Added beyond Figma ("Ring on all" 2026-12-07).
- Q3 · Add and Remove top statuses · pictures only, as Figma draws them.
- Q4 · Tag Hover and Active · Hover on the pointer; Active while Remove is pressed or focused (the Compact Button's "Pressed + focus", 2026-12-04); not a prop.
- Q5 · Figma's two odd hover colours · kept exactly and flagged on the page ("do as we have in figma and like flag there", 2026-12-02).
- Q6 · no field in the docs yet · the Filters box stands in and is the tags' `fieldRef` until Tag Input exists.
- 2026-12-04 · AlignUI pairs below AA · "Keep Figma exact" (flag them). Long labels · one line, no ellipsis. Behaviours Figma doesn't draw · only when asked or needed, and listed. Playground on every page; snippets from `'@/components/ui/<Component>'`.
- Known, not T-011's: the docs shell sets no scroll-padding, so Shift+Tab at 320 @200% can put a control under the pinned bars (WCAG 2.4.11). It is routed separately as a shell job.
