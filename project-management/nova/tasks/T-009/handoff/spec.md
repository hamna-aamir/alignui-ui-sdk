# T-009 hand-off 1 · Compact, Link and Fancy Button

Designs approved 2026-12-07 by Hamna Amir. This hand-off covers these three only; Social Button and Button Group get a second hand-off later (with D-O6, D-Y6, D-Y7).

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-009/), but where the mock and this spec differ, follow the spec. Mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-009/index.html?page=<compact-button|link-button|fancy-button>, plus `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section`.

Pictures in this folder: `<component>-<section>-web-{light,dark}.jpg` (1440) and `<component>-<section>-at-390-web-{light,dark}.jpg` (390 × 780 phone). Compact 48, Link 44, Fancy 44.

## Applies to all three

- **Base:** UI SDK's Button, unchanged (pending, focusableWhenDisabled, type, render, agent bridge). Each component is UI SDK's Button with its own class. It does not wrap the AlignUI Button. Every UI SDK Button prop passes through.
- **web.css resets:** UI SDK's default box, border, hover, link underline, disabled opacity and the pending opacity(0.6) dim are reset by unlayered rules in each component's CSS, as in the drafts.
- **Tokens and text styles only.** No token is added or changed. The only raw sizes are the ones listed per component, because there is no token for them.
- **Team rules (questions.md, Answered):**
  - Add a behaviour beyond Figma only when the team asked for it or the component cannot work without it. List each one under "Added beyond Figma" on its page. Otherwise keep UI SDK's behaviour (2026-12-04).
  - Hover shows only where there is a mouse (`@media (hover: hover)`), never while disabled or pending. It is listed under Added beyond Figma, in the Button page's exact words (2026-12-04, "Keep, list it").
  - Pending shows a spinner with the label, as the Button: spinner before the label; on icon-only, the spinner alone (2026-12-04, "Spinner + label"). Timings are the Button's: 150 ms in, 300 ms out, a 0.8 s turn, 2.4 s with reduced motion.
  - Pending that hides something must keep the accessible name. Use opacity 0 on the label or icon (never visibility or display), with the spinner absolutely positioned over it.
  - Forced colours: an outline, as on the Button (2026-12-04, "decide": kept).
  - Each page has a Playground with one code block that follows its controls (2026-12-04). Every snippet imports from `'@/components/ui/<Component>'` so it can be copied and pasted (2026-12-04).
  - Each page says in plain words what it is built on (R-003 requirement 4).
- **Page template:** header + import · Playground · States (live samples, then the full variant table with a "Table size" switch, T-008 B-Y1) · Usage · Do and don't · Accessibility (keys, screen reader, target sizes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Docs pictures are spans with the component's classes (`<Component>Picture`, `data-preview="hover|active|focus"`). Never use inert live components for pictures: they join the agent bridge.
- **Registry:** in Components, add `compact-button`, `link-button` and `fancy-button`, in that order, right after `button`.
- **Shared docs-table fix:** in docs-page.css, under 45em, add `.dp-table[data-stack] td { align-items: start }`. This stops a token chip stretching to a two-line label's height. The mock has this rule only in link-page.css and fancy-page.css. Put it in the shared file once, then remove the per-page copies.

