import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSwitch, PlaygroundText, SpecTable, UsageLists } from '../docs-parts.tsx'
import { coloursIn, over, ratio, type Rgba } from '../button/contrast.ts'
import { jsxAttr } from '../playground-code.ts'
import { InlineInput, InlineInputPicture, type InlineState } from '../../../components/ui/InlineInput.tsx'
import { UserIcon } from './sample-icons.tsx'
import './inline-page.css'

/* Sample content, in one place. Figma: "Inline Input [1.1]" (429:5195), Base Components › Text Input; its example is an Account Setup card that edits details in place. */
const SAMPLE = {
  name: 'Full name',
  placeholder: 'Enter full name...',
  value: 'James Brown',
  details: [
    { label: 'Full name', value: 'James Brown', placeholder: 'Enter full name...' },
    { label: 'Occupation', value: 'Marketing Manager', placeholder: 'Enter occupation...' },
    { label: 'Email', value: '', placeholder: 'Enter email address...' },
  ],
}

const PICTURES: { value: InlineState; label: string; text?: string; added?: boolean }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus (editing)', text: SAMPLE.value },
  { value: 'filled', label: 'Filled', text: SAMPLE.value },
  { value: 'disabled', label: 'Disabled' },
  { value: 'error', label: 'Error', text: SAMPLE.value },
  { value: 'error-focus', label: 'Error while editing', text: SAMPLE.value, added: true },
  { value: 'focus-after-edit', label: 'Focus after Save or Cancel', text: SAMPLE.value, added: true },
]

/** What the Playground shows when it opens: Figma's defaults (Left Icon and Button on). */
const START = { name: SAMPLE.name, placeholder: SAMPLE.placeholder, icon: true, buttons: true, invalid: false, disabled: false }
type Props = typeof START

const Sized = ({ children }: { children: ReactNode }) => <div className="ilp-field">{children}</div>

function codeOf(p: Props) {
  const props = [
    `aria-label=${jsxAttr(p.name.trim() || SAMPLE.name)}`,
    `placeholder=${jsxAttr(p.placeholder)}`,
    p.icon && 'icon={<UserIcon />}',
    !p.buttons && 'buttons={false}',
    p.invalid && 'invalid',
    p.invalid && 'aria-describedby="name-error"',
    p.disabled && 'disabled',
    'onValueCommit={saveName}',
  ].filter(Boolean)
  const notes = [p.icon && "// UserIcon stands for your own icon component (AlignUI's icons are Remix Icon).", '// saveName(text) runs when an edit ends with its text kept: Save, Enter, or leaving the field.'].filter(Boolean)
  const error = p.invalid ? `\n<p id="name-error">Enter your full name.</p>` : ''
  return `import { InlineInput } from '@/components/ui/InlineInput'\n\n${notes.join('\n')}\n<InlineInput ${props.join(' ')} />${error}`
}

