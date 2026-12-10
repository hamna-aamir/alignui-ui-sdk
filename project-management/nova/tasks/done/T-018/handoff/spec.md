# T-018 hand-off · Switch

Design approved 2026-12-10 by Hamna Amir ("Approve"). Design QA went FULL once: PASS WITH NOTES, with D-O1 (🟠) and D-Y1 (🟡). After approval:
- **D-O1, fixed in the mock:** Added beyond Figma › Hover on a mouse only no longer says UI SDK shows hover on every device. UI SDK's switch draws no hover at all (web.css has no `:hover` rule for `[data-slot="switch"]`). The line now reads: "UI SDK’s switch has no hover look; Figma’s Hover is shown only where there is a mouse, as the Button’s, so on a phone a tapped switch doesn’t keep its hover look."
- **D-Y1, no change on this card,** as Check's fix says. The Playground's own Disabled control is the docs' UI SDK switch (square and grey), so the page shows two different switches. Giving the docs Playground's on/off controls the AlignUI Switch is shell work for its own card, after Switch lands. Nova decides whether to open it. Build changes nothing for D-Y1.

Build from this spec. Start the component and the page from the approved mock's code (src/screens/design-preview/T-018/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-018/index.html?page=switch. Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/switch shows the real site, so open the preview's own address again instead.

Pictures in this folder (40), all of the approved mock:
- `switch-<section>-web-{light,dark}.jpg` at 1440 × 900 (20).
- `switch-<section>-web-at-390-{light,dark}.jpg` at 390 × 844, phone (`--mobile`) (20).
- Light is Gray Blue. Dark is Slate Purple.
- The sections: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. A shot shows its section from the top, and whatever follows it on the screen.
- Taken at the gate. After D-O1, the four sections around the changed text (contrast, built-on, added-beyond-figma, api-reference) were shot again at both widths, light and dark, and diffed with the gate copies (threshold 40). 6 were replaced: added-beyond-figma at both widths, light and dark (4), and built-on at 1440, light and dark (2), whose foot shows the changed line. The other 10 retaken matched the gate's, so the gate copies stay. The other 24 are the gate's.

## Applies to the whole task

- **Tokens and text styles only.** No token is added or changed. Plain Figma values with no variable stay plain (2026-12-02, 2026-12-07): the knob's shadow `0 4px 8px 0 rgb(27 28 29 / 0.06), 0 2px 4px 0 rgb(14 18 27 / 0.08)`, and Figma's 200 ms ease-out.
- **Sizes in rem** (32 px = 2rem, 20 px = 1.25rem, 12 px = 0.75rem), so the switch grows with the text size: 32 × 20 at 100%, 48 × 30 at 150%, 64 × 40 at 200%.
- **Unlayered CSS** on purpose, so it beats UI SDK's layered web.css (its 2rem × 1.125rem switch, its 0.5 opacity when disabled, its own thumb). Keep switch.css unlayered.
- **UI SDK's `::after` stays.** The switch's own `::after` is UI SDK's 44 px touch area under a coarse pointer, so the switch is drawn with child spans, never with `::before`/`::after`. Keep `data-slot="switch"` (UI SDK sets it).
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`SwitchPicture`), never inert live components (lesson T-008). Each picture sits in a span with `role="img"` and an `aria-label`, as in the mock.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. Pairs below AA and focus rings under 3:1 are flagged on the page, read live (2026-12-04).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009). Here Figma draws none, so Focused is the Primary Button's ring.
  - Nothing beyond Figma and UI SDK unless the team asked for it or the component can't work without it, each listed under Added beyond Figma (lesson T-008).
  - Hover only where there is a mouse, as the Button (2026-12-04, "Keep, list it").
  - The page has a Playground with a code block that follows its controls. Every snippet imports from `'@/components/ui/Switch'` (2026-12-04).
  - The page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefix `swt-` (class `.swt-page`). It is free in src today, and page-css.test.ts guards it.
