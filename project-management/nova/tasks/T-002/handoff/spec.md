# T-002 · Typography tokens, text styles and fonts · hand-off

Design approved 2026-12-03 at the design gate, with D-O1 fixed and checked. Build from this file. The approved mock is the starting code, and where the two differ, this file wins. Values were read from the mock's code on 2026-12-03, not from pictures.

- Mock: run `pnpm dev`, then open http://localhost:3400/src/screens/design-preview/T-002/index.html?mode=light&neutral=gray&theme=blue. Add `&fonts=fail` for the font-failed state, `&text=125|150|200` for larger text and `#<section id>` for a direct link. The mock moves the address to `/design-system/typography`. A reload there shows the real site, where Typography still reads Soon, so open the preview address again instead.
- Mock files: `src/screens/design-preview/T-002/`. Delete the whole folder when the build lands.
- Before starting, read the pre-build brief in `T-002.md` › Research (5a) and `research/self-hosted-fonts-fallback-vite.md`. They say how the fonts are served. This file says what the page and the CSS must do.
- Pictures are in this folder, named `typography-<state>[-at-<width>][-text-<n>]-web-<mode>.jpg`. The list is at the end.

## 0 · Where things go

| Mock file | Goes to | Notes |
|---|---|---|
| `typography.css` | `src/theme/typography.css` | Contains the tokens and the 34 text-style classes. Move it with no value changes. Drop "DRAFT" from the header. Its line "Fonts load in fonts.css" (D-Y2) becomes true once you add `src/theme/fonts.css`. Import it in `src/main.tsx` straight after `./theme/colors.css`. |
| (new) `src/theme/fonts.css` | `src/theme/` | Holds the `@font-face` rules for `'Inter'` and `'DM Mono'`, self-hosted per 5a approach 1. Import it in `src/main.tsx` before `typography.css`. The mock loads Google Fonts only so the fonts can be seen. The real site makes no third-party request. |
| `fonts.ts` | `src/screens/design-system/typography/fonts.ts` | Keep `FONTS`, `FontName`, `FontState` and `useFontStates`. Delete `loadFonts` and `GOOGLE`, because bundled `@font-face` rules exist at first render. Keep `?fonts=fail` as a dev-only test aid (see States). |
| `typography/TypographyPage.tsx`, `typography/typography-page.css`, `typography/text-styles.ts`, `typography/typography-outline.ts` | `src/screens/design-system/typography/` | Fix the relative imports (`../../../design-system/docs-parts.tsx` → `../docs-parts.tsx`, `../fonts.ts` → `./fonts.ts`). |
| `main.tsx`: the `Object.assign(pageBySlug('typography')…)` block | `src/screens/design-system/docs-pages.ts`, the `typography` entry | Set `written: true` and `outline: TYPOGRAPHY_OUTLINE`. Keep the summary unchanged: "Every text style, rendered, with its family, size, weight, line height and letter spacing." Set keywords to `['type', 'font', 'text styles', 'inter', 'dm mono', 'fallback']`. Drop `arrives`. |
| `DocsShellDraft.tsx` | `src/screens/design-system/DocsShell.tsx` | Make one change: add `typography: TypographyPage` to `CONTENT`. Nothing else in the draft differs from the shell. |
| `index.html`, the rest of `main.tsx` | nowhere | Preview scaffolding only. |
| `DESIGN.md` › Text styles | `DESIGN.md` | Name the classes (`.text-<figma name>`, the naming rule below) in place of "AlignUI's text styles come with the Typography page (T-002)". Leave the `--docs-type-*` lines alone: swapping them is not this card. |

Not this card: the docs shell keeps its own type, with `--docs-type-*` roles on `--ui-font-sans` and `--ui-font-mono` (T-005 hand-off §0 "Type: D-Y1 roles"). On this page, only the specimens use the AlignUI text styles.

## 1 · Tokens and text styles · `src/theme/typography.css`

The source is the AlignUI Figma file "Align UI ✦ Design System [2.0] (Copy) UISDK". Its text styles were read through figwright `get_styles` and compared live by Check on 2026-12-03: 34 of 34 equal, 0 differ (`tasks/T-002/figma/text-styles.md`). The file has no type variables, so each token is a value its styles use.