### Proving pending: bridge press vs DOM click
A press through the UI SDK agent bridge (`agent.act`) does **not** start UI SDK's pending on Link Button or Fancy Button. This was found at Fancy Button's design and checked on the approved Link Button's "Resend code". On Compact Button a bridge press did start it. So:
- Prove pending with a DOM click (`el.click()` or a real pointer press). Then read `data-pending`, `aria-busy`, spinner size, held width and the label (the name must stay).
- Use the bridge to list and press components, but do not count a bridge press as proof of pending. If Build wants the bridge to start pending, that is a question for Nova, not a change to make on your own.
- Bridge acts: send `{ steps: [{ ref, action, args: [value] }] }`, wait at least 2.5 s after a goto, read every value back, and have the act set `window.__done` and poll for it (`orca eval` doesn't await).

## Compact Button · mock: components/CompactButtonDraft.tsx, compact-button-draft.css, compact-page/

Components: new `CompactButton` → src/components/ui/CompactButton.tsx + compact-button.css.
- `variant`: `stroke | ghost | white | modifiable` (Figma Style).
- `size`: `large | medium`.
- `fullRadius`: boolean.
- `icon`: the icon element (wrapped in a span, so UI SDK's icon-button square rule never fires).
- `color`: Modifiable only; any CSS colour or `"inherit"`. The other styles ignore it.
- `aria-label`: required. The icon is `aria-hidden`.
- Also `CompactButtonPicture`, for docs only.

Sizes (raw, no token): box 24 / 20 px; icon 20 / 18 px, centred. Figma's 2 / 1 px padding gives the same box, and there is no 1 px spacing token.

Tokens: bg/white-0, bg/weak-50, bg/surface-800, stroke/soft-200, icon/sub-600, icon/strong-950, icon/white-0, icon/disabled-300, neutral/slate/0, alpha/white/alpha-16, regular-shadow/x-small, components/buttons/important-focus (on disabled + focus only), radius-6, radius-full, spacing-2 (forced-colours focus).

States:
- **Active** shows while pressed (`:active`) and on keyboard focus (`:focus-visible`), never while disabled (team 2026-12-04, "Pressed + focus").
- **Hover**, mouse only.
- **Disabled:** no fill, no edge, icon/disabled-300, in every style.
- **Disabled with focusableWhenDisabled, on focus:** the disabled look plus the Button's neutral important-focus ring (team 2026-12-04, "Same as Button"). The live sample points `aria-describedby` at its reason ("Nothing to close yet."), and the API row for focusableWhenDisabled says to do the same.
- **Pending:** the spinner alone over the icon, at the icon's size. The icon goes to opacity 0, the 24 px box is held and the label is kept.
- **Forced colours:** 1 px outline, 2 px on focus. The page says the edge is drawn as an inset shadow (D-O2).

Modifiable (team 2026-12-04: follow Figma, changeable as its Guidelines note says, white by default):
- The icon and the Active 1 px edge are in currentColor.
- The default is white (neutral/slate/0), set at `:where()` so a className's colour wins. `color` overrides it, and `"inherit"` takes the colour of the text around it.
- The hover and active fill stays alpha/white/alpha-16.
- The page quotes Figma's note, and shows the white button on static/static-black so it can be seen.

Copy and page details:
- Every snippet opens with `// <Icon> stands for your own icon component (AlignUI's icons are Remix Icon).` (D-Y1).
- Font weights: use var(--font-weight-500) and var(--font-weight-550); no raw weights (D-Y2).
- Added beyond Figma lists: Focus = the Active look; Pending; Focus on a disabled button; Forced colours; Hover on a mouse only. The Built on section says "Five things the Figma file doesn't draw or do" (D-O3).
- Accessibility: Large meets the 24 px target. Medium (20 px) passes only by the 4 px spacing exception, and the page says so.
- Playground: Style, Size, Icon, Colour (Modifiable: White by default, Text around it, Primary; disabled for the other styles), Label (aria-label), Full radius, Disabled, Pending on press. The code shows `color="…"` when it is set.
- States table: states down, styles across, soft and full radius in each cell, and the Size switch. All 64 variants are shown.

## Link Button · mock: components/LinkButtonDraft.tsx, link-button-draft.css, link-page/

Components: new `LinkButton` → src/components/ui/LinkButton.tsx + link-button.css.
- `variant`: `gray | black | primary | error | modifiable`.
- `size`: `medium | small` (20 / 16 px).
- `underline`: boolean.
- `children`: the label.
- `leadingIcon` / `trailingIcon`.
- `color`: Modifiable only, as on Compact Button.
- To render a link, use UI SDK's own `render={<a href="…" />}`. A disabled link can't navigate and leaves the tab order (UI SDK).
- Also `LinkButtonPicture`, for docs only.

Sizes: icons 20 / 16 px (raw, no size token). Height 20 / 16. Label/Small and Label/X Small, weight 500, gap spacing-4.

Tokens: text/sub-600, icon/sub-600, text/strong-950, icon/strong-950, primary-base, primary-dark, state/error/base, red/700, neutral/slate/0, text/disabled-300, icon/disabled-300, spacing-4, radius-4 (focus ring only), components/buttons/{important,primary,error}-focus, spacing-2 (forced-colours outline). There is no fill.

States:
- **Hover:** underlines the label in every style; icons are never underlined. Mouse only; never while disabled or pending.
- **Focus:** Figma's Focus colours, the underline, and the style's focus ring (box-shadow, radius-4). The ring is important-focus for Gray, Black and Modifiable, primary-focus for Primary, and error-focus for Error. Every style shows it (team 2026-12-07, "Ring on all").
- **Disabled:** disabled-300 text and icons, never underlined. With focusableWhenDisabled, on focus, it shows the important-focus ring.
- **Pending (as a button only):** the spinner sits before the label at the icon size. With a leading icon, it takes the icon's place and the width is held. Without one, the button grows by the spinner plus the gap. The label stays.
- **Forced colours:** 2 px outline on focus.

Modifiable: the label and icons are in currentColor, white (neutral/slate/0) at `:where()` unless `color` is set. Do not set the root's colour for Modifiable, so that `color` and `"inherit"` work. The Usage note attributes only the changeable colour to Figma's guideline. White and inherit are this design's choices (D-Y4).

Accessibility › Colour pairs below AA (D-O4):
- Read live: labels at 4.5:1, then each style's focus ring at 3:1 (1.4.11). The stronger of the ring's two layers counts, as on ButtonPage.tsx.
- Styles that share a ring and a surface share a row ("Gray and Black, focus").
- The column is "Colour"; each cell is "Label" or "Focus ring" plus its token, and each row says "AA needs 4.5:1 | 3:1". The lede says "… and 3:1 for the focus ring (1.4.11)".
- Added beyond Figma › Focus ring adds: "That ring is faint: it uses the Button's focus ring tokens, kept exactly, so against the page it falls below the 3:1 AA asks for. See Colour pairs below AA", linking to #contrast. Focus on a disabled Link Button says: "…; that ring is as faint as the one above."

Copy and page details:
- Playground: Style, Size, Renders as Link/Button, Colour (Modifiable), Label, Leading icon, Trailing icon, Underline, Disabled, Pending on press (button only). It opens on Figma's defaults. The code shows `render={<a href="/pricing" />}` when it renders a link.
- States table: states down, styles across, underline off and on in each cell, and the Table size switch. All 80 variants are shown.
- Live sample links on the page point at an in-page `#section`. `hrefFor()` drops the page's params and reloads.
- Icons: arrow-left-s-line / arrow-right-s-line, as on the Button page.
- Added beyond Figma lists: Focus ring; Pending; Focus on a disabled one; Forced colours; Hover on a mouse only.

## Fancy Button · mock: components/FancyButtonDraft.tsx, fancy-button-draft.css, fancy-page/

Components: new `FancyButton` → src/components/ui/FancyButton.tsx + fancy-button.css.
- `kind`: `neutral | primary | destructive | basic` (default `neutral`).
- `size`: `medium | small | x-small` (40 / 36 / 32 px).
- `children`: the label.
- `leadingIcon` / `trailingIcon`.
- There is no icon-only and no 2X-Small. The X-Small gap is 4, not 2, which is why it is not built on the AlignUI Button.
- Also `FancyButtonPicture`, for docs only.

Sizes: padding spacing-10 / 8 / 6; radius-10 / 8 / 8; gap spacing-4; label padding spacing-4; icons 20 px (raw); Label/Small (14/20, 500, −0.6%). The 1 px stroke and the forced-colours outline are the Button's.

Tokens: gradient-fancy-{neutral,primary,error}-{default,hover,focus}, gradient-linear-12, box-shadow-components-fancy-buttons-{neutral,primary,error,stroke}, components/buttons/{important,primary,error}-focus, text/white-0, icon/white-0, static/static-white, bg/white-0, bg/weak-50, bg/weak-25, text and icon sub-600, strong-950 and disabled-300, stroke/strong-950, spacing-10/8/6/4/2, radius-10/8.

Stroke: a `::before` layer, inset 0, 1 px padding, with the radius inherited and a linear/12 background masked to the ring (a gradient can't be a border). The mask's black is an alpha mask, so leave the comment that says so. Basic and Disabled have no stroke.

States:
- **Hover:** Figma's hover set (sheen at 24%; Basic is bg/weak-50 with no shadow, strong-950). Mouse only; never while disabled or pending. It changes instantly, as on the Button, although Figma's prototype dissolves over 200 ms ease-out.
- **Focus** (team 2026-12-07, "Focus fills + ring"): the fancy/<kind>/focus fill, with the edge and shadow kept, plus the kind's Button focus ring after them. Basic takes bg/white-0, strong-950 text and icons, an inset 1 px stroke/strong-950 edge and the neutral ring (the Button's Neutral Stroke focus).
- **Disabled:** bg/weak-25, disabled-300, no stroke or shadow. With focusableWhenDisabled, on focus, it shows the kind's ring.
- **Pending:** a 20 px spinner in the icon colour before the label. With a leading icon, it takes the icon's place and the width is held. Without one, the button grows by the spinner plus the gap. The Button's timings apply (300 ms delayed transitions).
- **Forced colours:** 1 px outline, 2 px on focus.

Copy and page details:
- Playground: Kind, Size, Icons, Label, Disabled, Pending on press. It opens on Neutral, Medium, both arrows and "Button".
- States table: states down, kinds across, the Table size switch, all 36 variants, plus a "Focus (added)" row.
- Usage quotes Figma's intro and Guidelines. The Neutral note says (D-O5): in dark mode its colour and sheen are both white, so hover and focus look the same as default; pointing shows nothing, keyboard focus shows only its faint ring, and these are Figma's colours, kept.
- Added beyond Figma › Focus, the faint-ring paragraph, adds: "In dark mode it is all Neutral's focus shows: there Neutral's colour and its sheen are both white, so its focus fill looks the same as its default, and so does its hover."
- Colour pairs below AA: the label is read at 4.5:1 at the worse end of the sheen, and the ring at 3:1. The page also reads each kind's hover and focus fills against its default fill. A kind under 1.05:1 gets a live line under the table (`.fp-contrast-alike`) that shows only where it is true, e.g. "Neutral: hover and focus look the same as its default here. Its fills read 1.00:1 against the default's: …, and keyboard focus shows only its ring, at 1.30:1. These are Figma's colours, kept exactly." (D-O5)
- Guidance item 4: "Cancel in a loud kind too. Two loud buttons pull the eye equally, …" (D-Y5).
- Added beyond Figma lists: Focus; Pending; Focus on a disabled one; Forced colours; Hover on a mouse only.
- Width differs from Figma by about 2 px (119 vs 121 at Medium). That is Inter's text width, the same as on the approved Button, and needs no fix.

## Not in this hand-off
Social Button and Button Group (second hand-off, with D-O6, D-Y6, D-Y7). Phone sizes for those two are checked at build QA (team 2026-12-07).
