import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, UsageLists } from '../docs-parts.tsx'
import { coloursIn, over, ratio, type Rgba } from '../button/contrast.ts'
import { jsxAttr } from '../playground-code.ts'
import { DigitBoxPicture, DigitInput, type DigitBoxState } from '../../../components/ui/DigitInput.tsx'
import './digit-page.css'

/* Sample content, in one place. Figma: "Digit Input [1.1]" (429:5172), Base Components › Text Input; its example screens (Verify, Enter Verification) use four boxes, 10 px apart. */
const SAMPLE = { email: 'james@alignui.com', code: '4709', name: 'Verification code' }

const COUNTS = [
  { value: '4', label: '4 (default)' },
  { value: '6', label: '6' },
] as const
type Count = (typeof COUNTS)[number]['value']

const BOX_STATES: { value: DigitBoxState; label: string; char?: string; added?: boolean }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
  { value: 'filled', label: 'Filled', char: '2' },
  { value: 'disabled', label: 'Disabled', char: '2' },
  { value: 'error', label: 'Error', char: '2' },
  { value: 'error-focus', label: 'Error with focus', added: true },
]

/** What the Playground shows when it opens. */
const START = { count: '4' as Count, name: SAMPLE.name, invalid: false, disabled: false }
type Props = typeof START

/** A field as wide as Figma's example rows (about 86 px a box), never wider than its column. */
const Sized = ({ count, children }: { count: number; children: ReactNode }) => (
  <div className="dgp-field" style={{ '--dgp-count': count } as CSSProperties}>{children}</div>
)

function codeOf(p: Props) {
  const name = p.name.trim() || SAMPLE.name
  const props = [
    p.count !== '4' && `maxLength={${p.count}}`,
    `aria-label=${jsxAttr(name)}`,
    p.invalid && 'invalid',
    p.invalid && 'aria-describedby="code-error"',
    p.disabled && 'disabled',
    'onValueCommit={verify}',
  ].filter(Boolean)
  const notes = ['// verify(code) runs once every box is filled.']
  const error = p.invalid ? `\n<p id="code-error">That code has expired. Request a new one.</p>` : ''
  return `import { DigitInput } from '@/components/ui/DigitInput'\n\n${notes.join('\n')}\n<DigitInput ${props.join(' ')} />${error}`
}

function DigitPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Digit Input playground"
      live={
        <Sized count={+p.count}>
          <DigitInput
            key={p.count}
            maxLength={+p.count}
            aria-label={p.name.trim() || SAMPLE.name}
            invalid={p.invalid}
            aria-describedby={p.invalid ? 'dgp-playground-error' : undefined}
            disabled={p.disabled}
          />
          {p.invalid && <p className="dgp-error-text" id="dgp-playground-error">That code has expired. Request a new one.</p>}
        </Sized>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Boxes (maxLength)" value={p.count} options={[...COUNTS]} onChange={set('count')} />
          <PlaygroundText label="Name (aria-label)" value={p.name} placeholder={SAMPLE.name} onChange={set('name')} />
          <PlaygroundSwitch label="Error (invalid)" checked={p.invalid} onChange={set('invalid')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state, each a live field of four boxes, with how to see it. */
function LiveStates() {
  const rows: { name: string; how: string; field: ReactNode }[] = [
    { name: 'Default', how: 'Empty, as it first renders.', field: <DigitInput aria-label="Code, default" /> },
    { name: 'Hover', how: 'Point at a box with a mouse: that box turns grey.', field: <DigitInput aria-label="Code, hover" /> },
    { name: 'Focus', how: 'Click a box or Tab to the field: the box typing goes to gets the dark edge and ring, and a caret while it is empty.', field: <DigitInput aria-label="Code, focus" /> },
    { name: 'Filled', how: 'Type or paste a code.', field: <DigitInput aria-label="Code, filled" defaultValue={SAMPLE.code} /> },
    { name: 'Disabled', how: 'Set disabled. Tab skips it.', field: <DigitInput aria-label="Code, disabled" defaultValue={SAMPLE.code} disabled /> },
    { name: 'Error', how: 'Set invalid, and point aria-describedby at the reason. Click it to see the error with focus.', field: <DigitInput aria-label="Code, error" defaultValue={SAMPLE.code} invalid aria-describedby="dgp-states-error" /> },
  ]
  return (
    <ul className="dgp-states">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="dp-stage" data-size="small">
            <Sized count={4}>
              {r.field}
              {r.name === 'Error' && <p className="dgp-error-text" id="dgp-states-error">That code has expired. Request a new one.</p>}
            </Sized>
          </div>
          <b>{r.name}</b>
          <span>{r.how}</span>
        </li>
      ))}
    </ul>
  )
}