**Naming.** Every token is its kind plus its Figma value: `--font-size-16` is 16 px. A minus sign becomes `minus-` and a decimal point becomes `-`: `--letter-spacing-minus-1-1` is −1.1%. A text-style class is `text-` plus the Figma name, lower-cased, with each `/` and space turned into `-`: `Label/X Large` → `.text-label-x-large`. The same rule is `classOf()` in `text-styles.ts`.

**Units.** Sizes and line heights are in rem (16 px = 1rem), so text follows the browser's text size. Letter spacing is in em, which is the Figma percentage of the size divided by 100.

Tokens on `:root`, with the number of styles that use each:

| Kind | Tokens |
|---|---|
| Families | `--font-family-inter`: `'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif` (30 styles) · `--font-family-dm-mono`: `'DM Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace` (4) |
| Optical size (opsz) of the variable Inter | `--font-opsz-inter` 14 (18 styles, Figma "Inter") · `--font-opsz-inter-variable` 26 (6, Figma "Inter Variable") · `--font-opsz-inter-display` 32 (6, Figma "Inter Display") |
| Sizes | `--font-size-10` 0.625rem (1) · `-11` 0.6875rem (1) · `-12` 0.75rem (4) · `-13` 0.8125rem (2) · `-14` 0.875rem (4) · `-16` 1rem (4) · `-18` 1.125rem (4) · `-20` 1.25rem (2) · `-24` 1.5rem (4) · `-32` 2rem (2) · `-40` 2.5rem (2) · `-48` 3rem (2) · `-56` 3.5rem (2) |
| Line heights | `--line-height-12` 0.75rem (1) · `-16` 1rem (5) · `-20` 1.25rem (6) · `-24` 1.5rem (6) · `-28` 1.75rem (2) · `-32` 2rem (6) · `-40` 2.5rem (2) · `-48` 3rem (2) · `-56` 3.5rem (2) · `-64` 4rem (2) |
| Weights | `--font-weight-400` (7, Regular) · `-500` (21, Medium) · `-550` (6, Inter Variable Medium) |
| Letter spacing | `--letter-spacing-minus-1-5` −0.015em (6) · `-minus-1-1` −0.011em (2) · `-minus-1` −0.01em (6) · `-minus-0-6` −0.006em (5) · `-minus-0-5` −0.005em (3) · `-0` 0 (8) · `-2` 0.02em (1) · `-4` 0.04em (1) · `-6` 0.06em (2) |

**Text styles.** There are 34 classes. Each sets `font-family`, `font-size`, `line-height`, `font-weight`, `letter-spacing` and `font-variation-settings` from the tokens and nothing else: no colour and no margin. Subheading also sets `text-transform: uppercase`. DM Mono styles set `font-variation-settings: normal`. The table below is in Figma values: size / line height px, weight, letter spacing %, then the opsz token.

| Group | Styles |
|---|---|
| Title (Inter Display, opsz 32, 500) | H1 56/64 −1 · H2 48/56 −1 · H3 40/48 −1 · H4 32/40 −0.5 · H5 24/32 0 · H6 20/28 0 → `.text-title-h1-title` … `.text-title-h6-title` |
| Label (Inter, opsz 14, 500) | X Large 24/32 −1.5 · Large 18/24 −1.5 · Medium 16/24 −1.1 · Small 14/20 −0.6 · Compact 13/20 −0.6 · X Small 12/16 0 → `.text-label-x-large` … `.text-label-x-small` |
| Paragraph (Inter, opsz 14, 400) | the same six sizes, line heights and letter spacing as Label → `.text-paragraph-x-large` … `.text-paragraph-x-small` |
| Subheading (Inter, opsz 14, 500, capitals) | Medium 16/24 6 · Small 14/20 6 · X Small 12/16 4 · 2X Small 11/12 2 → `.text-subheading-medium`, `-small`, `-x-small`, `-2x-small` |
| DM Mono (500) | Medium 16/24 0 · Small 14/20 0 · X-Small 12/16 0 · 2X-Small 10/16 0 → `.text-dm-mono-medium`, `-small`, `-x-small`, `-2x-small` |
| Landing Title (Inter, opsz 26, 550) | H1 56/64 −1 · H2 48/56 −1 · H3 40/48 −1 · H4 32/40 −0.5 · H5 24/32 −0.5 · H6 20/28 −0.6 → `.text-landing-title-h1-title` … `-h6-title` |
| Docs (Inter, opsz 14) | Label 18/32 500 −1.5 · Paragraph 18/32 400 −1.5 → `.text-docs-label`, `.text-docs-paragraph` |

