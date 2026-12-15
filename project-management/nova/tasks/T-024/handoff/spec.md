# T-024 · Hand-off · Finance & Banking login (docs Examples page)

Design approved 2026-12-15 by Hamna Amir. The approved mock is `src/screens/design-preview/T-024/`. Start from its code and copy the screen's code as it is. Where the mock and this spec differ, the spec wins. Values were read from the mock's code on 2026-12-15, and none of its files changed after the gate shots.

## Pictures (this folder)

| File | What it shows |
|---|---|
| `finance-login-default-web1440-light.jpg` | The docs page at 1440 in light: the rail, the title and lede, and the example frame spanning the content and On this page columns |
| `finance-login-default-web1440-dark.jpg` | The same page in dark, with the moon icon and the switch on |
| `finance-login-default-web390-light.jpg` | Phone 390 in light: no card edge and no pattern; the switch has its own line at the end of the top bar |
| `finance-login-default-web390-dark.jpg` | Phone 390 in dark |
| `finance-login-error-web1440-light.jpg` | After Login with an invalid email and a typed password: the email's error, and no strength meter |

There is no Figma file for this project. The Figma read the design came from is `../figma/3969-30780.md`, kept for reference only.

## Where the page goes in the docs

### Files: move the mock into the real site

| Mock file | Goes to |
|---|---|
| `T-024/login-page/FinanceLogin.tsx` | `src/screens/design-system/examples/finance-banking-login/FinanceLogin.tsx` |
| `T-024/login-page/FinanceLoginPage.tsx` | `…/examples/finance-banking-login/FinanceLoginPage.tsx` |
| `T-024/login-page/login-pictures.tsx` | `…/examples/finance-banking-login/login-pictures.tsx` |
| `T-024/login-page/finance-login.css` | `…/examples/finance-banking-login/finance-login.css`. Move its first rule (`.ds-body[data-wide]`, see DocsShell below) out to `docs-shell.css` |
| `T-024/T-024.test.tsx` | `…/examples/finance-banking-login/FinanceLogin.test.tsx`, with the `DRAFT` header removed |
| `T-024/DocsShellDraft.tsx`, `main.tsx`, `index.html` | Nothing: their changes go into the real files below |

After the move, fix the relative imports so they resolve from the new folder. The other docs pages use relative imports with the extension (`../../../components/ui/Switch.tsx`), and these files should do the same. They use, as they are: `appearance.ts` (`choose`, `useAppearance`), `route.ts` (`useOnBack`), `docs-parts.tsx` (`DocsPageHeader`), `field-docs/field-icons.tsx` (`EyeIcon`, `InformationIcon`, `LockIcon`, `MailIcon`), `text-input/sample-pictures.tsx` (`EyeOffIcon`), `dropdown-items/sample-pictures.tsx` (`GlobeIcon`) and `dropdown-items/samples.tsx` (`LANGUAGES`). Delete `src/screens/design-preview/T-024/` once the build lands. Leave `design-preview/T-026/` alone, because Radio Card is in design at the same time.

### `src/screens/design-system/docs-pages.ts`

- `GroupId` gains `'examples'`: `'start' | 'foundations' | 'components' | 'examples' | 'contributing'`.
- In `GROUPS`, add `{ id: 'examples', label: 'Examples' }` right after `components`, with no `empty` text.
- In `DOCS_PAGES`, add this entry after the last component (today that is `content-divider`) and before `component-page-template`:
  ```ts
  { slug: 'finance-banking-login', label: 'Finance & Banking login', group: 'examples', written: true, summary: 'A login page for a bank, Apex Financial, built from the AlignUI components, in light and dark.', outline: [], keywords: ['example', 'login', 'log in', 'sign in', 'finance', 'banking', 'bank', 'apex', 'page', 'screen', 'form', 'dark mode'] },
  ```
  `outline: []` is correct: an example page has no sections.
- Do not add it to the Overview. `pages.tsx` lists only the foundations and components groups, and the approved design leaves it that way. Search finds the page through its label and keywords without any change to search.
- The `docs-coverage.ts` check counts the `components` group only, so this entry does not affect it.

### `src/screens/design-system/DocsShell.tsx` (the two marked lines in `DocsShellDraft.tsx`)