/** One box in each state, as the Figma component set lays them out, at Figma's 80 px. */
function BoxTable() {
  return (
    <ul className="dgp-boxes" aria-label="Digit Input box, every state">
      {BOX_STATES.map((s) => (
        <li key={s.value}>
          <span role="img" aria-label={`${s.label}${s.char ? `, showing ${s.char}` : ''}`} className="dgp-box-picture">
            <DigitBoxPicture state={s.value} char={s.char} />
          </span>
          <span>{s.label}{s.added && <em>Added beyond Figma</em>}</span>
        </li>
      ))}
    </ul>
  )
}

/* Figma variable names behind each pair, as the CSS sets them. */
const NAMES: Record<string, { text: string; fill: string; edge: string }> = {
  default: { text: 'text/strong-950', fill: 'bg/white-0', edge: 'stroke/soft-200' },
  hover: { text: 'text/strong-950', fill: 'bg/weak-50', edge: 'none' },
  focus: { text: 'text/strong-950', fill: 'bg/white-0', edge: 'stroke/strong-950' },
  error: { text: 'text/strong-950', fill: 'bg/white-0', edge: 'state/error/base' },
  'error-focus': { text: 'text/strong-950', fill: 'bg/white-0', edge: 'state/error/base' },
}
/* The rings probed: where the ring is the only sign of focus. Focus's dark edge shows it on its own, so only Error with focus, whose edge stays red. */
const RINGS: Record<string, string> = { 'error-focus': 'alpha/red/alpha-10' }
const LABEL: Record<string, string> = { default: 'Default', hover: 'Hover', focus: 'Focus', error: 'Error', 'error-focus': 'Error with focus' }

type Flag = { id: string; state: string; what: string; token: string; on: string; value: number; needs: number }

/**
 * Reads every pair from the running CSS and keeps those below AA: the digit on its box (1.4.3, 4.5:1); the box's edge
 * against the page, as it is what shows where each box is (1.4.11, 3:1); the focus edge against the page (1.4.11,
 * 3:1); and, in Error with focus, where the edge stays red, the focus ring's outer layer against the page, as it alone
 * shows which box has focus (1.4.11, 3:1). Hover's grey fill is the only sign of hover, and hover needs no contrast. Disabled is left out: WCAG asks no
 * contrast of a control that can't be used.
 */