Subheading capitals: figwright's style read does not return text case. All 175 uses in the file are UPPER, and the file's guideline says "Subheadings are capitalized".

**Fonts** (`src/theme/fonts.css`). Inter is one variable font covering weights 100 to 900 and optical sizes 14 to 32, and it serves Figma's Inter, Inter Display and Inter Variable. DM Mono is a single weight, 500. Both use `font-display: swap`. The `@font-face` family names must be exactly `'Inter'` and `'DM Mono'`, because the tokens, `FONTS` and `useFontStates` look them up by those names. Which files and package to use, the preload, and a size-adjusted fallback face against layout shift are 5a's (approach 1). If you add `'Inter Fallback'`, put it right after `'Inter'` in `--font-family-inter`, update the same stack text in `FONTS[0].fallback`, and change nothing else on the page.

DS changes: `src/theme/typography.css` (new: 2 families, 3 optical sizes, 13 sizes, 10 line heights, 3 weights, 9 letter spacings, 34 text-style classes) and `src/theme/fonts.css` (new). No colour token is added or changed. No component is added or changed.

## 2 · Typography page · `/design-system/typography` · `TypographyPage`

Pictures: `typography-default-web-{light,dark}.jpg` and every other `typography-*.jpg` here.

### Layout
An `<article class="dp-page tp-page">` sits in the T-005 shell's content area. Page metrics, `DocsPageHeader`, `DocsSection` and `SpecTable` are T-005's (done/T-005/handoff/spec.md §11), unchanged. Spacing uses `--s`, UI SDK's 4 px step, until T-003's spacing tokens land. From top to bottom:

1. **Page header** (`DocsPageHeader`): h1 "Typography" and the lede. Below the lede, the fallback notice appears only while a font has failed (see States).
2. **How type works** (`#how-type-works`, `DocsSection`): an `<ol class="tp-layers">` with three rows. A 1 px `--stroke-soft-200` rule sits above the list and under each row. Each row has padding-block 12 and is a grid with a 160 px name column (`--s` × 40), a 16 px column gap, and baseline alignment. The name is bold (`<b>`, 600, preceded by a counter "1. " in 400 `--text-sub-600`) and the line next to it is `--text-sub-600`. Then a `.dp-note` with the naming rule.
3. **Text styles** (`#text-styles`): seven groups, in this order: Title, Label, Paragraph, Subheading, DM Mono, Landing Title, Docs. The order follows the file's overview, then the two groups the overview doesn't show. Groups are 40 apart. Each group has:
   - a head: an `h3` with `id="styles-<group id>"` (ids `title`, `label`, `paragraph`, `subheading`, `dm-mono`, `landing-title`, `docs`), then its lede (`--text-sub-600`, max 80ch), 4 px apart, and 8 px to the list;
   - a `<ul class="tp-styles">` with a 1 px `--stroke-soft-200` rule above it and one `<li class="tp-style">` per style. Each row has padding 20 top and 24 bottom, a rule under it, and a 12 px gap between:
     - **Name line**: the copy button (the code name in `<code>`, with the class dot drawn by `::before` and not part of the text, then a "Copy" hint, 8 apart), then the Figma name (`--text-sub-600`, `title="Figma text style"`). The line wraps, with a 16 px column gap.
     - **Specimen**: a `<p>` that has the style's own class plus `tp-specimen`, which only sets `--text-strong-950`, margin 0 and `overflow-wrap: break-word`. Its text is the Figma file's own pangram, "The quick brown fox jumps over the lazy dog.", kept in one constant (`SAMPLE`).
     - **Values**: a `<dl>` laid out as a wrapping flex row, with gaps of 4 between rows and 24 between items and 6 inside each item. It uses `--docs-type-small` and `font-variant-numeric: tabular-nums`. Each `dt` is `--text-sub-600` and each `dd` is `--text-strong-950`. The rem/em part of a value is `--text-sub-600`.
     - **Differs line**: shown only when a value differs from Figma (see Behaviour).
