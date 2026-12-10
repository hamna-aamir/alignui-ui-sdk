import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Button } from '../../../components/ui/Button.tsx'
import { CheckboxLabel } from '../../../components/ui/CheckboxLabel.tsx'
import { Switch, SwitchPicture, type SwitchPictureState } from '../../../components/ui/Switch.tsx'
import './switch-page.css'

/* Sample content, in one place. Figma: "Switch [1.1]" (385:4086), Switch page; its [Examples] frame puts one beside "Dark Mode". */
const SAMPLE = {
  name: 'Dark mode',
  settings: [
    { label: 'Email notifications', on: true },
    { label: 'Dark mode', on: false },
    { label: 'Show my activity status', on: true },
  ],
  stateLabel: { off: 'Off', on: 'On' },
  terms: 'I agree to the terms of service',
  submit: 'Sign up',
}

type Active = 'off' | 'on'
const ACTIVE: { value: Active; label: string; checked: boolean }[] = [
  { value: 'off', label: 'Off', checked: false },
  { value: 'on', label: 'On', checked: true },
]

const STATES: { value: SwitchPictureState; label: string; added?: boolean }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'pressed', label: 'Pressed' },
  { value: 'focus', label: 'Focused', added: true },
  { value: 'disabled', label: 'Disabled' },
]

/** What the Playground shows when it opens: Figma's defaults (Default, Off). */
const START = { active: 'off' as Active, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const props = [p.active === 'on' && 'defaultChecked', p.disabled && 'disabled', `aria-label=${jsxAttr(SAMPLE.name)}`].filter(Boolean)
  return `import { Switch } from '@/components/ui/Switch'\n\n// A Switch on its own has no text: aria-label names it. With text beside it, wrap both in a <label>.\n<Switch ${props.join(' ')} />`
}

function SwitchPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Switch playground"
      live={<Switch checked={p.active === 'on'} onCheckedChange={(next) => set('active')(next ? 'on' : 'off')} disabled={p.disabled} aria-label={SAMPLE.name} />}
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Active" value={p.active} options={ACTIVE} onChange={set('active')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state, off and on: Figma's component set, with Focused added. */
function StateTable() {
  return (
    <table className="swt-table">
      <caption>Switch, 32 × 20</caption>
      <thead>
        <tr>
          <td />
          {ACTIVE.map((a) => <th key={a.value} scope="col">{a.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {STATES.map((st) => (
          <tr key={st.value}>
            <th scope="row">
              {st.label}
              {st.added && <span className="swt-added-mark"> (added)</span>}
            </th>
            {ACTIVE.map((a) => (
              <td key={a.value} data-label={a.label}>
                <span className="swt-picture" role="img" aria-label={`Switch, ${st.label.toLowerCase()}, ${a.label.toLowerCase()}`}>
                  <SwitchPicture state={st.value} checked={a.checked} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** One state's two switches, live, each named. */
function Live({ name, disabled }: { name: string; disabled?: boolean }) {
  return (
    <span className="swt-pair">
      {ACTIVE.map((a) => (
        <Switch key={a.value} defaultChecked={a.checked} disabled={disabled} aria-label={`${name}, ${a.label.toLowerCase()}`} />
      ))}
    </span>
  )
}

/** A short list of settings, each a label holding its words and its Switch. */
function Settings({ title }: { title: string }) {
  return (
    <fieldset className="swt-settings">
      <legend>{title}</legend>
      {SAMPLE.settings.map((s) => (
        <label key={s.label} className="swt-setting">
          <span className="swt-setting-text">{s.label}</span>
          <Switch defaultChecked={s.on} />
        </label>
      ))}
    </fieldset>
  )
}

/** The don't: words beside the switch that repeat its state, so the setting has no name. */
function StateWords() {
  const [on, setOn] = useState(false)
  return (
    <label className="swt-setting swt-single">
      <span className="swt-setting-text">{on ? SAMPLE.stateLabel.on : SAMPLE.stateLabel.off}</span>
      <Switch checked={on} onCheckedChange={setOn} />
    </label>
  )
}

/** The don't: a yes that only counts when the form is sent. */
function TermsWithSwitch() {
  return (
    <form className="swt-form" onSubmit={(e) => e.preventDefault()}>
      <label className="swt-setting swt-single">
        <span className="swt-setting-text">{SAMPLE.terms}</span>
        <Switch name="terms" />
      </label>
      <Button size="small" type="submit">{SAMPLE.submit}</Button>
    </form>
  )
}

/** The do beside it: the same yes as a Checkbox, sent with the form. */
function TermsWithCheckbox() {
  return (
    <form className="swt-form" onSubmit={(e) => e.preventDefault()}>
      <CheckboxLabel name="terms">{SAMPLE.terms}</CheckboxLabel>
      <Button size="small" type="submit">{SAMPLE.submit}</Button>
    </form>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const track = (checked: boolean, state: SwitchPictureState, what: string, token: string) => (
    <div>
      <span className="al-switch" data-preview={state === 'default' ? undefined : state} data-checked={checked ? '' : undefined}>
        <span className="swt-probe-edge" data-check="edge" data-what={what} data-token={token} data-on={on} />
        <span className="swt-probe-knob" data-check="icon" data-what={`Knob on the ${what.toLowerCase()}`} data-token="static/static-white" data-on={token} />
      </span>
    </div>
  )
  return (
    <>
      {track(false, 'default', 'Track, off', 'bg/soft-200')}
      {track(false, 'hover', 'Track, off, hover', 'bg/sub-300')}
      {track(true, 'default', 'Track, on', 'primary-base')}
      {track(true, 'hover', 'Track, on, hover', 'primary-dark')}
      <div>
        <span className="swt-probe-ring" data-check="ring" data-what="Focus ring (added)" data-token="alpha/primary-alpha-10" data-on={on} />
      </div>
    </>
  )
}

export function SwitchPage() {
  return (
    <article className="dp-page swt-page">
      <DocsPageHeader title="Switch" lede="A setting people turn on or off, which takes effect as soon as it changes, like dark mode or notifications. One size, off and on, in four states. It looks like AlignUI and behaves like UI SDK's Switch.">
        <CodeBlock code="import { Switch } from '@/components/ui/Switch'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Turn it off or on, and disabled on or off. The code under it follows what you pick; press the switch, or Tab to it and press Space, to try it.">
        <SwitchPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every state off and on, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'Off and on, at rest.', specimen: <Live name="Default" /> },
            { name: 'Hover', how: 'Point at a switch with a mouse: the track changes shade.', specimen: <Live name="Hover" /> },
            { name: 'Pressed', how: 'Hold the mouse button down on a switch, or hold Space on it: the knob shrinks until you let go, then the switch flips.', specimen: <Live name="Pressed" /> },
            { name: 'Focused', how: 'Tab to a switch: a ring in the theme colour around the track. Figma draws no focus; see Added beyond Figma.', specimen: <Live name="Focused" /> },
            { name: 'Disabled', how: 'Disable it: an outlined track and a grey knob; it can’t change, and Tab skips it.', specimen: <Live name="Disabled" disabled /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state off and on, so hover, pressed and focus show without pointing or typing. Focused is not in the Figma file.</p>
          <div className="swt-matrix">
            <StateTable />
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how to name it, and what to use instead.">
        <dl className="swt-pick">
          <div>
            <dt>At once</dt>
            <dd>A switch changes a setting the moment it is pressed, with nothing to save or send. When a choice waits for a Save or Send button, use a <a href={hrefFor('checkbox')} onClick={onLinkClick}>Checkbox</a>.</dd>
          </div>
          <div>
            <dt>Its name</dt>
            <dd>Name the setting, not the state: “Dark mode”, never “On” or “Off”. The words stay the same both ways; the switch shows which way it is.</dd>
          </div>
          <div>
            <dt>With text</dt>
            <dd>Put the words and the switch in one <code>label</code>, so pressing the words flips it too, and the words name it. Use the switch alone only where something else on screen says what it is, and give it an <code>aria-label</code>.</dd>
          </div>
          <div>
            <dt>A list</dt>
            <dd>Put related settings in a group with a heading or a legend, one per row, words first and the switch at the end of the row.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Turn a setting on or off that takes effect at once, like dark mode or notifications.', 'A list of settings, each on its own row with its name.']}
          avoid={['A yes that only counts when a form is sent, like agreeing to the terms: use a Checkbox.', 'Picking one of several options: use a Radio.', 'Running an action, like logging out: use a Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <Settings title="Preferences" />, text: 'Name each setting, and let the switch show whether it is on.' },
            { tone: 'dont', specimen: <StateWords />, text: 'Write the state beside it, like “Off”. The words then change with the switch, and nothing says what it turns on.' },
            { tone: 'do', specimen: <TermsWithCheckbox />, text: 'Use a Checkbox for a yes that is sent with a form, like agreeing to the terms.' },
            { tone: 'dont', specimen: <TermsWithSwitch />, text: 'Use a switch there. A switch says the change has happened, but nothing happens until the form is sent.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Switch keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves to the next switch. A disabled one is skipped.'],
            [<kbd>Space</kbd>, 'Turns it on or off.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never flips it.'],
          ]}
        />
        <ul className="swt-notes">
          <li>Screen readers hear a switch with its name and “on” or “off”. Its name comes from the label around it, or from <code>aria-label</code> when it stands alone.</li>
          <li>The track, knob and dot are hidden from screen readers: the state says it.</li>
          <li>Focus is the Primary Button’s focus ring around the track, as Figma draws none. It is light, under the 3:1 a focus ring needs against the page (listed below).</li>
          <li>It is 32 × 20 px, under the 24 px height WCAG 2.2 asks for a target (2.5.8). It passes by spacing when nothing else to press sits within 24 px of its centre; in a label, the words can be pressed too. On a touch screen UI SDK makes the area a finger can press 44 px around a switch that stands alone.</li>
          <li>In development it joins UI SDK’s agent bridge as a switch, by its name, with whether it is on, so an agent can read it and turn it on or off. A disabled one is listed but takes no change.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 3:1 for the track against the page, the knob against the track, and the focus ring against the page (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can’t be used. Pressed uses Default’s colours. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Switch" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="swt-built">
          <p>
            <b>UI SDK’s Switch</b> (<code>@ui-sdk/react/switch</code>) and its <b>SwitchThumb</b>: a button with the switch role, a thumb that follows its state, and a hidden native checkbox for forms. Every behaviour below is UI SDK’s, unchanged.
          </p>
          <ul>
            <li><b>Keys and presses.</b> A press or Space flips it, Enter sends its form, and a press on its label flips it once.</li>
            <li><b>Works in forms.</b> With a <code>name</code>, an on switch submits its <code>value</code> (“on” by default) and an off one submits nothing; <code>required</code> blocks the form until it is on, a reset puts back <code>defaultChecked</code>, and a disabled fieldset disables it.</li>
            <li><b>Read-only.</b> <code>readOnly</code> keeps it focusable and submitted but unchanged; it looks the same as an enabled switch.</li>
            <li><b>From elsewhere.</b> A <code>controller</code> from <code>createSwitchController()</code> flips it, reads it or focuses it, and every change says why (a press, a reset, a controller).</li>
            <li><b>Touch.</b> On a touch screen, a switch standing alone can be pressed 44 px around.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK’s agent bridge by its name, so an agent can read it and turn it on or off.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the track, the knob and its dot, off and on in four states, and Figma’s 200 ms ease-out change between them, from the AlignUI tokens. Things the Figma file doesn’t draw are listed under <a href={hrefFor('switch', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Switch does that the AlignUI Figma file doesn't draw or do, and how to see it.">
        <ul className="swt-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="swt-pair" role="img" aria-label="Switch, focused, off and on">
                <SwitchPicture state="focus" />
                <SwitchPicture state="focus" checked />
              </span>
            </div>
            <div>
              <h3>Focused</h3>
              <p>Figma draws no focus for the Switch (its guidelines name a focused state, but the set draws Pressed in its place). On keyboard focus it takes the Primary Button’s focus ring: a 2 px gap in the page colour, then a 2 px ring in the theme colour, light, around the track. Off and on alike, as the theme colour is the switch’s own.</p>
              <p className="swt-added-how">To see it, Tab to any switch on this page.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Hover on a mouse only</h3>
              <p>UI SDK’s switch has no hover look; Figma’s Hover is shown only where there is a mouse, as the Button’s, so on a phone a tapped switch doesn’t keep its hover look.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Reduced motion</h3>
              <p>With reduced motion turned on in the system, the knob jumps to the other end and changes size at once; only the colours still fade, over Figma’s 200 ms.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Right to left</h3>
              <p>On a right-to-left page the knob sits on the right when off and moves left when on, as UI SDK asks of a switch’s styles.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Forced colours</h3>
              <p>Forced colours (Windows contrast themes) remove fills and shadows, which would leave no switch. There the track gets an outline and the knob a fill in the system’s text colour, an on switch fills with the system’s highlight colour, and focus adds a thicker outline.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. They are UI SDK’s Switch’s own; AlignUI adds none.">
        <SpecTable
          caption="Switch props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>checked</code>, <code>boolean</code>, 'Whether it is on, for a controlled switch. Figma: Active.'],
            [<code>defaultChecked</code>, <code>boolean</code>, 'Whether it starts on. A form reset returns to it.'],
            [<code>onCheckedChange</code>, <code>(checked, details) =&gt; void</code>, 'Runs when a press, Space, a reset or a controller flips it, with why.'],
            [<code>disabled</code>, <code>boolean</code>, 'Outlined and grey, can’t change, out of the tab order and the form. Figma: State Disabled.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Focusable and submitted, but presses don’t change it.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until it is on.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under.'],
            [<code>value</code>, <code>string</code>, 'What it submits while on. Default "on".'],
            [<code>form</code>, <code>string</code>, 'The id of a form to join, when it isn’t inside it.'],
            [<code>controller</code>, <code>SwitchController</code>, <>Flips, reads or sets it from elsewhere. Create one with <code>createSwitchController()</code>.</>],
            [<code>aria-label</code>, <code>string</code>, 'Its name, when no label around it names it.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
