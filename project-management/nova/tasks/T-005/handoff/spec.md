# T-005 · Hand-off · Docs shell, its pages and the component page template

Approved: design, 2026-12-03 by Hamna Amir ("Approve"). Written from the approved mock, `src/screens/design-preview/T-005/` (read from its code, not from pictures). Build starts each file from the mock's code; where this spec and the code differ, this spec wins.

Mock to compare against: `pnpm dev`, then `http://localhost:3400/src/screens/design-preview/T-005/index.html?page=<slug>#<section>&mode=light&neutral=gray&theme=blue`. Pictures: this folder, 36 JPGs taken from the approved mock on 2026-12-03 (index at the end).

---

## 0 · What Build does beyond the screens

### Routes: replace the pathname switch in `src/App.tsx`
- The site lives at **`/design-system`**: `/design-system` opens **Overview**; every other page is **`/design-system/<slug>`**, and a section is **`#<section id>`** on it (`/design-system/colours#semantic`). `/design-system/overview` follows the same pattern and opens Overview too; every link writes `/design-system` for it.
- Slugs, in rail order: `overview`, `colours`, `typography`, `spacing`, `radius`, `shadows`, `ui-sdk-theming`, `component-page-template`. Any other slug under `/design-system/` opens **Not found** inside the shell (section 10). A trailing slash opens the same page (the current `App.test.tsx` checks this for Colours; keep it).
- `src/App.tsx` drops its `PAGES` switch (and its `shortcut:` comment): any path under `/design-system` renders `DocsShell`. Anything outside `/design-system` keeps what it renders today.
- The mock's `route.ts` holds all the routing. Only `hrefFor` and the slug read change: `hrefFor(slug, section)` returns `/design-system` for `overview`, otherwise `/design-system/<slug>`, then `#<section>` if given. `useRoute` reads the slug from `location.pathname` (empty → `overview`) and the section from `location.hash`. `navigate` (pushState plus one event), `onLinkClick` (a plain click stays in the page; ⌘/Ctrl/Shift/Alt/middle click is left to the browser) and Back/Forward (popstate) stay as they are.
- The page title on every move: `<page label> | AlignUI design system`; not found: `No page here | AlignUI design system`.
- After a move the shell scrolls to the section **twice**, now and on the next frame (Colours fills in values after its first render and grows), or to the top when there is no section. On every move after the first load, focus goes to the section's heading, or the page `h1` when there is none (`tabindex="-1"`, no ring). The first load moves no focus.
- Production build: `pnpm build` must ship the shell and its pages (Acceptance 1). The mock's own entry (`index.html`, `main.tsx`) is not shipped.

### Appearance before first paint
- The inline script in the mock's `index.html` (reads `localStorage['alignui-docs-appearance']`, sets `data-mode`, `data-neutral` and `data-theme` on `<html>`) moves into the root `index.html` `<head>`, before the app's script, so a saved Dark or Slate never flashes light Gray. It must stay the same as `appearance.ts`. Keep both in step when either changes.
- Mock-only helpers that do **not** ship: `startFromUrl()` (`?mode= &neutral= &theme= &forget`) in `appearance.ts`, and `text-size.ts` (`?text=` and `window.__docsTextSize`, a test aid for larger text). The shipped site applies saved values with `apply()` alone. Build may keep the URL helpers for its own tests as long as nothing in production reads them.

### The Colours page fix (T-001's product code), for Acceptance 8
The mock's `colours-page-draft.css` holds two rules that stop the Colours page scrolling sideways at 320 px with 200% text (it was 339 px wide). Move both into `src/screens/design-system/colours/colours-page.css`, without the mock's `.ds-main` prefix, then delete `colours-page-draft.css` and its import in `DocsShell.tsx`:
```css
.cp-page { overflow-wrap: break-word; }    /* add to the existing .cp-page rule */
.cp-flag code { overflow-wrap: anywhere; } /* a rule of its own: in a grid track sized to its content, only "anywhere" lowers the minimum */
```
`break-word` breaks only a word that can't fit, so nothing moves at sizes that already fit. The Colours page already keeps its anchors clear of `--docs-header-offset`. Leave that as it is.

### Type: D-Y1 roles → AlignUI text styles
Until T-002 lands, every text size in the docs is one of six role variables, multiples of UI SDK's `--ui-font-size` (13 px), so they follow the browser's text size. When T-002 lands, each variable becomes its AlignUI text style in one change (sizes grow 1–2 px where the Figma file is larger). Figma file read 2026-12-03 (figwright `get_styles`).