4. **Fonts and fallback** (`#fonts`): a `SpecTable` with the columns Font · Figma families · Loads · Status · Fallback and one row per entry in `FONTS`.
5. **Type tokens** (`#type-tokens`): five token tables, 40 apart. Each has an `h3` (ids `tokens-families`, `tokens-sizes`, `tokens-line-heights`, `tokens-weights`, `tokens-letter-spacing`) 8 px above a `SpecTable` with the columns Token · Value · Figma · Styles. The rows are built from `TEXT_STYLES` (unique values, sorted), and the Styles count is worked out from the data. The last column uses tabular numbers.
6. **Copy status line**: fixed, 24 above the bottom of the viewport and centred. Its max width is the viewport minus 32, with `box-sizing: border-box`. Padding is 8 × 16, on `--bg-strong-950` with `--text-white-0`, text centred. It uses `role="status"` and is hidden (`display: none`) while empty.

Group h3s and token-kind h3s use `scroll-margin-block-start: --docs-header-offset + 24`, and so do copy buttons (`scroll-margin-block`).

### Under 45em (720 px at default text size)
The page changes only its layout. The shell stacks as T-005 specifies: a header with Menu and Search, the On this page bar, and one column.
- How type works: each row stacks its name over its line (one column, 4 row gap).
- Every `SpecTable` with 3 or more columns stacks each row (T-005). On this page, inside `@media (width < 45em)` only: `.tp-page .dp-table[data-stack] tbody th` gets `white-space: normal; overflow-wrap: anywhere`, and `code` inside gets `overflow-wrap: anywhere`, so a token name breaks at its hyphens first. The shared nowrap rule made the table scroll sideways at 200% on 360 px.
- **D-O1 (fixed after QA):** `.tp-font-state` is `white-space: nowrap` in the wide table and `white-space: normal` under 45em, so "Didn't load" wraps in its 104 px column at 320 px with 200% text. Picture: `typography-font-failed-fonts-at-320-text-200-web-light.jpg`.
- The On this page list (16 entries) scrolls inside its sheet.
- Breakpoints are em only. The page adds no px media query.

### Components
- `DocsPageHeader`, `DocsSection`, `SpecTable` come from `docs-parts.tsx`, unchanged.
- UI SDK `Button` (default variant) is used once, for "Reload the page" in the fallback notice.
- The page's own components, as in the mock: `StyleName` (the copy button), `StyleRow`, `FallbackNotice`, `TokenTable`, and the hook `useCopy`. Data comes from `text-styles.ts` (`TEXT_STYLES`, `GROUPS`, `classOf`, `groupOf`, `OPSZ`, `FONT_OF`) and `fonts.ts` (`FONTS`, `useFontStates`).
- `TYPOGRAPHY_OUTLINE` (`typography-outline.ts`) lists How type works, Text styles (with its 7 groups at level 3), Fonts and fallback, and Type tokens (with its 5 kinds at level 3). The shell's On this page and Search read from it.

### Tokens used by the page
- Colour: `--text-strong-950`, `--text-sub-600`, `--text-white-0`, `--stroke-soft-200`, `--bg-weak-50`, `--bg-strong-950`, `--state-success-dark` (Copied hint), `--state-error-dark` (failed status, failed Family value, Differs line).
- Type: page text uses the shell's roles (`--docs-type-small` on the values; everything else is the shell's default and `DocsSection` roles). Specimens use the 34 text-style classes and nothing else.
- Spacing: `--s`.
- From the shell: `--docs-header-offset`, and the focus ring `--docs-focus`, a 2 px `--stroke-strong-950` drawn by `.ds-site :focus-visible`.
- Raw `font-weight: 600` on `.tp-layers b` and `.tp-notice b` matches the shell's own bold (D-Y1, 🟡). It moves onto a text style when the shell's roles do, which is not this card.
- Dark mode changes no rule: the same tokens apply under `data-mode="dark"`. Lowest text contrast measured is 6.0:1. Error text in dark is 6.4:1.

### Sizes (not tokens)
- Copy button: min height 24 px (WCAG 2.2 2.5.8), max width 100%. The code name wraps anywhere.
- How type works: name column 160 px (`--s` × 40) at 45em and wider.
- Fallback notice: 12 top margin, padding 20 × 24, 8 gap, 1 px `--stroke-soft-200` border on `--bg-weak-50`, text centred, paragraphs max 64ch, the Reload button 4 below the text.
- Status line: bottom 24, padding 8 × 16, max width viewport − 32 px.