1. Import `FinanceLoginPage` and add `'finance-banking-login': FinanceLoginPage,` to `CONTENT`, after `'content-divider'`.
2. The body is wide on an example page: `<div className="ds-body" data-wide={page?.group === 'examples' ? '' : undefined}>`. The draft needed a `string` cast only because `GroupId` had no `'examples'` yet, so drop the cast.
3. An example page renders no On this page column: `{page?.group !== 'examples' && <DocsToc key={slug} outline={outline} />}`. Keep `DocsTocBar`, because with an empty outline it already renders nothing.

### `src/screens/design-system/docs-shell.css`

Move this rule from the top of `finance-login.css`, unchanged. It is the shell's own layout, and the class only exists on example pages:
```css
/* From 80em, where the shell has three columns, an example page spans the content and On this page columns. */
@media (width >= 80em) {
  .ds-body[data-wide] {
    grid-template-columns: var(--docs-rail-width) minmax(0, 1fr);
  }
}
```
Under 80em the shell's own columns already match this (rail + content, then content alone under 64em), so there is nothing to add there. At 1440 the example frame is 1088 px wide.

### `src/App.test.tsx`

- In `'/design-system opens the Overview…'`, add `'/design-system/finance-banking-login'` to the rail's hrefs between `'/design-system/content-divider'` and `'/design-system/component-page-template'`. If Radio Card (T-026) lands first, its href sits among the components, before this one.
- Add one test: `/design-system/finance-banking-login` opens in the shell with the h1 "Finance & Banking login"; the rail has the "Examples" group label and the page is `aria-current`; `document.title` is `Finance & Banking login | AlignUI design system`; there is no On this page navigation; the page holds the `region` "Example: Finance & Banking login" with the `switch` "Dark mode" inside it.
- The mock's 7 tests move with the page (see the table above), unchanged apart from the header comment. Each one was broken once and seen to fail at design.

## The page · `FinanceLoginPage.tsx`

Layout, top to bottom, inside the shell's `<main>`:
- `article.dp-page.fbl-page`
- `DocsPageHeader`, with title "Finance & Banking login" and lede "A login page for a bank, built only from the AlignUI components and tokens. It works as a person would use it, but signs in to nothing: the switch at the top right turns the whole site light or dark."
- `section.fbl-frame` with `aria-label="Example: Finance & Banking login"`, holding `<FinanceLogin />`.

