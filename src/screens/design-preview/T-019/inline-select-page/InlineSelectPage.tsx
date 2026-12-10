import { useCallback, useState } from 'react'
import { hrefFor, onLinkClick, useOnBack } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { ContrastFlags } from '../../../design-system/field-docs/ContrastFlags.tsx'
import { DropdownItem } from '../components/DropdownItemDraft.tsx'
import { InlineSelect, InlineSelectPicture, type InlineSelectPictureState, type InlineSelectType } from '../components/InlineSelectDraft.tsx'
import { CURRENCIES, LANGUAGES } from '../dropdown-items-page/samples.tsx'
import { GlobeIcon } from '../dropdown-items-page/sample-pictures.tsx'
import './inline-select-page.css'

const TYPES: { value: InlineSelectType; label: string }[] = [
  { value: 'icon', label: 'Icon' },
  { value: 'country', label: 'Country' },
]

/** What the Playground shows when it opens: Figma's defaults (Icon, Left Icon on, enabled, "USD"). */
const START = { type: 'icon' as InlineSelectType, icon: true, disabled: false }
type Props = typeof START

/**
 * A live Inline Select with the page's sample rows. Back closes its list with the page (useOnBack), as every open-able
 * part on the docs. The Country type picks a language by its country's flag (the sign-up screen's picker).
 */
function Sample({ type, icon = true, disabled, label }: { type: InlineSelectType; icon?: boolean; disabled?: boolean; label?: string }) {
  const [open, setOpen] = useState(false)
  useOnBack(useCallback(() => setOpen(false), []))
  if (type === 'country') {
    return (
      <InlineSelect type="country" aria-label={label ?? 'Language'} defaultValue="en" disabled={disabled} open={open} onOpenChange={setOpen}>
        {LANGUAGES.map((l) => (
          <DropdownItem key={l.value} value={l.value} label={l.label} type="country" media={l.media} sublabel={l.label} check>{l.name}</DropdownItem>
        ))}
      </InlineSelect>
    )
  }
  return (
    <InlineSelect type="icon" icon={icon ? <GlobeIcon /> : undefined} aria-label={label ?? 'Currency'} defaultValue="USD" disabled={disabled} open={open} onOpenChange={setOpen}>
      {CURRENCIES.map((c) => (
        <DropdownItem key={c.value} value={c.value} sublabel={c.description} check>{c.label}</DropdownItem>
      ))}
    </InlineSelect>
  )
}

function codeOf(p: Props) {
  if (p.type === 'country') {
    return [
      `import { InlineSelect } from '@/components/ui/InlineSelect'`,
      `import { DropdownItem } from '@/components/ui/DropdownItem'`,
      '',
      '// Each row brings its flag; the chosen one shows in the trigger. label is what the trigger shows.',
      `<InlineSelect type="country" aria-label="Language" defaultValue="en"${p.disabled ? ' disabled' : ''}>`,
      ...LANGUAGES.map((l) => `  <DropdownItem value="${l.value}" label="${l.label}" type="country" media={<${{ en: 'UnitedStatesFlag', fr: 'FranceFlag', de: 'GermanyFlag', at: 'AustriaFlag' }[l.value]} />} sublabel="${l.label}" check>${l.name}</DropdownItem>`),
      '</InlineSelect>',
    ].join('\n')
  }
  return [
    `import { InlineSelect } from '@/components/ui/InlineSelect'`,
    `import { DropdownItem } from '@/components/ui/DropdownItem'`,
    '',
    `<InlineSelect${p.icon ? ' icon={<GlobeIcon />}' : ''} aria-label="Currency" defaultValue="USD"${p.disabled ? ' disabled' : ''}>`,
    ...CURRENCIES.map((c) => `  <DropdownItem value="${c.value}" sublabel="${c.description}" check>${c.label}</DropdownItem>`),
    '</InlineSelect>',
  ].join('\n')
}

function InlineSelectPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Inline Select playground"
      live={
        <p className="ils-line">
          {p.type === 'icon' ? 'Show prices in ' : 'Language '}
          <Sample key={p.type} type={p.type} icon={p.icon} disabled={p.disabled} />
        </p>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={TYPES} onChange={set('type')} />
          <PlaygroundSwitch label="Left icon (Icon type)" checked={p.icon} onChange={set('icon')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

const STATES: { value: InlineSelectPictureState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'active', label: 'Active (open)' },
  { value: 'focus', label: 'Focused' },
  { value: 'disabled', label: 'Disabled' },
]

/** Every state of one type: a card per type, so the states stack on a phone instead of running past it. */
function StateCard({ type }: { type: (typeof TYPES)[number] }) {
  return (
    <section className="ils-card" aria-labelledby={`ils-${type.value}`}>
      <h4 id={`ils-${type.value}`}>{type.label}</h4>
      <dl>
        {STATES.map((s) => (
          <div key={s.value}>
            <dt>{s.label}</dt>
            <dd>
              <span className="ils-picture" role="img" aria-label={`Inline Select, ${type.label}, ${s.label.toLowerCase()}`}>
                <InlineSelectPicture type={type.value} icon={<GlobeIcon />} flag={LANGUAGES[0].media} text="USD" state={s.value} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const probe = (type: InlineSelectType, state: 'default' | 'hover', part: 'value' | 'icon' | 'chevron', what: string, token: string) => (
    <span className="al-inline-select" data-type={type} data-preview={state === 'hover' ? 'hover' : undefined}>
      {part === 'icon' && <span className="al-inline-select-icon" data-check="icon" data-what={what} data-token={token} data-on={on}><GlobeIcon /></span>}
      <span className="al-inline-select-text">
        {part === 'value' && <span className="al-inline-select-value" data-check="text" data-what={what} data-token={token} data-on={on}>USD</span>}
        {part === 'chevron' && <span className="al-inline-select-chevron" data-check="icon" data-what={what} data-token={token} data-on={on}>v</span>}
      </span>
    </span>
  )
  return (
    <>
      {probe('icon', 'default', 'icon', 'Left icon, Icon type', 'icon/soft-400')}
      {probe('icon', 'default', 'value', 'Value, Icon type', 'text/sub-600')}
      {probe('icon', 'default', 'chevron', 'Chevron', 'icon/sub-600')}
      {probe('country', 'default', 'value', 'Value, Country type', 'text/strong-950')}
      {probe('icon', 'hover', 'value', 'Value, hover', 'text/strong-950')}
      <span className="al-inline-select" data-preview="focus" data-check="ring" data-what="Focus ring" data-token="alpha/slate/alpha-16" data-on={on}>
        <span className="al-inline-select-value">USD</span>
      </span>
    </>
  )
}

export function InlineSelectPage() {
  return (
    <article className="dp-page ils-page">
      <DocsPageHeader title="Inline Select" lede="A select with no box, for a value inside a line of text or a toolbar: a currency, a language. Two types: an icon before the value, or the chosen country’s flag. Its list is the Dropdown Items. It looks like AlignUI and behaves like UI SDK’s Select.">
        <CodeBlock code="import { InlineSelect } from '@/components/ui/InlineSelect'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type, and turn the left icon or disabled on or off. Press the value to open its list and choose; the code under it follows what you pick.">
        <InlineSelectPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live in a line of text, then pictures of every state of both types.">
        <StateGrid
          states={[
            { name: 'Default', how: 'At rest: the value and its chevron.', specimen: <p className="ils-line">Show prices in <Sample type="icon" label="Currency, default" /></p> },
            { name: 'Hover', how: 'Point at it with a mouse: the value and the chevron darken.', specimen: <p className="ils-line">Show prices in <Sample type="icon" label="Currency, hover" /></p> },
            { name: 'Active', how: 'Press it, or Tab to it and press Enter, Space or ↓: the list opens and the chevron turns up.', specimen: <p className="ils-line">Language <Sample type="country" label="Language, active" /></p> },
            { name: 'Focused', how: 'Tab to it: a focus ring shows around it.', specimen: <p className="ils-line">Language <Sample type="country" label="Language, focused" /></p> },
            { name: 'Disabled', how: 'Disable it: grey, it doesn’t open, and Tab skips it.', specimen: <p className="ils-line">Show prices in <Sample type="icon" disabled label="Currency, disabled" /></p> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state, so hover, open and focus show without pointing or typing, with Figma’s own sample: the US flag and “USD”.</p>
          <div className="ils-matrix">
            {TYPES.map((t) => <StateCard key={t.value} type={t} />)}
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which type to pick, and what to use instead.">
        <dl className="ils-pick">
          <div>
            <dt>Icon</dt>
            <dd>A value with a fixed icon that says what kind of value it is, like a globe before a currency. Leave the icon out when the words around it say it already.</dd>
          </div>
          <div>
            <dt>Country</dt>
            <dd>A country, or a language shown by its country’s flag, like the language picker on a sign-up screen. Each row brings its flag, and the chosen one shows beside the value.</dd>
          </div>
          <div>
            <dt>Its list</dt>
            <dd>Small Dropdown Items, each with <code>check</code>, so the chosen row shows its check. Keep the value short (a code like USD or ENG, with <code>label</code>) and put the full name in the row.</dd>
          </div>
          <div>
            <dt>Its name</dt>
            <dd>The text beside it doesn’t name it for a screen reader, so give it an <code>aria-label</code> that says what it picks, like “Currency”.</dd>
          </div>
        </dl>
        <UsageLists
          use={['A setting inside a line of text, like “Show prices in USD”.', 'A small picker in a header or a footer, like the language of a sign-up screen.', 'A choice whose value is short and whose list is short.']}
          avoid={['A form field with a label above it: use the Select.', 'A choice between two or three options people should see at once: use a Segmented Control or Radio.', 'A list long enough to need a search: use the Select with a search row.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: <p className="ils-line" role="img" aria-label="Show prices in USD, with the currency as an inline select">Show prices in <InlineSelectPicture type="icon" icon={<GlobeIcon />} text="USD" /></p>,
              text: 'Keep the value short and let the sentence say what it is.',
            },
            {
              tone: 'dont',
              specimen: <p className="ils-line" role="img" aria-label="An inline select holding a long currency name">Show prices in <InlineSelectPicture type="icon" icon={<GlobeIcon />} text="United States dollar" /></p>,
              text: 'Put the full name in the value: the line jumps each time it changes. Show the code, and the name in the list.',
            },
            {
              tone: 'do',
              specimen: <p className="ils-line" role="img" aria-label="Language picker with the English flag">Language <InlineSelectPicture type="country" flag={LANGUAGES[0].media} text="ENG" /></p>,
              text: 'Use the Country type for a language picker: the flag finds it at a glance.',
            },
            {
              tone: 'dont',
              specimen: <p className="ils-line" role="img" aria-label="Two inline selects side by side">From <InlineSelectPicture type="icon" icon={<GlobeIcon />} text="USD" /> to <InlineSelectPicture type="icon" icon={<GlobeIcon />} text="EUR" /> in <InlineSelectPicture type="icon" icon={<GlobeIcon />} text="UK" /></p>,
              text: 'Fill a line with several: without a box, people can’t tell what changes what. Use Selects with labels.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Inline Select keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves to it. A disabled one is skipped.'],
            [<><kbd>Enter</kbd> <kbd>Space</kbd> <kbd>↓</kbd></>, 'Opens its list on the chosen row.'],
            ['Letters', 'While closed, choose the next row whose label starts with them, as a native select.'],
            [<kbd>Esc</kbd>, 'Closes the list without choosing; focus stays on it.'],
          ]}
        />
        <p>In the open list, the keys are the <a href={hrefFor('dropdown-items', 'accessibility')} onClick={onLinkClick}>Dropdown Items’</a>.</p>
        <ul className="ils-notes">
          <li>Screen readers hear a combo box with its <code>aria-label</code>, its value and “collapsed” or “expanded”. The icon, the flag and the chevron are hidden from them.</li>
          <li>Figma draws no focus look, so the keyboard’s focus takes the Button’s Neutral focus ring.</li>
          <li>It is 20 px high, under the 24 px WCAG 2.2 asks for a target (2.5.8). It passes by spacing when nothing else to press sits within 24 px of it; keep it off a line with other links. On a touch screen UI SDK makes it 44 px high to a finger.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for icons and the focus ring (1.4.11). Disabled is left out. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Inline Select" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="ils-built">
          <p>
            <b>UI SDK’s Select</b> (<code>@ui-sdk/react/select</code>): the value is its <code>SelectTrigger</code> (a button with the combo box role) holding <code>SelectValue</code>, and, for Country, <code>SelectValueIcon</code>, which shows the chosen row’s flag. The list is the <a href={hrefFor('dropdown-items')} onClick={onLinkClick}>Dropdown Items</a>. Every behaviour below is UI SDK’s, unchanged.
          </p>
          <ul>
            <li><b>Opening.</b> A press, Enter, Space or ↓ opens the list on the chosen row; Esc, a press outside or choosing closes it and puts focus back on the value.</li>
            <li><b>Typing.</b> While closed, typing chooses the next row whose label starts with the letters, like a native select.</li>
            <li><b>Works in forms.</b> <code>name</code> submits the value, <code>required</code> blocks the form until one is chosen, a reset puts back <code>defaultValue</code>, and a disabled fieldset disables it.</li>
            <li><b>Touch.</b> On a touch screen, it can be pressed 44 px high.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK’s agent bridge by its name, so an agent can read its value and rows, open it and choose a row by its name (“French”) or its value (“fr”). The names come from the rows themselves, so pass them as direct children.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> no box, the icon or flag, the value and the chevron in two types and four states, from the AlignUI tokens, and the Dropdown Items list. Things the Figma file doesn’t draw are listed under <a href={hrefFor('inline-select', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Inline Select does that the AlignUI Figma file doesn't draw or do, and how to see it.">
        <ul className="ils-added">
          <li>
            <h3>Focused</h3>
            <p>Figma draws no focus. Tab to it: it gets the Button’s Neutral focus ring (WCAG 2.4.7).</p>
          </li>
          <li>
            <h3>Its list</h3>
            <p>Figma draws no open Inline Select. Its list is the Dropdown Items in the list frame the Select page draws (300 px, 10 px under the value), with the check on the chosen row, as the Select page’s lists.</p>
          </li>
          <li>
            <h3>Hover on a mouse only</h3>
            <p>Figma’s Hover shows only where there is a mouse, as every AlignUI control, so on a phone a tapped value doesn’t stay dark.</p>
          </li>
          <li>
            <h3>Reduced motion</h3>
            <p>With reduced motion turned on, the colours change at once instead of fading in Figma’s 200 ms.</p>
          </li>
          <li>
            <h3>Forced colours</h3>
            <p>Forced colours remove its focus ring, which is a shadow, so focus there gets an outline in the system’s highlight colour.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first three are AlignUI’s; the rest are UI SDK’s Select’s own.">
        <SpecTable
          caption="Inline Select props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>type</code>, <code>"icon" | "country"</code>, 'An icon before the value, or the chosen row’s flag. Figma: Type. Default "icon".'],
            [<code>icon</code>, <code>ReactNode</code>, 'The Icon type’s 20 px icon, in currentColor. Leave it out for none. Figma: Left Icon, Pick Left.'],
            [<code>children</code>, <code>ReactNode</code>, 'The rows: DropdownItems, each with check, given directly. For Country, each with its flag as media.'],
            [<code>aria-label</code>, <code>string</code>, 'Its name, like "Currency".'],
            [<code>value</code>, <code>T | null</code>, 'The chosen value, for a controlled select.'],
            [<code>defaultValue</code>, <code>T | null</code>, 'The value it starts with. A form reset returns to it.'],
            [<code>onValueChange</code>, <code>(value, details) =&gt; void</code>, 'Runs when a press, a key, a reset or a controller changes the value, with why.'],
            [<code>open</code>, <code>boolean</code>, 'Whether the list is open, to control it, with onOpenChange.'],
            [<code>disabled</code>, <code>boolean</code>, 'Grey, doesn’t open, out of the tab order and the form. Figma: State Disabled.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until a value is chosen.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
