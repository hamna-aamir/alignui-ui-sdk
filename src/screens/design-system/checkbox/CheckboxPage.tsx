import { CheckboxGroup, type CheckedState } from '@ui-sdk/react/checkbox'
import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Checkbox, CheckboxPicture, type CheckboxPictureState, type CheckboxSize } from '../../../components/ui/Checkbox.tsx'
import { CheckboxLabel } from '../../../components/ui/CheckboxLabel.tsx'
import './checkbox-page.css'

/* Sample content, in one place. Figma: "Checkbox [1.1]" (227:2002), Checkbox page; it has no text of its own. */
const SAMPLE = {
  name: 'Select all invoices',
  invoices: [
    { value: 'march', label: 'March invoice' },
    { value: 'april', label: 'April invoice' },
    { value: 'may', label: 'May invoice' },
  ],
  picked: ['march'],
  channels: ['Email', 'SMS', 'Push notifications'],
  plans: ['Monthly', 'Yearly'],
}

const SIZES: { value: CheckboxSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 20 },
  { value: 'small', label: 'Small', px: 16 },
]

type Checked = 'unchecked' | 'checked' | 'indeterminate'
const CHECKED: { value: Checked; label: string; state: CheckedState }[] = [
  { value: 'unchecked', label: 'Unchecked', state: false },
  { value: 'checked', label: 'Checked', state: true },
  { value: 'indeterminate', label: 'Indeterminate', state: 'indeterminate' },
]
const toChecked = (s: CheckedState): Checked => (s === 'indeterminate' ? 'indeterminate' : s ? 'checked' : 'unchecked')

const STATES: { value: CheckboxPictureState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focused' },
  { value: 'disabled', label: 'Disabled' },
]

/** What the Playground shows when it opens: Figma's defaults (Medium, unchecked, enabled). */
const START = { size: 'medium' as CheckboxSize, checked: 'unchecked' as Checked, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const state = CHECKED.find((c) => c.value === p.checked)!.state
  const props = [
    p.size !== 'medium' && `size="${p.size}"`,
    state === true && 'defaultChecked',
    state === 'indeterminate' && 'defaultChecked="indeterminate"',
    p.disabled && 'disabled',
    `aria-label=${jsxAttr(SAMPLE.name)}`,
  ].filter(Boolean)
  return `import { Checkbox } from '@/components/ui/Checkbox'\n\n// A Checkbox on its own has no text: aria-label names it. With text beside it, use the Checkbox Label.\n<Checkbox ${props.join(' ')} />`
}

function CheckboxPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Checkbox playground"
      live={
        <Checkbox
          size={p.size}
          checked={CHECKED.find((c) => c.value === p.checked)!.state}
          onCheckedChange={(next) => set('checked')(toChecked(next))}
          disabled={p.disabled}
          aria-label={SAMPLE.name}
        />
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Checked" value={p.checked} options={CHECKED} onChange={set('checked')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state, checked or not, in one size: Figma's component set, one table per size. */
function StateTable({ size }: { size: (typeof SIZES)[number] }) {
  return (
    <table className="cbx-table">
      <caption>{size.label} ({size.px})</caption>
      <thead>
        <tr>
          <td />
          {CHECKED.map((c) => <th key={c.value} scope="col">{c.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {STATES.map((st) => (
          <tr key={st.value}>
            <th scope="row">{st.label}</th>
            {CHECKED.map((c) => (
              <td key={c.value} data-label={c.label}>
                <span className="cbx-picture" role="img" aria-label={`Checkbox, ${size.label}, ${st.label.toLowerCase()}, ${c.label.toLowerCase()}`}>
                  <CheckboxPicture size={size.value} state={st.value} checked={c.state} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** The three Medium boxes of one state, live, each named. */
function Live({ name, disabled }: { name: string; disabled?: boolean }) {
  return (
    <span className="cbx-row">
      {CHECKED.map((c) => (
        <Checkbox key={c.value} defaultChecked={c.state} disabled={disabled} aria-label={`${name}, ${c.label.toLowerCase()}`} />
      ))}
    </span>
  )
}

/** A parent and its children in UI SDK's CheckboxGroup: the parent is mixed while some are checked. */
function InvoiceList({ name }: { name: string }) {
  return (
    <CheckboxGroup className="cbx-list" aria-label={`Invoices, ${name}`} defaultValue={SAMPLE.picked} allValues={SAMPLE.invoices.map((i) => i.value)}>
      <CheckboxLabel parent>Select all</CheckboxLabel>
      <div className="cbx-list-children">
        {SAMPLE.invoices.map((i) => (
          <CheckboxLabel key={i.value} value={i.value}>{i.label}</CheckboxLabel>
        ))}
      </div>
    </CheckboxGroup>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const probe = (checked: boolean, state: CheckboxPictureState, what: string, token: string) => (
    <div>
      <span className="al-checkbox" data-size="medium" data-preview={state === 'default' ? undefined : state} data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''}>
        <span className="cbx-probe-edge" data-check="edge" data-what={what} data-token={token} data-on={on} />
        {checked && <span className="cbx-probe-mark" data-check="icon" data-what={`Check, ${what.toLowerCase()}`} data-token="static/static-white" data-on={token} />}
      </span>
    </div>
  )
  return (
    <>
      {probe(false, 'default', 'Box edge, unchecked', 'bg/soft-200')}
      {probe(false, 'hover', 'Box edge, unchecked, hover', 'bg/sub-300')}
      {probe(false, 'focus', 'Focus ring, unchecked', 'primary-base')}
      {probe(true, 'default', 'Box, checked', 'primary-base')}
      {probe(true, 'hover', 'Box, checked, hover', 'primary-dark')}
      {probe(true, 'focus', 'Box, checked, focused', 'primary-darkest')}
      {/* Focus on a checked box only changes its shade: the focused box read against the unfocused one. */}
      <div>
        <span className="al-checkbox" data-size="medium" data-checked="">
          <span className="cbx-probe-mark">
            <span className="al-checkbox" data-size="medium" data-preview="focus" data-checked="">
              <span className="cbx-probe-edge" data-check="edge" data-what="Focus, checked: change from unfocused" data-token="primary-darkest" data-on="primary-base (the checked box, unfocused)" />
            </span>
          </span>
        </span>
      </div>
    </>
  )
}

export function CheckboxPage() {
  return (
    <article className="dp-page cbx-page">
      <DocsPageHeader title="Checkbox" lede="A box people check or uncheck, for picking any number of options from a list, or saying yes to one thing. Two sizes, and a mixed state for a list that is partly checked. It looks like AlignUI and behaves like UI SDK's Checkbox. With text beside it, use the Checkbox Label.">
        <CodeBlock code="import { Checkbox } from '@/components/ui/Checkbox'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a size and whether it is checked, and turn disabled on or off. The code under it follows what you pick; press the box, or Tab to it and press Space, to try it.">
        <CheckboxPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every state in both sizes, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'Unchecked, checked and indeterminate, at rest.', specimen: <Live name="Default" /> },
            { name: 'Hover', how: 'Point at a box with a mouse: an unchecked box’s edge turns a shade stronger, a checked box a shade deeper.', specimen: <Live name="Hover" /> },
            { name: 'Focused', how: 'Tab to a box: its edge turns the theme colour, or a checked box goes darker.', specimen: <Live name="Focused" /> },
            { name: 'Disabled', how: 'Disable it: grey, it can’t change, and Tab skips it.', specimen: <Live name="Disabled" disabled /> },
            { name: 'Indeterminate from a list', how: 'Check one invoice, then all of them: Select all follows (UI SDK’s parent checkbox).', specimen: <InvoiceList name="state" /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing, in Medium (20) and Small (16).</p>
          <div className="cbx-matrix">
            {SIZES.map((s) => <StateTable key={s.value} size={s} />)}
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which size to pick, and what to use instead.">
        <dl className="cbx-pick">
          <div>
            <dt>With text</dt>
            <dd>A checkbox almost always has text beside it: use the <a href={hrefFor('checkbox-label')} onClick={onLinkClick}>Checkbox Label</a>, which names it and lets people press the text too. Use the Checkbox alone only where something else on screen says what it is, like a row in a table, and give it an <code>aria-label</code>.</dd>
          </div>
          <div>
            <dt>Sizes</dt>
            <dd>Medium (20) beside 14 px text, in forms and settings; the Checkbox Label uses it. Small (16) in dense tables and lists, beside 12 or 13 px text.</dd>
          </div>
          <div>
            <dt>Indeterminate</dt>
            <dd>Only for a box that stands for a list, like Select all, while some of the list is checked. A press checks it; only the list puts it back. In UI SDK's <code>CheckboxGroup</code>, give that box <code>parent</code> and it follows the list for you.</dd>
          </div>
          <div>
            <dt>Groups</dt>
            <dd>Put related boxes in a <code>CheckboxGroup</code> with a name, so the form gets one list of checked values, and name the group with a field label (<code>FieldLabel</code>), a legend (<code>FieldSet</code> and <code>FieldLegend</code>), <code>aria-label</code>, or <code>aria-labelledby</code> pointing at a heading: a heading alone names nothing.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Let people pick any number of options from a list, including none.', 'Ask for one yes or no that takes effect when a form is sent, like agreeing to the terms.', 'Select rows in a table, with Select all in its header.']}
          avoid={['Pick exactly one option from a list: use a Radio.', 'Turn a setting on or off at once, with no form to send: use a Switch.', 'Run an action: use a Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <CheckboxGroup className="cbx-list" aria-label="Notify me by" defaultValue={['Email']}>
                  {SAMPLE.channels.map((c) => <CheckboxLabel key={c} value={c}>{c}</CheckboxLabel>)}
                </CheckboxGroup>
              ),
              text: 'Use checkboxes when people can pick several options, or none.',
            },
            {
              tone: 'dont',
              specimen: (
                <div className="cbx-list">
                  {SAMPLE.plans.map((p) => <CheckboxLabel key={p} defaultChecked={p === 'Monthly'}>{p}</CheckboxLabel>)}
                </div>
              ),
              text: 'Use them for a choice of one, like a plan: people can check both. Use a Radio.',
            },
            {
              tone: 'do',
              specimen: <InvoiceList name="do" />,
              text: 'Show Select all as mixed while part of its list is checked.',
            },
            {
              tone: 'dont',
              specimen: <CheckboxLabel defaultChecked="indeterminate">Send me a copy</CheckboxLabel>,
              text: 'Use the mixed state as a third answer, like “maybe”. It only means part of a list.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Checkbox keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves to the next checkbox. A disabled one is skipped.'],
            [<kbd>Space</kbd>, 'Checks or unchecks it. A mixed one becomes checked.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the box.'],
          ]}
        />
        <ul className="cbx-notes">
          <li>Screen readers hear a checkbox with its name and “checked”, “not checked” or “mixed”. Its name comes from its Checkbox Label, or from <code>aria-label</code> when it stands alone.</li>
          <li>The check and the dash are hidden from screen readers: the state says it.</li>
          <li>Focus is Figma's own: an unchecked box's edge turns the theme colour, and a checked box goes from the theme colour to its darkest shade. That change is small (its ratio is in the colour pairs below), so the edge of an unchecked box shows focus far more plainly than a checked one.</li>
          <li>Medium is 20 px and Small 16 px, under the 24 px WCAG 2.2 asks for a target (2.5.8). They pass by spacing when nothing else to press sits within 24 px of their centre; the Checkbox Label also lets people press its text. On a touch screen UI SDK makes the area a finger can press 44 px around a box that stands alone.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 3:1 for the box against the page, the focus edge and the check against the box (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. The focus row on a checked box compares it with the same box unfocused, to show how small that change is: WCAG asks 3:1 for it only at AAA (2.4.13), and Figma's look meets AA (2.4.7). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Checkbox" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cbx-built">
          <p>
            <b>UI SDK's Checkbox</b> (<code>@ui-sdk/react/checkbox</code>): a button with the checkbox role, its indicator, and a hidden native checkbox for forms. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Three states.</b> <code>checked</code> and <code>defaultChecked</code> take true, false or <code>"indeterminate"</code>, read as “mixed”. A press checks a mixed box.</li>
            <li><b>Keys and presses.</b> A press or Space toggles it, Enter sends its form, and a press on its label toggles it once.</li>
            <li><b>Works in forms.</b> <code>name</code> and <code>value</code> submit it while checked, <code>required</code> blocks the form until it is, a reset puts back <code>defaultChecked</code>, and a disabled fieldset disables it.</li>
            <li><b>Groups.</b> In a <code>CheckboxGroup</code> the boxes share one list of values, and a box with <code>parent</code> checks or clears the list and shows mixed in between.</li>
            <li><b>Read-only.</b> <code>readOnly</code> keeps it focusable and submitted but unchanged; it looks the same as an enabled box.</li>
            <li><b>Touch.</b> On a touch screen, a box standing alone can be pressed 44 px around.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge by its name, so an agent can read it and check or uncheck it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the box, the check and the dash, in two sizes and four states, from the AlignUI tokens. Things the Figma file doesn't draw are listed under <a href={hrefFor('checkbox', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Checkbox does that the AlignUI Figma file doesn't draw or do, and how to see it.">
        <ul className="cbx-added">
          <li>
            <h3>Hover on a mouse only</h3>
            <p>The hover look shows only on devices with a mouse, as the Button's, so on a phone a tapped box doesn't keep its hover look. UI SDK shows hover on every device.</p>
          </li>
          <li>
            <h3>Forced colours</h3>
            <p>Forced colours (Windows contrast themes) remove fills and shadows, which would leave no box. There the box gets an outline in the system's text colour, a checked box fills with the system's highlight colour, and focus adds a thicker outline.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first is AlignUI's; the rest are UI SDK's Checkbox's own.">
        <SpecTable
          caption="Checkbox props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>size</code>, <code>"medium" | "small"</code>, 'The size: 20 or 16 px. Figma: Size. Default "medium".'],
            [<code>checked</code>, <code>boolean | "indeterminate"</code>, 'Whether it is checked, for a controlled box. Figma: Active and Indeterminate.'],
            [<code>defaultChecked</code>, <code>boolean | "indeterminate"</code>, 'Whether it starts checked. A form reset returns to it.'],
            [<code>onCheckedChange</code>, <code>(checked, details) =&gt; void</code>, 'Runs when a press, Space, a reset or a controller changes it, with why.'],
            [<code>disabled</code>, <code>boolean</code>, 'Grey, can’t change, out of the tab order and the form. Figma: State Disabled.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Focusable and submitted, but presses don’t change it.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until it is checked.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under.'],
            [<code>value</code>, <code>string</code>, 'What it submits while checked, and its value in a CheckboxGroup. Default "on".'],
            [<code>form</code>, <code>string</code>, 'The id of a form to join, when it isn’t inside it.'],
            [<code>parent</code>, <code>boolean</code>, 'Makes it its CheckboxGroup’s Select all: checked, unchecked or mixed from the list.'],
            [<code>controller</code>, <code>CheckboxController</code>, <>Toggles, reads or sets it from elsewhere. Create one with <code>createCheckboxController()</code>.</>],
            [<code>aria-label</code>, <code>string</code>, 'Its name, when no Checkbox Label or field label names it.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