The frame (`.fbl-frame`):
- `container: fbl / inline-size` (the screen's layout steps come from this container, not the viewport), `overflow: clip`, `border-radius: var(--radius-24)`, `border: 1px solid var(--stroke-soft-200)`.
- Under the shell's own `20em` (a 320 px phone, or larger text on a phone), it runs edge to edge as the shell's On this page bar does: `margin-inline: calc(var(--docs-gutter) * -1)`, `border-inline: 0`, `border-radius: 0`.

## The screen · `FinanceLogin.tsx` (prefix `fbl-`)

All sample copy is in `SAMPLE` at the top of the file. Keep it there.

### Layout, top to bottom

`div.fbl-screen` is a grid with rows `auto 1fr auto`, `row-gap: spacing-24`, padding `spacing-24` above and below and `--grid-topbar-margin` (Figma's 44) at the sides. It has `min-block-size: 56.25rem` (Figma's 900), `bg/white-0`, `position: relative`, `isolation: isolate` and `overflow: clip`.

1. **Pattern** (`LoginPattern`). It sits absolutely at the screen's centre (`inset 50%`, `translate -50% -50%`), behind everything (`z-index: -1`), `71.25rem` wide (1140), with `pointer-events: none`.
2. **Top bar** (`header.fbl-top`, flex, wrap, centred, `row-gap: spacing-12`):
   - `ApexLogo`, 2.5rem (40) square.
   - `div.fbl-account`, which grows to push its content to the end (`flex: 1 1 auto`, `justify-content: flex-end`, wrap, `gap: spacing-6`, `margin-inline-start: spacing-6`). It holds the text "Don't have an account?" (`text-paragraph-small`, `text/sub-600`, `text-align: end`) and the Link Button "Register".
   - `ModeSwitch` (`div.fbl-mode`, `margin-inline-start: spacing-24`). See "The mode switch" below.
3. **Middle** (`div.fbl-middle`, a grid with `place-items: center`), holding the card:
   - `form.fbl-card` with `aria-labelledby="fbl-title"`. It is a flex column with `gap: spacing-24` and `padding: spacing-32`, `inline-size: 100%`, `max-inline-size: 27.5rem` (440), `radius-20` and `bg/white-0`. Its edge is `box-shadow: var(--box-shadow-regular-shadow-x-small), inset 0 0 0 1px var(--stroke-soft-200)` (Figma's inside stroke takes no room), plus `outline: 1px solid transparent; outline-offset: -1px`. That outline exists for forced colours, which drop every shadow, so the card keeps an edge there. It takes no room.
     1. `div.fbl-head` is a centred column with `gap: spacing-8` and centred text:
        - `span.fbl-key`, Figma's Custom Icon, is a circle (`padding: spacing-16`, `radius-full`) filled with `linear-gradient(180deg, color-mix(in srgb, var(--neutral-slate-500) 10%, transparent), transparent)`. It holds `KeyIcon variant="stroke" color="gray" size={64}` with `UserFillIcon` inside. The whole thing is 96 px.
        - `div.fbl-title` is a column with `gap: spacing-4` that stretches. It holds the `h2#fbl-title` "Login to your account" (`text-title-h5-title`, `text/strong-950`, margin 0) and the `p` "Enter your details to login." (`text-paragraph-medium`, `text/sub-600`, margin 0).
     2. `ContentDivider type="line" decorative`.
     3. `div.fbl-fields` is a column with `gap: spacing-12`, holding the two fields (see Components).
     4. `div.fbl-support` holds the Checkbox Label and the gray Link Button in one row (flex, wrap, `align-items: flex-start`, `space-between`, `gap: spacing-12`). The Checkbox Label grows (`flex: 1 1 auto`). Where the row has no room for both, the link moves under the text, on one line as built.
     5. `FancyButton` "Login", full width (`.fbl-card .fbl-submit { inline-size: 100% }`).
4. **Footer** (`footer.fbl-foot`, flex, wrap, `align-items: flex-end`, `space-between`, `gap: spacing-12`, `min-block-size: 2.5rem`). It is as tall as the top bar, so the card sits at the frame's centre as it does in Figma. It holds "© 2024 Apex Financial" (`text-paragraph-small`, `text/sub-600`) and the language `InlineSelect`.

### Responsive (container queries on `fbl`, in rem; one lesson is that a container's em is the docs' 13 px)

- **`@container fbl (width < 34rem)`** (a phone, or larger text): the screen gets `min-block-size: 0`, `row-gap: spacing-32` and `padding: spacing-16`. The pattern is hidden (`display: none`). `.fbl-mode` takes its own line at the end of the top bar (`flex-basis: 100%`, `justify-content: flex-end`, `margin-inline-start: 0`). The card loses its edge, padding and background (`padding: 0`, `radius 0`, `background: none`, `box-shadow: none`), so the form is the page. The footer gets `min-block-size: 0`.
- **`@container fbl (width < 20rem)`**: the screen's `padding-inline` becomes `spacing-8`.
- The only media query is the frame's `20em` one above. Write no px queries.

### Components (each one as built; no overrides, no new variants)

| Part | Code |
|---|---|
| Register | `LinkButton variant="primary" underline type="button"` |
| Mode switch | `Switch aria-label="Dark mode" checked onCheckedChange` |
| Key icon | `KeyIcon variant="stroke" color="gray" size={64}` + `UserFillIcon` |
| Divider | `ContentDivider type="line" decorative` |
| Email | `TextInputField name="email"` › `Label` "Email Address" · `TextInput type="email" required autoComplete="username" leadingIcon={<MailIcon />} placeholder="hello@alignui.com"` · `HintTextError match="valueMissing" icon={<InformationIcon />}` · `HintTextError match="typeMismatch" icon={<InformationIcon />}` |
| Password | `TextInputField name="password"` › `Label` "Password" · `PasswordTextInput required autoComplete="current-password" leadingIcon={<LockIcon />} placeholder="• • • • • • • • • •" showLabel="Show password" hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />}` · `HintTextError match="valueMissing" icon={<InformationIcon />}` |
| Keep me logged in | `CheckboxLabel name="keep"` |
| Forgot password? | `LinkButton variant="gray" underline type="button"` |
| Login | `FancyButton kind="primary" size="medium" type="submit" className="fbl-submit"` |
| Language | `InlineSelect type="icon" icon={<GlobeIcon />} aria-label="Language" defaultValue="en" open onOpenChange`, with one `DropdownItem value label type="country" media sublabel check` per entry in `LANGUAGES` (ENG, FRA, DEU, AUT) |

**No Password Strength.** It is a hidden layer in Figma and stays out of the page (Nova, 2026-12-15). Keep the password field uncontrolled.

### Tokens

- Colour: `bg/white-0`, `stroke/soft-200`, `text/strong-950`, `text/sub-600`, `icon/sub-600` (mode icon), `blue/500` (logo circle), `neutral/slate/500` (Key Icon circle, 10% → 0), `neutral/gray/500` (pattern lines).
- Text styles: `text-title-h5-title`, `text-paragraph-medium`, `text-paragraph-small`.
- Spacing: 4, 6, 8, 12, 16, 24, 32, plus `--grid-topbar-margin`.
- Radius: `radius-24` (frame), `radius-20` (card), `radius-full` (Key Icon circle).
- Shadow: `box-shadow-regular-shadow-x-small`.

Figma leaves the Key Icon circle (#717784) and the pattern (#7B7B7B) unbound. Those values are exactly the tokens named above, so the code uses the tokens.

### Sizes (not tokens)

- Frame minimum height `56.25rem` (900). Card maximum width `27.5rem` (440). Pattern width `71.25rem` (1140, height auto, `max-inline-size: none`). Logo `2.5rem` (40). Footer minimum height `2.5rem`. Mode icon `1.25rem` (20), set with a class rule on the svg, because UI SDK's `[data-slot] > svg` rule would beat a width attribute.
- Container steps `34rem` and `20rem`, and the frame's media step `20em`.
- Targets: the Link Buttons, Switch and Inline Select are 20 px as built. This passes WCAG 2.2 2.5.8 under the spacing exception.

### Copy (exact)

- Top bar: "Don't have an account?" · "Register". The switch's name is "Dark mode" (`aria-label`, with no visible text).
- Card: "Login to your account" · "Enter your details to login." · "Email Address" · placeholder "hello@alignui.com" · "Password" · placeholder "• • • • • • • • • •" · eye button "Show password" · "Keep me logged in" · "Forgot password?" · "Login".
- Errors: "Enter your email address." (email empty) · "Enter an email address like hello@alignui.com." (not an email) · "Enter your password." (password empty).
- Footer: "© 2024 Apex Financial" · picker name "Language", showing "ENG".
- Logo: `role="img"`, `aria-label="Apex Financial"`.

### States

- **Default** (1440 light and dark, 390 light and dark: see the pictures).
- **Error.** Login runs UI SDK's own validation (`required`, `type="email"`). Each bad field shows its `HintTextError`, which is named in that field's `aria-describedby`, and gets `aria-invalid="true"`. The first bad field takes focus. Errors clear as the fields are fixed. Both Labels show their required `*` (Hamna Amir, 2026-12-15: "Keep the *").
- **Valid Login:** the submit handler calls only `preventDefault()`. Nothing signs in and nothing is said: no status and no alert (Hamna Amir: "Nothing").
- Empty and loading do not apply: this is a form with no data.
- **Dark:** nothing beyond the tokens. The logo and the pattern are the same in both modes. The mode icon swaps (below).

### Motion and behaviour

- Nothing moves beyond the components' own motion. The mode icon swaps at once.
- Register and Forgot password? are `type="button"` and do nothing.
- Language picker: open state is held in the page (`useState`), and `useOnBack(useCallback(() => setOpen(false), []))` makes Back close the list (the project's Back lesson, T-005).
- Keyboard order from the page title: Register → Dark mode → Email Address → Password → Show password → Keep me logged in → Forgot password? → Login → Language.

## The mode switch, wired to the docs' mode

```tsx
function ModeSwitch() {
  const { mode } = useAppearance()
  const dark = mode === 'dark'
  return (
    <div className="fbl-mode">
      <label className="fbl-mode-label">
        <span className="fbl-mode-icon" data-icon={dark ? 'moon' : 'sun'}>{dark ? <MoonLineIcon /> : <SunLineIcon />}</span>
        <Switch aria-label="Dark mode" checked={dark} onCheckedChange={(on) => choose({ mode: on ? 'dark' : 'light' })} />
      </label>
    </div>
  )
}
```

- On means dark. The Switch is controlled by `useAppearance().mode` and writes through `choose({ mode })` from `appearance.ts`. This is the same path the header's Light/Dark control uses, so:
  - the two always agree, in both directions (flip either one and the other follows);
  - the choice is remembered in `localStorage` `alignui-docs-appearance`, as the docs' mode is;
  - `document.documentElement.dataset.mode` changes, which re-themes the whole site, not just the example.
- Never keep a separate state for the switch and never set `data-mode` directly. Neutral and theme are left as they are.
- One icon before the switch shows the page's mode: `SunLineIcon` in light, `MoonLineIcon` in dark (Hamna Amir, 2026-12-15: "One icon that swaps"). It is decoration: its svg is `aria-hidden="true"` and `data-icon` is `sun` or `moon`. The switch keeps "Dark mode" as its accessible name.
- `label.fbl-mode-label` wraps the icon and the Switch (`inline-flex`, centred, `gap: spacing-8`, `cursor: pointer`), so a click on the icon flips the switch too.
- `.fbl-mode-icon` is `inline-flex`, `flex: none`, `color: var(--icon-sub-600)`. Its contrast is 6.7:1 in light and 7.1:1 in dark. `.fbl-mode-icon > svg` is `1.25rem` square.

## SVG assets (`login-pictures.tsx`, copy as is)

All of them are inline React SVG components, not files. They are sample pictures for this example only, not new design-system parts. Each one comes from a Figma export saved in `../figma/`.

| Component | Source | Notes |
|---|---|---|
| `ApexLogo({ label })` | Figma "Apex" 254:5085 (instance 3970:31063), `apex-logo-3970-31063.svg` | `viewBox 0 0 40 40`, `className="fbl-logo"`, `role="img"`, `aria-label={label}`. Circle `fill="var(--blue-500)"`. The two white marks keep Figma's own white fades (`stopColor="white"`, not tokens) and the lower mark has `opacity 0.48`. Gradient ids come from `useId()`, so two copies never clash. |
| `LoginPattern()` | Figma "Pattern" 3970:31095, `pattern-3970-31095.svg` | `width 1141 height 441 viewBox 0 0 1141 441`, `className="fbl-pattern"`, `aria-hidden`. One path (`PATTERN`, the 16 × 6 grid) with `stroke={url(#id)}`, `strokeOpacity 0.24`. A radial gradient (`translate(570.5 220.5) rotate(90) scale(220 570)`) whose two stops carry `className="fbl-pattern-stop"`, the second at `offset 1`, `stopOpacity 0`. The colour comes from CSS: `.fbl-pattern-stop { stop-color: var(--neutral-gray-500) }`. |
| `SunLineIcon()` | Figma Icons page sun-line 41:9705, `sun-line-41-9705.svg` | `viewBox 0 0 24 24`, `fill="currentColor"`, `aria-hidden` |
| `MoonLineIcon()` | Figma Icons page moon-line 41:9709, `moon-line-41-9709.svg` | `viewBox 0 0 24 24`, `fill="currentColor"`, `aria-hidden` |
| `UserFillIcon()` | Remix user-fill, the Key Icon's glyph in the frame, `user-fill.svg` | `viewBox 0 0 32 32`, path `fill="currentColor"` (the Key Icon colours it), `aria-hidden` |

The docs shell's own sun and moon in `design-system/icons.tsx` are outline icons for the shell, not the file's Remix glyphs. Use the ones above.

## DS changes

None. No token, text style or component changed. The new group and page are docs-only.

## Checks the build must keep

- `pnpm lint`, `pnpm typecheck` and `pnpm test` all pass: the 7 moved tests, plus the App.test changes above.
- No sideways scroll (standing rule) at 320, 390 and just above each step (34rem and 20rem on the frame; 20em, 64em and 80em on the shell), at 100/125/150/200% text, light and dark, with a classic scrollbar.
- The console is clean on load, after the walk and after Back.