| Variable | Now | Used for | AlignUI text style |
|---|---|---|---|
| `--docs-type-title` | 2.5× · 32.5 px · 600 · lh 1.15 · −0.01em | page `h1`, the template's sample title | Title/H4 Title 32/40 |
| `--docs-type-section` | 1.7× · 22 px · 600 · lh 1.25 | section `h2` | Title/H5 Title 24/32 |
| `--docs-type-brand` | 1.25× · 16 px · 700 · −0.01em | "AlignUI" in the header | Label/Medium 16/24 |
| `--docs-type-lead` | 1.15× · 15 px | ledes, search input, Menu title; `h3` at 600 | Paragraph/Medium 16/24 (`h3` and Menu title: Label/Medium) |
| body | `--ui-font-size` · 13 px · lh 1.5 | body text | Paragraph/Compact 13/20 (500–600 text: Label/Compact) |
| `--docs-type-small` | 0.92× · 12 px | rail and group labels, Soon, search meta and keys, code in lists, tables and code blocks | Paragraph/X Small 12/16; labels Label/X Small 12/16; code DM Mono/X-Small |
| `--docs-type-key` | 0.85× · 11 px | ⌘K and the keys footer's keycaps | DM Mono/X-Small 12/16 (the file has no 11 px mono) |

No other `font-size` may appear in the docs CSS.

### Build's own work: no design in this hand-off
- **`DESIGN.md`** at the project root (Acceptance 9): how tokens, text styles and components are used. Overview's "Using the system" section shows three rules (section 7) and says "The full rules are in `DESIGN.md` at the root of the repository". Those three rules must say the same as `DESIGN.md`. If `DESIGN.md` words them differently, change Overview's copy to match it.
- **The coverage test** (Acceptance 10): fails when a component in `src/components/ui` (empty today, `.gitkeep` only) has no docs page. Every docs page comes from the one registry, `docs-pages.ts` (`DOCS_PAGES`): rail, Menu, search, Overview and On this page all read it. A component page is an entry in group `components` with `written: true`. How the test matches a component to its entry is Build's call.

### Where things go
The docs-site parts are not design-system components: they go with the docs site (for example `src/screens/design-system/`, next to `colours/`), **not** in `src/components/ui`. The mock folder is deleted when the build lands. **DS changes: none** to tokens (`src/theme`) or `src/components/ui`.

| Mock file | Holds |
|---|---|
| `DocsShell.tsx` | the shell, its Menu (`MenuButton`), page switch, scroll and focus after a move |
| `DocsRail.tsx` | the rail (also inside the Menu) |
| `DocsToc.tsx` | On this page: `DocsToc` (outline, from 80em) and `DocsTocBar` (pinned bar, under 80em), `useActiveSection` |
| `DocsSearch.tsx` | search: trigger, dialog, results |
| `AppearanceControls.tsx`, `appearance.ts` | mode, neutral and theme controls; saved choice |
| `docs-pages.ts` | the page registry, groups, outlines |
| `docs-parts.tsx` | page template parts: `DocsPageHeader`, `DocsSection`, `DocsExample`, `CodeBlock` (+ Copy), `StateGrid`, `UsageLists`, `Guidance`, `SpecTable` |
| `pages.tsx` | Overview, Not written, Not found and the template page, with all their copy (approved; do not reword) |
| `icons.tsx` | 9 outline icons, 24 grid, 1.5 stroke, `currentColor`, sized in em |
| `docs-shell.css`, `docs-page.css` | all styles |

### Shared values (`docs-shell.css` `:root`)
`--s` = `--ui-spacing` (0.25rem, 4 px). Every size below is a multiple of `--s` unless named.

| Variable | Value | What |
|---|---|---|
| `--docs-header-height` | `--s` × 14 (56 px) | header, without its 1 px rule |
| `--docs-header-bottom` | header + 1 px | where the rail, the outline and the bar pin |
| `--docs-header-offset` | header-bottom; under 80em + `--docs-tocbar-height` + 1 px | what every anchor keeps clear of (Colours reads it) |
| `--docs-tocbar-height` | `--s` × 11 (44 px) | the On this page bar |
| `--docs-rail-width` | `--s` × 60 (240 px) | rail track and header's first track |
| `--docs-toc-width` | `--s` × 52 (208 px) | outline track |
| `--docs-gap` | `--s` × 12 (48 px) | between tracks |
| `--docs-gutter` | `--s` × 8 (32 px); under 64em `--s` × 4 (16 px) | page side padding |
| `--docs-tocbar-inset` | under 80em 0; under 64em = gutter | the bar's list row inset |
| `--docs-focus` | 2 px solid `--stroke-strong-950`, offset 2 px | every `:focus-visible` in the site |