function InlinePlayground() {
  const [p, setP] = useState<Props>(START)
  const [saved, setSaved] = useState<string | null>(null)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Inline Input playground"
      live={
        <Sized>
          <InlineInput
            aria-label={p.name.trim() || SAMPLE.name}
            placeholder={p.placeholder}
            icon={p.icon ? <UserIcon /> : undefined}
            buttons={p.buttons}
            invalid={p.invalid}
            aria-describedby={p.invalid ? 'ilp-playground-error' : undefined}
            disabled={p.disabled}
            onValueCommit={(text) => setSaved(text)}
          />
          {p.invalid && <p className="ilp-error-text" id="ilp-playground-error">Enter your full name.</p>}
          <p className="ilp-saved" role="status">{saved === null ? 'Nothing saved yet.' : saved ? `Saved “${saved}”.` : 'Saved empty text.'}</p>
        </Sized>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundText label="Name (aria-label)" value={p.name} placeholder={SAMPLE.name} onChange={set('name')} />
          <PlaygroundText label="Placeholder" value={p.placeholder} placeholder={SAMPLE.placeholder} onChange={set('placeholder')} />
          <PlaygroundSwitch label="Left icon" checked={p.icon} onChange={set('icon')} />
          <PlaygroundSwitch label="Buttons" checked={p.buttons} onChange={set('buttons')} />
          <PlaygroundSwitch label="Error (invalid)" checked={p.invalid} onChange={set('invalid')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

function LiveStates() {
  const rows: { name: string; how: string; field: ReactNode }[] = [
    { name: 'Default', how: 'Empty, as it first renders: no box, only the icon, the placeholder and the pencil.', field: <InlineInput aria-label="Full name, default" placeholder={SAMPLE.placeholder} icon={<UserIcon />} /> },
    { name: 'Hover', how: 'Point at it with a mouse: a grey fill shows it can be edited.', field: <InlineInput aria-label="Full name, hover" placeholder={SAMPLE.placeholder} icon={<UserIcon />} /> },
    { name: 'Focus (editing)', how: 'Click it, the pencil, or Tab to it: the box, the ring, Cancel and Save show. Enter saves, Esc cancels.', field: <InlineInput aria-label="Full name, focus" placeholder={SAMPLE.placeholder} icon={<UserIcon />} defaultValue={SAMPLE.value} /> },
    { name: 'Filled', how: 'Holds text and isn’t being edited.', field: <InlineInput aria-label="Full name, filled" placeholder={SAMPLE.placeholder} icon={<UserIcon />} defaultValue={SAMPLE.value} /> },
    { name: 'Disabled', how: 'Set disabled. Tab skips it.', field: <InlineInput aria-label="Full name, disabled" placeholder={SAMPLE.placeholder} icon={<UserIcon />} disabled /> },
    { name: 'Error', how: 'Set invalid, and point aria-describedby at the reason.', field: <InlineInput aria-label="Full name, error" placeholder={SAMPLE.placeholder} icon={<UserIcon />} defaultValue={SAMPLE.value} invalid aria-describedby="ilp-states-error" /> },
  ]
  return (
    <ul className="ilp-states">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="dp-stage" data-size="small">
            <Sized>
              {r.field}
              {r.name === 'Error' && <p className="ilp-error-text" id="ilp-states-error">Enter your full name.</p>}
            </Sized>
          </div>
          <b>{r.name}</b>
          <span>{r.how}</span>
        </li>
      ))}
    </ul>
  )
}

