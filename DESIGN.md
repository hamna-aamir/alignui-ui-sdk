# DESIGN.md

How the AlignUI design system is used in code: tokens, text styles and
components. Read it before you add or change any UI. The docs site at
`/design-system` shows the same system live; its Overview repeats the three
rules below in the same words, so change both together.

## The three rules

1. **A token for every value.** Colour, spacing, radius and shadow come from a token, never a raw value.
2. **A text style for all text.** Size, weight and line height come from a named text style.
3. **Components before screens.** Where a component exists, use it. Where one is missing, add it to the system first, with its page here.

The order of work follows from them: tokens, then text styles, then
components, then screens made from them (`rules/design-system-first.md`).

## Where things live

| What | Where |
|---|---|
| Colour tokens | `src/theme/colors.css` |
| Spacing tokens | `src/theme/spacing.css` |
| Radius tokens | `src/theme/radius.css` |
| Shadow tokens | `src/theme/shadows.css` |
| Gradient tokens | `src/theme/gradients.css` |
| Layout grid tokens | `src/theme/layout-grids.css` |
| Components | `src/components/ui` (AlignUI components on UI SDK) |
| Screens | `src/screens` |
| The docs site | `src/screens/design-system` (the shell, its pages, and one page registry, `docs-pages.ts`) |

UI SDK (`@ui-sdk/react`, pinned) is the component kit underneath. Until the
AlignUI tokens replace its defaults, its components keep UI SDK's own look.

## Tokens

- **Colour.** Every colour is a CSS variable from `src/theme/colors.css`,
  named after its Figma variable: `--` plus the variable's path, lower-cased,
  `/` and spaces turned into `-` (`bg/white-0` is `--bg-white-0`). The file's
  header holds the full naming rule.
- **Use semantic tokens on screens**, such as `--bg-white-0`,
  `--text-strong-950`, `--stroke-soft-200` and `--primary-base`. They change
  with the mode, neutral and theme; a base palette value (`--red-500`) does
  not.
- **Modes come from attributes, not from new values.** Three attributes on
  `<html>` pick the values: `data-mode` (light, dark), `data-neutral` (gray,
  slate) and `data-theme` (blue, purple, orange, green). Dark mode is the same
  tokens under `data-mode="dark"`, so no rule is written twice for it.
- **Spacing, radius, shadows, gradients and layout grids** follow the same
  rule: `--` plus the Figma path, lower-cased, `/` and spaces turned into `-`
  (`spacing-8` is `--spacing-8`). Effect, paint and grid styles take a kind
  prefix, since their Figma names carry none: `--box-shadow-` (effect styles),
  `--gradient-` (paint styles) and `--grid-<name>-{columns,gutter,column-width,offset,sidebar-width}`
  (grid styles; Topbar has `-margin` in place of `-offset`). In style names,
  brackets are dropped, `&` becomes `and`, and ` (1440)` is dropped.
- **Units.** Spacing and radius are in `rem` (`--radius-full` stays `999px`),
  so they grow with the reader's text size; shadows are in `px`, as Figma
  draws them.
- **Layer order.** Shadow and gradient lists are Figma's reversed (top layer
  first, the order CSS draws them). A layer bound to a Figma colour variable
  uses that colour token, so it follows the mode and the theme; a plain colour
  stays the same in both modes. Hidden Figma layers are left out.
- **Spacing, radius and shadow on screens** use UI SDK's variables
  (`--ui-spacing`, `--ui-radius`) and the shadow colour tokens until UI SDK is
  wired to AlignUI's own tokens; then they move to those, in one change. The
  AlignUI tokens already exist in the files above.
- No hex, `rgb()` or hand-written pixel size on a screen where a token
  exists. A value with no token is a token to add first.

## Text styles

- All text takes its size, weight and line height from a named text style.
- AlignUI's 34 text styles are classes in `src/theme/typography.css`, named
  `.text-` plus the Figma name lower-cased, with `/` and spaces turned into
  `-` (`Label/X Large` is `.text-label-x-large`). Each sets only the type
  (family, size, line height, weight, letter spacing, optical size, and
  capitals for Subheading) from the type tokens; colour comes from a colour
  token. The font families are Figma's own, each under its own name with its
  own sized fallback: Inter and Inter Variable (the Landing Title styles), both
  on the one variable Inter file, Inter Display (the Title styles) and DM Mono,
  self-hosted in `src/theme/fonts.css`. The Typography page lists every style.
- The docs site sets its own sizes from one of six role variables, multiples
  of UI SDK's `--ui-font-size`: `--docs-type-title`, `--docs-type-section`,
  `--docs-type-brand`, `--docs-type-lead`, `--docs-type-small` and
  `--docs-type-key`. Each becomes its AlignUI text style in a later change. No
  other `font-size` appears in the docs CSS.
- Sizes are in `rem`, so text follows the browser's text size. Breakpoints
  around them are in `em` (never `px`), so larger text steps the layout down
  instead of scrolling sideways.

## Components

- A component lives once, in `src/components/ui`, under its own name: a file
  (`Button.tsx`) or a folder (`button/`). A screen uses it; it never copies
  its markup or styles.
- A component is built on its UI SDK part when there is one, and from
  `@ui-sdk/core` when there is not. It takes its colours and text from tokens
  and text styles like everything else.
- **Every component has a docs page, in the same change.** The page follows
  the component page template (`/design-system/component-page-template`):
  page header, examples per variant, states, usage, do and don't,
  accessibility and API reference. It is an entry in `docs-pages.ts` in the
  `components` group, with `written: true` and the component's name in
  kebab case as its slug (`Button` → `button`, `button/` → `button`).
- `src/screens/design-system/docs-coverage.test.ts` fails when a component
  in `src/components/ui` has no such page.

## The docs site

- `/design-system` is the Overview; every other page is
  `/design-system/<slug>`, and a section is `#<section id>` on it.
- Every page is one entry in `docs-pages.ts`. The rail, the Menu, search,
  the Overview and each page's On this page list all read it, so a page is
  listed, found and outlined from that one entry.
- A page not written yet stays listed with "Soon" and opens its empty state
  until its entry turns `written: true`.
- The mode, neutral and theme a reader picks are saved in `localStorage`
  (`alignui-docs-appearance`) and applied before first paint by the script in
  `index.html`, which must stay in step with `appearance.ts`.
