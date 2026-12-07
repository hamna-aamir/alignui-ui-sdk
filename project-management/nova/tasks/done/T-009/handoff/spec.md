# T-009 hand-off 1 · Compact, Link and Fancy Button

Designs approved 2026-12-07 by Hamna Amir. This hand-off covers these three only; Social Button and Button Group are hand-off 2, at the end of this file (with D-O6, D-Y6, D-Y7).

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

---

# T-009 hand-off 2 · Social Button and Button Group

Designs approved 2026-12-07 by Hamna Amir: Social Button "Approve now" (before its design QA; the QA changed only one sentence of its page, not its look), Button Group "Approve" (after design QA). Design QA (2026-12-07, PASS WITH NOTES) left D-O6, D-Y6 and D-Y7, all fixed in the mock before this hand-off. They are listed under each component.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-009/), but where the mock and this spec differ, follow the spec. Mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-009/index.html?page=<social-button|button-group>, plus `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section`. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder: `<component>-<section>-web-{light,dark}.jpg`, 1440 only, light Gray Blue and dark Gray Blue. Social 22, Button Group 24. There are no phone-size pictures. The team chose to skip the phone pass for these two (2026-12-07, "Faster: skip phone pass"), so their 390, 360 and 320 checks happen at build QA. The mock already passes the no-sideways-scroll walk at 320 to 1440 (see the task file).

## Applies to both

