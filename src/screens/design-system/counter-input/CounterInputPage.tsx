import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { InformationIcon } from '../field-docs/field-icons.tsx'
import { HintText } from '../../../components/ui/HintText.tsx'
import { Label } from '../../../components/ui/Label.tsx'
import { TextInputField } from '../../../components/ui/TextInput.tsx'
import { AddIcon, CounterInput, CounterInputPicture, SubtractIcon, type CounterInputPictureState, type CounterInputSize } from '../../../components/ui/CounterInput.tsx'
import './counter-input-page.css'

/* Sample content, in one place. Figma: "Counter Input [1.1]" (428:5656), Base Components › Text Input; it shows "16". */
const SAMPLE = {
  field: 'Guests',
  placeholder: '2',
  value: 2,
  min: 1,
  max: 8,
  hint: 'Tables seat between 1 and 8 guests.',
  error: 'Enter how many guests are coming.',
  figmaText: '16',
}

const SIZES: { value: CounterInputSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 40 },
  { value: 'small', label: 'Small', px: 36 },
  { value: 'x-small', label: 'X-Small', px: 32 },
]

const STATES: { value: CounterInputPictureState; label: string }[] = [
  { value: 'placeholder', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
  { value: 'filled', label: 'Filled' },
  { value: 'disabled', label: 'Disabled' },
  { value: 'error', label: 'Error' },
]

/** What the Playground shows when it opens: Figma's defaults (Medium, Label and Hint Text on), with a value set. */
const START = { size: 'medium' as CounterInputSize, label: true, hint: true, bounds: true, error: false, disabled: false, placeholder: '' }
type Props = typeof START

function codeOf(p: Props) {
  const placeholder = p.placeholder.trim() || SAMPLE.placeholder
  const props = [p.size !== 'medium' && `size="${p.size}"`, `placeholder=${jsxAttr(placeholder)}`, p.bounds && `min={${SAMPLE.min}} max={${SAMPLE.max}}`, `defaultValue={${SAMPLE.value}}`].filter(Boolean)
  const imports = [
    `import { CounterInput } from '@/components/ui/CounterInput'`,
    `import { TextInputField } from '@/components/ui/TextInput'`,
    p.label && `import { Label } from '@/components/ui/Label'`,
    p.hint && `import { HintText } from '@/components/ui/HintText'`,
  ].filter(Boolean)
  const field = [
    `<TextInputField name="guests"${p.error ? ' invalid' : ''}${p.disabled ? ' disabled' : ''}>`,
    p.label && `  <Label>${SAMPLE.field}</Label>`,
    `  <CounterInput ${props.join(' ')} />`,
    p.hint && `  <HintText icon={<InformationIcon />}>${p.error ? SAMPLE.error : SAMPLE.hint}</HintText>`,
    '</TextInputField>',
  ].filter(Boolean)
  return `${imports.join('\n')}\n\n// InformationIcon stands for your own icon component (AlignUI’s icons are Remix Icon).\n${field.join('\n')}`
}

function CounterPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Counter Input playground"
      live={
        <TextInputField key={`${p.bounds}-${p.placeholder}`} name="playground-guests" invalid={p.error ? true : undefined} disabled={p.disabled} className="cin-field">
          {p.label && <Label>{SAMPLE.field}</Label>}
          <CounterInput size={p.size} placeholder={p.placeholder.trim() || SAMPLE.placeholder} min={p.bounds ? SAMPLE.min : undefined} max={p.bounds ? SAMPLE.max : undefined} defaultValue={SAMPLE.value} aria-label={p.label ? undefined : SAMPLE.field} />
          {p.hint && <HintText icon={<InformationIcon />}>{p.error ? SAMPLE.error : SAMPLE.hint}</HintText>}
        </TextInputField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundText label="Placeholder (shown when empty)" value={p.placeholder} placeholder={SAMPLE.placeholder} onChange={set('placeholder')} />
          <PlaygroundSwitch label="Label" checked={p.label} onChange={set('label')} />
          <PlaygroundSwitch label="Hint Text" checked={p.hint} onChange={set('hint')} />
          <PlaygroundSwitch label="Min and max" checked={p.bounds} onChange={set('bounds')} />
          <PlaygroundSwitch label="Error" checked={p.error} onChange={set('error')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state in all three sizes, as the Figma component set lays them out, with Figma's own "16". */
function StateTable() {
  return (
    <div className="cin-matrix">
      <table className="cin-table">
        <caption className="ds-visually-hidden">Counter Input, every state in every size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s.value} scope="col">{s.label} ({s.px})</th>)}
          </tr>
        </thead>
        <tbody>
          {STATES.map((st) => (
            <tr key={st.value}>
              <th scope="row">{st.label}</th>
              {SIZES.map((s) => (
                <td key={s.value} data-label={`${s.label} (${s.px})`}>
                  <span className="cin-picture" role="img" aria-label={`Counter Input, ${s.label}, ${st.label.toLowerCase()}, showing ${SAMPLE.figmaText}`}>
                    <CounterInputPicture size={s.value} state={st.value} text={SAMPLE.figmaText} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** One live field in a state, its label naming it. */
function Live({ name, value, invalid, disabled, min = SAMPLE.min, max = SAMPLE.max }: { name: string; value?: number | null; invalid?: boolean; disabled?: boolean; min?: number; max?: number }) {
  return (
    <TextInputField name={`state-${name}`} invalid={invalid} disabled={disabled} className="cin-field">
      <Label>{SAMPLE.field}</Label>
      <CounterInput placeholder={SAMPLE.placeholder} min={min} max={max} defaultValue={value ?? null} />
      {invalid && <HintText icon={<InformationIcon />}>{SAMPLE.error}</HintText>}
    </TextInputField>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const step = (what: string, token: string, onFill: string, icon = <AddIcon />) => (
    <span className="al-compact-button" data-variant="ghost" data-size="large">
      <span className="al-compact-button-icon" data-check="icon" data-what={what} data-token={token} data-on={onFill}>{icon}</span>
    </span>
  )
  return (
    <>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-check="edge" data-what="Edge, at rest" data-token="stroke/soft-200" data-on={on}>
          {step('Minus and plus', 'icon/sub-600', 'bg/white-0', <SubtractIcon />)}
          <span className="al-counter-input-control" data-shows="placeholder" data-check="text" data-what="Placeholder" data-token="text/soft-400" data-on="bg/white-0">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box">
          <span className="al-counter-input-control" data-shows="value" data-check="text" data-what="Number" data-token="text/strong-950" data-on="bg/white-0">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-preview="hover">
          {step('Minus and plus, hover', 'icon/sub-600', 'bg/weak-50')}
          <span className="al-counter-input-control" data-shows="placeholder" data-check="text" data-what="Placeholder, hover" data-token="text/sub-600" data-on="bg/weak-50">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-preview="focus" data-check="ring" data-what="Focus ring" data-token="alpha/slate/alpha-16" data-on={on}>
          <span className="al-counter-input-control" data-shows="value">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-preview="focus" data-check="edge" data-what="Edge, focus" data-token="stroke/strong-950" data-on={on}>
          <span className="al-counter-input-control" data-shows="value">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-invalid="" data-check="edge" data-what="Edge, error" data-token="state/error/base" data-on={on}>
          <span className="al-counter-input-control" data-shows="value">16</span>
        </span>
      </span>
      <span className="al-counter-input" data-size="medium">
        <span className="al-counter-input-box" data-preview="focus" data-invalid="" data-check="ring" data-what="Focus ring, error" data-token="alpha/red/alpha-10" data-on={on}>
          <span className="al-counter-input-control" data-shows="value">16</span>
        </span>
      </span>
    </>
  )
}

export function CounterInputPage() {
  return (
    <article className="dp-page cin-page">
      <DocsPageHeader title="Counter Input" lede="A number field with minus and plus buttons, for a quantity people step up or down: guests, seats, items. Three sizes, with its Label and Hint Text. It looks like AlignUI and behaves like UI SDK's Number Input; its buttons are the Compact Button.">
        <CodeBlock code="import { CounterInput } from '@/components/ui/CounterInput'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a size, change the placeholder, turn the label, the hint and the limits on or off, and mark it in error or disabled. The code under it follows what you pick; type a number, press the arrow keys or the buttons to try it.">
        <CounterPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every state in every size, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'Empty, showing its placeholder, as it first renders.', specimen: <Live name="default" /> },
            { name: 'Hover', how: 'Point at it with a mouse: it fills grey.', specimen: <Live name="hover" /> },
            { name: 'Focus', how: 'Click it or Tab to it: a dark edge and a ring.', specimen: <Live name="focus" value={SAMPLE.value} /> },
            { name: 'Filled', how: 'Type a number, or press a button.', specimen: <Live name="filled" value={SAMPLE.value} /> },
            { name: 'Disabled', how: 'Disable its field: grey, both buttons off, and Tab skips it.', specimen: <Live name="disabled" value={SAMPLE.value} disabled /> },
            { name: 'Error', how: 'Mark its field invalid, or submit it empty when required: a red edge.', specimen: <Live name="error" invalid /> },
            { name: 'At its limit', how: 'At its min or max, that button turns off (UI SDK; see Added beyond Figma).', specimen: <Live name="limit" value={SAMPLE.max} /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state in every size</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing, in the three sizes, with Figma's own “16”. The buttons are the Compact Button, Ghost, Large (24), in every size.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which size to pick, and what to use instead.">
        <dl className="cin-pick">
          <div>
            <dt>Limits</dt>
            <dd>Set <code>min</code> and <code>max</code> whenever the number has them, like 1 to 8 guests. A number typed past them is brought back inside when focus leaves, and the button that would pass one turns off.</dd>
          </div>
          <div>
            <dt>Steps</dt>
            <dd><code>step</code> is 1 unless you set it. Shift with an arrow key or a button moves ten steps.</dd>
          </div>
          <div>
            <dt>Sizes</dt>
            <dd>Medium (40) in forms, Small (36) in dense forms and side panels, X-Small (32) in toolbars and filters. Keep one size across a form. The buttons and the number are the same size in all three.</dd>
          </div>
          <div>
            <dt>Label and hint</dt>
            <dd>Wrap it in a TextInputField with a <a href={hrefFor('label')} onClick={onLinkClick}>Label</a> above and a <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a> under it, as the <a href={hrefFor('text-input')} onClick={onLinkClick}>Text Input</a>. Say the limits in the hint.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Ask for a small whole number people usually change by one or two: guests, seats, nights, items in a basket.', 'Let people nudge a number they can also type.']}
          avoid={['Ask for a number with no sensible step, like a phone number, a price or a year: use a Text Input.', 'Pick from a wide range by feel, like volume: use a Slider.', 'Ask for a one-time code: use the Digit Input.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-limits" className="cin-field">
                  <Label>Guests</Label>
                  <CounterInput placeholder="2" min={1} max={8} defaultValue={2} />
                  <HintText icon={<InformationIcon />}>Tables seat between 1 and 8 guests.</HintText>
                </TextInputField>
              ),
              text: 'Set its limits and say them in the hint, so people know where it stops and why.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-limits" className="cin-field">
                  <Label>Guests</Label>
                  <CounterInput placeholder="2" defaultValue={2} />
                </TextInputField>
              ),
              text: 'Leave it without limits when the number has them. People can step to 0 or below and only find out on submit.',
            },
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-small" className="cin-field">
                  <Label>Nights</Label>
                  <CounterInput placeholder="1" min={1} max={30} defaultValue={3} />
                </TextInputField>
              ),
              text: 'Use it for small numbers that change by one.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-big" className="cin-field">
                  <Label>Budget</Label>
                  <CounterInput placeholder="25000" min={0} defaultValue={25000} />
                </TextInputField>
              ),
              text: 'Use it for large numbers nobody steps to, like a budget. Use a Text Input.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Counter Input keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to the number, once. The minus and plus buttons are not tab stops: the arrow keys do what they do. A disabled one is skipped.'],
            [<span><kbd>↑</kbd> <kbd>↓</kbd></span>, 'One step up or down. It stops at the limits.'],
            [<span><kbd>Shift</kbd> + <kbd>↑</kbd> <kbd>↓</kbd>, <kbd>Page Up</kbd> <kbd>Page Down</kbd></span>, 'Ten steps up or down.'],
            [<span><kbd>Alt</kbd> + <kbd>↑</kbd> <kbd>↓</kbd></span>, 'A tenth of a step, when the number takes decimals.'],
            [<span><kbd>Home</kbd> <kbd>End</kbd></span>, 'The lowest or the highest number, when it has limits.'],
            [<span>Typing</span>, 'Only a number goes in. Enter, or leaving the field, keeps it: brought inside the limits and onto a step.'],
          ]}
        />
        <ul className="cin-notes">
          <li>Its Label is its name and its Hint Text its description, through the field. On its own, give it an aria-label. Screen readers hear a text field with its number, and phones show the number keyboard.</li>
          <li>The minus and plus buttons are named “Decrease” and “Increase” and point at the number. A screen reader can still press them, and holding one repeats the step.</li>
          <li>An error marks it invalid, and its message is read with it (see <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a>). The red edge is never the only sign.</li>
          <li>Medium, Small and X-Small are 40, 36 and 32 px tall, and each button is 24 px, the size WCAG 2.2 asks for (2.5.8).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the number and the placeholder (1.4.3); 3:1 for the minus and plus icons, the box's edge and the focus ring (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Counter Input" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cin-built">
          <p>
            <b>UI SDK's Number Input</b> (<code>@ui-sdk/react/number-input</code>): its group, its text field and its decrement and increment buttons, inside UI SDK's Field (<code>@ui-sdk/react/field</code>). Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A number, not text.</b> It keeps a number (or nothing, when empty), shows it formatted, and takes only numbers. Enter or leaving the field keeps what was typed, brought inside the limits and onto a step.</li>
            <li><b>Steps.</b> The buttons, the arrow keys, Page Up and Page Down step it; holding a button repeats; Home and End go to the limits.</li>
            <li><b>Limits.</b> <code>min</code> and <code>max</code> stop it, and the button that would pass one turns off.</li>
            <li><b>Joins its field.</b> The field's Label names it, its Hint Text describes it, its disabled and invalid reach it, and its errors show after a submit.</li>
            <li><b>Works in forms.</b> <code>name</code> submits the number as it is, <code>required</code> blocks an empty one, a reset puts back <code>defaultValue</code>.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge by its label, so an agent can read it, set it and step it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the box, its sizes and states, from the AlignUI tokens, and the minus and plus drawn as the <a href={hrefFor('compact-button')} onClick={onLinkClick}>Compact Button</a> (Ghost, Large) with Figma's subtract-line and add-line. Things the Figma file doesn't draw are listed under <a href={hrefFor('counter-input', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Counter Input does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="cin-added">
          <li>
            <div className="dp-stage" data-size="small"><span className="cin-picture" role="img" aria-label="Counter Input at its lowest number, the minus button off"><CounterInputPicture state="filled" text="1" atMin /></span></div>
            <div>
              <h3>A button off at a limit</h3>
              <p>Figma draws both buttons on, or both off when disabled. With <code>min</code> or <code>max</code> set, UI SDK turns off the button that would pass the limit, so it shows the Compact Button's Disabled look while the other stays on.</p>
              <p className="cin-added-how">Step the Playground down to 1, or see “At its limit” under States.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small"><span className="cin-picture" role="img" aria-label="Counter Input in error, with focus"><CounterInputPicture state="error-focus" text={SAMPLE.figmaText} /></span></div>
            <div>
              <h3>Error while typing</h3>
              <p>Figma draws Error and Focus apart. Typing in a field in error keeps its red edge and adds the Button's red focus ring, as the Text Input, so it still says something is wrong while people fix it.</p>
              <p className="cin-added-how">Type in the Error sample under States to see it.</p>
            </div>
          </li>
          <li className="cin-added-text">
            <div>
              <h3>Pressed buttons</h3>
              <p>Figma draws the buttons at rest only. While one is pressed it shows the Compact Button's Active look, a dark fill, as every Compact Button does.</p>
              <p className="cin-added-how">Hold a button down in the Playground.</p>
            </div>
          </li>
          <li className="cin-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, as the Text Input's, so on a phone a tapped field doesn't stay grey. UI SDK shows hover on every device.</p>
            </div>
          </li>
          <li className="cin-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there a focused field gets an outline in the system's colours instead.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first four are AlignUI's; the rest are UI SDK's Number Input's own.">
        <SpecTable
          caption="Counter Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>size</code>, <code>"medium" | "small" | "x-small"</code>, 'The size: 40, 36 or 32 px tall. Figma: Size. Default "medium".'],
            [<code>placeholder</code>, <code>string</code>, 'Shown while it is empty, like Figma’s grey “16”.'],
            [<code>decrementLabel</code>, <code>string</code>, 'The minus button’s name. Default “Decrease”.'],
            [<code>incrementLabel</code>, <code>string</code>, 'The plus button’s name. Default “Increase”.'],
            [<code>value</code>, <code>number | null</code>, 'The number, or null when empty, for a controlled field.'],
            [<code>defaultValue</code>, <code>number | null</code>, 'The number it starts with. A form reset returns to it.'],
            [<code>onValueChange</code>, <code>(value, details) =&gt; void</code>, 'Runs on every change: a typed number, each step, with why.'],
            [<code>onValueCommit</code>, <code>(value, details) =&gt; void</code>, 'Runs once a change ends: typing kept, a key or a button released. For saving.'],
            [<code>min</code>, <code>number</code>, 'The lowest number. The minus button turns off there.'],
            [<code>max</code>, <code>number</code>, 'The highest number. The plus button turns off there.'],
            [<code>step</code>, <code>number</code>, 'How far one step moves. Default 1.'],
            [<code>largeStep</code>, <code>number</code>, 'How far Shift, Page Up and Page Down move. Default ten steps.'],
            [<code>format</code>, <code>Intl.NumberFormatOptions</code>, 'How the number shows, like a currency or a percent.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops changes and leaves the tab order. Inside a field, disable the field instead.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Keeps the number as it is, but focusable and submitted.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form while it is empty.'],
            [<code>name</code>, <code>string</code>, 'The name it submits the number under.'],
            [<code>aria-label</code>, <code>string</code>, 'Its name, when no Label names it. Goes to the text field, with id, aria-describedby and ref.'],
            [<code>controller</code>, <code>NumberInputController</code>, <>Reads, sets or steps it from elsewhere. Create one with <code>createNumberInputController()</code>.</>],
          ]}
        />
      </DocsSection>
    </article>
  )
}