### Copy
The exact text from the mock. `{n}` is filled in from the data (34).
- h1: "Typography"
- Page lede: "Every AlignUI text style, {34} taken from the AlignUI Figma text styles, rendered from the code with the values the browser gives it. Select a style's code name to copy it." (This is the approved wording. For D-Y3, see Open questions.)
- How type works · lede: "Three layers, each made from the one before it, so a change to a token reaches every style that uses it."
  1. "Fonts" · "Inter, one variable font for Figma's Inter, Inter Display and Inter Variable, and DM Mono. Each has a system fallback."
  2. "Type tokens" · "One token for each family, optical size, size, line height, weight and letter spacing the styles use."
  3. "Text styles" · "{34} classes, each built from the tokens and named after its Figma style."
  - Note: "A style's code name is `text-` plus its Figma name lower-cased, with `/` and spaces turned into `-`: `Label/X Large` is `.text-label-x-large`. Put the class on the element, and take its colour from a colour token: a text style sets only the type. Sizes below are Figma pixels at the browser's default text size, with the `rem` the code uses, so text grows with the reader's text size."
- Text styles · lede: "Grouped as in Figma. Each shows its code and Figma names, the style rendered, and the values the browser renders it with."
- Group ledes:
  - Title: "Headings, H1 to H6, each a level of importance. Inter Display, weight 500."
  - Label: "Names and identifies elements. Weight 500 sets labels apart from paragraphs."
  - Paragraph: "Body text and explanations, at weight 400 for comfortable reading."
  - Subheading: "Breaks content into sections. Set in capitals, with wide letter spacing."
  - DM Mono: "Monospaced text in DM Mono, weight 500."
  - Landing Title: "Title's sizes in Inter Variable at optical size 26, weight 550."
  - Docs: "The styles the AlignUI Figma file sets its own guideline pages in."
- Value labels: "Family", "Size", "Line height", "Weight", "Letter spacing", and "Case" (Subheading only, value "Capitals").
- Value formats: "16 px · 1rem", "24 px · 1.5rem", "500", "−1.1% · −0.011em". Minus signs are U+2212, and every computed number is rounded (2 places; em to 4).
- Family value: the Figma family name ("Inter", "Inter Display", "Inter Variable", "DM Mono"). When its font failed: "System font (Inter didn't load)" or "System font (DM Mono didn't load)".
- Differs line: "**Differs from Figma:** size 18 (Figma 16), line height …, weight …, letter spacing …% (Figma …%), optical size … (Figma …), capitals (Figma: as typed)." Today no row shows it.
- Fonts and fallback · lede: "Each font shows as soon as it arrives. Until then, and if it never does, text shows in the fallback at the same size, weight, line height and letter spacing, so only the letter shapes change."
  - Caption (visually hidden): "AlignUI fonts, whether each has loaded, and their fallbacks"
  - Rows: "Inter" · "Inter, Inter Display, Inter Variable" · "Variable: weight 100 to 900, optical size 14 to 32" · status · `<code>` stack. "DM Mono" · "DM Mono" · "Weight 500" · status · `<code>` stack.
  - Status: "Loading" (`--text-sub-600`), "Loaded" (inherits), "Didn't load" (`--state-error-dark`).
- Type tokens · lede: "Every value the text styles use, one token each, with the number of styles that use it. A token is its kind plus its Figma value."
  - h3s: "Families and optical size", "Sizes", "Line heights", "Weights", "Letter spacing". Captions: "<h3> tokens".
  - Figma column: families "Inter, Inter Display, Inter Variable" / "DM Mono"; opsz "<family>, optical size <n>"; sizes and line heights "<n> px"; weights "Regular" (400), "Medium" (500), "Medium, Inter Variable" (550); letter spacing "<n>%".
- Fallback notice: "**Inter didn't load,** so this page shows the system font in its place." When both fonts fail: "**Inter and DM Mono didn't load,** so this page shows the system font and the system monospace font in their place." Second line: "Sizes, weights, line heights and letter spacing still follow the tokens. Letter shapes and widths don't match Figma until the font loads." Button: "Reload the page".
- Copy hint: "Copy", which becomes "Copied" for 1.6 s.
- Status line: "Copied text-label-x-large" after a copy. If the copy was refused: "Couldn't copy. The name is selected: press ⌘C or Ctrl+C."
- Accessible name of each copy button: "Copy text-<name>".

