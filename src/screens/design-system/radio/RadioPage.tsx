import { RadioGroup } from '@ui-sdk/react/radio'
import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Radio, RadioPicture, type RadioPictureState } from '../../../components/ui/Radio.tsx'
import { RadioLabel } from '../../../components/ui/RadioLabel.tsx'
import './radio-page.css'

/* Sample content, in one place. Figma: "Radio [1.1]" (515:4242), Radio page; it has no text of its own. Its Examples frame picks a diet. */
const SAMPLE = {
  group: 'Delivery speed',
  name: 'Express delivery',
  value: 'express',
  diets: [
    { value: 'veggie', label: 'Veggie' },
    { value: 'halal', label: 'Halal' },
    { value: 'vegan', label: 'Vegan' },
  ],
  diet: 'Choose your dietary preference',
  plans: [
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' },
  ],
  channels: ['Email', 'Text message', 'Phone call'],
  yes: 'Email me product news',
}

const CHECKED = [
  { value: 'unchecked', label: 'Unchecked', checked: false },
  { value: 'checked', label: 'Checked', checked: true },
] as const

const STATES: { value: RadioPictureState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focused' },
  { value: 'disabled', label: 'Disabled' },
]

/** What the Playground shows when it opens: Figma's defaults (unchecked, enabled). */
const START = { checked: false, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const group = [`aria-label=${jsxAttr(SAMPLE.group)}`, p.checked && `defaultValue="${SAMPLE.value}"`].filter(Boolean)
  const radio = [`value="${SAMPLE.value}"`, p.disabled && 'disabled', `aria-label=${jsxAttr(SAMPLE.name)}`].filter(Boolean)
  return `import { RadioGroup } from '@ui-sdk/react/radio'\nimport { Radio } from '@/components/ui/Radio'\n\n// A Radio on its own has no text: aria-label names it. With text beside it, use the Radio Label.\n<RadioGroup ${group.join(' ')}>\n  <Radio ${radio.join(' ')} />\n</RadioGroup>`
}

function RadioPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Radio playground"
      live={
        <RadioGroup aria-label={SAMPLE.group} value={p.checked ? SAMPLE.value : null} onValueChange={(next) => set('checked')(next === SAMPLE.value)}>
          <Radio value={SAMPLE.value} disabled={p.disabled} aria-label={SAMPLE.name} />
        </RadioGroup>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSwitch label="Checked" checked={p.checked} onChange={set('checked')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state, unchecked and checked: Figma's component set. */
function StateTable() {
  return (
    <table className="rdo-table">
      <caption>Radio (20)</caption>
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
                <span className="rdo-picture" role="img" aria-label={`Radio, ${st.label.toLowerCase()}, ${c.label.toLowerCase()}`}>
                  <RadioPicture state={st.value} checked={c.checked} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** One state's two radios, live, in their own group: the second starts checked, unless none should. Each named. */
function Live({ name, disabled, none }: { name: string; disabled?: boolean; none?: boolean }) {
  return (
    <RadioGroup className="rdo-row" aria-label={name} defaultValue={none ? undefined : 'second'} disabled={disabled}>
      <Radio value="first" aria-label={`${name}, first`} />
      <Radio value="second" aria-label={`${name}, second`} />
    </RadioGroup>
  )
}

/** Figma's Examples frame: a diet, picked from three Radio Labels, 12 apart. Nothing picked at first. */
function DietList({ name }: { name: string }) {
  return (
    <RadioGroup className="rdo-list" aria-label={`${SAMPLE.diet}, ${name}`}>
      {SAMPLE.diets.map((d) => (
        <RadioLabel key={d.value} value={d.value}>{d.label}</RadioLabel>
      ))}
    </RadioGroup>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const probe = (checked: boolean, state: RadioPictureState, what: string, token: string) => (
    <div>
      <span className="al-radio" data-preview={state === 'default' ? undefined : state} data-checked={checked ? '' : undefined} data-unchecked={checked ? undefined : ''}>
        <span className="rdo-probe-edge" data-check="edge" data-what={what} data-token={token} data-on={on} />
        {checked && <span className="rdo-probe-dot" data-check="icon" data-what={`Dot, ${what.toLowerCase()}`} data-token="bg/white-0" data-on={token} />}
      </span>
    </div>
  )
  return (
    <>
      {probe(false, 'default', 'Ring, unchecked', 'bg/soft-200')}
      {probe(false, 'hover', 'Ring, unchecked, hover', 'bg/sub-300')}
      {probe(false, 'focus', 'Ring, unchecked, focused', 'primary-base')}
      {probe(true, 'default', 'Ring, checked', 'primary-base')}
      {probe(true, 'hover', 'Ring, checked, hover', 'primary-dark')}
      {probe(true, 'focus', 'Ring, checked, focused', 'primary-darkest')}
      {/* Focus on a checked radio only changes its shade: the focused ring read against the unfocused one. */}
      <div>
        <span className="al-radio" data-checked="">
          <span className="rdo-probe-dot">
            <span className="al-radio" data-preview="focus" data-checked="">
              <span className="rdo-probe-edge" data-check="edge" data-what="Focus, checked: change from unfocused" data-token="primary-darkest" data-on="primary-base (the checked ring, unfocused)" />
            </span>
          </span>
        </span>
      </div>
    </>
  )
}

export function RadioPage() {
  return (
    <article className="dp-page rdo-page">
      <DocsPageHeader title="Radio" lede="A round button for picking one option from a list: picking another clears it. Radios live in a group, which keeps the one choice and gives the list a single Tab stop. It looks like AlignUI and behaves like UI SDK's Radio. With text beside it, use the Radio Label.">
        <CodeBlock code={`import { RadioGroup } from '@ui-sdk/react/radio'\nimport { Radio } from '@/components/ui/Radio'`} label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Check it and turn disabled on or off. The code under it follows what you pick; press the radio, or Tab to it and press Space, to try it. A press checks a radio but never unchecks it: only picking another option in its group does.">
        <RadioPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every state laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'Unchecked and checked, at rest. Press the first: it takes the dot from the second.', specimen: <Live name="Default" /> },
            { name: 'Hover', how: 'Point at a radio with a mouse: an unchecked ring turns a shade stronger, a checked ring a shade deeper.', specimen: <Live name="Hover" /> },
            { name: 'Focused', how: 'Tab to this group, which starts with nothing checked: the first ring turns the theme colour. Press Space: checked and focused, it goes to the darkest shade.', specimen: <Live name="Focused" none /> },
            { name: 'Disabled', how: 'Disable the group or one radio: grey, it can’t change, and Tab and the arrow keys skip it.', specimen: <Live name="Disabled" disabled /> },
            { name: 'One from a list', how: 'Pick a diet, then use the arrow keys: the choice moves with them (UI SDK’s RadioGroup).', specimen: <DietList name="state" /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing. The Radio has one size, 20.</p>
          <div className="rdo-matrix">
            <StateTable />
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how to group it, and what to use instead.">
        <dl className="rdo-pick">
          <div>
            <dt>With text</dt>
            <dd>A radio almost always has text beside it: use the <a href={hrefFor('radio-label')} onClick={onLinkClick}>Radio Label</a>, which names it and lets people press the text too. Use the Radio alone only where something else on screen says what it is, like a row in a table, and give it an <code>aria-label</code>.</dd>
          </div>
          <div>
            <dt>Groups</dt>
            <dd>Radios always come in a group: put them in UI SDK's <code>RadioGroup</code>, give each a <code>value</code>, and name the group with a field label (<code>FieldLabel</code>), a legend (<code>FieldSet</code> and <code>FieldLegend</code>), <code>aria-label</code>, or <code>aria-labelledby</code> pointing at a heading: a heading alone names nothing. Give the group a <code>name</code> so the form gets the one checked value.</dd>
          </div>
          <div>
            <dt>The first choice</dt>
            <dd>With <code>defaultValue</code> one option starts checked; without it nothing does, and the group can't go back to nothing once someone picks. When people must choose, start with nothing checked and add <code>required</code>.</dd>
          </div>
          <div>
            <dt>How many</dt>
            <dd>Every option stays in view, so keep the list short. For a long list, use a select.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Let people pick exactly one option from a short list, like a delivery speed or a plan.', 'Pick one mode for a setting, like light, dark or the system’s.', 'Select one row in a table, where only one can be picked.']}
          avoid={[
            <>Pick any number of options, or none: use a <a href={hrefFor('checkbox')} onClick={onLinkClick}>Checkbox</a>.</>,
            <>Say yes to one thing, like the terms: use a <a href={hrefFor('checkbox-label')} onClick={onLinkClick}>Checkbox Label</a>.</>,
            <>Turn a setting on or off at once: use a <a href={hrefFor('switch')} onClick={onLinkClick}>Switch</a>.</>,
          ]}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <RadioGroup className="rdo-list" aria-label="Billing" defaultValue="monthly">
                  {SAMPLE.plans.map((p) => <RadioLabel key={p.value} value={p.value}>{p.label}</RadioLabel>)}
                </RadioGroup>
              ),
              text: 'Use radios for a choice of one, with every option in view.',
            },
            {
              tone: 'dont',
              specimen: (
                <RadioGroup className="rdo-list" aria-label="Notify me by" defaultValue="Email">
                  {SAMPLE.channels.map((c) => <RadioLabel key={c} value={c}>{c}</RadioLabel>)}
                </RadioGroup>
              ),
              text: 'Use them where people may want several, like ways to be told. Use Checkbox Labels.',
            },
            {
              tone: 'do',
              specimen: <DietList name="do" />,
              text: 'Give every option its own radio, in one group with a name.',
            },
            {
              tone: 'dont',
              specimen: (
                <RadioGroup aria-label="Product news">
                  <RadioLabel value="yes">{SAMPLE.yes}</RadioLabel>
                </RadioGroup>
              ),
              text: 'Use one radio for a yes. Once checked, it can’t be unchecked. Use a Checkbox Label.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Radio keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves into the group, onto the checked radio, or the first enabled one when none is checked. Tab again leaves the group: it is one stop.'],
            [<kbd>Arrow keys</kbd>, 'Move to the next or previous radio and check it, skipping disabled ones, and wrap at the ends.'],
            [<kbd>Space</kbd>, 'Checks the focused radio.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the choice.'],
          ]}
        />
        <ul className="rdo-notes">
          <li>Screen readers hear the group's name, then each radio with its name and “checked” or “not checked”; many also say its place in the list, like “2 of 3”. Its name comes from its Radio Label, or from <code>aria-label</code> when it stands alone.</li>
          <li>The ring and the dot are hidden from screen readers: the state says it.</li>
          <li>Focus is Figma's own: an unchecked ring turns the theme colour, and a checked ring goes from the theme colour to its darkest shade. That change is small (its ratio is in the colour pairs below), so the ring of an unchecked radio shows focus far more plainly than a checked one.</li>
          <li>The radio is 20 px, under the 24 px WCAG 2.2 asks for a target (2.5.8). It passes by spacing when nothing else to press sits within 24 px of its centre; the Radio Label also lets people press its text. On a touch screen UI SDK makes the area a finger can press 44 px around a radio that stands alone.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 3:1 for the ring against the page, the focus ring and the dot against the ring (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. The focus row on a checked radio compares it with the same radio unfocused, to show how small that change is: WCAG asks 3:1 for it only at AAA (2.4.13), and Figma's look meets AA (2.4.7). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Radio" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="rdo-built">
          <p>
            <b>UI SDK's Radio and RadioGroup</b> (<code>@ui-sdk/react/radio</code>): a button with the radio role, its indicator, a hidden native radio for forms, and the group that keeps one value. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>One value per group.</b> Checking a radio unchecks the one before it. <code>value</code> and <code>defaultValue</code> on the group say which is checked; <code>null</code> checks none.</li>
            <li><b>Keys and presses.</b> One Tab stop per group, arrow keys move the choice, Space checks, Enter sends the form, and a press on a radio's label checks it.</li>
            <li><b>Works in forms.</b> The group's <code>name</code> submits the checked value, <code>required</code> blocks the form until there is one, a reset puts back <code>defaultValue</code>, and a disabled fieldset disables the group.</li>
            <li><b>Disabled and read-only.</b> <code>disabled</code> on the group or one radio takes it out of the keys and the form; <code>readOnly</code> on the group keeps it focusable and submitted but unchanged, and looks the same as enabled.</li>
            <li><b>Touch.</b> On a touch screen, a radio standing alone can be pressed 44 px around.</li>
            <li><b>Readable by agents.</b> In development each group joins UI SDK's agent bridge by its name, with every radio's name and value, so an agent can read which one is checked and check another by its name or value. A disabled radio or group takes no action.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the ring, the face and the dot, in four states, from the AlignUI tokens, and Figma's fades between them. Things the Figma file doesn't draw or do are listed under <a href={hrefFor('radio', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Radio does that the AlignUI Figma file doesn't draw or do, and how to see it.">
        <ul className="rdo-added">
          <li>
            <h3>Hover on a mouse only</h3>
            <p>The hover look shows only on devices with a mouse, as the Checkbox's, so on a phone a tapped radio doesn't keep its hover look. UI SDK shows hover on every device.</p>
          </li>
          <li>
            <h3>Fades, with two exceptions</h3>
            <p>Figma's prototype fades between states in 200 ms, ease-out, and changes into Hover on an unchecked radio at once; the Radio does the same. Two things differ: leaving Hover on an unchecked radio also fades, where Figma changes back at once (a fade takes its length from the state it goes to), and focus shows at once, because it answers a key. Colours and the dot fade; nothing moves, so the fades stay with reduced motion.</p>
          </li>
          <li>
            <h3>Forced colours</h3>
            <p>Forced colours (Windows contrast themes) remove fills and shadows, which would leave no radio. There the ring gets an outline in the system's text colour, a checked radio fills with the system's highlight colour around a dot in its text colour, and focus adds a thicker outline.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The Radio's are UI SDK's Radio's own; the group is UI SDK's RadioGroup, unchanged.">
        <SpecTable
          caption="Radio props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>value</code>, <code>string</code>, 'Required. What the group’s value becomes when this radio is checked. Figma: Active.'],
            [<code>disabled</code>, <code>boolean</code>, 'Grey, can’t be checked, skipped by Tab and the arrow keys. Figma: State Disabled.'],
            [<code>aria-label</code>, <code>string</code>, 'Its name, when no Radio Label or field label names it.'],
          ]}
        />
        <SpecTable
          caption="RadioGroup props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>value</code>, <code>string | null</code>, 'The checked radio’s value, for a controlled group. null checks none.'],
            [<code>defaultValue</code>, <code>string | null</code>, 'The radio checked at first. A form reset returns to it.'],
            [<code>onValueChange</code>, <code>(value, details) =&gt; void</code>, 'Runs when a press, a key, a reset or a controller changes the choice, with why; details.cancel() keeps the old one.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables every radio in it, and it submits nothing.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Focusable and submitted, but nothing changes the choice.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until a radio is checked.'],
            [<code>name</code>, <code>string</code>, 'The name the checked value submits under.'],
            [<code>form</code>, <code>string</code>, 'The id of a form to join, when it isn’t inside it.'],
            [<code>loop</code>, <code>boolean</code>, 'Whether the arrow keys wrap from the last radio to the first. Default true.'],
            [<code>controller</code>, <code>RadioGroupController</code>, <>Checks a radio, reads or focuses the group from elsewhere. Create one with <code>createRadioGroupController()</code>.</>],
            [<code>aria-label</code>, <code>string</code>, 'The group’s name, when no field label or legend names it. To name it with a heading, point aria-labelledby at the heading instead.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
