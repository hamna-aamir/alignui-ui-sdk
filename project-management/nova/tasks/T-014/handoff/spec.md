# T-014 hand-off · Badge, Key Icon and Payment Icon

Design approved 2026-12-09 by Hamna Amir ("Approve"). Design QA (2026-12-09, PASS WITH NOTES) found D-O1, D-O2, D-O3 and D-Y1. All four were fixed in the mock and checked by Nova before the gate. Each is listed below where it applies.

Build from this spec. Start each component and page from the approved mock's code (src/screens/design-preview/T-014/). Where the mock and this spec differ, follow the spec. To open the mock: `pnpm dev`, then http://localhost:3400/src/screens/design-preview/T-014/index.html?page=<badge|key-icon|payment-icon>. You can add `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section`. A reload on /design-system/<page> shows the real site, so open the preview's own address again instead.

Pictures in this folder (140), all of the approved mock. None of its files has changed since the gate:
- `<page>-<section>-web-{light,dark}.jpg`: 66 at 1440 × 900.
- `<page>-<section>-at-390-web-{light,dark}.jpg`: 66 at 390 × 780 (phone).
- That is 11 sections × 3 pages × light and dark. The sections are the outlines below; `playground` is the top of the page.
- `<page>-<section>-at-320-text-200-web-{light,dark}.jpg`: 8 at 320 × 780 with 200% text. These show the narrow layouts the design-QA fixes added, which the gate didn't show: the Badge sentence Don't, clipped (D-O3); the Key Icon sizes row (D-O2); the Key Icon Do card, with its text dropped under the icon (D-Y1); and the bills list (D-O1). They were taken at this hand-off.
- Every picture uses Gray Blue in light and in dark.

## Applies to all three

- **Tokens and text styles only.** No token or text style is added or changed. The only plain values are Figma's 1 px edges (Badge Stroke and Disabled, Key Icon Stroke), which Figma binds to no variable. Plain Figma values stay plain (2026-12-02, 2026-12-07).
- **Shown only.** None of the three takes focus or keys, or has a hover or pressed look. None is a UI SDK component, so none appears on the agent bridge; an agent reads the text beside it.
- **Dark:** only the tokens differ. Every colour used has a light and a dark value.
- **Sizes in rem**, as the Button's (64 px = 4rem). Media queries and container queries are in rem or em, never px. Container queries are in rem, because a container query's em is the docs' 13 px text (lesson T-008).
- **Team rules that hold here:**
  - Keep Figma's colours exactly, and flag the pairs below AA on the page, read live in the mode, neutral and theme the reader picked (2026-12-04, "Keep Figma exact").
  - Add a behaviour beyond Figma only when the team asked for it or the component can't work without it, and list it under "Added beyond Figma" (2026-12-04, narrowed by lesson T-008).
  - Long text stays on one line and the component grows with it, with no ellipsis (2026-12-04).
  - Each page has a Playground with one code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'` (2026-12-04).
  - Each page says in plain words what the component is built on (R-003 requirement 4).
  - The component list's naming rule: an icon is hidden when the text beside it names the thing, and is otherwise one image with a name. That is why Key Icon and Payment Icon have a `label`.
  - Page CSS prefixes are unique: Badge `bdg-`, Key Icon `kic-`, Payment Icon `pyi-`. The component classes are `al-badge`, `al-key-icon` and `al-payment-icon`. All of them are unused elsewhere today, and page-css.test.ts guards the page prefixes.
  - no-sideways-scroll (lessons, Standing rules): nothing ends past its container, not only past the page. That includes a stage that scrolls inside the page. This is what D-O1 to D-O3 were about.
- **Page template:** header + import · Playground · States (live samples, then the full Figma set) · Usage · Do and don't · Accessibility (notes, then "Colour pairs below AA", read live) · Built on · Added beyond Figma · API reference. The outlines are badge-outline.ts, key-icon-outline.ts and payment-icon-outline.ts. Copy them as they are.
- **Docs samples are live components.** Unlike the Avatar's pictures, a Badge, Key Icon or Payment Icon is a plain span on no bridge, so the tables use the real component. This was proven in the mock: 508 badges and 157 icons, none on the bridge.