/** Each state as a picture, at Figma's 300 px, stacked as the Figma component set is. */
function PictureTable() {
  return (
    <ul className="ilp-pictures" aria-label="Inline Input, every state">
      {PICTURES.map((s) => (
        <li key={s.value}>
          <span>{s.label}{s.added && <em> · added beyond Figma</em>}</span>
          <span role="img" aria-label={`${s.label}${s.text ? `, showing ${s.text}` : ', empty'}`} className="ilp-picture">
            <InlineInputPicture state={s.value} text={s.text} placeholder={SAMPLE.placeholder} icon={<UserIcon />} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/* Figma variable names behind each pair, as the CSS sets them. A ring is probed where it is the only sign of focus. */
type Probe = { state: InlineState; text?: string; edge?: string; ring?: string }
const PROBES: Probe[] = [
  { state: 'default' },
  { state: 'hover' },
  { state: 'filled', text: SAMPLE.value },
  { state: 'focus', text: SAMPLE.value, edge: 'stroke/strong-950' },
  { state: 'error', text: SAMPLE.value, edge: 'state/error/base' },
  { state: 'error-focus', text: SAMPLE.value, edge: 'state/error/base', ring: 'alpha/red/alpha-10' },
  { state: 'focus-after-edit', text: SAMPLE.value, ring: 'alpha/slate/alpha-16' },
]
const NAME: Record<string, { label: string; text: string; fill: string }> = {
  default: { label: 'Default', text: 'text/soft-400 (placeholder)', fill: 'bg/white-0 (the page)' },
  hover: { label: 'Hover', text: 'text/sub-600 (placeholder)', fill: 'bg/weak-50' },
  filled: { label: 'Filled', text: 'text/strong-950', fill: 'bg/white-0 (the page)' },
  focus: { label: 'Focus', text: 'text/strong-950', fill: 'bg/white-0' },
  error: { label: 'Error', text: 'text/strong-950', fill: 'bg/white-0' },
  'error-focus': { label: 'Error while editing', text: 'text/strong-950', fill: 'bg/white-0' },
  'focus-after-edit': { label: 'Focus after Save or Cancel', text: 'text/strong-950', fill: 'bg/white-0 (the page)' },
}

type Flag = { states: InlineState[]; what: string; token: string; on: string; value: number; needs: number }

/**
 * Reads every pair from the running CSS and keeps those below AA: the text or placeholder on the field (1.4.3, 4.5:1);
 * the pencil, Cancel and Save icons on the field, as they are all a button shows (1.4.11, 3:1); the editing and error
 * edges against the page (1.4.11, 3:1); and the focus ring's outer layer against the page where the ring is the only
 * sign of focus: editing in error, and focus after Save or Cancel (1.4.11, 3:1). The left icon is decoration (hidden
 * from screen readers) and needs none; disabled is left out, as WCAG asks no contrast of a control that can't be used.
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
      // The same pair read in several states is listed once, with every state it is in.
      const add = (state: InlineState, f: Omit<Flag, 'states'>) => {
        const same = flags.find((m) => m.what === f.what && m.token === f.token && m.on === f.on && m.value === f.value)
        if (same) same.states.push(state)
        else flags.push({ ...f, states: [state] })
      }
      for (const el of root.querySelectorAll<HTMLElement>('.al-inline-input')) {
        const state = el.dataset.preview as InlineState
        const probe = PROBES.find((p) => p.state === state)!
        const name = NAME[state]
        const css = getComputedStyle(el)
        const fill = over(coloursIn(css.backgroundColor)[0] ?? [0, 0, 0, 0], page)
        const text = over(coloursIn(getComputedStyle(el.querySelector('.al-inline-input-field')!).color)[0], fill)
        const textRatio = ratio(text, fill)
        checked++
        if (textRatio < 4.5) add(state, { what: probe.text ? 'Text' : 'Placeholder', token: name.text, on: name.fill, value: textRatio, needs: 4.5 })
        for (const icon of el.querySelectorAll<HTMLElement>('.al-compact-button-icon')) {
          const button = icon.closest<HTMLElement>('.al-compact-button')!
          const which = button.classList.contains('al-inline-input-cancel') ? 'Cancel' : button.classList.contains('al-inline-input-save') ? 'Save' : 'Pencil'
          const colour: Rgba = over(coloursIn(getComputedStyle(icon).color)[0], fill)
          const iconRatio = ratio(colour, fill)
          checked++
          if (iconRatio < 3) add(state, { what: `${which} icon`, token: state.startsWith('error') && which === 'Cancel' ? 'icon/sub-600' : 'icon/soft-400', on: name.fill, value: iconRatio, needs: 3 })
        }
        // No shadow colours under forced colours (and in jsdom): nothing to measure.
        const shadows = coloursIn(css.boxShadow)
        if (probe.edge && shadows.length) {
          const edgeRatio = ratio(over(shadows[0], page), page)
          checked++
          if (edgeRatio < 3) add(state, { what: 'Edge', token: probe.edge, on: 'bg/white-0 (the page)', value: edgeRatio, needs: 3 })
        }
        if (probe.ring && shadows.length) {
          const ringRatio = ratio(over(shadows.at(-1)!, page), page)
          checked++
          if (ringRatio < 3) add(state, { what: 'Focus ring', token: probe.ring, on: 'bg/white-0 (the page)', value: ringRatio, needs: 3 })
        }
      }
      setResult({ checked, flags })
    })
    return () => cancelAnimationFrame(frame)
  }, [probes, mode, neutral, theme])
  return { result, mode, neutral, theme }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const statesOf = (f: Flag) => f.states.map((st) => NAME[st].label).join(', ')

function ContrastFlags() {
  const probes = useRef<HTMLDivElement>(null)
  const { result, mode, neutral, theme } = useFlags(probes)
  return (
    <div className="ilp-contrast">
      <div ref={probes} className="ilp-probes dp-stage" aria-hidden="true">
        {PROBES.map((p) => <InlineInputPicture key={p.state} state={p.state} text={p.text} placeholder={SAMPLE.placeholder} icon={<UserIcon />} />)}
      </div>
      <p className="ilp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Inline Input colour pairs below WCAG AA"
          columns={['State', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span>{statesOf(f)}</span>,
            <span className="ilp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="ilp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

/** Figma's own example: details edited in place, each named by the label beside it. */
function DetailsSample({ id, labelled = true }: { id: string; labelled?: boolean }) {
  return (
    <dl className="ilp-details">
      {SAMPLE.details.map((d, i) => (
        <div key={d.label}>
          {labelled && <dt id={`${id}-${i}`}>{d.label}</dt>}
          <dd>
            {labelled ? (
              <InlineInput aria-labelledby={`${id}-${i}`} defaultValue={d.value} placeholder={d.placeholder} buttons={false} />
            ) : (
              <InlineInput aria-label={d.label} defaultValue={d.value} placeholder={d.placeholder} buttons={false} />
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function InlineInputPage() {
  return (
    <article className="dp-page ilp-page">
      <DocsPageHeader title="Inline Input" lede="A field with no box, edited in place: it looks like text until you click it, then shows its box with Cancel and Save. It looks like AlignUI and behaves like UI SDK's Input, with AlignUI's edit-in-place buttons.">
        <CodeBlock code="import { InlineInput } from '@/components/ui/InlineInput'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Name it, change its placeholder, turn its icon and buttons on or off, and try Error and Disabled. The code under it follows what you pick; click it, type, then Save or Cancel.">
        <InlinePlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then each state as a picture, laid out as the Figma component set is.">
        <LiveStates />
        <div className="dp-example" id="state-table">
          <h3>Every state, as Figma draws it</h3>
          <p>Pictures of each state at Figma's 300 px, so hover and editing show without pointing or clicking. The last one is a look Figma doesn't draw (see Added beyond Figma).</p>
          <PictureTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how editing works, and what to use instead.">
        <dl className="ilp-pick">
          <div>
            <dt>Editing</dt>
            <dd>Click it, its pencil, or Tab to it to edit. Save (✓) or Enter keeps the new text; Cancel (×) or Esc puts back the text from before. Both end the edit and leave focus on the field. Leaving it any other way, by Tab or a click elsewhere, keeps what was typed.</dd>
          </div>
          <div>
            <dt>Saving</dt>
            <dd><code>onValueCommit</code> runs when an edit ends with its text kept, and when an agent changes the text while nobody is editing, so save there. Cancel never runs it.</dd>
          </div>
          <div>
            <dt>Buttons</dt>
            <dd>On by default, as Figma: the pencil says it can be edited, and Cancel and Save show while editing. Turn them off (<code>buttons=&#123;false&#125;</code>) in a list of details where the pencils would repeat on every row, as Figma's Account Setup example does; Enter and Esc still save and cancel.</dd>
          </div>
          <div>
            <dt>Name</dt>
            <dd>It has no label of its own. Point <code>aria-labelledby</code> at the label beside it, or give it an <code>aria-label</code>. The placeholder is not a name.</dd>
          </div>
        </dl>
        <figure className="ilp-figma-note">
          <blockquote>
            <p>“This unique property is the “Button” feature, which allows you to showcase a button on the right side of the Inline Input. You can easily toggle its visibility based on your design requirements.”</p>
          </blockquote>
          <figcaption>AlignUI's Figma guideline for the Inline Input. Here that is the <code>buttons</code> prop.</figcaption>
        </figure>
        <UsageLists
          use={['Edit one detail where it is shown, like a name on a profile or settings page.', 'Rename something in place, like a file or a project.']}
          avoid={['A form filled in and sent with one button: use a Text Input, whose box shows it is a field.', 'Long text over several lines: use a Text Area.', 'Picking from a list: use a Select.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <DetailsSample id="ilp-do-details" />, text: 'Put a label beside each one and name the field from it, as Figma’s Account Setup example does.' },
            { tone: 'dont', specimen: <DetailsSample id="ilp-dont-details" labelled={false} />, text: 'Leave it without a label. With no box, people can’t tell what the text is, or that they can change it.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Inline Input keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to the field and starts editing (not when read-only); then to Cancel and Save. Leaving keeps the text. A disabled field is skipped.'],
            [<kbd>Enter</kbd>, 'While editing: keeps the new text and ends the edit, focus staying on the field. It doesn’t send the form it is in.'],
            [<kbd>Esc</kbd>, 'While editing: puts back the text from before and ends the edit, focus staying on the field.'],
            [<>Typing</>, 'Edits the text; after Save or Cancel, typing starts a new edit.'],
          ]}
        />
        <ul className="ilp-notes">
          <li>A screen reader hears a text field with its name and its text. While editing, Cancel and Save follow it as buttons with those names.</li>
          <li>The pencil is for a pointer only: it is out of the tab order and hidden from screen readers, as clicking or tabbing to the field does the same (team, 2026-12-07). The left icon is decoration and hidden too.</li>
          <li>In error, the field is marked invalid, and a screen reader reads the text <code>aria-describedby</code> points at after its name. The red edge is not the only sign: say why in words.</li>
          <li>Cancel and Save are 24 px, the target size WCAG 2.2 asks for (2.5.8).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for the text and the placeholder (1.4.3), and 3:1 for the pencil, Cancel and Save icons, for the editing and error edges against the page, and for the focus ring where it is the only sign of focus: editing in error, and after Save or Cancel (1.4.11). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="ilp-built">
          <p>
            <b>UI SDK's Input in an InputGroup</b> (<code>@ui-sdk/react/input</code>), with two AlignUI <a href={hrefFor('compact-button')} onClick={onLinkClick}>Compact Buttons</a> for Cancel and Save, as Figma nests them. These behaviours are UI SDK's, unchanged:
          </p>
          <ul>
            <li><b>A real text field.</b> A native <code>&lt;input&gt;</code>: typing, selecting, undo, autofill and a screen reader's text field all work as anywhere.</li>
            <li><b>The whole row focuses it.</b> Pressing its icon or the space around the text focuses the field, as in any InputGroup.</li>
            <li><b>Disabled.</b> Stops editing and leaves the tab order and the submitted form.</li>
            <li><b>Works in forms.</b> <code>name</code> submits its text; a reset returns it to <code>defaultValue</code> and ends any edit, unless the reset is cancelled; a controlled field with no <code>defaultValue</code> keeps its text.</li>
            <li><b>Readable by agents.</b> In development the field joins UI SDK's agent bridge with its name, so an agent can find it, read its text, and set or clear it. A change an agent makes while nobody is editing is saved at once: <code>onValueCommit</code> runs, as Save would. While a person is editing, Cancel and Save join the bridge too, and the edit stays theirs to save or cancel.</li>
          </ul>
          <p>
            <b>AlignUI adds</b> the look, from the AlignUI tokens, and the edit in place the Figma file draws: the pencil while not editing, Cancel and Save while editing, Enter and Esc for them, and <code>onValueCommit</code> (team, 2026-12-07). Seven things the Figma file doesn't draw or do are listed under <a href={hrefFor('inline-input', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Inline Input does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="ilp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="ilp-picture" role="img" aria-label="Filled, with focus after Save">
                <InlineInputPicture state="focus-after-edit" text={SAMPLE.value} placeholder={SAMPLE.placeholder} icon={<UserIcon />} />
              </span>
            </div>
            <div>
              <h3>Focus after Save or Cancel</h3>
              <p>Saving or cancelling ends the edit, but focus stays on the field, so a keyboard user isn't dropped at the top of the page. Figma has no look for a field with focus that isn't being edited, so it keeps its Default or Filled look and gets the Button's neutral focus ring (the error ring when in error). Typing starts a new edit.</p>
              <p className="ilp-added-how">Tab to a field under States, then press Enter or Esc.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="ilp-picture" role="img" aria-label="Error while editing, showing James Brown">
                <InlineInputPicture state="error-focus" text={SAMPLE.value} placeholder={SAMPLE.placeholder} icon={<UserIcon />} />
              </span>
            </div>
            <div>
              <h3>Error while editing</h3>
              <p>Figma's Error draws the x-small lift, the same as an invalid field that isn't being edited, so with its buttons off nothing would show which field has focus. While editing in error, the red edge keeps and the Button's error focus ring (components/buttons/error-focus) joins it, as a focus look Figma lacks takes the Button's matching ring.</p>
              <p className="ilp-added-how">Click the Error field under States.</p>
            </div>
          </li>
          <li className="ilp-added-text">
            <div>
              <h3>Error while not editing</h3>
              <p>Figma draws Error only while editing, with Cancel and Save. Here an invalid field shows the red edge whether or not it is being edited, with the pencil when it isn't, so the error stays visible until it is fixed.</p>
              <p className="ilp-added-how">The Error field under States shows it until you click it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <Sized>
                <InlineInput aria-label="Full name, read-only" defaultValue={SAMPLE.value} icon={<UserIcon />} readOnly />
              </Sized>
            </div>
            <div>
              <h3>Read-only</h3>
              <p>Figma has no read-only look. A read-only field shows its text as Filled does, with no pencil and no hover, and clicking or tabbing to it never starts an edit; focus shows the Button's neutral ring, as after Save or Cancel. It is still focusable and submitted with its form.</p>
              <p className="ilp-added-how">Click or Tab to the field beside this.</p>
            </div>
          </li>
          <li className="ilp-added-text">
            <div>
              <h3>An agent's change is saved</h3>
              <p>An agent or a controller has no Save to press, so a change it makes while nobody is editing is saved at once: <code>onValueCommit</code> runs, as Save would. Otherwise the field would show text the app never saved. While a person is editing, the change stays part of their edit.</p>
              <p className="ilp-added-how">In development, set the Playground's text through UI SDK's agent bridge: “Saved” follows under it.</p>
            </div>
          </li>
          <li className="ilp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Here the edge is drawn as an inset shadow, and forced colours (Windows contrast themes) remove shadows and fills. So there the field gets an outline in the system's colours while editing or in error, and a thicker one with focus. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="ilp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="ilp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only for a mouse, so on a phone a tapped field doesn't stay looking hovered.</p>
              <p className="ilp-added-how">To see it, point at a field with a mouse; on a phone, tap one: it starts editing.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first seven are AlignUI's; the rest are UI SDK's Input's own.">
        <SpecTable
          caption="Inline Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>value</code>, <code>string</code>, 'The text, for a controlled field. Cancel calls onValueChange with the text from before.'],
            [<code>defaultValue</code>, <code>string</code>, 'The text it starts with, when uncontrolled; and the text a form reset puts back, controlled or not.'],
            [<code>onValueChange</code>, <code>(value) =&gt; void</code>, 'Runs on every change: typing, Cancel putting the old text back, a form reset, and an agent or controller setting it.'],
            [<code>onValueCommit</code>, <code>(value) =&gt; void</code>, 'Runs when an edit ends with changed text kept: Save, Enter, or leaving the field; and when an agent or controller changes the text while nobody is editing. Never on Cancel or a form reset.'],
            [<code>icon</code>, <code>ReactNode</code>, 'The icon before the text, 20 px. Figma: Left Icon and Pick Left. None when unset.'],
            [<code>buttons</code>, <code>boolean</code>, 'The pencil, and Cancel and Save while editing. Figma: Button. Default true.'],
            [<code>invalid</code>, <code>boolean</code>, <>The error look, Figma's Error: marks the field invalid (<code>aria-invalid</code>).</>],
            [<code>aria-label</code>, <code>string</code>, <>Its name, when there is no label to point <code>aria-labelledby</code> at.</>],
            [<code>aria-labelledby</code>, <code>string</code>, 'The id of the label that names it.'],
            [<code>aria-describedby</code>, <code>string</code>, 'The id of the text that says more, like what is wrong.'],
            [<code>placeholder</code>, <code>string</code>, 'Shown while it is empty. Figma: Edit Text. Not a name.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops editing and leaves the tab order and the submitted form.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Shows the text without the pencil or hover, and never starts an edit; still focusable and submitted.'],
            [<code>name</code>, <code>string</code>, 'The name it submits its text under.'],
            [<code>type</code>, <code>string</code>, 'The native input type, like "email". Default "text".'],
            [<code>controller</code>, <code>InputController</code>, <>Reads, sets, clears or focuses it from elsewhere. Create one with <code>createInputController()</code>. A change it makes while nobody is editing is saved (onValueCommit runs).</>],
          ]}
        />
      </DocsSection>
    </article>
  )
}