### States
- **Default (fonts loaded)**: Light, Gray, Blue. The Fonts table reads "Loaded" for both fonts. Pictures: `typography-default-web-light.jpg`, `-styles-`, `-subheading-mono-`, `-fonts-`, `-tokens-`, and at 390, 360 and 320.
- **Dark**: the same page under `data-mode="dark"`, from the shell's control. Only token values change. Pictures: `typography-{default,styles}-web-dark.jpg`, `-at-390-web-dark.jpg`.
- **Fonts loading**: each font reads "Loading" in the Fonts table. Specimens show the fallback stack (`font-display: swap`) at the token sizes, and there is no notice. Family values show the Figma family. Pictures: `typography-fonts-loading-web-light.jpg` and `typography-fonts-loading-at-390-web-light.jpg` (new for this hand-off; the fonts were held by a server that never answers).
- **Font failed** (dev test aid `?fonts=fail`, or a font file that 404s): the fallback notice appears under the page header (role="status", centred). Each affected row's Family reads "System font (<font> didn't load)" in `--state-error-dark`, and the Fonts table status reads "Didn't load". Sizes and the rest of the values are unchanged. Pictures: `typography-font-failed-web-{light,dark}.jpg`, `-font-failed-styles-`, `-font-failed-fonts-web-light.jpg` (new), `-font-failed-at-390-web-{light,dark}`, `-font-failed-at-320-text-200-`, `-font-failed-fonts-at-320-text-200-` (new, the D-O1 fix).
  - `?fonts=fail` on the real site is dev only, inside the `import.meta.env.DEV` branch of `src/main.tsx` next to `textSizeFromUrl()`. It injects `@font-face` rules for `'Inter'` and `'DM Mono'` (weight 100 900, swap) pointing at a file that isn't there, after `fonts.css`, so the browser falls back exactly as it would for real.
  - A font that never loads still leaves the page usable, and Reload is the only action.