### Where the files go
- components/BadgeDraft.tsx → src/components/ui/Badge.tsx. Exports `Badge` (was BadgeDraft), `BadgeProps`, `BadgeVariant`, `BadgeColor` and `BadgeSize`.
- components/badge-draft.css → src/components/ui/badge.css.
- components/KeyIconDraft.tsx → src/components/ui/KeyIcon.tsx. Exports `KeyIcon` (was KeyIconDraft), `KeyIconProps`, `KeyIconVariant`, `KeyIconColor` and `KeyIconSize`.
- `UserLineIcon` is Figma's default Pick Icon, used only as docs sample content. Move it out of the component, into src/screens/design-system/key-icon/sample-icons.tsx, as the Badge's FlashlightIcon and the Button's sample icons are. A Key Icon takes its icon as `children`, so the component needs none.
- components/key-icon-draft.css → src/components/ui/key-icon.css.
- components/PaymentIconDraft.tsx → src/components/ui/PaymentIcon.tsx. Exports `PaymentIcon` (was PaymentIconDraft) and `PaymentIconProps`. It imports `KeyIcon` from './KeyIcon.tsx'.
- components/payment-icons.ts → src/components/ui/payment-icons.ts (exports `PAYMENT_ICONS` and `PaymentIconType`). It is part of the Payment Icon. Its name is lowercase, so docs-coverage doesn't take it for a component.
- components/state-colours.css → src/components/ui/state-colours.css. Badge.tsx and KeyIcon.tsx both import it.
- badge-page/ → src/screens/design-system/badge/: BadgePage.tsx, badge-outline.ts, badge-page.css and sample-icons.tsx (FlashlightIcon).
- key-icon-page/ → src/screens/design-system/key-icon/: KeyIconPage.tsx, key-icon-outline.ts, key-icon-page.css, and the new sample-icons.tsx (UserLineIcon).
- payment-icon-page/ → src/screens/design-system/payment-icon/: PaymentIconPage.tsx, payment-icon-outline.ts and payment-icon-page.css.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages have them: '../docs-parts.tsx', '../field-docs/ContrastFlags.tsx', '../playground-code.ts', '../route.ts', '../docs-pages.ts' (in the outlines), and '../../../components/ui/Badge.tsx' (and so on). The Key Icon page's sample glyphs read their paths from '../../../components/ui/payment-icons.ts'.

### Registry and shell
- In docs-pages.ts, under Components, add `badge`, then `key-icon`, then `payment-icon`, right after `inline-input`. That is the component list's order (nos. 19 and 20). Copy each one's label, summary, outline and keywords from the mock's main.tsx `ENTRIES`, with `written: true`.
- In DocsShell's CONTENT, add `badge: BadgePage`, `'key-icon': KeyIconPage` and `'payment-icon': PaymentIconPage`, with their imports. DocsShellDraft.tsx has them; every other line of it is the real DocsShell as it was at design time. Add only these lines to the live DocsShell, because T-012 lands at the same time.
- **Cleanup:** once all three land, nothing uses src/screens/design-preview/T-014/, and the whole folder goes. No other mock imports it.

## Badge · mock: components/BadgeDraft.tsx, badge-draft.css, state-colours.css, badge-page/

Figma: "Badge [1.1]" 118:2324, with 440 variants. Read: tasks/T-014/figma/118-2324.md.

Components: a new `Badge`, built from UI SDK core. Core has no Badge, and since a badge is shown only, no core behaviour runs. It renders a plain `<span>`.
- `children`: the text, or the number with `number`. Figma: Edit Text, Edit Number.
- `variant`: `filled | light | lighter | stroke` (Figma Style). Default `filled`.
- `color`: `gray | blue | orange | red | green | yellow | purple | sky | pink | teal` (Figma Color). Default `gray`.
- `size`: `small | medium` (Figma Size: Small 16, Medium 20). Default `small`.
- `dot`: Figma Type With Dot.
- `icon`: a ReactNode drawn in currentColor (Figma Type Left Icon or Right Icon, Pick Icon). `iconSide`: `start | end`, default `start`.
- `number`: Figma Number On.
- `disabled`: Figma Disabled. It is only a look.
- `className`, and any `data-*` attribute, which passes through to the root (the contrast probes use them).

