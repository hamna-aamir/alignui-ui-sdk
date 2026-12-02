# T-001 · Colour tokens, light and dark · hand-off

Approved 2026-12-02 (design gate). Build from this file; the approved mock is the starting code, and where the two differ this file wins.

- Mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-001/index.html (start values from the URL: `?mode=dark&neutral=slate&theme=purple`).
- Mock files: `src/screens/design-preview/T-001/`. Delete the folder when the build lands.
- Pictures: this folder, named `<screen>-<state>-<platform>-<mode>.jpg`; list at the end.

## Where things go

| Mock file | Goes to | Notes |
|---|---|---|
| `colors.draft.css` | `src/theme/colors.css` | Tokens. Drop "draft" from the header comment; keep the naming-rule and modes comment and every per-line Figma name comment (the page parses them). Import it once at the app root (`src/main.tsx`), before any component CSS. |
| `colour-tokens.ts` | next to the page in the docs site | Its `?raw` import points at `src/theme/colors.css`. |
| `figma-slips.ts` | next to the page | The 5 flagged values. |
| `colours-outline.ts` | next to the page | The six sections, for the shell's On this page and search. |
| `ColoursPage.tsx`, `colours-page.css` | the Colours page of the `/design-system` docs site (T-005's shell, its route and folder) | Content area only. |
| `MockFrame.tsx`, `mock-frame.css`, `index.html`, `main.tsx` | nowhere | Stand-in for T-005's shell and its site-wide Site mode, Neutral and Theme controls. Not part of the design. |

What the page needs from the shell (T-005):
- `data-mode` (`light` | `dark`), `data-neutral` (`gray` | `slate`) and `data-theme` (`blue` | `purple` | `orange` | `green`) on `<html>`, set by its controls; defaults Light, Gray, Blue. The page has no controls of its own and follows these attributes live.
- `--docs-header-offset`: the shell's sticky header height, so a linked row or a tabbed token never sits under it. Unset, it is 0.

## Tokens · `src/theme/colors.css`

All 351 colour variables of the AlignUI Figma file "Align UI ✦ Design System [2.0] (Copy) UISDK", names and values verified against Figma in every mode (Check, 2026-12-02: 351 names, 539 values, 0 mismatches). Move the file as is: no value changes.

| Collection | Tokens | Selector | Modes |
|---|---|---|---|
| 06-Foundations · base palette | 189 | `:root` | one |
| 02-Neutral | 12 (`--neutral-0` … `--neutral-950`) | `:root, [data-neutral="gray"]` · `[data-neutral="slate"]` | Gray (default), Slate |
| 01-Tokens · semantic | 137 | `:root, [data-mode="light"]` · `[data-mode="dark"]` | Light (default), Dark; each sets `color-scheme` |
| 03-Theme · primary | 13 (`--primary-*`, `--alpha-primary-*`, `--shadow-primary-*`) | `:root, [data-mode], [data-theme="blue"], [data-theme="blue"] [data-mode]` · `[data-theme="<t>"], [data-theme="<t>"] [data-mode]` | Blue (default), Purple, Orange, Green |

- **Naming rule** (written at the top of the file): `--` plus the Figma path, lower-cased, `/` and spaces to `-`, any other character not a-z, 0-9 or `-` dropped. The 02-Neutral steps (named `0` to `950` in Figma) take `neutral-`. `red/500` → `--red-500`, `bg/white-0` → `--bg-white-0`, 02-Neutral `950` → `--neutral-950`.
- **Aliases** are `var(--target)`, as in Figma; raw opaque colours are the Figma hex; raw colours with opacity are `rgb(r g b / a)` with Figma's opacity to two decimals.
- **Semantic groups** (01-Tokens): static, bg, text, stroke, icon, state/faded, error, warning, information, success, away, feature, verified, highlighted, stable, white, social, illustration, overlay, shadow/gray, blue, purple, orange, green, theme/blue, purple, orange, green.
- `social/*` and `overlay/*` stay raw values, as in Figma (answered 2026-12-02). `fancy/*` and `linear/*` gradients are T-003's.
- **Figma slips, kept exactly as Figma has them** (answered 2026-12-02: "do as we have in figma and like flag there"), listed in `figma-slips.ts`; do not "fix" them in the CSS:
  - `--theme-orange-alpha-10` Light → `alpha/orange/alpha-16`
  - `--state-white-dark` Dark → `teal/400`
  - `--shadow-gray-shadow-8` Dark → `stroke/soft-200` (likely deliberate)
  - `--state-success-light` Dark → `alpha/green/alpha-16`
  - `--state-success-lighter` Dark → `alpha/green/alpha-10`
- No colour value anywhere in code outside `src/theme/colors.css` (acceptance item 3).
- Spacing, type and radius on the page come from UI SDK's defaults (`--ui-spacing` 0.25rem, `--ui-font-size` 0.8125rem, `--ui-line-height` 1.5, `--ui-font-sans`, `--ui-font-mono`, `--ui-radius` 0) until T-002 and T-003 bring AlignUI's.

DS changes: `src/theme/colors.css` (new, 351 tokens). No component added or changed.

## Colours page · `ColoursPage.tsx` + `colours-page.css`

### Layout

An `<article class="cp-page">` in the shell's content area, top to bottom, `--cp-s` = `--ui-spacing` (4 px):
- Padding: 40 px top (`--cp-s` × 10), 80 px bottom (× 20). Gap between sections 64 px (× 16); the page head sits 24 px above the first section (head margin −40 px).
- **Page head**: `h1` "Colours" (font size × 2.5, line height 1.15, weight 600, letter spacing −0.01em), then the lede (font size × 1.15, `--text-sub-600`, max 68ch), 12 px apart.
- **Each section** (`<section id aria-labelledby>`): `h2` (font size × 1.7, line height 1.25, weight 600) and lede (as the page lede), 8 px apart; 24 px to its content. Each section is a size container (`container-type: inline-size`); the ramps size to it, not to the viewport.
- **How colour works** (`#how-colour-works`): an `<ol>` of 4 layer cards, 4 columns, 16 px gap (2 columns at viewport ≤ 720 px). Each card: 12 px top padding under a 2 px `--stroke-strong-950` rule; bold title, a `--text-sub-600` line, the collection name in mono at the bottom. Then the naming note (`--text-sub-600`, max 80ch).
- **Base palette** (`#base-palette`): one ramp per hue: the hue name (mono, weight 600), 8 px, then a grid of steps, 8 px gap.
  - Columns by the section's width: 12 from 724 px, 6 below 724 px, 4 below 340 px. In 12 columns, a hue that starts at 50 leaves its first column empty, so 500 sits under 500 on every ramp; in 6 and 4 columns steps flow from the first column.
  - Each step is one button: swatch (full width, 48 px tall), the step number (weight 600), the live hex (mono, `--text-sub-600`), 4 px apart.
  - Every step stays at least about 53 px wide, so its hex fits and it is well above the 24 px target. At 1440 that is 12 columns (79 px steps), at 390 6 columns (53 px).
- **Alpha colours** (`#alpha`): the alpha and shadow ramps, each 5 columns of steps, laid out `repeat(auto-fill, minmax(288px, 1fr))` with a 24 px row and 32 px column gap: 3 to a row at 1440, 2 around 1024, 1 at 900 and on a phone.
- **Neutral** (`#neutral`): one table, columns Token · Gray · Slate, each value column in the site's mode and theme with its own `data-neutral`.
- **Semantic tokens** (`#semantic`): the flag callout, then one `h3` (mono, weight 600, `id="semantic-<group with / as ->"`) and table per Figma group, in Figma's order; 12 px heading to table, 16 px extra between groups. Columns Token · Light · Dark.
- **Primary** (`#primary`): one table, the 13 primary tokens in the site's theme, columns Token · Light · Dark.
- **Status line**: fixed, centred, 24 px above the bottom of the viewport (see States).

### Tables
- Fixed layout, full width; Token column 34%. Cells 10 px × 16 px padding, 1 px `--stroke-soft-200` bottom border; header row 8 px vertical padding, `--text-sub-600`, weight 500. A visually hidden `<caption>` per table: "Neutral steps in Gray and Slate", "<group> tokens in light and dark", "Primary tokens in the <Theme> theme, light and dark".
- **Each mode column is painted in its own mode**: the column's header and cells carry `data-mode` (and `data-neutral`, `data-theme`) with background `--bg-white-0` and text `--text-strong-950`, so the Dark column is dark on a light page and the Light column light on a dark page.
- **Token cell** (`<th scope="row" id="token-<name>">`): the copy button (the `--<name>` code, then a "Copy" hint), under it the Figma path (`--text-sub-600`, `title="Figma variable"`), then the flag note if the token has one.
- **Value cell**: swatch 32 × 32 px over a checkerboard, 12 px gap, then the alias (`<code>` of the target name, or "Raw value") over the live hex (mono, `--text-sub-600`), then the cell marker if this mode is the flagged one.
- **At viewport ≤ 720 px**: no header row; each row is a 2-column grid: the token cell across the top, the two value cells under it, each value cell prefixed with its column name (`data-label`, `--text-sub-600`), 12 px side padding, the row's bottom border kept.

### Components
Plain elements, no UI SDK component on the page itself (the mock's segmented controls are the shell stand-in's).
- `TokenName`, `ValueCell`, `Swatch`, `LiveHex`, `Ramp`, `ModeTable`, `Section`, `CopyStatus`, as in the mock.
- `LiveHex` reads the colour a token resolves to where it is drawn (`getComputedStyle` on a hidden probe with `background: var(--<name>)`) and writes it the Figma way (`#FB3748`, or `#FB3748 10%` with opacity). Every hex on the page is read this way, never typed, so the page can't show a value the CSS doesn't have.
- `useSite()` follows `data-mode`, `data-neutral` and `data-theme` on `<html>` through a MutationObserver (`useSyncExternalStore`); unknown values fall back to Light, Gray, Blue.

### Tokens used by the page
Colour: `--bg-white-0`, `--bg-weak-50`, `--bg-soft-200`, `--bg-strong-950`, `--text-strong-950`, `--text-sub-600`, `--text-white-0`, `--stroke-soft-200`, `--stroke-strong-950`, `--stroke-white-0`, `--state-success-dark`, `--state-warning-base`. Size and type: `--ui-spacing`, `--ui-font-size`, `--ui-line-height`, `--ui-font-sans`, `--ui-font-mono`, `--ui-radius`. From the shell: `--docs-header-offset`.

- Code in running prose (page lede, layer cards, naming note, flag note) gets a chip: 1 px × 4 px padding, radius `--ui-radius` / 2, `--bg-weak-50`. All other `<code>` (token names, aliases) is bare: no background, colour inherited. This overrides UI SDK's `<code>` style (`--ui-muted`), which is not an AlignUI token.
- Mono text is the font size × 0.92.
- Swatch: a 1 px inset `--stroke-soft-200` ring over the colour; the checkerboard is `--bg-soft-200` / `--bg-white-0`, 8 px squares.

### Sizes (not tokens)
- Every target at least 24 px (WCAG 2.2 2.5.8): `.cp-copy` min height 24 px; ramp steps at least about 53 px wide and 48 px plus labels tall; flag links min height 24 px; the copy-failed field and Close min height 24 px.
- Ramp step swatch 48 px tall; table swatch 32 × 32 px; cell marker square 8 × 8 px; callout and flag rules 2 px.
- Container breakpoints (section width): 724 px and 340 px for the base palette; 288 px minimum per alpha ramp. Viewport breakpoint: 720 px for layer cards and tables.
- Field in the copy-failed status: 32ch wide (max 100%). Status line max width: viewport − 32 px.
- Focus ring: 2 px `--stroke-strong-950`, offset 2 px, on `:focus-visible` (copy buttons, steps, flag links); 2 px `--stroke-white-0` inside the status line.

### Copy
Exact text, as in the mock. `{n}` and `{Name}` are filled live.
- h1: "Colours"
- Page lede: "Every AlignUI colour, {351} tokens taken from the AlignUI Figma variables, live from the code. Components use the semantic tokens; the base palette is what they point at. Select a token to copy it."
- How colour works · lede: "Four layers, each a Figma variable collection. Each layer points at the one before it, so a change to the base palette reaches every component."
  - "Base palette" · "Fixed colours: ramps from 0 or 50 to 950, and their alpha versions. One mode." · `06-Foundations`
  - "Neutral" · "The grey every surface uses: Gray or Slate. Set with `data-neutral`, from the site's Neutral control." · `02-Neutral`
  - "Semantic tokens" · "What components use: background, text, stroke, icon, state and more. Light or dark, set with `data-mode`." · `01-Tokens`
  - "Primary" · "The brand colour: Blue, Purple, Orange or Green. Set with `data-theme`, from the site's Theme control." · `03-Theme`
  - Note: "A code name is the Figma name with `/` turned into `-`: `bg/white-0` is `--bg-white-0`. The Neutral collection's steps take its name first: `950` is `--neutral-950`. Put `data-mode`, `data-neutral` and `data-theme` on `<html>`, or together on one element."
- Base palette · lede: "Each hue from lightest to darkest. Components never use these directly: they use a semantic token that points here."
- Alpha colours · lede: "Hues at 10, 16 and 24% opacity for tints in dark mode, and the faint shadow colours. Shown over a checkerboard so the opacity reads."
- Neutral · lede: "The semantic tokens use these steps, so switching Neutral re-tints every surface, text and stroke. The site is in {Gray}; both are below."
- Semantic tokens · lede: "What components use, in light and dark side by side. Values follow the site's {Gray} neutral and {Blue} theme."
- Primary · lede: "The brand colour components use for primary actions and focus. The site is in the {Blue} theme; switch Theme in the site's controls to see the others."
- Table headers: "Token", "Light", "Dark" (Neutral: "Token", "Gray", "Slate"). Raw value cell: "Raw value".
- Copy hint: "Copy", then "Copied" for 1.6 s after a copy. A ramp step's number reads "Copied" for the same time.
- Callout: "**{5} values differ from the pattern of their group.** They are kept exactly as Figma has them and flagged in their rows:" then one link per slip: "`--<token>` in {Mode}".
- Flag note under the token: "**Differs from the pattern**" / "{Mode}: Figma has `{figmaHas}`. {why} Kept as in Figma." (`why` per slip in `figma-slips.ts`).
- Cell marker: "Differs from the pattern".
- Status, copied: "Copied var(--<name>)".
- Status, copy failed: "Couldn't copy. It's selected below: press ⌘C or Ctrl+C." · field label (screen readers) "Token to copy" · button "Close".
- Accessible names: copy buttons and steps "Copy var(--<name>)".

### States
- **Default**: Light, Gray, Blue. The page has no empty, loading or error state: the tokens are bundled CSS and nothing loads.
- **Site mode, Neutral, Theme**: every swatch, hex, alias and lede follows the shell's attributes live. Light/dark changes the page around the tables; the Light and Dark columns stay in their own modes. Neutral changes every value column and names the site's neutral in the ledes; the Neutral table always shows both. Theme changes the Primary table, its caption and lede.
- **Copied**: the button's hint (or the step's number) reads "Copied" in `--state-success-dark`, and the status line shows "Copied var(--<name>)", both for 1.6 s; a new copy replaces it.
- **Copy failed** (clipboard refused, or no `navigator.clipboard`): the status line stays until closed, with the message, a read-only field holding `var(--<name>)`, focused and fully selected, and Close. Close or Esc closes it and returns focus to the button that copied. Field: `--bg-white-0`, `--text-strong-950`, 1 px `--stroke-soft-200`; Close: 1 px `--stroke-white-0`, `--text-white-0`.
- **Status line, look**: `--bg-strong-950`, `--text-white-0`, 8 px × 16 px padding, text centred (design rule: status messages are centred), 8 px gap.
- **Status line, nothing to say**: stays rendered, with no padding and no background, so the `role="status"` `aria-live="polite"` region is in the accessibility tree before its first message and screen readers announce it (WCAG 2.2 4.1.3). Never `display: none`.
- **Flags**: the 5 slips show three ways: the callout above the Semantic tables, the note under the token name, and the marker in the flagged mode's cell only.
- Dark differs only by tokens: nothing on the page has a dark-only rule.

