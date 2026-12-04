# T-008 · Button · hand-off for Build

Approved: design, 2026-12-04, Hamna Amir ("Approve"; forced colours outline: "decide", kept as an accessibility need).
Mock (the approved design, in code): `src/screens/design-preview/T-008/`. Run `pnpm dev`, then
http://localhost:3400/src/screens/design-preview/T-008/index.html?page=button (add `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200`, a `#section`; `?page=overview` and `?page=component-page-template` show the drafted Overview and template).
Figma (read-only reference, read through figwright, values below come from the mock's code): "Buttons [1.1]" 129:1422, saved read `tasks/T-008/figma/129-1422.md`. 384 variants: Type × Style × State × Size × Only Icon.

Build from this spec and start from the mock's code. Where the two differ, this spec wins. When the build lands, delete `src/screens/design-preview/T-008/` (the whole folder; `src/screens/design-preview/` goes too if nothing else is in it).

Pictures: every file in this folder is a shot of the approved mock, named `<screen>-<section>[-at-<width>]-web-<mode>.jpg`. No suffix = 1440 wide (1425 px of page, beside the scrollbar); `-at-390` = phone, 390 × 780. Index at the end.

---

## 1. What moves where in `src/`

| Mock file (`src/screens/design-preview/T-008/…`) | Goes to | What changes on the way |
|---|---|---|
| `components/ButtonDraft.tsx` | `src/components/ui/Button.tsx` | `ButtonDraft` → `Button`, `ButtonDraftProps` → `ButtonProps`; import `./button.css`. Keep `ButtonPicture` in the same file, exported (docs pictures only, see §2.6). Drop the DRAFT comment line. |
| `components/button-draft.css` | `src/components/ui/button.css` | As is. Keep it **unlayered** (no `@layer`): its rules have to beat UI SDK's `web.css`, which is layered. |
| `components/PlaygroundDraft.tsx` | `src/screens/design-system/docs-parts.tsx` | `Playground`, `PlaygroundSelect`, `PlaygroundSwitch`, `PlaygroundText` and the `Option` type join the other docs parts. |
| `components/playground-draft.css` | `src/screens/design-system/docs-page.css` | Append. The last rule (`.dp-table kbd`) is a docs-table fix, not Playground: put it with the `.dp-table` rules. |
| `components/playground-code.ts` | `src/screens/design-system/playground-code.ts` | As is (`jsxText`, `jsxAttr`). A `.ts` of its own, so docs-parts.tsx exports components only. |
| `button-page/ButtonPage.tsx` | `src/screens/design-system/button/ButtonPage.tsx` | Imports point at the real files: `Button, ButtonPicture` from `src/components/ui/Button.tsx`, the Playground parts from `docs-parts.tsx`, `jsxText/jsxAttr` from `../playground-code.ts`, `appearance.ts` and `route.ts` from `..`. Sample data stays at the top (KINDS, VARIANTS, SIZES, STATES, ICONS, START, NAMES). |
| `button-page/button-outline.ts` | `src/screens/design-system/button/button-outline.ts` | As is. |
| `button-page/button-page.css` | `src/screens/design-system/button/button-page.css` | As is. |
| `button-page/contrast.ts` | `src/screens/design-system/button/contrast.ts` | As is. |
| `button-page/sample-icons.tsx` | `src/screens/design-system/button/sample-icons.tsx` | As is. Page samples only (Figma's Remix glyphs); real icons arrive with R-001, so they stay out of `src/components/ui`. |
| `pages-draft.tsx` | `src/screens/design-system/pages.tsx` | Replace `OverviewPage` and `TemplatePage` with the drafted ones and add `TemplatePlayground` (§3). `NotWrittenPage` and `NotFoundPage` are unchanged. |
| `main.tsx` (registry splices) | `src/screens/design-system/docs-pages.ts` | The splices become plain entries (§3.1). |
| `DocsShellDraft.tsx` | `src/screens/design-system/DocsShell.tsx` | Only one line differs: `button: ButtonPage` in `CONTENT` (and its import). |
| `index.html` | — | Deleted with the folder. |

No token is added or changed. The theme files in `src/theme/` stay as they are.

---

## 2. The component · `src/components/ui/Button.tsx` + `button.css`

Pictures: `button-states-web-light.jpg`, `button-states-web-dark.jpg`, `button-states-at-390-web-light.jpg`, `button-states-at-390-web-dark.jpg` (the five live states); `button-state-table-web-light.jpg`, `button-state-table-web-dark.jpg`, `button-state-table-at-1280-web-light.jpg`, `button-state-table-at-390-web-light.jpg`, `button-state-table-at-390-web-dark.jpg` (every kind × style × state, label and icon only); `button-pending-spinner-*` (pending); `button-added-beyond-figma-*` (focus on a disabled button).

### 2.1 Built on
UI SDK's `Button` from `@ui-sdk/react/button`, unchanged: every behaviour is UI SDK's (native `<button>`, Enter/Space, `disabled`, `focusableWhenDisabled`, `type`, `render` as a link, pending while `onClick`'s Promise runs with `data-pending` + `aria-busy` + `aria-disabled` and presses ignored, `pendingAnnouncement` after 1 s, the dev agent bridge). AlignUI adds the look only. The component renders UI SDK's `Button` with `className="al-button …"` and `data-kind`, `data-variant`, `data-size`, `data-icon-only`, and inside it: the `Spinner` first, then the content.

### 2.2 Props
| Prop | Type | Default | Figma |
|---|---|---|---|
| `kind` | `'primary' \| 'neutral' \| 'error'` | `'primary'` | Type |
| `variant` | `'filled' \| 'stroke' \| 'lighter' \| 'ghost'` | `'filled'` | Style |
| `size` | `'medium' \| 'small' \| 'x-small' \| '2x-small'` | `'medium'` | Size (40 / 36 / 32 / 28) |
| `children` | `ReactNode` | required with a label | Edit Text |
| `leadingIcon`, `trailingIcon` | `ReactNode` | none | Left Icon, Right Icon |
| `icon` + `aria-label` | `ReactNode` + `string` | none | Only Icon = On |
| `className` | `string` | none | joined after `al-button` |
| every other UI SDK Button prop | passed through | UI SDK's | `disabled`, `focusableWhenDisabled`, `type`, `onClick`, `pendingAnnouncement`, `render`, … |

The props type is a union: labelled (`children`, optional `leadingIcon`/`trailingIcon`, no `icon`) or icon only (`icon` and a required `aria-label`, no `children` or side icons). TypeScript refuses an icon-only button without `aria-label`.

Markup inside the button:
- Labelled: `[leading icon span data-side="leading"] <span class="al-button-label">children</span> [trailing icon span data-side="trailing"]`.
- Icon only: one `<span class="al-button-icon">icon</span>`.
- Every icon span has `aria-hidden="true"`; the name is always the label, or `aria-label` when icon only.

### 2.3 Sizes (tokens; the height is padding + the 20 px line or icon)
| Size | Height | Padding block / inline | Gap | Radius |
|---|---|---|---|---|
| medium | 40 | spacing-10 / spacing-10 | spacing-4 | radius-10 |
| small | 36 | spacing-8 / spacing-8 | spacing-4 | radius-8 |
| x-small | 32 | spacing-6 / spacing-6 | spacing-2 | radius-8 |
| 2x-small | 28 | spacing-4 / spacing-6 (icon only: spacing-4) | spacing-2 | radius-8 |

Label: padding-inline spacing-4, `white-space: nowrap`. Text style Label/Small through its font tokens: `--font-family-inter`, `--font-size-14`, `--line-height-20`, `--font-weight-500`, `--letter-spacing-minus-0-6`, `font-variation-settings: 'opsz' var(--font-opsz-inter)`.
Sizes that are not tokens (no token exists for them): icon 20 × 20 (`1.25rem`), the 1 px stroke.
Stroke: Figma's 1 px INSIDE stroke is an inset box-shadow (`inset 0 0 0 1px var(--_stroke)`), stacked with the variant's shadow, so sizes match Figma exactly. No `border`.

### 2.4 Colours, per kind × style × state (Figma variable names → CSS tokens, exact)
Kind sets (`.al-button[data-kind]`):

| | Primary | Neutral | Error |
|---|---|---|---|
| solid (Filled fill) | primary-base | bg-surface-800 | state-error-base |
| solid hover | primary-dark | bg-strong-950 | red-700 |
| on (Filled text / icon) | static-static-white | text-white-0 / icon-white-0 | static-static-white |
| tone (text / icon) | primary-base | text-sub-600 / icon-sub-600 | state-error-base |
| strong (hover, focus text / icon) | primary-base | text-strong-950 / icon-strong-950 | state-error-base |
| soft (light fill) | alpha-primary-alpha-10 | bg-weak-50 | alpha-red-alpha-10 |
| edge (stroke) | primary-base | stroke-soft-200 | state-error-base |
| edge at focus | primary-base | stroke-strong-950 | state-error-base |
| lift (shadow) | none | box-shadow-regular-shadow-x-small | none |
| ring (focus) | box-shadow-components-buttons-primary-focus | …-important-focus | …-error-focus |

Style × state (default / hover / focus):

| Style | Default | Hover | Focus |
|---|---|---|---|
| Filled | fill solid, text on, no stroke, no shadow | fill solid hover, text on | fill solid, text on, ring |
| Stroke | fill bg-white-0, text tone, stroke edge, shadow lift | fill soft, text strong, no stroke, no shadow | fill bg-white-0, text strong, stroke edge-at-focus, ring |
| Lighter | fill soft, text tone, no stroke | fill bg-white-0, text strong, stroke edge, shadow lift | as Stroke focus |
| Ghost | no fill, text tone | fill soft, text strong | as Stroke focus |

Disabled (every kind and style): fill bg-weak-25, text text-disabled-300, icon icon-disabled-300, no stroke, no shadow.

Each part sets its own colour at two classes, so no page rule on a span can repaint it: `.al-button .al-button-label { color: var(--_fg) }`, `.al-button .al-button-icon { color: var(--_icon) }`, `.al-button .al-button-spinner { color: var(--_icon) }`. Icons draw in `currentColor`.

Light and dark, every neutral (Gray, Slate) and theme (Blue, Purple, Orange, Green) come from the tokens: the component has no mode rule of its own.

### 2.5 States
- **Default**: as above.
- **Hover**: the style's hover set, only inside `@media (hover: hover)` and never while `[data-disabled]` or `[data-pending]`, so a tap never leaves a button looking hovered.
- **Focus**: `:focus-visible` (not `:focus`), not while disabled.
- **Disabled**: `[data-disabled]` (UI SDK sets it, also with `focusableWhenDisabled`). Reset `web.css`'s opacity 0.5: the disabled look is the colours above at full opacity.
- **Pending**: see §4.1.
- `web.css` resets the rules must keep: its 32 px height (`height: auto`), 1 px border (`border: 0`), outline ring (`outline: none`), `[data-variant=solid|destructive]` looks, opacity 0.5 on disabled (`opacity: 1`), and opacity(0.6) filter while pending (`filter: none`). Icons sit inside a span, so `web.css`'s `[data-slot] > svg` sizing and its icon-button square rule never fire; size icons through `.al-button-icon` (and `.al-button-icon > svg { 100% }`), never an svg width attribute.

### 2.6 ButtonPicture (docs only)
Same markup and CSS as `Button`, rendered as a `<span>`, so it is no control: it takes no focus and stays out of the agent bridge. Props: `kind`, `variant`, `size`, `state: 'default' | 'hover' | 'focus' | 'disabled' | 'disabled-focus'`, `icon`, `leadingIcon`, `trailingIcon`, `children`. It shows hover and focus through `data-preview="hover" | "focus"`; `disabled-focus` sets `data-disabled` and `data-preview="focus"`. It has no Spinner. Used by the state table (192 pictures per size), the contrast list and the Added beyond Figma picture. Never on a product screen.

---

## 3. The docs

### 3.1 Registry · `src/screens/design-system/docs-pages.ts`
- New entry, right after `layout-grids` (the last foundation), so the rail shows it under Components:
  `{ slug: 'button', label: 'Button', group: 'components', written: true, summary: 'Runs an action: three kinds, four styles and four sizes, with or without icons.', outline: BUTTON_OUTLINE, keywords: ['buttons', 'action', 'submit', 'icon button', 'primary', 'neutral', 'error', 'filled', 'stroke', 'lighter', 'ghost'] }`, importing `BUTTON_OUTLINE` from `./button/button-outline.ts`.
- **Remove line 63**, the `ui-sdk-theming` entry (R-003 requirement 1 was dropped). It leaves the rail, the Overview's Foundations list and search.
- `TEMPLATE_OUTLINE`: the four entries `examples`, `example-default`, `example-solid`, `example-destructive` become one `{ id: 'playground', title: 'Playground' }`; add `{ id: 'built-on', title: 'Built on' }` and `{ id: 'added-beyond-figma', title: 'Added beyond Figma' }` right before `api-reference`.
- `GROUPS` stays (its Components `empty` text no longer shows, since Button is there).
- `docs-coverage.test.ts` then passes by itself: `Button.tsx` in `src/components/ui` has its written `button` page.

### 3.2 Button page · `/design-system/button` (`ButtonPage.tsx`)
Copy is exactly what the mock's `ButtonPage.tsx` says; do not reword. Top to bottom, each a `DocsSection` with the id in brackets (that id is its `#section` link and its On this page entry):

| Section | What it holds | Pictures |
|---|---|---|
| Page header | Title "Button", the lede, `CodeBlock` "Import" `import { Button } from './components/ui/Button.tsx'` | `button-top-*` |
| Playground (`playground`) | One live Button on the stage; controls Kind, Style, Size, Icons (None/Before/After/Both, off while Icon only), Label (becomes "Label (aria-label)" while Icon only; empty → "Button"), Icon only, Disabled, Pending on press; one code block under it, with Copy, written by `codeOf(props)` from the same props, so code and button can't drift. Starts at `START` (Primary, Filled, Medium, no icons, "Save"). Pending on press gives the live button `onClick={() => wait(2000)}` and the code `onClick={save}` with its comment. | `button-playground-*` |
| States (`states`) | `StateGrid` of five live Buttons: Default, Hover, Focus, Disabled, Pending (press: spinner + label for 2 s, `pendingAnnouncement="Saving"`); then "Every variant in every state" (`state-table`, level 3): a Size `SegmentedControl` (Medium (40) … 2X-Small (28)) and one table per kind, states down, styles across, each cell a `role="img"` pair of `ButtonPicture`s (label with both icons, and icon only), with a visually hidden caption. When the column is narrower than 44rem (a container query), each state becomes a row of labelled pictures that wraps; under 45em the Size switch is a 2 × 2 grid whose segments grow with their label. | `button-states-*`, `button-state-table-*` |
| Usage (`usage`) | A term list (`.bp-pick`): each kind, each style, Sizes, Icons; then `UsageLists` (use it to / use something else to). | `button-usage-*` |
| Do and don't (`do-and-dont`) | Four `Guidance` cards, two to a row (one column under 45em): each Do beside its Don't. | `button-guidance-*` |
| Accessibility (`accessibility`) | Keys table (Enter, Space, Tab), three notes (name, busy and announcement, 28 px minimum vs WCAG 2.5.8 24 px); then "Colour pairs below AA" (`contrast`, level 3): one status line ("Light, Gray, Blue: 10 of 39 pairs are below AA.") and a table of the pairs, read live from computed colours of hidden probe spans, re-read when mode, neutral or theme changes. Disabled is left out (WCAG asks no contrast of a control that can't be used). | `button-accessibility-*`, `button-contrast-*`, `button-contrast-slate-purple-web-dark.jpg` |
| Built on (`built-on`) | UI SDK's Button and its six behaviours in plain words; "AlignUI adds the look only", linking to Added beyond Figma. | `button-built-on-*` |
| Added beyond Figma (`added-beyond-figma`) | Three entries, §4. | `button-added-beyond-figma-*`, `button-pending-spinner-*`, `button-added-forced-colours-*` |
| API reference (`api-reference`) | Props table: kind, variant, size, leadingIcon/trailingIcon, icon, then UI SDK's disabled, focusableWhenDisabled, type, pendingAnnouncement, onClick, render. | `button-api-*` |

Page states: default, dark, any neutral and theme (the contrast list re-reads: Light Gray Blue 10 of 39 pairs, Dark Gray Blue 11, Dark Gray Purple 11, Dark Slate Purple 8, Dark Slate Green 9), pending (live), a direct link to any section (lands on its heading). No empty, loading or error state: a component page has no data.

Keyboard and bridge (measured on the mock at 1440): 30 tab stops in the content, in reading order; the Playground's order is live button > Kind > Style > Size > Icons > Label > Icon only > Disabled > Pending > Copy. No picture takes focus. The Button page puts 33 entries on `window.__uiAgent`; pictures stay out.

### 3.3 Playground part (`docs-parts.tsx` + `docs-page.css`)
`<Playground label live controls code />`: `.dp-playground` holds a `.dp-stage.dp-playground-stage` (the live component), a `.dp-playground-controls` group (`role="group"`, `aria-label="<label> controls"`), and a `CodeBlock` labelled "<label> code"; the three share their edges and read as one frame. Controls: `PlaygroundSelect` (UI SDK Select with its `SelectLabel`, list class `ds-pick-list`), `PlaygroundText` (UI SDK Input in a Field), `PlaygroundSwitch` (UI SDK Switch inside its label). Controls are a grid of as many as fit (min 36 steps), one to a line on a phone. The stage is `justify-content: safe center; overflow-x: auto`, so a label typed wider than the stage scrolls inside the stage, never the page. A Select trigger grows with a wrapped value (`min-block-size`, not `block-size`). Under 45em the stage and controls pad `s*4`. Every Playground on every component page uses this part.

### 3.4 Overview · `/design-system` (`OverviewPage`)
Components section: lede "AlignUI's components, each built on UI SDK. Each page shows every variant, size and state, live, and what it is built on." and a `dp-index` list of every `components` page (link + summary), in place of the "No components yet" empty state. Foundations list loses UI SDK theming (it's no longer in the registry). Pictures: `overview-components-web-light.jpg`, `overview-components-at-390-web-light.jpg`, `overview-components-at-390-web-dark.jpg`.

### 3.5 Component page template · `/design-system/component-page-template` (`TemplatePage`)
- Header lede ends at "…in UI SDK's default look." (drops "as a stand-in until AlignUI's first component ships"); its note becomes "The examples here keep UI SDK's default look on purpose: this page shows the sections, not a component. Button is a finished page." with Button linking to `/design-system/button`.
- The Examples section (three `DocsExample`) becomes **Playground** (`playground`): `TemplatePlayground`, UI SDK's own Button with Variant (Default/Solid/Destructive), Label, Disabled, Pending on press, and its code. Its lede is the mock's.
- New **Built on** (`built-on`) and **Added beyond Figma** (`added-beyond-figma`) sections between Accessibility and API reference, each saying what goes in it, then filled in for UI SDK's Button (R-003 requirement 4).
- `VARIANTS`/`codeFor` in pages.tsx are replaced by the mock's `VARIANTS` and `TemplatePlayground`. `DocsExample` in docs-parts.tsx is then used nowhere: remove the component unless something else imports it. Keep the `.dp-example` CSS: the Button page's state table and contrast blocks use that class.
Pictures: `template-playground-*`, `template-built-on-*`, `template-added-beyond-figma-*`.

---

## 4. Added beyond Figma (each one is on the Button page and in the template)

### 4.1 Pending: spinner + label (team, 2026-12-04: "Spinner + label")
Figma has no loading look. While UI SDK's Button is pending (`data-pending`):
- A `Spinner` part, first in the button: `<span class="al-button-spinner" aria-hidden="true">` holding a 20 × 20 SVG (a 25%-opacity circle r 7.5 and a quarter arc, stroke 2, `currentColor`), in the icon's colour (`--_icon`).
- At rest the spinner is in the row but closed: `inline-size: 0`, its gap cancelled by `margin-inline-end: calc(var(--_gap) * -1)`, `opacity: 0`, `overflow: hidden`, so a button at rest is exactly as Figma draws it.
- **Labelled, Medium to X-Small**: the spinner opens before the label (`inline-size: 1.25rem`, margin 0, opacity 1).
  - **Call 1 (made inside the team's answer): a leading icon gives way to the spinner.** The leading icon closes in the same step (inline-size 0, gap cancelled, opacity 0), so the spinner stands in its place, right before the label, and that button keeps its width.
  - **Call 2: a button with no leading icon grows by the spinner while pending**, 20 px plus the gap (24 px at Medium and Small, 22 at X-Small), since a spinner and the whole label can't fit in the label's width. A trailing icon stays.
- **Icon only and 2X-Small**: the spinner alone, `position: absolute; inset: 0`, centred over the content; the icon or label goes to `opacity: 0` (still laid out, still the name), so the width doesn't change.
- Label never `display: none` or `visibility: hidden`: the accessible name and the bridge label stay "Save" while pending.
- Timing, every change a step (a 0 s transition with a delay), never a tween of width:
  - in: 150 ms after the press (`transition: inline-size 0s linear 0.15s, margin 0s linear 0.15s, opacity 0s linear 0.15s`), web.css's own threshold, so an action that ends sooner shows nothing;
  - out: 300 ms after pending ends (same with `0.3s`), so it never flashes;
  - spin: `rotate(1turn)` per 0.8 s, linear, infinite; 2.4 s under `prefers-reduced-motion: reduce` (slower, not none).
  - These three timings are raw on purpose: the AlignUI file has no motion token (Check agreed at re-check 2; a motion token is the team's call). Check's note at re-check 2: the other buttons (now T-009) share this one spinner and these timings.
- `filter: none` on `[data-pending]` resets web.css's opacity(0.6) fade: the spinner replaces it.
- UI SDK keeps doing the rest: `aria-busy`, `aria-disabled`, presses ignored, `pendingAnnouncement` (default "Loading") after 1 s.
- On the page: the States row's Pending sample, the Playground's Pending switch, and four live samples under Added beyond Figma (Save; icon-only Copy; Copy link with a leading icon; 2X-Small Save), each waiting 2 s.
Pictures: `button-pending-spinner-web-light.jpg`, `-web-dark.jpg`, `-at-390-web-light.jpg`, `-at-390-web-dark.jpg` (all four samples pressed).

### 4.2 Focus on a disabled button (team, 2026-12-04)
Figma has no focus look for a disabled button. A disabled button with `focusableWhenDisabled` keeps its disabled colours and gets its kind's focus ring: `.al-button[data-disabled]:is(:focus-visible, [data-preview='focus']) { --_shadow: var(--_ring) }`. The ring is faint (the same Figma tokens as the Filled focus ring, below 3:1); the page says so and links to Colour pairs below AA. On the page: a picture (Primary Filled and Neutral Stroke, `state="disabled-focus"`) and a live 2X-Small `disabled focusableWhenDisabled` button to Tab to.
Pictures: `button-added-beyond-figma-web-light.jpg`, `-web-dark.jpg`, `-at-390-web-light.jpg`, `-at-390-web-dark.jpg`.

### 4.3 Forced colours (approved: "decide", kept as an accessibility need)
Figma draws the edge and focus ring as box-shadows, which forced colours (Windows contrast themes) drop. So:
```css
@media (forced-colors: active) {
  .al-button { outline: 1px solid; outline-offset: -1px; }
  .al-button:focus-visible { outline-width: var(--spacing-2); outline-offset: 0; }
}
```
Everywhere else it looks exactly as Figma draws it. On the page it is in words only (with how to see it: a Windows contrast theme, or the browser's forced-colours emulation); no picture of the effect, since Orca's browser can't emulate forced colours.
Pictures: `button-added-forced-colours-web-light.jpg`, `-web-dark.jpg`, `-at-390-web-light.jpg`, `-at-390-web-dark.jpg` (the entry).

---

## 5. Build must also do these three

1. **Remove the `ui-sdk-theming` entry**, `src/screens/design-system/docs-pages.ts:63` (R-003 requirement 1 was dropped). The mock only splices it out at run time (`main.tsx`).
2. **Update `src/App.test.tsx`**:
   - the rail list (lines 24-35): take out `'/design-system/ui-sdk-theming'` and add `'/design-system/button'` after `'/design-system/layout-grids'` (the rail follows `DOCS_PAGES`);
   - the test "a page not written yet opens its empty state" (line 56) opens `ui-sdk-theming`, and no unwritten page is left. Keep the empty state covered by rendering `NotWrittenPage` with a stand-in `DocsPage` (`written: false`, an `arrives` line) and checking its status text; drop the test only if that can't be done cleanly, and say so in the Build section.
3. **Narrow the `.dp-states span` rule** in `src/screens/design-system/docs-page.css` (line 301) to the caption: `.dp-states li > span`. As it stands it reaches every span inside the live samples. The Button's own two-class colour rules already win, but a docs rule must never reach inside a live component (lessons, 2026-12-04).

Also, for the Build section's proof: lint, typecheck and test green; `docs-coverage.test.ts` passes with Button.tsx; a test for the Button that checks the props reach the data attributes, an icon-only button is named by its aria-label, and a pending button keeps its label as its name.

---

## 6. Pictures

67 pictures, all of the approved mock as it stands, Gray neutral and Blue theme unless named. 11 are the gate's own, shot after the last mock change (button-added-beyond-figma, button-pending-spinner, template-added-beyond-figma). 55 shots were older than the last mock edit, so they were taken again and compared with the gate copy (spikes/T-008/diff-shots.py): 48 came out identical; 7 had changed outside their own section, in text rework 2 changed (the Playground shot shows the new Pending caption under States; Built on and API reference at 1440 show the new Added beyond Figma; template Built on shows the template's new Added text), and those 7 are replaced here. 1 is new: the contrast list for Dark, Slate, Purple (8 of 39), a page state the gate didn't show.

| Picture (`-web-light` / `-web-dark`) | Screen · state | 1440 | 390 |
|---|---|---|---|
| button-top | Button page · header, import | light, dark | light, dark |
| button-playground | Playground at its start | light, dark | light, dark |
| button-states | five live states | light, dark | light, dark |
| button-state-table | every variant in every state, Medium | light, dark; at 1280 light | light, dark |
| button-usage | Usage | light, dark | light, dark |
| button-guidance | Do and don't | light, dark | light, dark |
| button-accessibility | keys and notes | light, dark | light, dark |
| button-contrast | colour pairs below AA | light, dark | light, dark |
| button-contrast-slate-purple | the list re-read for Slate + Purple | dark | — |
| button-built-on | Built on | light, dark | light, dark |
| button-added-beyond-figma | Added: Pending at rest, focus on a disabled button | light, dark | light, dark |
| button-pending-spinner | the four Pending samples pressed | light, dark | light, dark |
| button-added-forced-colours | Added: forced colours | light, dark | light, dark |
| button-api | API reference | light, dark | light, dark |
| overview-components | Overview · Components list | light | light, dark |
| template-playground | template · Playground | light, dark | light, dark |
| template-built-on | template · Built on | light | light, dark |
| template-added-beyond-figma | template · Added beyond Figma | light | light, dark |
