# T-026 hand-off · Radio Card

Hamna Amir approved the design on 2026-12-15 ("Approve"; Company, Disabled drawn Disabled and flagged on the page). Design QA ran one FULL pass: PASS WITH NOTES, with one 🟠 and three 🟡. After approval, these were fixed in the mock:
- **D-O1:** Figma's Company, Disabled (515:4551) holds an enabled, empty Radio; the other five Disabled variants hold Disabled, On. The mock keeps drawing it Disabled On, and now flags it, as the team's rule for Figma slips asks (T-001: "do as we have in figma and like flag there"). The "Every type and state" text says so, and that cell's caption reads "Disabled, differs from Figma". Exact copy below.
- **D-Y1:** the two Do and don't groups that had names not on screen ("Emails you get, don't", "Who can open this, do") are now named by the heading shown above them, through `aria-labelledby` (a small `Headed` wrapper in the page). The "Who can open this" sample now shows that heading too.
- **D-Y3:** the sample addresses are shorter, so none breaks mid-string: Avatar descriptions `@james` and `@sophia` (were `james@` / `sophia@alignui.com`); Company descriptions `synergy.app`, `aurora.app`, `pulse.app` (were `*.alignui.com`). Measured at 320, 360 and 390 × 150 and 200%, and 1440 × 100 and 200%: no word on any card breaks across lines (spikes/T-026/fix/words.js). An address at 320 @200% has 164 px of room; the longest now takes 140.
- **D-Y2** stays as drawn: the variant table keeps Figma's own "Insert the checkbox description here." on a radio card (Figma's text, kept).

Build from this spec. Start the component and its page from the approved mock's code (src/screens/design-preview/T-026/). Where the mock and this spec differ, follow the spec. To open the mock, run `pnpm dev`, then go to http://localhost:3400/src/screens/design-preview/T-026/index.html?page=radio-card. Add `&mode=light&neutral=gray&theme=blue` or `&mode=dark&neutral=slate&theme=purple`, `&text=125|150|200` and a `#section` as needed. A reload on /design-system/radio-card shows the real site, so open the preview's own address again instead.