### Motion and behaviour
- No motion. The status line and the Copied hint appear and leave at once. (The mock's segmented controls slide by UI SDK's default; they are the shell's, not this page's.)
- Select a token (row button or ramp step) to copy `var(--<name>)`.
- The Copy hint shows on hover, on `:focus-visible` and while copied, never as the only way to find the action: the whole token name is the button.
- A flag link goes to `#token-<name>`; the row lands 24 px under the shell's header (`scroll-margin-block: --docs-header-offset + 24 px`), and so do the sections and any focused button.
- Keyboard: shell, then the page in reading order: flag links before the Semantic tables, then each table's copy buttons row by row. In the copy-failed status, field then Close; Esc leaves. Nothing decorative takes focus (swatches and probes are `aria-hidden`).
- No horizontal scroll (checked at 390, 721, 900, 1024 and 1440).

## Fixed while writing this hand-off (after the approval)

From Design QA, 2026-12-02. The approved look at 1440 and 390 is unchanged (step widths measured the same before and after).
- **D-O3**: at 721 to about 900 px, alpha steps fell to 10.8 px wide (under the 24 px target), and from 721 to 1024 px every hex label spilled out of its step. Now the sections are size containers, the alpha ramps sit by `auto-fill, minmax(288px, 1fr)`, and the base palette goes 12 → 6 → 4 columns at 724 and 340 px of section width. Measured: 0 of 189 steps under 24 px and 0 hex labels overflowing at 721, 900, 1024, 1440 and 390; 0 of 167 copy buttons and flag links under 24 px at 721 and 900. At 1024 the base palette now shows 6 columns (its 12 columns were 45 px wide and their hexes overflowed).
- **D-Y3**: the empty status line was `display: none`, so its live region wasn't in the accessibility tree; now it stays rendered with no padding or background (0 × 0, transparent).

## Pictures

1440 × 1024 (1425 wide without the scrollbar), 390 × 780 (phone):
- `colours-top-web-light.jpg`, `colours-top-web-dark.jpg`, `colours-top-web390-light.jpg`, `colours-top-web390-dark.jpg` · page head and How colour works
- `colours-palette-web-light.jpg` · base palette
- `colours-alpha-web-light.jpg`, `colours-alpha-web390-light.jpg` · alpha colours
- `colours-neutral-web-dark.jpg` · Neutral table, site in dark
- `colours-semantic-web-light.jpg`, `colours-semantic-web390-light.jpg` · flag callout and first Semantic tables
- `colours-semantic-slate-purple-web-light.jpg` · Semantic tables with Slate + Purple
- `colours-primary-web-dark.jpg` · Primary, site in dark
- `colours-flags-web-light.jpg`, `colours-flags-web390-light.jpg` · flag notes and markers (state/success rows)
- `colours-flags-web-dark.jpg` · flag on `--theme-orange-alpha-10`, Orange theme, site in dark
- `colours-copied-web-light.jpg` · Copied state
- `colours-copy-failed-web-light.jpg` · Copy failed state