- **Page template:** header + import · Playground · States (live samples, then every state as pictures) · Usage · Do and don't · Accessibility (keys, notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Outline: switch-outline.ts, with one level-3 entry under States (`state-table`) and one under Accessibility (`contrast`).
- **Breaks:** the page's narrow break is `@media (width < 45em)`, and the state table's is `@container (width < 18rem)`. The component uses `(hover: hover)`, `(prefers-reduced-motion: reduce)` and `(forced-colors: active)` only. No px media queries.

### Where the files go
- components/SwitchDraft.tsx → src/components/ui/Switch.tsx. Exports `Switch`, `SwitchProps`, `SwitchPicture`, `SwitchPictureState`. Its import of `./switch-draft.css` becomes `./switch.css`.
- components/switch-draft.css → src/components/ui/switch.css.
- switch-page/ → src/screens/design-system/switch/: SwitchPage.tsx, switch-outline.ts, switch-page.css.
  - page-css.test.ts globs `./*/*-page.css`, so it is found under that name.
- Drop every `Draft` name. Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', '../docs-pages.ts' (in the outline), and '../../../components/ui/<Component>.tsx'.
- Button and CheckboxLabel are used as built (the Do and Don't samples). Nothing in them changes.

### Registry and shell
- docs-pages.ts, Components: add `switch` right after `checkbox-label` (component list no. 27 opens Group 5; Radio, nos. 24 to 26, goes before it when built). Copy from the mock's main.tsx:
  - `{ slug: 'switch', label: 'Switch', group: 'components', written: true, summary: 'A setting people turn on or off, which takes effect at once.', outline: SWITCH_OUTLINE, keywords: ['switch', 'toggle', 'on', 'off', 'setting', 'preference', 'enable', 'disable', 'dark mode', 'notifications'] }`
- DocsShell's CONTENT: add `switch: SwitchPage`, with its import. DocsShellDraft.tsx has it (line 75).
- docs-coverage: Switch.tsx → `switch`, which matches the slug.
- **Cleanup:** when it lands, src/screens/design-preview/T-018/ is no longer used and goes, whole. Nothing else imports it. Delete only that folder, never design-preview/ (T-017's and T-019's mocks are there).

### Tests to add
- **Page:** a `PICTURE_PAGES` row in App.test.tsx fits. The page's two code blocks (the import and the Playground) import only Switch, and the Playground's Disabled control is a switch: `{ slug: 'switch', title: 'Switch', name: 'Switch', component: Switch, live: 'button.al-switch[role="switch"]', control: 'Disabled', before: '<Switch aria-label="Dark mode" />', after: '<Switch disabled aria-label="Dark mode" />' }`. The live selector was read on the mock: UI SDK's Switch is a button with the switch role.
- **Component** (a new Switch.test.tsx, as Checkbox.test.tsx):
  - `role="switch"`, `aria-checked` false, then true after a press.
  - Space flips it; Enter doesn't.
  - `disabled` → `data-disabled`, no change on a press.
  - In a `<label>` with text: named by the text, and a press on the text flips it once.
  - In a form with `name="terms"`: off sends nothing, on sends `terms=on`, and a reset returns to `defaultChecked`.
  - The track span is `aria-hidden`, and the switch's accessible name is only its label (the thumb's spans are empty, and a switch's children are presentational).
  - `SwitchPicture` renders no button and no switch role.

## Switch · mock: components/SwitchDraft.tsx, switch-draft.css

Figma: "Switch [1.1]" 385:4086, 8 variants (State: Default, Hover, Pressed, Disabled × Active: Off, On). No sizes, booleans or text. Read: tasks/T-018/figma/385-4086.md (with the prototype's reactions: Smart Animate, 200 ms, ease-out). Component list no. 27.

Component: new `Switch` on UI SDK's Switch (`@ui-sdk/react/switch`: `Switch`, `SwitchThumb`), unchanged.
- Props: own `className`; every other UI SDK Switch prop passes through: `checked` / `defaultChecked`, `onCheckedChange(checked, details)`, `disabled`, `readOnly`, `required`, `name`, `value`, `form`, `controller`, `id`, aria props and `ref`. No `children`.
- Structure: `UiSwitch.al-switch` › `span.al-switch-track[aria-hidden]`, then `SwitchThumb.al-switch-thumb` › `span.al-switch-knob` + `span.al-switch-dot`.
- Also `SwitchPicture` (`state`: default | hover | pressed | focus | disabled, `checked`: boolean), docs only: the same markup as spans, with `data-preview` (hover, pressed, focus), `data-disabled`, `data-checked` / `data-unchecked` on the root, and `data-checked` on the thumb. Not for product screens.

Layout (Figma's frame is the control):

| Part | Box | Place | Radius |
|---|---|---|---|
| Control | 2rem × 1.25rem (32 × 20) | `display: inline-block; flex: none; vertical-align: middle` | radius-full |
| Track | inset spacing-2 (28 × 16) | absolute | radius-full |
| Thumb | 0.75rem (12) | absolute at block-start and inline-start spacing-4 | radius-full |
| Knob | the thumb, inset 0 | absolute | radius-full |
| Dot | inset spacing-4 in the thumb (4 × 4) | absolute, the thumb's centre | radius-full |

- Control: `position: relative; box-sizing: border-box; min-inline-size: 0; margin: 0; padding: 0; border: 0; outline: none; opacity: 1; background: none; cursor: pointer`.
- Track: `background: var(--_track); box-shadow: inset 0 0 0 1px var(--_edge), var(--_ring); pointer-events: none`.
- Thumb: `margin: 0; background: none; translate: var(--_x) 0; pointer-events: none` (UI SDK's own thumb uses `margin-inline-start: auto`; this replaces it).
- Knob: `background: var(--_knob); box-shadow: var(--_knob-shadow); scale: var(--_knob-scale)`. Scale keeps the centre, so Figma's 10 px knob at (5,5) / (17,5) comes out right.
- Dot: `display: var(--_dot); background: var(--_track)`.
- **On:** `[data-checked]` sets `--_x: 0.75rem` (Figma's thumb x 4 → 16); `[data-checked]:dir(rtl)` sets `--_x: -0.75rem`.
- **In a label:** `:is(label, [data-slot='label']) > .al-switch { margin-block-start: max(0px, calc((1lh - 1.25rem) / 2)) }`, centred on the label's first line, as UI SDK does for its own 1.125rem switch.

States: each sets the variables. Defaults: `--_track` bg/soft-200, `--_edge` transparent, `--_ring` none, `--_knob` static/static-white, `--_knob-shadow` the plain shadow above, `--_knob-scale` 1, `--_dot` block, `--_x` 0rem.

| State | Trigger | Off | On |
|---|---|---|---|
| Default | — | track bg/soft-200 | track primary-base |
| Hover | `@media (hover: hover)` `:hover:not([data-disabled])`, or `[data-preview='hover']` | track bg/sub-300 | track primary-dark |
| Pressed | `:is(:active, [data-preview='pressed']):not([data-disabled])`, after Hover so it wins while held | track bg/soft-200, knob scale `calc(10 / 12)` | track primary-base, knob scale `calc(10 / 12)` |
| Focused (added) | `:is(:focus-visible, [data-preview='focus']):not([data-disabled])` | `--_ring: var(--box-shadow-components-buttons-primary-focus)`, `outline: none` | the same |
| Disabled | `[data-disabled]`; `cursor: not-allowed`, opacity stays 1 | track bg/white-0, edge stroke/soft-200 (1 px inside), knob bg/soft-200, no shadow, scale `calc(10 / 12)`, no dot | the same, thumb on the on side |

- The dot is always the track's colour, so it follows every state.
- The Focused rule has three classes' weight, so the docs shell's `.ds-site :focus-visible` outline doesn't draw a second ring (lesson T-012).
- **Forced colours** (added): `@media (forced-colors: active)`:
  - Track: `outline: 1px solid CanvasText; outline-offset: -1px`.
  - Knob: `forced-color-adjust: none; background: CanvasText`.
  - On: track `forced-color-adjust: none; background: Highlight; outline-color: Highlight`, knob `HighlightText`.
  - Dot: `display: none`.
  - Disabled: track outline `GrayText`, background `Canvas`; knob `GrayText`.
  - Focus: `outline: var(--spacing-2) solid CanvasText; outline-offset: var(--spacing-2)` on the control.

Behaviour (UI SDK's, proven on the mock and through window.__uiAgent):
- A press or Space flips it. Enter sends its form and never flips it. A press on its label flips it once.
- `role="switch"` with `aria-checked`. The track span is `aria-hidden`; the thumb's spans are empty, and a switch role's children are presentational, so a screen reader hears only the name and the state.
- Disabled: out of the tab order, no change, not submitted. The agent bridge lists it as disabled and refuses a change.
- Forms: with a `name`, an on switch submits its `value` ("on" by default) and an off one submits nothing. `required` blocks the form until it is on, a reset returns to `defaultChecked`, and a disabled fieldset disables it.
- `readOnly`: focusable and submitted, presses don't change it, and it looks like an enabled switch.
- Under a coarse pointer UI SDK's `::after` makes a 44 px touch area round a switch that stands alone.
- Agent bridge: reads it by its name, with whether it is on. `setChecked` true and false work, and the Playground's Active picker follows.

Motion (Figma's prototype: Smart Animate, 200 ms, ease-out, between every state):
- Track and dot: `transition: background-color 200ms ease-out, box-shadow 200ms ease-out` (the focus ring fades in with the box-shadow).
- Thumb: `transition: translate 200ms ease-out`.
- Knob: `transition: scale 200ms ease-out, background-color 200ms ease-out, box-shadow 200ms ease-out`.
- All are CSS transitions, so a press mid-slide turns back from where it is.
- `@media (prefers-reduced-motion: reduce)`: thumb and knob keep only `transition-property: background-color, box-shadow`. The knob jumps and changes size at once; the colours still fade.

Tokens: bg/soft-200, bg/sub-300, bg/white-0, stroke/soft-200, static/static-white, primary-base, primary-dark, radius-full, spacing-2, spacing-4, box-shadow-components-buttons-primary-focus (2 px bg/white-0 gap + 4 px alpha/primary-alpha-10).

Sizes not tokens: 2rem × 1.25rem control, 0.75rem thumb, 0.75rem travel, knob scale 10/12, 1 px disabled edge and forced-colours outline.

## Switch page · mock: switch-page/

Sample data is in `SAMPLE` at the top of SwitchPage.tsx: name "Dark mode"; settings "Email notifications" (on), "Dark mode" (off), "Show my activity status" (on); state words "Off" / "On"; terms "I agree to the terms of service"; submit "Sign up".

- **Header:** title "Switch". Lede: "A setting people turn on or off, which takes effect as soon as it changes, like dark mode or notifications. One size, off and on, in four states. It looks like AlignUI and behaves like UI SDK's Switch." Import code block `import { Switch } from '@/components/ui/Switch'`.
- **Playground:** Active (`PlaygroundSelect`: Off, On) and Disabled (`PlaygroundSwitch`). It opens on Figma's defaults: Default, Off. The live switch is controlled (`checked` and `onCheckedChange`), so a press, Space or a bridge `setChecked` moves the Active picker. The stage centres it (`.swt-page .dp-playground-stage { justify-content: center }`). The code: `import { Switch } from '@/components/ui/Switch'`, a blank line, the comment `// A Switch on its own has no text: aria-label names it. With text beside it, wrap both in a <label>.`, then `<Switch [defaultChecked] [disabled] aria-label="Dark mode" />`.
- **States:** a `StateGrid` with Default, Hover, Pressed, Focused and Disabled, each two live switches (off, on) in `.swt-pair` (gap spacing-12 / spacing-24), named "<State>, off" and "<State>, on", with the mock's "how" line. Then **Every state** (`#state-table`): one table, caption "Switch, 32 × 20", columns Off and On, rows Default, Hover, Pressed, Focused " (added)" in text/soft-400, Disabled, as pictures. Each picture in `.swt-picture` (padding spacing-4) with `role="img"` and "Switch, <state>, <off|on>". The table sits in `.swt-matrix` (a container, border stroke/soft-200, background bg/white-0). Under 18rem of container each row stacks: the state's name, then its two pictures with Off and On under them (from `data-label`).
- **Usage:** a term list (`.swt-pick`): At once (with a link to Checkbox) · Its name · With text · A list, then Use / Avoid, as the mock.
- **Do and don't,** two to a row (one under 45em):
  - Do: the settings list ("Preferences", a fieldset with its legend): "Name each setting, and let the switch show whether it is on."
  - Don't: a switch whose words say "Off" / "On" and change with it: "Write the state beside it, like “Off”. The words then change with the switch, and nothing says what it turns on."
  - Do: the terms form with a CheckboxLabel and a Small Button "Sign up": "Use a Checkbox for a yes that is sent with a form, like agreeing to the terms."
  - Don't: the same form with a Switch (`name="terms"`): "Use a switch there. A switch says the change has happened, but nothing happens until the form is sent."
  - A setting row (`.swt-setting`): a label, flex, words first and the switch at the end (`justify-content: space-between`, gap spacing-16), Paragraph/Small in text/strong-950, `overflow-wrap: anywhere` on the words. The forms' submit stays "Sign up": "Create account" ran 60 px past its form at 320 @200%.
- **Accessibility:** keys Tab, Space, Enter, and five notes, as the mock (name, hidden parts, focus ring under 3:1, the 32 × 20 target passing 2.5.8 by spacing with UI SDK's 44 px touch area, the agent bridge).
- **Colour pairs below AA** (`#contrast`): `ContrastFlags label="Switch"` with nine probes from the switch's own variables: the track edge off, off hover, on, on hover against bg/white-0, each with its knob (static/static-white) on that track, and the focus ring (alpha/primary-alpha-10) against bg/white-0. Disabled and Pressed are left out, as the paragraph says. Read on the mock: light Gray Blue flags 5 of 9, dark Slate Purple 4 of 9; the ring is 1.13:1 light, 1.08:1 dark.
- **Built on:** as the mock: UI SDK's Switch and SwitchThumb, six behaviours (keys and presses, forms, read-only, controller, touch, agents), then what AlignUI adds, linking to Added beyond Figma.
- **Added beyond Figma,** in this order:
  - Focused, with a picture (focused, off and on): the mock's text, and "To see it, Tab to any switch on this page."
  - Hover on a mouse only: **"UI SDK’s switch has no hover look; Figma’s Hover is shown only where there is a mouse, as the Button’s, so on a phone a tapped switch doesn’t keep its hover look."** (D-O1)
  - Reduced motion · Right to left · Forced colours: the mock's text.
- **API reference:** as the mock, 11 rows: checked, defaultChecked, onCheckedChange, disabled, readOnly, required, name, value, form, controller, aria-label. Lede: "Every prop, its type and what it does. They are UI SDK’s Switch’s own; AlignUI adds none."

### Docs only
- The page's samples (settings list, state words, terms forms) and the contrast probes are docs parts, never product code.
- Under 45em: the state and guidance stages take half padding (`calc(var(--s) * 3)`), the matrix padding drops to `calc(var(--s) * 4)`, and the Usage terms stack.
- The Playground's own Disabled control stays the docs' UI SDK switch (D-Y1, see the top).

## DS changes
One new component, Switch, with its CSS. Button, Checkbox and CheckboxLabel are unchanged. No token or text-style change.