### Widths
Breakpoints are **em** (never px) because every size inside is rem: larger browser text steps the layout down instead of pushing it sideways.

| Width | Layout |
|---|---|
| ≥ 80em (1280 px at 100%) | 3 tracks: rail 240 · content · outline 208, gap 48, gutter 32 |
| 64em–80em (1024–1279) | rail · content; On this page becomes the pinned bar in the content column; search shrinks to icon + ⌘K |
| < 64em (under 1024) | one column; Menu + brand + Search icon in the header; rail and appearance in the Menu; gutter 16 |
| < 45em (under 720) | page content stacks (Overview list, code Copy row, 3+ column tables, empty-state actions) |
| < 20em (under 320, or 390 from 125% text) | the bar names only the section; the search sheet's field and results take two rows |

At 125% text the 3 tracks need 1600 px, at 200% 2560 px. No width from 320 px up, at 100–200% text, scrolls sideways (walked at 23 widths × 4 text sizes × 5 pages).

### Colour tokens used (all from `src/theme/colors.css`, no raw colour anywhere)
`--bg-white-0`, `--bg-weak-50`, `--bg-soft-200`, `--bg-strong-950`, `--text-strong-950`, `--text-sub-600`, `--text-white-0`, `--stroke-soft-200`, `--stroke-sub-300`, `--stroke-strong-950`, `--overlay-overlay-gray` (`--overlay-overlay-slate` when Neutral is Slate), `--shadow-gray-shadow-8`, `--primary-base`, `--neutral-300`, `--neutral-700`, `--state-success-base`, `--state-success-dark`, `--state-error-base`, `--state-error-dark`. Dark mode changes no rule: it is the same tokens under `data-mode="dark"`. Radius: `--ui-radius` (0 today). Fonts: `--ui-font-sans`, `--ui-font-mono`.

**Selected is always inverted:** `--bg-strong-950` fill with `--text-white-0` text, in the Light/Dark control, the picker lists and the highlighted search result. Never a tint alone.

---

## 1 · Shell · header · `DocsShell.tsx`, `docs-shell.css`
Layout: `Skip to content` link (first Tab stop, fixed 8 px from the top-left corner, shown only while focused, `--bg-strong-950` / `--text-white-0`, padding 8 × 12) → sticky header (z 20, `--bg-white-0`, 1 px `--stroke-soft-200` rule under it) → body grid (rail · `main#content` · outline).
- **≥ 64em:** header grid `240 px · 1fr · auto`, gap 48, padding-inline 32, so the search starts on the content's edge. Start: brand link (to Overview). Middle: search trigger. End: appearance controls (section 5).
- **< 64em:** header grid `1fr · auto`, gap 8, padding-inline 8. Start: Menu button (40 × 40, icon 1.5em) + brand; end: Search as a 40 × 40 icon button (icon 1.5em, no ⌘K). Menu and Search never shrink (`flex: none`).
- Brand: "**AlignUI**" (`--docs-type-brand`, 700, `--text-strong-950`) then "Design system" (`--text-sub-600`), gap 8, one line 40 px tall. When the header has no room, "Design system" wraps out of view first, then "AlignUI" truncates with an ellipsis. The link's name stays whole, and the buttons never move.
- `main#content` has `tabindex="-1"` (the skip link focuses it).

Components: UI SDK `Drawer` (Menu, section 6), `Dialog` (search, section 4).
Copy: "Skip to content" · "AlignUI" · "Design system" · Menu button name "Menu".
States: the header is the same on every page and state.
Motion and behaviour: none of its own. Focus order at 1440: Skip → brand → Search → Light/Dark → Neutral → Theme → rail → content → outline. At 390: Skip → Menu → brand → Search → On this page bar → content.