function useFlags(probes: React.RefObject<HTMLDivElement | null>) {
  const { mode, neutral, theme } = useAppearance()
  const [result, setResult] = useState<{ checked: number; flags: Flag[] } | null>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const root = probes.current
      if (!root) return
      const page = coloursIn(getComputedStyle(root).backgroundColor)[0]
      const flags: Flag[] = []
      let checked = 0
      for (const el of root.querySelectorAll<HTMLElement>('.al-digit-input-box')) {
        const state = el.dataset.preview ?? 'default'
        const names = NAMES[state]
        const css = getComputedStyle(el)
        const fill = over(coloursIn(css.backgroundColor)[0] ?? [0, 0, 0, 0], page)
        const text = over(coloursIn(css.color)[0], fill)
        const textRatio = ratio(text, fill)
        checked++
        if (textRatio < 4.5) flags.push({ id: `${state}-text`, state, what: 'Digit', token: names.text, on: names.fill, value: textRatio, needs: 4.5 })
        // No shadow colours under forced colours (and in jsdom): nothing to measure.
        const shadows = coloursIn(css.boxShadow)
        if (names.edge !== 'none' && shadows.length) {
          const edge: Rgba = over(shadows[0], page)
          const edgeRatio = ratio(edge, page)
          checked++
          if (edgeRatio < 3) flags.push({ id: `${state}-edge`, state, what: state === 'focus' ? 'Focus edge' : 'Box edge', token: names.edge, on: 'bg/white-0 (the page)', value: edgeRatio, needs: 3 })
        }
        if (RINGS[state] && shadows.length) {
          const ringRatio = ratio(over(shadows.at(-1)!, page), page)
          checked++
          if (ringRatio < 3) flags.push({ id: `${state}-ring`, state, what: 'Focus ring', token: RINGS[state], on: 'bg/white-0 (the page)', value: ringRatio, needs: 3 })
        }
      }
      setResult({ checked, flags })
    })
    return () => cancelAnimationFrame(frame)
  }, [probes, mode, neutral, theme])
  return { result, mode, neutral, theme }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function ContrastFlags() {
  const probes = useRef<HTMLDivElement>(null)
  const { result, mode, neutral, theme } = useFlags(probes)
  return (
    <div className="dgp-contrast">
      <div ref={probes} className="dgp-probes dp-stage" aria-hidden="true">
        {(['default', 'hover', 'focus', 'error', 'error-focus'] as const).map((s) => <DigitBoxPicture key={s} state={s} char="2" />)}
      </div>
      <p className="dgp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Digit Input colour pairs below WCAG AA"
          columns={['Box', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="dgp-flag-name">
              <span className="dgp-flag-specimen" aria-hidden="true"><DigitBoxPicture state={f.state as DigitBoxState} char="2" /></span>
              <span>{LABEL[f.state]}</span>
            </span>,
            <span className="dgp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="dgp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

/** Figma's own example: a verification step, the code's purpose above it. */
function VerifySample({ id }: { id: string }) {
  return (
    <div className="dgp-verify">
      <p><b id={`${id}-title`}>Enter verification code</b><span id={`${id}-sent`}>We’ve sent a code to {SAMPLE.email}</span></p>
      <DigitInput aria-labelledby={`${id}-title`} aria-describedby={`${id}-sent`} />
    </div>
  )
}

export function DigitInputPage() {
  return (
    <article className="dp-page dgp-page">
      <DocsPageHeader title="Digit Input" lede="One box per digit, for a one-time code like a sign-in or verification code. It looks like AlignUI and behaves like UI SDK's OTP Input: one field underneath, so typing, pasting and autofill fill every box at once.">
        <CodeBlock code="import { DigitInput } from '@/components/ui/DigitInput'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick how many boxes, name it, and turn on Error or Disabled. The code under it follows what you pick; type or paste a code to try it.">
        <DigitPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then one box in each state, laid out as the Figma component set is.">
        <LiveStates />
        <div className="dp-example" id="state-table">
          <h3>Every state, box by box</h3>
          <p>Pictures of one box in each state, at Figma's 80 px, so hover and focus show without pointing or clicking. In a field, every box shares the row, and only the box typing goes to shows focus. The last one is a look Figma doesn't draw (see Added beyond Figma).</p>
          <BoxTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how many boxes, and what to use instead.">
        <dl className="dgp-pick">
          <div>
            <dt>Boxes</dt>
            <dd>As many as the code has digits: four by default, as every Figma example draws, and six for a six-digit code. Set <code>maxLength</code>.</dd>
          </div>
          <div>
            <dt>Width</dt>
            <dd>The boxes share the width of the row they're in, 10 px apart, as in Figma's examples. Give the field the width of the form it sits in, like Figma's 342 to 376 px verification cards.</dd>
          </div>
          <div>
            <dt>Name</dt>
            <dd>It has no label of its own. Point <code>aria-labelledby</code> at the heading above it, like “Enter verification code”, or give it an <code>aria-label</code>.</dd>
          </div>
          <div>
            <dt>Error</dt>
            <dd>Set <code>invalid</code> when the code is refused, say why in text under it, and point <code>aria-describedby</code> at that text. Every box turns red.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Enter a one-time code sent by text or email, to sign in or verify.', 'Enter a short PIN.']}
          avoid={['A long number, like a card or phone number: use a Text Input.', 'A password: use a Text Input of the Password type.', 'Anything someone has to read back, like an amount: use a Text Input.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <VerifySample id="dgp-do-verify" />, text: 'Say what the code is and where it was sent, above the boxes, and name the field from that heading.' },
            { tone: 'dont', specimen: <div className="dgp-verify"><DigitInput aria-label="Code" /></div>, text: 'Show boxes with nothing around them. People need to know which code to type and where to find it.' },
            { tone: 'do', specimen: <div className="dgp-verify"><DigitInput aria-label="Code, four digits" /></div>, text: 'Draw exactly as many boxes as the code has digits, so people can see when it is complete.' },
            { tone: 'dont', specimen: <div className="dgp-verify dgp-long"><DigitInput aria-label="Card number" maxLength={8} /></div>, text: 'Use it for long numbers. Past six boxes it gets hard to read and check: use a Text Input.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Digit Input keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>0–9</kbd>, 'A digit fills the box typing goes to, then moves to the next one. Anything else is ignored.'],
            [<kbd>Backspace</kbd>, 'Deletes the last digit.'],
            [<><kbd>←</kbd> <kbd>→</kbd></>, 'Moves between boxes; typing then replaces that box’s digit.'],
            [<><kbd>Home</kbd> <kbd>End</kbd></>, 'Goes to the first or the last box.'],
            [<><kbd>⌘V</kbd> or <kbd>Ctrl+V</kbd></>, 'Pastes a whole code, dashes and spaces left out.'],
            [<kbd>Tab</kbd>, 'Moves focus to the field, once, not to each box. A disabled field is skipped.'],
          ]}
        />
        <ul className="dgp-notes">
          <li>A screen reader hears one text field, with its name and the whole code typed so far; the boxes are hidden from it.</li>
          <li>It asks for a one-time code (<code>autocomplete="one-time-code"</code>), so phones can offer the code from a message and password managers can fill it, and phones show a number keyboard.</li>
          <li>In error, the field is marked invalid, and a screen reader reads the text <code>aria-describedby</code> points at after its name. The red edge is not the only sign: say why in words.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for a digit on its box (1.4.3), and 3:1 for the box's edge and its focus edge against the page, as they show where each box is and which has focus, and for the focus ring in Error with focus, where the edge stays red and the ring alone shows which box has focus (1.4.11). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="dgp-built">
          <p>
            <b>UI SDK's OTP Input</b> (<code>@ui-sdk/react/otp-input</code>). The Digit Input is UI SDK's OTP Input with AlignUI's look: each box is one of its slots, and every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>One field, many boxes.</b> One native input lies over all the boxes, so it is one tab stop, one value and one name to screen readers, forms and autofill.</li>
            <li><b>Typing, pasting, autofill.</b> Digits fill the boxes in turn; a pasted or autofilled code fills them all at once, its dashes and spaces left out; undo and redo work as in any field.</li>
            <li><b>Only digits.</b> Anything else typed or pasted is ignored, and phones show a number keyboard. <code>pattern</code> can allow letters too.</li>
            <li><b>Knows when it's complete.</b> <code>onValueCommit</code> runs once every box is filled, to check the code.</li>
            <li><b>Works in forms.</b> <code>name</code> submits the code, <code>required</code> blocks an empty or partial one, a reset empties it.</li>
            <li><b>Usable by agents.</b> In development it joins UI SDK's agent bridge with its name, so an agent can find it, fill it and clear it. As a one-time code, UI SDK hides the code itself from agents: once filled, it reads as “[redacted]”.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the boxes, their fill, edge, shadow and text, from the AlignUI tokens, and the hover of the box under the pointer, which, as the field lies over every box, is found from the pointer's position. Five things the Figma file doesn't draw or do are listed under <a href={hrefFor('digit-input', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Digit Input does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="dgp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="dgp-added-picture" role="img" aria-label="A box in error, with focus">
                <DigitBoxPicture state="error-focus" />
              </span>
            </div>
            <div>
              <h3>Error with focus</h3>
              <p>Figma draws Error and Focus apart, never together. When a field in error has focus, the box typing goes to keeps its red edge and gets the Button's error focus ring (components/buttons/error-focus), as a focus look Figma lacks takes the Button's matching ring.</p>
              <p className="dgp-added-how">Click the Error field under States to see it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="dgp-added-picture" role="img" aria-label="A box with focus and its caret">
                <DigitBoxPicture state="focus" />
              </span>
            </div>
            <div>
              <h3>A blinking caret</h3>
              <p>Figma draws the caret as a still “|”. Here it blinks, once a second, as a text caret does and as UI SDK's own examples draw it, so it reads as the place typing goes. With reduced motion it holds still.</p>
              <p className="dgp-added-how">Click an empty field to see it.</p>
            </div>
          </li>
          <li className="dgp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Here each box's edge is drawn as an inset shadow, and forced colours (Windows contrast themes) remove shadows and fills. So there each box gets an outline in the system's colours, and a thicker one on the box with focus, so the boxes and the focus stay visible. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="dgp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="dgp-added-text">
            <div>
              <h3>Boxes narrow to their digit</h3>
              <p>Figma pads each box 8 px at the sides. Here the boxes share the row, so the digit sits centred and that padding never shows, until the row is narrower than the boxes' digits plus their padding: on a 320 px phone with 150% text or more. There a box narrows to its digit, rather than the digit spilling past the box's edge or the row past the page. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="dgp-added-how">To see it, open this page on a phone with large text, or set the text size to 200% at 320 px.</p>
            </div>
          </li>
          <li className="dgp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only for a mouse, so on a phone a tapped box doesn't stay looking hovered.</p>
              <p className="dgp-added-how">To see it, point at a box with a mouse; on a phone, tap one: it shows focus only.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first two are AlignUI's; the rest are UI SDK's OTP Input's own.">
        <SpecTable
          caption="Digit Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>maxLength</code>, <code>number</code>, 'How many digits, one box each. Default 4 (UI SDK’s own default is 6).'],
            [<code>invalid</code>, <code>boolean</code>, <>The error look, Figma's Error: marks the field invalid (<code>aria-invalid</code>). Inside a Field, the Field's <code>invalid</code> does the same.</>],
            [<code>aria-label</code>, <code>string</code>, <>Its name, when there is no heading to point <code>aria-labelledby</code> at.</>],
            [<code>aria-labelledby</code>, <code>string</code>, 'The id of the heading that names it.'],
            [<code>aria-describedby</code>, <code>string</code>, 'The id of the text that says more, like why the code was refused.'],
            [<code>value</code>, <code>string</code>, 'The code, for a controlled field.'],
            [<code>defaultValue</code>, <code>string</code>, 'The code it starts with. A form reset returns here.'],
            [<code>onValueChange</code>, <code>(value, details) =&gt; void</code>, 'Runs when the code changes, with why: typing, a paste, undo, a reset or a controller.'],
            [<code>onValueCommit</code>, <code>(value, details) =&gt; void</code>, 'Runs when a change fills every box, with the whole code.'],
            [<code>pattern</code>, <code>"digits" | "letters" | "alphanumeric" | RegExp</code>, 'Which characters it takes. Default "digits".'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops typing, leaves the tab order and the submitted form.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Keeps the code as it is, but focusable and submitted.'],
            [<code>required</code>, <code>boolean</code>, 'Needs a full code before its form submits.'],
            [<code>name</code>, <code>string</code>, 'The name it submits the code under.'],
            [<code>form</code>, <code>string</code>, 'The id of a form it belongs to, when it isn’t inside it.'],
            [<code>autoComplete</code>, <code>string</code>, 'Default "one-time-code", so phones and password managers can fill it.'],
            [<code>inputMode</code>, <code>"numeric" | "text" | …</code>, 'The keyboard touch screens show.'],
            [<code>controller</code>, <code>OTPInputController</code>, <>Reads, fills, clears or focuses it from elsewhere. Create one with <code>createOTPInputController()</code>.</>],
          ]}
        />
      </DocsSection>
    </article>
  )
}