Pictures in this folder (42), all of the approved mock:
- `radio-card-<section>-web-{light,dark}.jpg` at 1440 × 900 (20), and `radio-card-<section>-web-at-390-{light,dark}.jpg` at 390 × 844 (phone, `--mobile`) (20). Light is Gray Blue. Dark is Slate Purple.
- The sections: playground, states, state-table, usage, do-and-dont, accessibility, contrast, built-on, added-beyond-figma, api-reference. Each shot starts at the top of its section and shows whatever comes after it on the screen.
- Taken at the gate. After the D-O1, D-Y1 and D-Y3 fixes, all 40 were shot again and diffed against the gate copies (threshold 40; spikes/T-026/fix/shoot.out has each one's measure line: h1, appearance, width = scrollWidth, 0 open lists, 0 console). 16 differed and were replaced, each looked at: states, state-table and do-and-dont at both widths in light and dark (12), and added-beyond-figma and usage at 1440 in light and dark (4: the new `synergy.app` and `@james` at the bottom of the screen). The other 24 gate copies stay.
- Two pictures are new and show the D-O1 flag, the Company block with "Disabled, differs from Figma": `radio-card-state-table-company-web-light.jpg` (1440) and `radio-card-state-table-company-web-at-390-dark.jpg` (390). 42 pictures in all.
- No picture has the Playground's Type list open. That list is the shell's own PlaygroundSelect, unchanged.

## Applies throughout

- **Tokens and text styles only.** No token is added or changed. The plain values are 1 px strokes (no 1 px token; choice-card does the same) and the sample logos' own colours (Spotify, as on the Checkbox Card).
- **Sizes in rem**, so the card grows with the text size.
- **Unlayered CSS** on purpose, as choice-card.css, so it beats UI SDK's layered web.css.
- **Dark:** only the tokens differ.
- **Docs pictures are spans** with the component's classes (`RadioCardPicture`), never inert live components (lesson T-008). Each sits in a `span.rdc-picture` with `role="img"` and an `aria-label`, as in the mock. None can be pressed or focused.
- **Team rules that hold here** (questions.md › Answered, and the brief):
  - Figma's colours exactly. Pairs below AA and focus rings under 3:1 are flagged on the page, read live (2026-12-04).
  - A Figma slip is kept or drawn as agreed and **flagged on the page** (T-001). Here: Company, Disabled (D-O1).
  - A focus look Figma lacks takes the Button's matching focus ring and is listed under Added beyond Figma (T-009). Figma draws no focus for the card.
  - Nothing beyond Figma and UI SDK unless the team asked for it or the component can't work without it. Each such thing is listed under Added beyond Figma (lesson T-008).
  - Each page has a Playground with a code block that follows its controls. Every snippet imports from `'@/components/ui/<Component>'`, plus `'@ui-sdk/react/radio'` for `RadioGroup` (as the Radio pages).
  - Each page says in plain words what it is built on (R-003 requirement 4).
  - Page CSS prefix `rdc-` (class `.rdc-page`). No other page uses it; page-css.test.ts guards it.
  - The Switch Card (29) is **not** built here. choice-card is used as built: **do not change choice-card.tsx or choice-card.css**. The Radio Card's one difference lives in radio-card.css.
  - The Radio's fades (T-021) come with the built Radio, unchanged.
- **Page template:** header + import · Playground · States (live samples, then Figma's 24 variants as pictures) · Usage · Do and don't · Accessibility (keys, notes, "Colour pairs below AA" read live) · Built on · Added beyond Figma · API reference. Outline: radio-card-outline.ts, with one level-3 entry under States (`state-table`, "Every type and state") and one under Accessibility (`contrast`, "Colour pairs below AA").
- **Breaks:** the page's narrow break is `@media (width < 45em)`. The component adds none (choice-card's `(hover: hover)` and `(forced-colors: active)` only). No px media queries.

### Where the files go
- components/RadioCardDraft.tsx → src/components/ui/RadioCard.tsx. It exports `RadioCard` (was `RadioCardDraft`), `RadioCardProps`, `RadioCardType` (re-exported from choice-card) and `RadioCardPicture`, and imports `./Radio.tsx`, `./choice-card.tsx` and `./radio-card.css`.
- components/radio-card-draft.css → src/components/ui/radio-card.css (lower case: not a component file, so docs-coverage skips it).
- radio-card-page/ → src/screens/design-system/radio-card/, with these files: RadioCardPage.tsx, radio-card-outline.ts, radio-card-page.css and samples.tsx.
  - page-css.test.ts globs `./*/*-page.css`, so it finds the stylesheet under that name.
  - `slugForComponent('RadioCard.tsx')` is `radio-card`, which matches the slug.
- Drop the `Draft` name (`RadioCardDraft as RadioCard` becomes a plain import). Fix the imports to the real paths, as the other pages do: '../docs-parts.tsx', '../route.ts', '../playground-code.ts', '../field-docs/ContrastFlags.tsx', '../../../components/ui/<Component>.tsx'.
- samples.tsx borrows other pages' docs samples. Their new paths are '../checkbox-card/sample-pictures.tsx' (SpotifyLogo), '../dropdown-items/sample-pictures.tsx' (AmexLogo, AppleMusicLogo, AuroraLogo, GlobeIcon, PulseLogo, SynergyLogo), '../dropdown-items/samples.tsx' (`photo`), '../key-icon/sample-icons.tsx' (UserLineIcon) and '../text-input/sample-pictures.tsx' (Mastercard).
- Radio, Badge, Key Icon, Avatar and choice-card are used as built. Nothing in them changes.

### Registry and shell
- docs-pages.ts, Components: add `radio-card` right after `radio-label` (component list no. 26). Import `RADIO_CARD_OUTLINE` from './radio-card/radio-card-outline.ts'. Copy the entry from the mock's main.tsx:
  - `{ slug: 'radio-card', label: 'Radio Card', group: 'components', written: true, summary: 'A card people choose one of, pressable all over, with an icon, a person or a logo beside its label.', outline: RADIO_CARD_OUTLINE, keywords: ['radio card', 'radio', 'radio button', 'card', 'choice card', 'option card', 'selectable card', 'choose one', 'single choice', 'avatar', 'icon', 'payment', 'brand', 'company', 'logo', 'description', 'badge', 'plan', 'delivery'] }`
- DocsShell's CONTENT: add `'radio-card': RadioCardPage` after `'radio-label'`, with its import. That is DocsShellDraft.tsx's only intended difference. **DocsShellDraft was copied before T-024's uncommitted changes to DocsShell (the examples group: `FinanceLoginPage`, `data-wide`, no outline on examples)**: add the one line and import to the real DocsShell, never copy the draft over it. The same holds for docs-pages.ts: add the one entry, keep the rest.
- **Radio Label page:** in its Usage › Avoid list, `'Make a whole card the option: use the Radio Card.'` becomes `<>Make a whole card the option: use the <a href={hrefFor('radio-card')} onClick={onLinkClick}>Radio Card</a>.</>`.
- **Cleanup:** once the component and page land, nothing uses src/screens/design-preview/T-026/ and nothing else imports it, so delete that whole folder. Delete only that folder, never design-preview/ itself (T-024's mock lives beside it).

### Tests to add
- **Component** (src/components/ui/RadioCard.test.tsx): move the first three tests from the mock's T-026.test.tsx and fix their imports:
  1. The card is one radio, named by label + sublabel + badge ("James Brown (Owner) New") and described by its description (`@james`). `ref` reaches the radio. The avatar isn't an image to a screen reader. There is one pressable element.
  2. A press on the label checks it once and clears the other card. Disabled refuses the press and marks the card `data-disabled`.
  3. In a form: the group submits the checked card's value under its `name`, a reset puts the default back, and a disabled group disables every radio.
  - Also add a key test, sending **only** the key (no click first; lesson T-020, break it once to see it go red): in a group with nothing checked, focus the first card's radio, Space checks it; Enter on another focused card changes nothing; ArrowDown moves to and checks the next enabled card, skipping a disabled one.
- **Page** (src/screens/design-system/radio-card/RadioCardPage.test.tsx, as CheckboxCardPage.test.tsx): move the fourth test (no console error, no picture can be pressed or focused, `.rdc-types li` counts 24). Add: exactly one `.rdc-state-name` reads "Disabled, differs from Figma", in the Company block (D-O1); every `radiogroup` in `#do-and-dont` has `aria-labelledby`, and its name is the text of the visible heading it points to ("Assign to", "Emails you get", "Who can open this") (D-Y1).
- **App.test.tsx:**
  - In the rail order list, add `'/design-system/radio-card'` after `'/design-system/radio-label'`.
  - **Not** a `PICTURE_PAGES` row (the snippet imports RadioGroup and Badge too; lesson T-012). Give it its own test beside the Radio Label's, using `radioImportsResolve`: `/design-system/radio-card` opens with the title "Radio Card"; `#content .al-radio-card` is there; the Playground code (group "Radio Card playground code") contains `import { RadioCard } from '@/components/ui/RadioCard'`, `import { Badge } from '@/components/ui/Badge'` and `<RadioGroup aria-label="Delivery" name="delivery">`, with no `defaultValue` and no `disabled` line; turning on `Checked` adds `defaultValue="standard"`; turning off `Badge` removes `badge=` and the Badge import; turning on `Disabled` adds a `disabled` line.

## Radio Card · mock: components/RadioCardDraft.tsx, radio-card-draft.css

Figma: "Radio Card [1.1]" 515:4347 (Radio page), 24 variants (Type: Basic, Left Icon, Avatar, Card Provider, Brand, Company × State: Default, Hover, Active, Disabled). Booleans: Sublabel and Badge, both on. The description is always drawn. Read: tasks/T-026/figma/515-4347.md. Component list no. 26. Layout, colours and sizes are the Checkbox Card's exactly; only the radio and the fade into Active differ.

Component: new `RadioCard` on UI SDK's Field (`@ui-sdk/react/field`: `Field`, `FieldLabel`, `FieldDescription`), holding the built `Radio`, on the built choice-card frame. It always sits in UI SDK's `RadioGroup` (`@ui-sdk/react/radio`), which is the caller's.
- Props: `RadioCardProps = Omit<RadioProps, 'type' | 'className' | 'aria-label' | 'aria-labelledby' | 'children'> & ChoiceCardLook & { className?: string }`.
  - From `ChoiceCardLook`: `children` (the label, and the radio's name), `description` (**required**: Figma always draws one), `type` ('basic' | 'left-icon' | 'avatar' | 'provider' | 'brand' | 'company', default 'basic'), `media`, `avatar` (`{ name, src? }`), `sublabel`, `badge`.
  - From the Radio: `value` (**required**), `disabled`, `ref` (the radio button), and the rest of UI SDK Radio's props, passed to the radio. `type` is omitted because it clashes with the Radio's button `type` (as the Checkbox Card omits it).
  - Group props (`value`/`defaultValue`, `onValueChange`, `name`, `required`, `readOnly`, `disabled`) stay on the `RadioGroup`.
- `disabled` goes on the Field, which disables the radio (UI SDK's Field). A disabled group or field set marks the radio, which choice-card's Disabled rule reads too.
- Structure: `Field.al-choice-card.al-radio-card` (plus `className`), holding:
  - `ChoiceCardMedia` (type, media, avatar), which renders nothing for basic or with no media.
  - `div.al-choice-card-body`, holding `div.al-choice-card-text` and then `<Radio {...radio} />`.
  - Inside the text: `FieldLabel.al-choice-card-title` with `ChoiceCardTitle` (sublabel, badge, children), then `FieldDescription.al-choice-card-description`.
- **One control:** choice-card's `label.al-choice-card-title::after` covers the card, so a press anywhere checks it once. Nothing pressable goes inside (Do and don't says so).
- Also `RadioCardPicture` (the look props plus `checked`: boolean and `state`: 'default' | 'hover' | 'focus' | 'disabled', `RadioPictureState`), docs only: the same markup as spans, `span.al-choice-card.al-radio-card` with `data-preview` (hover, focus) and `data-disabled`, `ChoiceCardMedia … picture`, and `RadioPicture state checked` for the radio.

Layout, sizes and the wrap rule: choice-card.css as built (Figma 360 × 72, padding 16, gap 14, top aligned, radius-12; media 40 × 40, provider 32 × 24; the Radio 20 × 20 at the far end, level with the first line; under about 10 characters of room the text and radio wrap under the picture, then the radio under the text). Nothing new.

States: choice-card.css's, as built. The radio takes its own state looks.

| State | Card (choice-card.css) | Radio |
|---|---|---|
| Default | bg/white-0, stroke/soft-200 edge, box-shadow-regular-shadow-x-small; label text/strong-950, sublabel and description text/sub-600 | Default, off |
| Hover (`(hover: hover)` `:hover`, or `[data-preview='hover']`) | bg/weak-50, no edge, no shadow | the Radio's own Hover (the label's hover reaches its control) |
| Active (radio `[data-checked]`) | bg/white-0, primary-base edge, no shadow | Default, on |
| Focused (added; `:has(:focus-visible)` or `[data-preview='focus']`) | box-shadow-components-buttons-primary-focus around the card | the Radio's own Focused |
| Disabled (`[data-disabled]`, or the radio `[data-disabled]`) | bg/white-0, stroke/soft-200 edge, no shadow; label text/sub-600, sublabel and description text/soft-400; cursor not-allowed | Disabled, on (or Disabled, off: added) |

- The media never changes, Disabled included. On a disabled card the caller passes `disabled` to the Badge too (Light Gray, the built Badge's Disabled look, as Figma draws).
- **Hover on a checked card (added):** Active wins over Hover, so the card keeps Active; only its radio takes the Radio's Hover.
- **Company, Disabled (D-O1):** Figma's 515:4551 holds an enabled, empty radio. Not a state of the component: a disabled card always disables its radio through the Field, so it can't happen live. Build nothing for it; the page flags it (copy below).
- **Forced colours (added):** choice-card.css's, as built (CanvasText outline; Highlight when checked; GrayText when disabled; 2 px outline at 2 px offset on focus).

radio-card.css (the draft's two rules, as they are; each weighs three classes, so it beats choice-card's two-class Active and Focused rules, and the focus rule comes second so it wins over Active):
```css
.al-choice-card.al-choice-card.al-radio-card:where(:has(.al-choice-card-body > [data-checked])) {
  transition-duration: 200ms;
}

.al-choice-card.al-choice-card.al-radio-card:where(:has(:focus-visible), [data-preview='focus']) {
  transition: none;
}
```

Behaviour (UI SDK's Field, Radio and RadioGroup, proven on the mock and through window.__uiAgent at design QA):
- The name is label + sublabel + badge text ("Standard (Free) New"); the description is read after it through `aria-describedby`; the picture is `aria-hidden`.
- A press anywhere on the card (name, description, badge, picture, padding, empty space) checks it once; pressing a checked card again keeps it checked.
- Tab enters the group on the checked card, or the first enabled one when none is checked, and leaves it in one stop. Arrow keys move to the next or previous enabled card and check it. Space checks the focused card. Enter sends the form and never changes the choice. Disabled cards are skipped.
- Forms: the group's `name` submits the checked card's `value`; `required` and reset are the group's.
- Agent bridge: the group joins by its name, listing each card by label + sublabel + badge; `setValue` checks a card (the Playground's Checked switch and code follow). A disabled card takes no action.

Tokens: bg/white-0, bg/weak-50, stroke/soft-200, primary-base, text/strong-950, text/sub-600, text/soft-400, box-shadow-regular-shadow-x-small, box-shadow-components-buttons-primary-focus, radius-12, spacing-16/14/12/4/2; Label/Small, Paragraph/X Small (all through choice-card.css). The Radio, Badge, Key Icon and Avatar bring their own.

## Motion

From Figma's Radio Card prototype (dissolve, ease-out, 200 ms Default → Hover, Hover → Active, and back; read with get_reactions):
- The card: choice-card's `transition: background-color 200ms ease-out, box-shadow 200ms ease-out`. Only those two properties.
- Active: 200 ms (radio-card.css overrides choice-card's 250 ms, which is the Checkbox Card's). Every fade on this card is 200 ms.
- Focused: `transition: none` (radio-card.css keeps it winning over the Active rule): the ring shows at once, since it answers a key.
- No reduced-motion rule: the fades change colour and nothing moves (as the Checkbox Card and the Switch).
- The radio: the Radio's own (T-021: its dot fades in and out in 200 ms).
- Not carried over from the Checkbox Card: indeterminate, and "Unchecking fades in 200 ms" (a radio can't be unchecked by a press, and every fade here is 200 ms anyway).

## Radio Card page · mock: radio-card-page/

Sample data is in samples.tsx, in one place: `FIGMA` (Figma's own text: "Label", "(Sublabel)", "New", "Insert the checkbox description here.", kept as drawn, D-Y2) and `TYPES`, one list of cards per type, each with the name its group submits under. The first card of each type is the Playground's. Copy every string as it is in the mock. The lists:
- Basic, "Delivery" (`delivery`): Standard (Free) "Arrives in 3 to 5 working days.", Express ($9) "Arrives tomorrow if you order by 2 pm."
- Left Icon, "Who can open this" (`access`): Your team (12 people, UserLineIcon), Anyone with the link (View only, GlobeIcon).
- Avatar, "Assign to" (`assignee`): James Brown (Owner, photo) **`@james`**, Sophia Williams (Editor, initials) **`@sophia`** (D-Y3).
- Card Provider, "Pay with" (`card`): Mastercard (Business), Amex (Personal).
- Brand, "Play music from" (`music`): Spotify (Premium, Figma's default Pick Brand), Apple Music (Family).
- Company, "Open a workspace" (`workspace`): Synergy (24 members) **`synergy.app`**, Aurora (8 members) **`aurora.app`**, Pulse (3 members) **`pulse.app`** (D-Y3).
- The samples.tsx head comment says why the addresses are short (≤ 12 characters; 164 px of room at 320 @200%). Keep any new sample address that short.

Sections:
- **Header:** the lede, and the imports `import { RadioGroup } from '@ui-sdk/react/radio'` and `import { RadioCard } from '@/components/ui/RadioCard'`.
- **Playground** (group "Radio Card playground"):
  - Controls: Type (Basic, Left Icon, Avatar, Card Provider, Brand, Company), Label (text, the type's first card's label as placeholder), Checked, Sublabel, Badge, Disabled.
  - Opens with nothing chosen: Basic, unchecked, Label empty, Sublabel and Badge on, Disabled off.
  - The code follows `codeOf`: the RadioGroup and RadioCard imports, the Badge import when Badge is on; for any type but Basic a comment naming what the picture is ("// UserLineIcon is your own icon, 20 px, painted in currentColor."); `<RadioGroup aria-label="<list>" name="<name>"[ defaultValue="<value>"]>`; then the card's props in this order: value, type, media / avatar, sublabel, badge (`<Badge variant="light" color="blue"[ disabled]>New</Badge>`), description, disabled. The label is the children. At start:
    ```
    <RadioGroup aria-label="Delivery" name="delivery">
      <RadioCard
        value="standard"
        sublabel="(Free)"
        badge={<Badge variant="light" color="blue">New</Badge>}
        description="Arrives in 3 to 5 working days."
      >
        Standard
      </RadioCard>
    </RadioGroup>
    ```
- **States:**
  - Live, in this order, each in its own RadioGroup named by its state: Default (Left Icon), Hover (Basic, no sublabel, Badge), Active (Company, checked), Focused (Avatar), Disabled, checked (Avatar, no sublabel, disabled Badge), Disabled, unchecked (Basic, Express), Long label (Left Icon, the mock's `LONG` label and long description), In a group (the Card Provider list, Mastercard checked).
  - Then **Every type and state** (`#state-table`): Figma's 24 variants as pictures, one block per type with Default, Hover, Active (checked) and Disabled (checked, disabled Badge) under each other, in Figma's text. The intro, exactly (D-O1):
    > Figma's 24 variants as pictures, with its own text, so hover shows without pointing. One is drawn differently: Figma's Company, Disabled holds an enabled, empty radio, where the other five Disabled variants hold a disabled, checked one. It reads as a slip in the file, and a disabled card always disables its radio, so it is drawn like the other five. Focused isn't in the Figma file; it is under [Added beyond Figma](#added-beyond-figma), with Disabled and unchecked.
  - The Company block's Disabled caption reads **"Disabled, differs from Figma"** (the page's `DIFFERS` constant); every other caption is the state's name.
- **Usage:** the term list (Basic · Left Icon · Avatar · Card Provider, Brand, Company · Label and sublabel · Description · Badge · Groups), then Use / Avoid, as the mock. Avoid points to the Checkbox Card, the Radio Label and the Switch.
- **Do and don't** (D-Y1: every sample group is named by the heading shown above it, through `Headed`/`CardList` and `aria-labelledby`):
  - Do: the "Assign to" list, James checked: "Name the group, and say in each description what tells the cards apart."
  - Don't: "Emails you get" (Weekly summary "Every Monday.", checked; Product news "When we ship something."): "Use it where people may want more than one: choosing one clears the other. Use the Checkbox Card."
  - Do: "Who can open this", one Your team card with no sublabel: "Keep the card to words and one picture: the whole card is the radio."
  - Don't: a picture of a card with "Manage the team" underlined in its description: "Put a link or a button inside it. A press there chooses the card instead. Put the link under the group."
- **Accessibility:**
  - Keys: Tab, Arrow keys, Space, Enter, as the mock.
  - Five notes, as the mock.
  - **Colour pairs below AA** (`#contrast`): `ContrastFlags label="Radio Card"` with seven probes: Label and Sublabel/description on bg/white-0 and on bg/weak-50 (hover), Card edge (stroke/soft-200), Card edge, active (primary-base) and Focus ring (alpha/primary-alpha-10), all on bg/white-0. Read live after the fixes: light Gray Blue flags 2 of 7 (Card edge 1.19:1, Focus ring 1.13:1), dark Slate Purple flags 2 of 7 (1.23:1, 1.08:1), the same as the Checkbox Card.
- **Built on:** as the mock: UI SDK's Radio in a Field, in RadioGroup; four bullets; then what AlignUI adds.
- **Added beyond Figma**, in this order (the first four with a picture beside their text, the last as text only):
  1. Focused (picture: focused, unchecked and checked).
  2. Hover on a checked card.
  3. Disabled and unchecked.
  4. Long labels and narrow cards (picture: `rdc-picture-narrow`, `min(100%, 13rem)`, Synergy with `synergy.app`).
  5. Touch and forced colours.
- **API reference:** as the mock, 10 rows. The first seven are AlignUI's (children, description, type, media, avatar, sublabel, badge); then value, disabled, ref. The lede points to the Radio page for the group's props.

### Docs only
- Samples, pictures and lists are `min(100%, 22.5rem)` wide. The state grid's cells are at least `calc(var(--s) * 80)`. The variant table's blocks are at least `calc(var(--s) * 75)`, as many to a row as fit.
- Under 45em: Do and don't and Added beyond Figma stack; padding drops to `min(calc(var(--s) * 4), 5%)` on the variant table and the Playground stage, and to `min(calc(var(--s) * 3), 5%)` on the state, guidance and added stages; the Usage terms stack.
- Proven at design QA: 320, 390, 721, 1025 and 1440 × 100/125/150/200% × light and dark, with a classic scrollbar: sw = cw everywhere, nothing past its parent, no stage scrolls. After the D-Y3 fix: no word on any card breaks across lines at 320, 360, 390 × 150/200% or 1440 × 100/200%.

## DS changes
New: the `RadioCard` component (RadioCard.tsx + radio-card.css), on the built choice-card frame. Radio, Badge, Key Icon, Avatar and choice-card are unchanged. No token or text-style change.