## 2 · Rail · `DocsRail.tsx`
Layout: `nav` "Docs pages", sticky under the header (`top: --docs-header-bottom`, max-height `100vh − header-bottom`, scrolls on its own, `overscroll-behavior: contain`), padding-block 32, groups 24 apart. The link's text lines up with the brand above: the rail is pulled 12 px into the gutter and links have 12 px inline padding.
- Groups from the registry, in order: (no label) Overview · **Foundations**: Colours, Typography, Spacing, Radius, Shadows, UI SDK theming · **Components**: none yet · **Contributing**: Component page template.
- Group label: `--docs-type-small`, 500, `--text-sub-600`, 4 px under it.
- Link row: min-height 32 (44 in the Menu), padding-inline 12, name left, "Soon" right (gap 8; when both don't fit, Soon drops under the name), `--text-sub-600`.
- Current page: `--bg-soft-200` fill, `--text-strong-950`, 600, `aria-current="page"`.
- Hover (only under `(hover: hover)`, never on the current row): `--bg-weak-50`, `--text-strong-950`.
- Soon: `--docs-type-small`, 400, italic, `--text-sub-600`.

Copy: "Foundations" · "Components" · "Contributing" · Components empty: "None yet. Each component adds its page when it ships." · "Soon".
States: a page not written stays listed with Soon in production too (answered 2026-12-02) and opens its empty state (section 9). An empty group shows its one line instead of a list.

## 3 · On this page · `DocsToc.tsx`
One list per page, read from the registry's `outline` (no second list). `h2` entries are marked; `level: 3` entries (the template's Default, Solid, Destructive) are indented and never the marked one (kept by decision, D-Y3).
**Which section is marked:** the last `h2` whose top has passed **3rem** (48 px at 100%) under the pinned bars (the header, plus the bar under 80em); at the page end, the last one; **none** while the page's own header is being read. Unwritten and not-found pages have no outline (empty track, no bar).

**≥ 80em: outline** (`nav` "On this page"): sticky under the header, padding-block 40, scrolls on its own. Title "On this page" 600, 8 px under it; rows min-height 28, `--text-sub-600`; level 3 indented 12; current: `--text-strong-950` 600, `aria-current="location"`; hover `--text-strong-950`.