Structure:
- The root is `<span class="al-badge">` with `data-variant`, `data-color`, `data-size`, `data-type` and `data-disabled` (empty when disabled, absent otherwise).
- `data-type` is derived, with the first match winning: `number` → `dot` → `left-icon` (icon, start) → `right-icon` (icon, end) → `basic`. So a number shows no dot or icon, and a dot shows no icon.
- Inside, in this order:
  1. `al-badge-dot`, `aria-hidden`: a 16 px frame holding a 4 px span.
  2. Or the leading `al-badge-icon`, `aria-hidden`.
  3. `al-badge-text` with the children.
  4. Or the trailing `al-badge-icon`, `aria-hidden`.
- No role and no label: the text is ordinary text, read in place with what the badge sits on.
- `white-space: nowrap; overflow: hidden`. A long badge stays on one line and grows (team rule).

Sizes and spacing (Figma's, all tokens):

| | Small | Medium |
|---|---|---|
| Height | 1rem | 1.25rem |
| Padding | spacing-2 spacing-8 | spacing-2 spacing-8 |
| Gap | spacing-2 | spacing-2 |
| Text | Subheading/2X Small: Inter, font-size-11, line-height-12, weight 500, letter-spacing-2, uppercase | Label/X Small: Inter, font-size-12, line-height-16, weight 500, letter-spacing-0, as typed |
| Icon | 0.75rem | 1rem |
| Number min width | 1rem, padding spacing-2 | 1.25rem, padding spacing-2 |
| With dot | gap spacing-0, padding 0 8 0 0 | gap spacing-0, padding 2 8 2 2 |

- Left icon: `padding-inline-start: spacing-4`. Right icon: `padding-inline-end: spacing-4`. Logical sides, so they mirror in right-to-left.
- Radius: radius-full. The Inter text takes `'opsz' var(--font-opsz-inter)`.
- Small's capitals come from `text-transform: uppercase` (Figma's textCase), so the DOM text stays as typed and "New" is never spelled out.
- The 1 px edge is `box-shadow: inset 0 0 0 1px` (Figma's inside stroke), so it adds no size.
- Every part sets its own colour (`.al-badge-text`, `.al-badge-icon`, `.al-badge-dot > span`), so no page rule on a span repaints it (lesson T-008).

Colours. The colour name sets `--_c-base`, `--_c-light`, `--_c-lighter` and `--_c-dark` from its state family (state-colours.css):

| color | Family | | color | Family |
|---|---|---|---|---|
| gray | state/faded | | yellow | state/away |
| blue | state/information | | purple | state/feature |
| orange | state/warning | | sky | state/verified |
| red | state/error | | pink | state/highlighted |
| green | state/success | | teal | state/stable |

| Style | Fill | Edge | Text, dot and icon |
|---|---|---|---|
| Filled | `<family>/base` | none | static/static-white |
| Light | `<family>/light` | none | `<family>/dark` |
| Lighter | `<family>/lighter` | none | `<family>/base` |
| Stroke | transparent | `<family>/base` | `<family>/base` |
| Disabled (any style or colour) | transparent | stroke/soft-200 | text text/disabled-300; dot and icon icon/disabled-300 |

States:
- **Shown only:** there is no hover, focus or pressed look, and nothing on the bridge.
- **Number:** one digit is a circle. Two or more digits widen it into a pill, keeping the 2 px padding. This is Added beyond Figma.
- **Disabled:** the look in the table above, in every style and colour. Figma draws it on Gray only, and its look is the same in all four styles. This is Added beyond Figma. It disables nothing.
- **Right-to-left:** the icon goes on the start or end side, so Left Icon's icon sits on the right in a right-to-left language. This is Added beyond Figma.

### Badge page (badge-page/, prefix bdg-)
- **Header:** title "Badge", the lede as in the mock, and the import `import { Badge } from '@/components/ui/Badge'`.
- **Playground:**
  - Controls: Type (Basic, With dot, Left icon, Right icon, Number), Style (4), Colour (10), Size ("Small (16)", "Medium (20)"), Text (labelled "Number" for Number), and the switch "Disabled".
  - It opens on Figma's defaults: Basic, Filled, Gray, Small, "Badge".
  - Choosing Number sets the text to "2". Leaving Number sets it back to "Badge". An empty field shows the placeholder ("Badge" or "2").
  - The code follows `codeOf()`. It writes only the props that differ from the defaults, the icon as `icon={<FlashlightIcon />}`, and the text through `jsxText`, so quotes, braces, `<` and `&` stay valid JSX.
- **States:** a StateGrid of five live samples: Default (one in each style), Medium, With dot or icon, Number (2, 12, 2 Medium, 128 Medium), and Disabled.
- **"Every type, style, colour and size" (#variant-table):**
  - One table per style (`.bdg-style`, with an h4). The ten colours and Disabled run down; the five types at Small, then at Medium, run across. That is all 440 Figma variants.
  - Each style's table clears the pinned bars when linked to (`scroll-margin-block-start`).
  - The tables sit in `.bdg-matrix` (`container-type: inline-size`, `overflow-x: auto`). Under `@container (width < 46.5rem)`, each row stacks into labelled cells that wrap: the header row is hidden, and each cell shows its `data-label` ("Number, Medium (20)").
  - At `(width < 20em)` the frame gives its side padding and border to the badges.
- **Usage:** a term list (each style with its note and "Figma: Style", then Colour with the family of each, Small and Medium, Number, Disabled), then Use and Avoid, as in the mock.
- **Do and don't:** two to a row (one column under 45em).
  - Do: "Two-factor sign-in New". Don't: three badges stacked on one thing.
  - Do: "Inbox 12". Don't: a sentence in a badge.
  - **D-O3 (fixed):** the sentence sample's row has `bdg-push`, and its stage clips it: `.bdg-page .dp-stage:has(> .bdg-push) { overflow: clip }`. The badge is cut at the stage's edge, with no scroller, and the cut still shows the fault. Every other stage on the page keeps `overflow-x: auto`, with safe centring. See badge-do-and-dont-at-320-text-200-web-*.jpg.
- **Accessibility:**
  - Seven notes, as in the mock: the badge is text, read in place; it is read as typed; leave a space before it; the dot and icon are hidden; it takes no focus; disabled is only a look; give a Number what it counts.
  - **"In a control's label" (#in-a-label):** a live UI SDK Switch whose label is "Weekly digest" + a Lighter Blue "New" badge, with a space between. A screen reader says "Weekly digest New, switch, off". The bridge lists the switch as "Weekly digest New".
  - **"Colour pairs below AA" (#contrast):** `ContrastFlags`, with 40 probes: each style × colour, text against its fill, or against the page (bg/white-0) for Stroke. The probes carry `data-check="text"`, `data-what`, `data-token` and `data-on`, as in the mock. The target is 4.5:1, since 11 and 12 px text is never large. Disabled is exempt.
- **Built on:** "UI SDK has no Badge, so it is built from UI SDK core …", then two items (read with what it sits on; readable by agents through what holds it, which links to In a control's label), then "AlignUI adds the look", which links to Added beyond Figma.
- **Added beyond Figma** (three items): Disabled in every colour, numbers wider than one digit, and right-to-left. Each has its sample and how to see it, as in the mock.
- **API reference:** children, variant, color, size, dot, icon, iconSide, number and disabled, with the mock's wording.
- **Breaks:** the page's narrow break is `@media (width < 45em)` and the narrowest is `(width < 20em)`. No px media queries.

## Key Icon · mock: components/KeyIconDraft.tsx, key-icon-draft.css, state-colours.css, key-icon-page/

Figma: "Key Icons [1.1]" 263:1850, with 90 variants. Read: tasks/T-014/figma/263-1850.md.

Components: a new `KeyIcon`, built from UI SDK core. Core has no such part, and since it is shown only, no core behaviour runs.
- `children`: the icon, drawn in currentColor. Its size is set for you. Figma: Pick Icon (default user-6-line).
- `variant`: `stroke | lighter` (Figma Style). Default `stroke`.
- `color`: `gray | blue | orange | red | green | yellow | purple | pink | teal` (Figma Color). Default `gray`.
- `size`: `64 | 56 | 48 | 40 | 32` (Figma Size, from 2X-Large to Small). Default 64.
- `label`: its name, for when no text beside it names the thing.
- `className`, and any `data-*` attribute, which passes through.

Structure and naming:
- The root is `<span class="al-key-icon">` with `data-variant`, `data-color` and `data-size`, holding `<span class="al-key-icon-glyph" aria-hidden="true">` with the icon.
- **Without `label`:** `aria-hidden="true"` on the root, with no role. The text beside it says what it is.
- **With `label`:** `role="img"` and `aria-label` set to the label, with no aria-hidden. A screen reader says "Electricity, image". An empty string counts as no label.
- `display: inline-grid; place-items: center`, radius-full, `overflow: hidden`.

Sizes (Figma Size):

| size | Circle | Icon |
|---|---|---|
| 64 (2X-Large) | 4rem | 2rem |
| 56 (X-Large) | 3.5rem | 1.75rem |
| 48 (Large) | 3rem | 1.5rem |
| 40 (Medium) | 2.5rem | 1.25rem |
| 32 (Small) | 2rem | 1.25rem: Small keeps Medium's 20 px icon, as in Figma |

- Size the icon with `.al-key-icon-glyph > svg { inline-size: 100%; block-size: 100% }`. A class rule beats UI SDK's `[data-slot] > svg` (lesson T-005).

Colours:
- **Stroke:** fill bg/white-0; a 1 px inside edge stroke/soft-200 (`inset 0 0 0 1px`); and `--box-shadow-regular-shadow-x-small`. Figma's shadow is the plain 0 1 2 #0A0D14 at 3%, the same values as that token, so the token is used. The icon is `<family>/base`.
- **Lighter:** fill `<family>/lighter`, with no edge and no shadow. The icon is `<family>/base`.
- **Gray:** the icon is icon/sub-600 in both styles. Lighter Gray's fill is state/faded/lighter.
- The families are the Badge's (state-colours.css), with one exception. **Teal is state/verified** (the sky blue the Badge calls Sky), not state/stable. Figma paints it so, and it is kept exactly and flagged on the page. key-icon-draft.css sets it at a doubled class (`.al-key-icon.al-key-icon[data-color='teal']`), so it beats state-colours.css whatever the import order. Keep that.

States:
- **Shown only:** there is no hover, focus or pressed look, and nothing on the bridge.
- **Hidden or named:** as above. The name is Added beyond Figma.

### Key Icon page (key-icon-page/, prefix kic-)
- **Header:** title "Key Icon", the lede as in the mock, and the import `import { KeyIcon } from '@/components/ui/KeyIcon'`.
- **Playground:**
  - Controls: Icon ("User (Figma's default)", Lightbulb, Wi-Fi, Home), Style (2), Colour (9), Size ("2X-Large (64)" …), the switch "Name it", and a Name field (default "Account") that appears only while "Name it" is on.
  - It opens on Figma's defaults: User, Stroke, Gray, 64, unnamed.
  - The code follows `codeOf()`. It writes only the props that differ from the defaults, `size={n}`, and `label` through `jsxAttr`. The icon goes on its own line as `<UserLineIcon />`, `<LightbulbFlashIcon />`, `<WifiIcon />` or `<HomeSmileIcon />`.
- **States:** a StateGrid of four: Stroke (48, Blue), Lighter (48, Green), Beside its name (32, Red, Gas icon, "Gas"), and On its own (48, Yellow, named "Electricity").
- **"Sizes" (#sizes):** the five sizes in Lighter Purple, bottoms aligned.
  - **D-O2 (fixed):** under 45em, `.kic-page #sizes .dp-stage` takes padding `calc(var(--s) * 4)`, half the template's. At 320 with 200% text the row is 175 px and holds the 128 px 2X-Large. See key-icon-sizes-at-320-text-200-web-*.jpg.
- **The Teal callout (#teal, not in the outline):** "Teal is sky blue …", with an `aria-hidden` Lighter Teal sample at 40.
- **"Every style, colour and size" (#variant-table):**
  - One table per style. The nine colours run down and the five sizes across, with user-6-line. That is all 90 variants.
  - Under `@container (width < 36rem)`, each row stacks into labelled cells that wrap. At `(width < 20em)` the frame gives up its side padding and border.
- **Usage:** a term list (Stroke, Lighter, Colour, Size, and Name with "Not in Figma"), then Use and Avoid, as in the mock.
- **Do and don't:** two to a row.
  - Do: an "Internet / Fibre, 500 Mb/s" card. Don't: the same kind in two colours.
  - Do: one style and size in a list. Don't: mixed sizes and styles.
  - **D-Y1 (fixed):** `.kic-card` has `flex-wrap: wrap`, and `.kic-card-text` has `flex: 1 1 4rem` with no `min-inline-size: 0`. The text wraps beside the icon down to 4rem, then drops under it, and no word breaks. Keep the 4rem: the card is shrink-to-fit, so a wider basis wraps it at every width. See key-icon-do-and-dont-at-320-text-200-web-*.jpg.
- **Accessibility:**
  - Four notes: hidden beside text; one named image on its own; no focus; colour is never the only sign.
  - **"Colour pairs below AA" (#contrast):** 18 probes, each style × colour at 40, the icon against its circle, with `data-check="icon"`. The target is 3:1 (1.4.11), for a named Key Icon. A hidden one beside its name is exempt.
- **Built on:** "UI SDK has no Key Icon, so it is built from UI SDK core …", then two items (hidden or named, never half; not on the agent bridge), then "AlignUI adds the look", which links to Added beyond Figma.
- **Added beyond Figma** (one item): a name, when it stands alone, with a named Electricity sample at 48.
- **API reference:** children, variant, color (noting that Teal is state/verified), size and label, with the mock's wording.

## Payment Icon · mock: components/PaymentIconDraft.tsx, payment-icons.ts, payment-icon-page/

Figma: "Payment Icons [1.1]" 2942:9995, with 8 variants. Read: tasks/T-014/figma/2942-9995.md.

Components: a new `PaymentIcon`. It is a `KeyIcon` with `variant="lighter"`, `size={40}`, the kind's colour, and the kind's Remix icon (20 px, the fill set) as an inline SVG path in currentColor.
- `type`: `water | gas | electricity | donate | internet | phone | rent | tax` (Figma Type). Required.
- `label`: as the Key Icon's. Hidden without one; one named image with one.
- `className`, and any `data-*` attribute, which passes through.
- The root gets the classes `al-key-icon al-payment-icon` and `data-type`.

| type | Figma name | Key Icon colour | Remix icon |
|---|---|---|---|
| water | Water | teal (state/verified) | drop-fill |
| gas | Gas | red (state/error) | fire-fill |
| electricity | Electricity | yellow (state/away) | lightbulb-flash-fill |
| donate | Donate | pink (state/highlighted) | hand-heart-fill |
| internet | Internet | blue (state/information) | wifi-fill |
| phone | Phone | orange (state/warning) | cellphone-fill |
| rent | Rent | green (state/success) | home-smile-fill |
| tax | Tax | purple (state/feature) | file-list-fill |

The paths are in payment-icons.ts, exported from Figma 2026-12-08. Copy them as they are.

### Payment Icon page (payment-icon-page/, prefix pyi-)
- **Header:** title "Payment Icon", the lede as in the mock, and the import `import { PaymentIcon } from '@/components/ui/PaymentIcon'`.
- **Playground:**
  - Controls: Type (8, by Figma name), the switch "Name it", and a Name field that appears only while "Name it" is on. Choosing a type sets the name to its Figma name.
  - It opens on Water, unnamed.
  - The code is `<PaymentIcon type="…" />`, with ` label=…` (through `jsxAttr`) while named.
- **States:** a StateGrid of two: Beside its name (Gas, "Gas") and On its own (Gas, named "Gas").
- **"In a list of bills" (#bills):** four rows, as the `BILLS` constant has them: Electricity (Due 12 December, $84.20), Water (Due 15 December, $31.75), Internet (Paid 2 December, $45.00) and Rent (Due 1 January, $1,250.00).
  - Each row has the icon, the name and date, and the amount at the end, with a stroke/soft-200 rule between rows. Rows wrap, and the amount drops to its own line at the end (`margin-inline-start: auto`).
  - **D-O1 (fixed):** `.pyi-bill-text` has `flex: 1 1 8rem` with no `min-inline-size: 0`, so the name and date drop under the icon rather than break a word. Under 45em, `.pyi-page #bills .dp-stage` takes padding `calc(var(--s) * 4)`. At 320 with 200% text, "$1,250.00" ends inside its row. See payment-icon-bills-at-320-text-200-web-*.jpg.
- **"All eight kinds" (#variant-table):**
  - A table with the columns Kind, Icon, Key Icon colour (the name and `state/<family>`) and Remix icon (in code).
  - Under `@container (width < 32rem)`, the rows stack into labelled cells. The token names in it wrap anywhere (`overflow-wrap: anywhere`, Standing rule).
- **Usage:** a term list (Type, and Name with "Not in Figma"), then Use and Avoid, as in the mock.
- **Do and don't:**
  - Do: Phone beside "Phone". Don't: three icons alone.
  - Do: Donate beside "Donation". Don't: Rent beside "Groceries".
- **Accessibility:**
  - Four notes, as on the Key Icon page.
  - **"Colour pairs below AA" (#contrast):** 8 probes, the icon against its circle, with a 3:1 target. A hidden one is exempt.
- **Built on:** "built from UI SDK core, through AlignUI's Key Icon …", with a link to the Key Icon page, then the same two items, then "AlignUI adds the look".
- **Added beyond Figma** (one item): a name, when it stands alone (Electricity).
- **API reference:** type and label, with the mock's wording.

## What Build proves (from the acceptance and the design-QA proofs)

- **Badge, in tests:**
  - `data-type` follows number → dot → icon side → basic.
  - The dot and both icons are `aria-hidden`, and the badge has no role or label.
  - The text in the DOM is as typed, while Small capitalises it with CSS only.
  - `disabled` sets `data-disabled` and changes nothing else.
  - `data-*` props pass through.
- **Key Icon, in tests:**
  - Without `label`: `aria-hidden="true"`, with no role.
  - With `label`: `role="img"` and `aria-label`, without `aria-hidden`, and the glyph stays `aria-hidden`.
  - The variant, colour and size attributes match the props, and the defaults are stroke, gray and 64.
- **Payment Icon, in tests:** each `type` renders a Lighter Key Icon at 40 with its table colour, with `al-payment-icon` and `data-type`, and `label` names it.
- **App.test PICTURE_PAGES:** add the three pages. Each one's snippets come from a single component, so they fit this list (lesson T-012). With the mock's Playgrounds:
  - `badge`: live `.al-badge`; control "Disabled"; before `<Badge>Badge</Badge>`; after `<Badge disabled>Badge</Badge>`.
  - `key-icon`: live `.al-key-icon`; control "Name it"; before `<KeyIcon>`; after `<KeyIcon label="Account">`.
  - `payment-icon`: live `.al-payment-icon`; control "Name it"; before `<PaymentIcon type="water" />`; after `<PaymentIcon type="water" label="Water" />`.
- **Live, in Orca's browser:**
  - The bridge snapshot of each page lists no badge or icon. The Badge switch reads "Weekly digest New" and takes setChecked. Each Playground can be driven by setValue, and its code matches.
  - All 440 Badge, 90 Key Icon and 8 Payment Icon variants match the pictures in light and dark. Teal Key Icon is sky.
  - The no-sideways-scroll walk on all three pages, at 320, 390 and just above each break, at 100–200% text, light and dark, with a classic scrollbar. Compare each element with its own container, not only the page. Nothing scrolls inside a stage except where it is meant to, and the Badge sentence is clipped.
- `pnpm lint`, `typecheck` and `test` stay green. That includes page-css.test.ts (bdg-, kic-, pyi-) and docs-coverage (Badge.tsx → badge, KeyIcon.tsx → key-icon, PaymentIcon.tsx → payment-icon).

## Team answers and Nova's decisions for this task

- 2026-12-09 · Design · approved by Hamna Amir: "Approve".
- 2026-12-09 · Nova, station 3: D-O1, D-O2, D-O3 and D-Y1 went back for rework. There was no waiver, because no-sideways-scroll says nothing ends past its container. All four were fixed and checked by Nova.
- 2026-12-04 · AlignUI pairs below AA · "Keep Figma exact" (flag them). Long labels · one line, no ellipsis. Behaviours Figma doesn't draw · only when asked or needed, and listed. A Playground on every page; snippets from `'@/components/ui/<Component>'`.
- 2026-12-02, 2026-12-07 · Plain Figma values with no variable stay plain (the 1 px edges here).
- The component list (R-003): an icon is hidden beside text that names it, and otherwise one image with a name (Key Icon and Payment Icon `label`).
- No open questions.