- **Direct link** (`/design-system/typography#<id>`, any outline id, for example `#styles-paragraph`): the heading lands 24 px under the bars at 100% text and 48 px under at 320@200, with focus on it (the shell's `landOn`). Pictures: `typography-direct-link-web-light.jpg`, `-direct-link-at-390-`.
- **On this page open** (under 45em): the shell's sheet lists the 16 entries and scrolls inside. Picture: `typography-on-this-page-open-at-390-web-light.jpg`.
- **Copied**: the hint reads "Copied" in `--state-success-dark` and the status line says "Copied <name>", both for 1.6 s. A new copy replaces the old one.
- **Copy refused** (clipboard refused, or no `navigator.clipboard`): the code name is selected as text (`selectAllChildren`, without the dot), and the status line says "Couldn't copy…". It stays until the selection moves or Esc is pressed. Picture: `typography-copy-refused-at-390-web-light.jpg`.
- **Larger text** (125–200%): everything is in rem/em. At 360–1440 with 100–200% text there is no sideways scroll, and no target is under 24 px. Pictures: `-at-390-text-200-`, `-at-320-text-200-`, `-at-360-text-200-`.
- The page has no empty or error state of its own, because the data is bundled.

### Motion and behaviour
- Nothing moves. The Copy hint, the status line and the notice appear and leave at once (opacity switch, no transition).
- **Live values.** Each row reads its specimen's `getComputedStyle` once, after layout. The values shown are what the browser renders: size and line height in Figma px at the default text size (`px × 16 / root size`) with the rem the code uses, letter spacing as % of the size with the em, weight, opsz from `font-variation-settings`, and case. They are compared with the Figma data in `text-styles.ts`. Any mismatch prints the Differs line (letter spacing tolerates 0.05%). This is the page's proof of acceptance item 1, so never type a value into the page.
- **Font status** comes from `useFontStates` (`useSyncExternalStore` over `document.fonts`). It calls `document.fonts.load('500 1rem "<name>"')` for each font, so a font that no visible text uses still reports, and it listens to `loadingdone` and `loadingerror`. A font counts as loaded once any face of it is loaded. It counts as failed when it was tried and nothing is loading or loaded. Otherwise it is loading. The notice and the Family cells follow it live.
- **Copy**: activating the whole code name copies the class name without the dot (`text-label-x-large`). The hint shows on hover (only in `@media (hover: hover)`), on `:focus-visible` and while copied, so it is never the only way to find the action.
- **Keyboard**: the shell comes first, then the page in reading order: each style's copy button from top to bottom, and "Reload the page" in the failed state (after the header, before the first copy button). Esc clears the copy-refused note. Nothing decorative takes focus.
- **Back**: the page has no overlay of its own. The shell's Menu, Search and On this page close on popstate (T-005).

## 3 · Checks for Build
- `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` must pass. Build should add a unit test: the 34 `.text-*` selectors in `src/theme/typography.css` (read with `?raw`) equal `TEXT_STYLES.map(s => classOf(s.figma))`.
- On the real page at 1440, all 34 rows show and 0 show the Differs line. With `?fonts=fail`, the notice shows and 34 of 34 Family cells name the fallback.
- Walk 1440, 1025, 721, 390, 360 and 320 at 100 and 200% text, light and dark, plus `?fonts=fail` at 320@200. Check for no sideways scroll, no target under 24 px, and that the Fonts table's `scrollWidth` equals its `clientWidth`.
- Fonts: in `dist/`, only self-hosted files are requested and Google is never contacted. Do a throttled load for the swap (5a pitfalls).

## Open questions for Nova
- None block the build. Three 🟡 notes from Design QA are not in the approved design, so build as approved unless the team takes them:
  - D-Y3 is the lede wording. Check suggested "All 34 AlignUI text styles from the Figma file, rendered from the code with the values the browser gives them."
  - D-Y4 means pinning opsz on the self-hosted Inter face only (in `@font-face`), so the fallback isn't pinned to 14, 26 or 32. This is Build's choice in fonts.css. If it is taken, the classes keep `font-variation-settings` only where the face needs it, and the page's live opsz read must still report Figma's value.
  - D-Y5 means letting the Fonts table's fallback stack break only after its commas.
- Unverified: whether the Figma styles set OpenType features (ss/cv). See T-002.md › Design QA. One official `get_design_context` on a Subheading node settles it, and it only matters if it would change 5a's choice of package.

## Pictures (31: 27 from the approved gate, reused; 4 shot for this hand-off)

1440 × 900 (light unless named):
- `typography-default-web-light.jpg`, `typography-default-web-dark.jpg`: page header and How type works
- `typography-styles-web-light.jpg`, `typography-styles-web-dark.jpg`: Title and Label rows
- `typography-subheading-mono-web-light.jpg`: Subheading (capitals) and DM Mono
- `typography-fonts-web-light.jpg`: Fonts and fallback, both Loaded
- `typography-fonts-loading-web-light.jpg` (new): Fonts table, both Loading, no notice
- `typography-tokens-web-light.jpg`: Type tokens
- `typography-direct-link-web-light.jpg`: `#styles-paragraph` landed under the header
- `typography-font-failed-web-light.jpg`, `typography-font-failed-web-dark.jpg`: notice under the page header
- `typography-font-failed-styles-web-light.jpg`: rows with "System font (… didn't load)"
- `typography-font-failed-fonts-web-light.jpg` (new): Fonts table, both "Didn't load", status on one line

390 × 844, 360 × 780, 320 × 568:
- `typography-default-at-390-web-light.jpg`, `typography-default-at-390-web-dark.jpg`, `typography-default-at-390-text-200-web-light.jpg`, `typography-default-at-320-web-light.jpg`
- `typography-styles-at-390-web-light.jpg`, `typography-styles-at-390-web-dark.jpg`, `typography-styles-at-360-web-light.jpg`, `typography-styles-at-320-text-200-web-light.jpg`
- `typography-tokens-at-390-web-light.jpg`, `typography-tokens-at-360-text-200-web-light.jpg`: stacked token tables, names wrapping
- `typography-fonts-loading-at-390-web-light.jpg` (new): stacked Fonts table, Loading
- `typography-font-failed-at-390-web-light.jpg`, `typography-font-failed-at-390-web-dark.jpg`, `typography-font-failed-at-320-text-200-web-light.jpg`
- `typography-font-failed-fonts-at-320-text-200-web-light.jpg` (new): D-O1, "Didn't load" wrapping in its column, no sideways scroll (table 256 of 256)
- `typography-direct-link-at-390-web-light.jpg`, `typography-on-this-page-open-at-390-web-light.jpg`, `typography-copy-refused-at-390-web-light.jpg`