- **Everything under "Applies to all three" in hand-off 1 holds here too:** web.css resets, tokens only, the team rules (beyond Figma only when asked or needed, and listed; hover on a mouse only, in the Button page's words; pending as the Button, "Spinner + label", with its timings; pending keeps the name by opacity 0; forced-colours outline; one Playground with code that follows; snippets import from `'@/components/ui/<Component>'`; "Built on" in plain words), the page template, pictures as spans, and "Proving pending". Both pages prove pending with a DOM click, as Link and Fancy do.
- **Where the files go** (as Build did for hand-off 1):
  - components/SocialButtonDraft.tsx, social-button-draft.css and social-logos.tsx go to src/components/ui/SocialButton.tsx, social-button.css and social-logos.tsx.
  - components/ButtonGroupDraft.tsx and button-group-draft.css go to src/components/ui/ButtonGroup.tsx and button-group.css.
  - social-page/ goes to src/screens/design-system/social-button/, and group-page/ goes to src/screens/design-system/button-group/ (with group-icons.tsx).
  - Drop the `Draft` names. The pictures keep theirs: `SocialButtonPicture`, `ButtonGroupPicture`, `ButtonGroupItemPicture`.
- **Registry:** in Components, add `social-button` after `fancy-button`, then `button-group` after it. Copy the label, summary, outline and keywords from the mock's main.tsx. In DocsShell's CONTENT, add both lines and their imports (DocsShellDraft.tsx has them).
- **Page CSS prefixes must be unique.** Every page's CSS loads on every docs page. Build found cp-/fp- clashing in hand-off 1, and page-css.test.ts now fails on a shared prefix. Social uses `sp-` and Button Group uses `gp-`. Both are free today: the others are dp, ds, bp, cbp, lp, fbp, cp, fp and tp. Keep them, or rename them before the test runs if one clashes.
- **Cleanup:** this is the last job of T-009. When it lands, src/screens/design-preview/T-009/ is no longer used and goes, whole (T-009's own folder; nothing else imports it).

## Social Button · mock: components/SocialButtonDraft.tsx, social-button-draft.css, social-logos.tsx, social-page/

Components: new `SocialButton`, UI SDK's Button with its own class (`al-social-button`). It does not wrap the AlignUI Button. Every UI SDK Button prop passes through.
- `brand`: `apple | x | google | facebook | linkedin | github | dropbox` (Figma Brand). Required.
- `variant`: `filled | stroke` (Figma Style). Default `filled`.
- `children`: the label (Figma Edit Text). Leave it out for the logo alone (Figma Only Icon). Then `aria-label` is required by the type.
- The logos are Figma's own, from Major Brand Logos [1.1], drawn as SVG in social-logos.tsx, `aria-hidden`.
- Also `SocialButtonPicture` (`state`: default | hover | focus | disabled), for docs only.

Layout and sizes:
- One size, 40 px tall. The padding is spacing-10 round the logo and spacing-16 after the label (10 / 16 / 10 / 10). Icon only is spacing-10 all round, so 40 × 40.
- Gap spacing-8, radius-10, logo 20 × 20 (raw: there is no size token, as for the other buttons' icons).
- Label/Small values: Inter, font-size-14, line-height-20, font-weight-500, letter-spacing-minus-0-6.
- The label stays on one line, and the button grows with it (UI SDK's behaviour; no ellipsis, team 2026-12-04).
- Width is about 1 px under Figma's (165 vs 166) because of Inter's text width, as on the other pages. No fix needed.

Tokens: static/static-white, bg/white-0, bg/weak-50, bg/weak-25, stroke/soft-200, stroke/strong-950, text/strong-950, text/disabled-300, icon/disabled-300, social/apple, social/twitter, social/github, alpha/white/alpha-16, regular-shadow/x-small, components/buttons/important-focus, radius-10, spacing-10/16/8/2.

Plain values, on purpose (team 2026-12-07, Q1, with social/* kept raw on 2026-12-02). Figma has these bound to no variable, so they are written once in the component CSS, exactly as the file has them:
- The seven Filled fills: Apple #000000, X #000000, GitHub #24292F, Google #F14336, Facebook #1977F3, LinkedIn #0077B5, Dropbox #3984FF.
- The hover's 16% black: rgb(0 0 0 / 0.16).
- The logos' own colours inside the SVGs: Google's four, Facebook's gradient, LinkedIn #0077B5, Dropbox #0061FF.
- They stay the same in dark mode, as Figma has them.

States:
- **Filled:** the brand fill, with the label and logo in static/static-white (every logo path painted currentColor). No edge, no shadow.
  - Hover lays a layer over the fill: 16% white (alpha/white/alpha-16) on Apple, X and GitHub, and 16% black on the others.
  - Focus keeps the default fill and adds important-focus.
- **Stroke:** bg/white-0, an inset 1 px stroke/soft-200 edge plus regular-shadow/x-small, and the label in text/strong-950.
  - The logos are in their own colours. Apple, X and GitHub use social/apple, social/twitter and social/github, so they turn white in dark.
  - Hover: bg/weak-50, no edge, no shadow.
  - Focus: bg/white-0, an inset 1 px stroke/strong-950 edge, plus important-focus.
- **Hover**, mouse only (`(hover: hover)`), never while disabled or pending. It changes instantly, although Figma's prototype dissolves over 200 ms, as on the other buttons.
- **Disabled** (team 2026-12-07, Q2: "Button's disabled look"; Figma draws none): bg/weak-25, the label in text/disabled-300, and every logo path in icon/disabled-300, so the brand colours grey out too. No edge, no shadow, in every brand and style. This replaces web.css's 0.5 opacity. UI SDK's not-allowed cursor stays.
  - With focusableWhenDisabled, on focus: the disabled look plus only the important-focus ring. The live sample points `aria-describedby` at its reason ("Dropbox sign-in is paused for maintenance.").
- **Pending:** the spinner sits absolutely at the logo's place (10, 10), 20 px, in the label's colour. The logo goes to opacity 0, and the width and name are held. Labelled and icon-only alike. The Button's timings apply.
- **Forced colours:** 1 px outline (offset −1 px), spacing-2 on focus.

Copy and page details:
- Playground: Brand, Style, Icon only, Label, Disabled, Pending on press.
  - When Icon only is on, the label control is named "Label (aria-label)".
  - An empty label means "Login with <brand>".
  - It opens on Figma's defaults: Apple, Filled, with a label.
  - The code shows `aria-label="…"` when it is icon only. With Pending on, it shows `onClick={signIn}` and a comment line.
- Brand names: X is "X" in labels ("Login with X") and "X (Twitter)" in pickers and table headers, as Figma has it.
- States: live Default, Hover, Focus, Disabled and Pending, each as Google with the logo alone, Filled and Stroke. Labelled ones overflowed the 153 px stages, so the logo alone is used. Then comes "Every brand in every state": per brand, Default, Hover and Focus going down; Filled, Filled icon only, Stroke and Stroke icon only going across. That is all 84 Figma variants, labelled with Figma's placeholder "Login with Brand".
- Usage: Filled, Stroke, Icon only, Label, and Social or plain. Figma's description is quoted; its figcaption names all seven brands and the one 40 px size.
- Accessibility › Colour pairs below AA, read live:
  - The label against its fill at 4.5:1, at rest and on hover.
  - An icon-only logo at 3:1, and the focus ring at 3:1, the stronger of its two layers counting.
  - Disabled is left out. Google's and Facebook's many-colour logos aren't read.
  - In the mock, Light Gray Blue flags 4 of 53.
- **D-O6 (fixed):** Added beyond Figma › Forced colours now reads "Here the Stroke edge and the focus ring are drawn as shadows, and forced colours (Windows contrast themes) remove shadows. …". Figma draws the Stroke edge as a 1 px inside stroke; only the code draws it as a shadow.
- Added beyond Figma lists: Pending; Disabled; Forced colours; Hover on a mouse only. Built on says "Four things the Figma file doesn't draw or do".

## Button Group · mock: components/ButtonGroupDraft.tsx, button-group-draft.css, group-page/

Components: new, in src/components/ui/ButtonGroup.tsx.
- `ButtonGroup`: a `div` with `role="group"`. `aria-label` or `aria-labelledby` is required by the type. `size`: `small | x-small | 2x-small` (36 / 32 / 24 px), default `small`. The size is set on the group only, and every item takes it through context (Figma's own tip). `children`: two to six items (Figma Quantity).
- `ButtonGroupItem`: UI SDK's Button. Figma's Default, Hover and Disabled. It is the only item kind with pending.
- `ButtonGroupToggle`: UI SDK's Toggle. Pressed is Figma's Active.
- `ButtonGroupMenuTrigger`: UI SDK's MenuTrigger, used inside a `Menu`. Its list is UI SDK's own look for now, and the page says so.
- Every item takes:
  - `children` (Figma Edit Text);
  - `leadingIcon` / `trailingIcon` (Figma Left / Right Icon + Pick);
  - or `icon` + `aria-label` (Figma Only Icon + Pick Icon), which the type enforces;
  - and its UI SDK part's own props.
- Icons are `aria-hidden`. Figma's arrow-down-s-line, bold, italic and underline are SVG in group-icons.tsx. The left and right arrows are the Button page's.
- Also `ButtonGroupPicture` and `ButtonGroupItemPicture` (`state`: default | hover | active | focus | disabled), for docs only.

Layout and sizes:
- **Group:** inline-flex, no gap, bg/white-0. Radius-8, or radius-6 at 2X-Small.
  - Figma clips the items to the group, but clipping would cut an item's focus ring.
  - So the end items take the group's corners, and the 1 px stroke/soft-200 edge is a `::after` over the items (z-index 1, pointer-events none).
- **Items:** Figma's 1 px centre stroke between items is an inset 1 px stroke/soft-200 line on each item's leading edge, mirrored in RTL. On the first item it lies under the group's edge.
- **Small (36):** padding spacing-8 / spacing-16. That drops to 14 with one icon, and to 8 with two or the icon alone. Gap spacing-8, icons 20 px, Label/Small (14/20, 500, −0.6%).
- **X-Small (32):** padding 6 / 14. That drops to 12 with one icon, and to 6 with two or the icon alone. Gap spacing-6, icons 20 px, Label/Small.
- **2X-Small (24):** padding 4 / 12. That drops to 10 with one icon, and to 4 with two or the icon alone. Gap spacing-4, icons 16 px, Label/X Small (font-size-12, line-height-16, letter-spacing-0).
- Icons are 20 and 16 px raw, with no size token, as on the Button.
- Labels stay on one line, and the item grows with its label (no ellipsis).
- Widths are about 1.7 px under Figma's because of Inter's text width. No fix needed.
- **D-Y7 (fixed):** the end corners are counted by class, `:nth-child(1 of .al-button-group-item)` and `:nth-last-child(1 of .al-button-group-item)`, never `:first-of-type` / `:last-of-type`.
  - `:first-of-type` counts by tag, so an item rendered as a link among buttons would round its corners in the middle of the row.
  - A plain `:first-child` / `:last-child` breaks once an open Menu puts its popup `div` among the items.
  - Read live in the mock: all 13 groups were right. With the menu open (BUTTON, DIV, BUTTON, BUTTON, BUTTON), the corners still showed only on the end items. A copy with the first and a middle item as `<a>`, plus a trailing non-item `div`, still rounded only its ends.
  - Selector support is within the project's Vite 8 baseline, and the site already uses `:has()`, which needs newer browsers. Keep a test that renders a group with a Menu (open) and a `render={<a/>}` item and checks the end corners.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, text/sub-600, icon/sub-600, text/strong-950, icon/strong-950, text/disabled-300, icon/disabled-300, radius-8, radius-6, spacing-16/14/12/10/8/6/4 (+ spacing-2 for the forced-colours focus outline), Label/Small and Label/X Small values, components/buttons/important-focus. No token is added or changed.

States:
- **Default:** bg/white-0, label text/sub-600, icons icon/sub-600.
- **Hover:** bg/weak-50. Mouse only, never while disabled or pending. It changes instantly, although Figma's prototype dissolves over 200 ms.
- **Active:** a Toggle's `data-pressed`. bg/weak-50, with label and icons in strong-950. Several toggles can be on at once.
- **Disabled:** bg/weak-50, with label and icons in disabled-300. It has no line of its own. Disabled wins over pressed.
- **Focus** (team 2026-12-07, "Keep the ring"; Figma draws none): the AlignUI Button's Neutral Stroke focus ring (components/buttons/important-focus), after the item's line.
  - The focused item is raised to z-index 2, over its neighbours and the group's edge, so the whole ring shows.
  - A disabled item that keeps focus (focusableWhenDisabled) shows the same ring over its disabled look. The live sample points `aria-describedby` at "Export is off while the report loads."
  - The ring is below 3:1 against the page. That is flagged on the page, and under Added beyond Figma › Focus with an in-page link to #contrast.
- **Pending** (`ButtonGroupItem` only; toggles and menu items have none): the Button's rules and timings. The spinner is the icon's size and colour.
  - With a leading icon, it takes the icon's place, so the width is held.
  - With no leading icon, it goes before the label, and the item grows by the spinner and its gap.
  - Icon only and 2X-Small show the spinner alone, absolutely over the content. The content goes to opacity 0 but stays laid out, so those keep their width.
  - The name is always kept.
- **Menu trigger:** shows no Active while its list is open (Figma doesn't say). UI SDK's `data-open` is there if the team ever wants it. It closes on browser Back on the page (the sample Menu is controlled with `useOnBack`; T-005 and T-008 lessons). Keep the open, Back, closed test.
- **Forced colours:** a 1 px outline per item (offset −1 px), spacing-2 on focus.

Copy and page details:
- Header import: one name per line (`ButtonGroup`, `ButtonGroupItem`, `ButtonGroupToggle`, `ButtonGroupMenuTrigger`). The one-line import ran under the Copy button.
- Playground: Size, Quantity 2 to 6, Items (Buttons or Toggles), Icons (None, Left, Right, Left and right, Icon only), First label, Last one disabled, and Pending on press (buttons only).
  - When Icon only is on, the label control is named "First label (aria-label)".
  - It opens on Figma's defaults: Small, 6 items, labels Day, Week, Month, Quarter, Year, All.
  - The code names the group `aria-label="Period"` and writes `size` only when it isn't Small. With Pending on, it shows `onClick={refresh}` and a comment line.
- States: live Default, Hover, Active (toggle pressed), Focus, Disabled and Pending, each on two icon-only items. Then come two tables:
  - "Every item in every state": states down, icon layouts across, with the Table size switch. That is all 60 item variants plus a "Focus (added)" row, each item in a group of one.
  - "Every group": all 15 group variants, per size, 6 items down to 2.
- Usage: Item (which kind), the three sizes, Quantity ("Past six, … use a menu for the rest"), and Icons ("Keep the items of one group alike").
  - Figma's description and its size tip are quoted. The figcaption says the size is set on the group only.
  - Avoid: Segmented Control for picking one, Tabs or Pagination, and the Button for one action.
- Do and don't: Previous / Next with icons; not Delete joined to Share and Archive; the arrow only on the item that opens a list (Figma's text-format example: the Inter menu, then Bold, Italic, Underline), not on Bold.
- Accessibility:
  - Keys: Tab; Enter; Space; ↓ / ↑ on a menu item, which opens the list, then Enter picks and Esc returns to the item.
  - A screen reader hears the group's name, then each item's label or aria-label and its role, plus pressed or not pressed and the menu state.
  - Targets are 36 / 32 / 24 px. 24 px is WCAG 2.5.8's minimum, said on the page.
  - Colour pairs below AA, read live: the label at 4.5:1 and an icon-only item's icon at 3:1, in Default, Hover and Active, and the ring at 3:1. Disabled is left out. Each of the four appearances flags 1 of 7: the ring.
- **D-Y6 (fixed):** in Added beyond Figma › Focus on a disabled item, the wrapper round the live group ("Tab to this one to see it:") is now a `div.gp-added-how`, and its inner row is a `div.gp-row.gp-why`. They were a `p` and a `span`, and a `div` inside a `p` is invalid HTML (React's nesting error).
  - Same classes, so the layout is unchanged.
  - Read live: no `p div` or `span div` on the page, and no console error after a remount through the rail.
  - Build must not turn either back into a `p` or a `span`.
- Added beyond Figma lists: Focus; Pending; Focus on a disabled item; Forced colours; Hover on a mouse only. Built on says "Five things the Figma file doesn't draw or do", and that the menu's list is UI SDK's own look for now.
- API reference: two tables, ButtonGroup props (size, aria-label, children) and Item props (children, leadingIcon, trailingIcon, icon, aria-label, disabled, focusableWhenDisabled, defaultPressed, pressed / onPressedChange, onClick, pendingAnnouncement).

## Team answers for these two (questions.md, Answered)

- 2026-12-07 · Approve the Button Group design? · "Approve".
- 2026-12-07 · Button Group item focus (Figma draws none)? · "Keep the ring": the Button's Neutral Stroke focus ring round the focused item, raised over its neighbours.
- 2026-12-07 · Social Button? · "Approve now" (before its review; ask again if the review changes its look). The review changed one sentence of copy (D-O6), not the look.
- 2026-12-07 · Social Button disabled (Figma draws none)? · "Button's disabled look". The plain Filled brand values stay plain, as social/* on 2026-12-02.
- 2026-12-07 · Phone-size design pass for Social Button and Button Group? · "Faster: skip phone pass". Designed at 1440 only; phone sizes are checked at build QA.
- 2026-12-04 · Hover only where there is a mouse · "Keep, list it".
- 2026-12-04 · Spinner with the label · "Spinner + label"; icon-only and the smallest show the spinner alone. Button loading look: "Add a spinner".
- 2026-12-04 · Forced colours outline · "decide": kept.
- 2026-12-04 · Long labels · "Remove it": one line, grows with the label, no ellipsis (UI SDK's behaviour).
- 2026-12-04 · Behaviours Figma doesn't draw · add a missing one and list it under "Added beyond Figma". The T-008 lesson narrows this: only when the team asked or the component can't work without it.
- 2026-12-04 · Playground on every page, replacing separate examples; code copy-paste from `'@/components/ui/<Component>'`.
- 2026-12-04 · Two "Size" controls · the table's switch is "Table size".
- 2026-12-04 · AlignUI pairs below AA · "Keep Figma exact" (flag them).
- 2026-12-04 · Docs pages say what each component is built on (R-003 requirement 4).
- 2026-12-02 · social/* and overlay/* raw values · kept raw, as in Figma.
- 2026-12-02 · Light and dark; default neutral and theme Gray + Blue; the neutral and theme switch is site-wide, and components follow it (2026-12-04).