**< 80em: the bar** (`DocsTocBar`), the first thing in `main`: sticky under the header (z 10), 44 px + 1 px `--stroke-soft-200` rule, `--bg-white-0`. 64–80em it sits in the content column, text on the content's edge. Under 64em it runs edge to edge (negative gutter margin), text on the content's edge.
- One button the bar's full width: "On this page" (`--text-sub-600`), gap 8, the section being read (600, one line, ellipsis), chevron at the end (`--text-sub-600`) that turns 180° while open.
- Under 20em, when a section is named, "On this page" is visually hidden (it stays the button's name) so the section name isn't cut to one letter. At the page top it shows, since no section is named yet.
- Pressing it opens a UI SDK `Popover` anchored to the bar: `side="bottom"`, `align="start"`, `sideOffset 0`, `collisionPadding 0`, as wide as the bar (`--anchor-width`), max height `min(--available-height, 60vh)`, padding-block 8, 1 px `--stroke-soft-200` border with no top (no side borders under 64em), radius 0, shadow `0 16px 32px -16px --shadow-gray-shadow-8`, z 15. Rows 40 px, padding-inline `max(bar inset, 16 px)`, level 3 + 16; current row `--bg-weak-50` + 600. A visually hidden title "On this page".
- Picking a row closes the list **first**, then moves there (`onOpenChangeComplete`), so closing can't undo the scroll; focus lands on the section's heading (`finalFocus`). Esc closes and returns focus to the bar.

Copy: "On this page".
Motion: the chevron's rotation; the list uses UI SDK's own Popover motion. Moves jump (no smooth scroll).

## 4 · Search · `DocsSearch.tsx`
One control: the header's field-shaped button opens one dialog (UI SDK `Dialog` + `Command`). ⌘K / Ctrl+K opens it from anywhere (`shortcut="mod+k"`). Not found's "Search docs" opens the same dialog (`docs:open-search` event).

**Trigger ≥ 80em:** full field, max-width 320, height 36, padding-inline 12 / 8, gap 8, 1 px `--stroke-soft-200`, `--bg-white-0`, `--text-sub-600`, 400: magnifier icon (1.25em), "Search docs", ⌘K keycap at the end (`DialogShortcut`). **64–80em:** icon + ⌘K only (label visually hidden). **< 64em:** 40 × 40 icon button, icon 1.5em, no ⌘K.
Keycap (`.ds-kbd`, and every `kbd` in the site): min-height 20, padding-inline 6, 1 px `--stroke-soft-200`, `--bg-weak-50`, `--text-sub-600`, mono, `--docs-type-key`.

**Dialog ≥ 64em:** fixed, 12vh from the top, centred, width `min(560 px, 100vw − 32 px)`, 1 px `--stroke-soft-200`, `--bg-white-0`, shadow `0 16px 40px -8px --shadow-gray-shadow-8`, z 41. Backdrop `--overlay-overlay-gray` (Slate: `--overlay-overlay-slate`), z 40.
- Field row: 52 px, padding-inline 16, gap 12, 1 px rule under it: magnifier (1.375em, `--text-sub-600`) + input (`--docs-type-lead`, `--text-strong-950`, placeholder `--text-sub-600`). While the input has keyboard focus, a 2 px `--stroke-strong-950` line under the field (inset box-shadow).
- List: max-height `min(400 px, 56vh)`, padding 8, scrolls on its own. Group labels ("Pages", "Sections"): `--docs-type-small`, 500, `--text-sub-600`, padding 8 12 4. Item: min-height 40, padding-inline 12, gap 12: icon (page or section, `--text-sub-600`), name, meta at the end (`--docs-type-small`, `--text-sub-600`). Matched letters: 600 + underline (offset 2), no fill. Highlighted item: inverted (`--bg-strong-950`, `--text-white-0`, icon and meta `--text-white-0`).
- Keys footer: padding 10 16, gap 20, 1 px rule above, `--docs-type-small`, `--text-sub-600`: "↑ ↓ move" · "Enter open" · "Esc close" while the field is empty, "Esc clear" while text is typed (Command's first Esc clears, the next closes).

**Sheet < 64em:** 8 px from the top (so the on-screen keyboard never covers the field), width `100vw − 16 px`; list max-height 45vh; items min-height 44; **Cancel** shown at the end of the field (min-height 40, padding-inline 8, 500, `--text-strong-950`, no fill); no keys footer.
**< 20em:** the field becomes two rows: Cancel on its own row at the end, the input (44 px) below it the sheet's full width, magnifier hidden (the placeholder says Search). Each result puts its page name or Soon under its name; long words break anywhere.

Behaviour: empty query lists the 8 pages (with Soon on unwritten ones); typing adds the Sections group, each section with its page's name as meta. Filter "contains" on names plus keywords (registry `keywords`, and a section's page label). Enter or click on a result goes there (a section lands 24 px under the pinned bars), the dialog closes and focus lands on the heading. Cancel, Esc and closing without a pick return focus to where it was before the search opened: the Search button when it was opened from there, the element that had focus when ⌘K / Ctrl+K opened it from elsewhere (the WAI-ARIA dialog pattern; decided 2026-12-03, B-Y3). Opening always starts with an empty query.
Copy: trigger "Search docs" · dialog title (visually hidden) "Search the docs" · input name and placeholder "Search pages and sections" · "Pages" · "Sections" · "Soon" · "Cancel" · no results: **"No page or section is called “<query>”."** (500, `--text-strong-950`) then **"Search matches page and section names, like Colours or Semantic tokens."** (`--text-sub-600`, 4 px under), centred, padding 40 24, a long term breaks anywhere.
Motion: dialog and backdrop fade 150 ms ease-out; the dialog also scales from 0.98. Under `prefers-reduced-motion: reduce`, opacity only.

## 5 · Appearance controls · `AppearanceControls.tsx`, `appearance.ts`
Layout (header end, ≥ 64em): Light/Dark segmented control, Neutral picker, Theme picker, gap 20.
- **Mode:** UI SDK `SegmentedControl` named "Mode": "Light" (sun icon) and "Dark" (moon icon), gap 6. Track `--bg-weak-50`, border `--stroke-soft-200`; items `--text-sub-600`; checked: indicator `--bg-strong-950`, no border, text `--text-white-0`.
- **Neutral** and **Theme:** UI SDK `Select`, each as label + trigger (gap 8). Label `--text-sub-600`. Trigger min-width 104, gap 8, `--bg-white-0`, `--stroke-soft-200`, `--text-strong-950`: swatch + value + chevron at the end. List: same surface; items gap 8, swatch + name + check (`SelectItemIndicator`) on the selected one; highlighted item inverted.
- **Swatch** (12 × 12, round): each one is painted with the tokens of the option it stands for, so the control previews the choice. Neutral: left half `--neutral-300`, right half `--neutral-700`, 1 px inset `--stroke-sub-300` ring (rendered with `data-neutral` = that option). Theme: `--primary-base` (rendered with `data-theme` = that option), no ring.
- Options: Neutral **Gray**, **Slate**; Theme **Blue**, **Purple**, **Orange**, **Green**. Default Gray + Blue (answered 2026-12-02).

Behaviour: a choice sets `data-mode`, `data-neutral` or `data-theme` on `<html>` (what `colors.css` reads), so the whole site and its live examples switch, and is saved in `localStorage` `alignui-docs-appearance` as `{mode?, neutral?, theme?}`, merged with what was saved. Until Light or Dark is chosen, mode follows `prefers-color-scheme` and updates live when the system changes. Transitions are off for the one frame of a switch (a temporary `transition: none !important` style). A saved value that isn't one of the options is ignored.
Copy: "Mode" (name) · "Light" · "Dark" · "Neutral" · "Gray" · "Slate" · "Theme" · "Blue" · "Purple" · "Orange" · "Green".
States: in the Menu under 64em (section 6). The live examples on the template page keep UI SDK's default look and don't follow Theme yet (the page says so).

## 6 · Menu (< 64em) · `MenuButton` in `DocsShell.tsx`
Layout: UI SDK `Drawer side="start"` (a sheet from the leading edge). Backdrop `--overlay-overlay-gray` (Slate: `-slate`). Sheet: width `min(320 px, 88vw)`, padding 8 16 32, gap 24, `--bg-white-0`, 1 px `--stroke-soft-200` on its trailing edge, radius 0, no shadow, scrolls on its own (`overscroll-behavior: contain`, `scroll-padding-top: 56`).
- **Head**, pinned to the sheet's top while it scrolls (so Close is always in view, also when Tab wraps to it): min-height 48, `--bg-white-0`, title "Menu" (`--docs-type-lead`) lined up with the page names (padding-inline 28 / 8), Close (40 × 40, cross icon 1.5em) at the end.
- **Pages:** the rail (section 2), its own `nav` named "Docs pages, menu", rows 44 px.
- **Appearance** group (label like a rail group label, 24 px above it, 1 px `--stroke-soft-200` rule on top): Light/Dark across the sheet (items 40 px, they wrap when there's no room); then Neutral and Theme as rows: label (80 px, padding-left 12) + picker filling the rest (min-height 40). When a row is too narrow, the picker drops under its label at full width.

Behaviour: Menu opens it with focus on Close; Tab walks Close → pages → Light/Dark → Neutral → Theme and wraps; Esc or Close closes it, focus back on Menu; a page link closes it and goes there. Drag, spring and Esc are the Drawer's own (no motion of our own).
Copy: "Menu" (button name and title) · "Close" (name) · "Appearance".
States: on a short phone, or at 200% text, the Appearance group sits below the fold and the sheet scrolls; pages come first.

## 7 · Overview · `/design-system` · `OverviewPage` in `pages.tsx`
Layout: page header (section 11 metrics) → Foundations → Components → Using the system.
- Header: h1 "AlignUI design system"; lede "AlignUI's tokens, text styles and components in code, built on UI SDK. Every value on these pages is read from the code as it runs, in the mode, neutral and theme you choose."
- **Foundations** (`#foundations`), lede "The values everything else is made from. Each page shows every token with its name and value, in light and dark." A list read from the registry (foundations group): 1 px `--stroke-soft-200` rule above the list and under each row, row padding 12, grid `192 px · 1fr`, gap 16: page link (500, min-height 24, underline `--stroke-sub-300`, offset 3, `currentColor` on hover) with Soon beside unwritten ones, then its summary (`--text-sub-600`). Under 45em the name stacks over its summary (gap 4).
- **Components** (`#components`): empty state (section 9 style): "No components yet." / "Each component adds its page here when it ships, made from the component page template." ("component page template" links to the template).
- **Using the system** (`#using-the-system`): numbered rules with no visible numbers, gap 12, max 80ch: **"A token for every value."** Colour, spacing, radius and shadow come from a token, never a raw value. · **"A text style for all text."** Size, weight and line height come from a named text style. · **"Components before screens."** Where a component exists, use it. Where one is missing, add it to the system first, with its page here. Then the note "The full rules are in `DESIGN.md` at the root of the repository." (Keep these in step with DESIGN.md, section 0.)
- Helper text names no place for the controls (they are in the header from 64em and in the Menu below).

## 8 · Colours · `/design-system/colours` · `ColoursPage` (T-001, unchanged)
Rendered as is inside the shell, with its own `COLOURS_OUTLINE` (How colour works, Base palette, Alpha colours, Neutral, Semantic tokens, Primary) as its outline and search sections. Only change: the two-rule fix in section 0. A direct link (`#semantic`) lands its heading 24 px under the pinned bars: 81 px from the top at 1440 (57 + 24), 126 at 390 (57 + 45 + 24), 250 at 320 with 200% text.

## 9 · Not written yet · `/design-system/typography` (and spacing, radius, shadows, ui-sdk-theming) · `NotWrittenPage`
Layout: page header (h1 = page label, lede = its summary from the registry) → empty state (`role="status"`): padding 40 24, `--bg-weak-50`, centred, gap 4, text max 60ch; first line 600 `--text-strong-950`, second `--text-sub-600`.
Copy: "This page isn't written yet." / "It arrives <arrives>. Until then, Colours shows how a foundation page reads." ("Colours" links to Colours). `arrives`, one per page in the registry: Typography "with the text styles", Spacing "with the spacing tokens", Radius "with the radius tokens", Shadows "with the shadow tokens", UI SDK theming "when UI SDK takes the AlignUI look".
States: no outline, no bar. Each page leaves this state when its task (T-002 to T-004) lands and its entry turns `written: true`.

## 10 · Not found · any other `/design-system/<slug>` · `NotFoundPage`
Layout: page header → empty state (section 9 style) with actions (gap 12, 16 above, centred, wrap).
Copy: h1 "No page here"; lede "This address doesn't match a docs page. It may have moved, or the link may be mistyped."; "Find it by name, or start from the overview."; buttons **"Search docs"** (UI SDK `Button` `data-variant="solid"`, opens search) and **"Go to the overview"** (UI SDK `Button` rendered as a link to `/design-system`).
Under 45em: the actions stack full width (max 320, centred), main one first, 44 px tall; a label too long wraps inside its button.
States: no outline, no bar. The rail marks no page.

## 11 · Component page template · `/design-system/component-page-template` · `TemplatePage`, `docs-parts.tsx`
The documented template every component page follows (Acceptance 7). Each section's lede says what goes in it, then the section is filled in for UI SDK's own `Button` in its default look, labelled as a stand-in.

**Page metrics** (same as the Colours page; every docs page uses them): page padding-block 40 / 80; sections 64 apart, the page header 24 above the first section (gap 64, header margin −40); `h1` `--docs-type-title`, lede 12 under it (`--docs-type-lead`, `--text-sub-600`, max 68ch); section head: `h2` `--docs-type-section`, lede 8 under it (same style); 24 between a section's head and its content; `h1`, `h2` and the sample title break a long word (`overflow-wrap: break-word`, `hyphens: auto`); the page breaks long code words. Sections and examples keep `--docs-header-offset` + 24 clear when jumped to (`scroll-margin-top`). Notes (`.dp-note`): `--text-sub-600`, max 80ch. Inline code: mono `--docs-type-small`, `--bg-weak-50`, padding 1 × 4.

**`h2` order** (also its outline): Page header · Examples (h3: Default, Solid, Destructive) · States · Usage · Do and don't · Accessibility · API reference.
- Header: h1 "Component page template"; lede "Every component page has these sections, in this order. Each section below says what goes in it, then shows it filled in for UI SDK's own Button, in UI SDK's default look, as a stand-in until AlignUI's first component ships."; note "The live examples keep UI SDK's default look for now, so the Theme you pick doesn't change them yet. They follow it once UI SDK takes the AlignUI look."
- **Page header** — `DocsPageHeader` sample in a 1 px `--stroke-soft-200` box, padding 24, gap 12: "Button" (`--docs-type-title`), "Runs an action, shows that it's working, and stays reachable when disabled.", then a code block `import { Button } from '@ui-sdk/react/button'`.
- **Examples** — `DocsExample` per variant: `h3` (`--docs-type-lead`, 600), a line on when to pick it (`--text-sub-600`, 4 above, 12 below), stage, then the exact code under it (examples 24 apart). Default "Most actions: Cancel, Edit, Export." · Solid "The one main action of a view: Save, Send." · Destructive "An action that deletes or cannot be undone." Each shows `<Button data-variant=…>Save</Button>`.
- **States** — `StateGrid`: auto-fill grid, columns min 144 px, gap 16; each: small stage, name (bold), how to see it (`--text-sub-600`): Default "As it first renders." · Hover "Point at it." · Focus "Tab to it." · Pending "Press it: it waits 2 seconds." (`pendingAnnouncement="Saving"`) · Disabled "Set disabled."
- **Usage** — `UsageLists`, two columns (min 240 px, gap 32): "Use it to" (Run an action on this page: save, send, delete. / Submit a form.) and "Use something else to" (Go to another page: use a link. / Turn a setting on or off: use a switch.).
- **Do and don't** — `Guidance`, pairs side by side (min 240 px, gap 24): small stage with a 2 px top border (`--state-success-base` for Do, `--state-error-base` for Don't), verdict line (check or cross icon + "Do" / "Don't", 600, `--state-success-dark` / `--state-error-dark`), reason (`--text-sub-600`). The word and icon carry the meaning; colour only repeats it. Do: "Save changes" — "Name the action, so the label says what happens." Don't: "OK" — "Use a vague label. OK doesn't say what it does."
- **Accessibility** — `SpecTable` Key · Does: Enter "Presses the button." · Space "Presses the button." · Tab "Moves focus to it. A disabled button is skipped, unless focusableWhenDisabled is set." Then a note "While pending it is busy and ignores presses; after a second it announces its `pendingAnnouncement`."
- **API reference** — `SpecTable` Prop · Type · Does: `disabled` `boolean` "Stops presses and leaves the tab order." · `focusableWhenDisabled` `boolean` "Keeps a disabled button in the tab order, so it can say why." · `type` `"button" | "reset" | "submit"` "What it does in a form." · `pendingAnnouncement` `string` "What screen readers hear once it has been pending for a second."

**Parts:**
- Stage (`.dp-stage`): flex, wrap, centred vertically, gap 16, min-height 96, padding 32, 1 px `--stroke-soft-200`, `--bg-white-0`. Small: centred, min-height 80, padding 24.
- `CodeBlock`: 1 px `--stroke-soft-200`, `--bg-weak-50` (no top border right under a stage); `pre` padding 16, right 80 (room for Copy), scrolls sideways itself, mono `--docs-type-small`, `--text-strong-950`. **Copy** (UI SDK `Button`, top-right 8 in, height 28, `--bg-white-0`, `--stroke-soft-200`): "Copy" → "Copied" for 1.6 s, status line "Copied to the clipboard."; if the browser refuses, the code is selected and the status says "Couldn't copy. The code is selected: press ⌘C or Ctrl+C." Status: `role="status"`, centred, padding 8 16, 1 px rule above, shown only when it has text. The block is a group named "<title> code" (or "Import").
- `SpecTable`: full width, collapsed; cells padding 10 16 10 0, 1 px rule under; head 500 `--text-sub-600`; the row's first cell is its `th` (400, no wrap); code mono `--docs-type-small`; a visually hidden caption. Under 45em a table of 3+ columns (`data-stack`) stacks each row: name (600), then each value as "label · value" (label `--text-sub-600`, 64 px column, gap 12), rows padding 12 with a rule under.
- Under 45em `CodeBlock` puts Copy (32 px tall) on its own row above the code, right-aligned, so it never covers code; `pre` padding-top 8, right 16.

---

## Pictures (36, from the approved mock, 2026-12-03)
1440 × 900 unless named, Gray + Blue unless named.
- **Overview:** `overview-default-web-light`, `overview-at-390-web-light`
- **Colours:** `colours-default-web-light`, `colours-default-web-dark`, `colours-direct-link-web-light` (#semantic), `colours-at-1281-web-light` (3 tracks), `colours-at-1025-web-light` (bar, search folded to icon + ⌘K), `colours-default-at-390-web-dark`, `colours-direct-link-at-390-web-light`, `on-this-page-open-at-390-web-light`, `colours-at-1440-text-200-web-light` (one column + bar at 200% text), `colours-at-320-text-200-web-light` (bar names the section only)
- **Search:** `search-open-web-light`, `search-results-web-light` ("colour"), `search-results-web-dark`, `search-no-results-web-light` ("zebra"), `search-open-at-390-web-light`, `search-results-at-390-web-light`, `search-no-results-at-390-web-light`
- **Appearance and Menu:** `theme-picker-open-web-dark` (Slate + Purple), `menu-open-at-390-web-light`, `menu-open-at-390-web-dark` (Slate + Purple), `menu-open-at-360-text-200-web-light`
- **Template:** `template-top-web-light`, `template-examples-web-light`, `template-examples-web-dark` (Orange), `template-guidance-web-light` (Usage, Do and don't), `template-api-web-light` (Accessibility, API reference), `template-top-at-390-web-light`, `template-examples-at-390-web-light`, `template-guidance-at-390-web-light`, `template-api-at-390-web-light` (stacked table)
- **Not written / not found:** `not-written-web-light`, `not-written-at-390-web-light`, `not-found-web-light`, `not-found-at-390-web-light`

Loading: none (pages are bundled). Error: Not found. Empty: Not written, Overview's Components, the rail's Components group, search no results.
