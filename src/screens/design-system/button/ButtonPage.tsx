import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useEffect, useRef, useState } from 'react'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists, type Option } from '../docs-parts.tsx'
import { jsxAttr, jsxText } from '../playground-code.ts'
import { Button, ButtonPicture, type ButtonKind, type ButtonSize, type ButtonVariant } from '../../../components/ui/Button.tsx'
import { coloursIn, over, ratio } from './contrast.ts'
import { ArrowLeftIcon, ArrowRightIcon, CopyIcon } from './sample-icons.tsx'
import './button-page.css'

/* Sample content, in one place. Figma: "Buttons [1.1]" (129:1422), Base Components › Button. */
const KINDS: { value: ButtonKind; label: string; note: string }[] = [
  { value: 'primary', label: 'Primary', note: 'Most actions.' },
  { value: 'neutral', label: 'Neutral', note: 'Where the brand colour would compete, like a toolbar or a dense table.' },
  { value: 'error', label: 'Error', note: "An action that deletes or can't be undone." },
]
const VARIANTS: { value: ButtonVariant; label: string; note: string }[] = [
  { value: 'filled', label: 'Filled', note: 'The one main action of a view, like Save or Send. One per view, so it stays the obvious next step.' },
  { value: 'stroke', label: 'Stroke', note: 'An action beside the main one, like Cancel or Export. It keeps its edge on any background.' },
  { value: 'lighter', label: 'Lighter', note: 'An action that needs a little weight without competing with Filled, like Add member in a list.' },
  { value: 'ghost', label: 'Ghost', note: 'A quiet action in a toolbar, a table row or a card, where many actions sit together.' },
]
const SIZES: { value: ButtonSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 40 },
  { value: 'small', label: 'Small', px: 36 },
  { value: 'x-small', label: 'X-Small', px: 32 },
  { value: '2x-small', label: '2X-Small', px: 28 },
]
const STATES = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
  { value: 'disabled', label: 'Disabled' },
] as const
type State = (typeof STATES)[number]['value']

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

type Icons = 'none' | 'leading' | 'trailing' | 'both'
const ICONS: Option<Icons>[] = [
  { value: 'none', label: 'None' },
  { value: 'leading', label: 'Before' },
  { value: 'trailing', label: 'After' },
  { value: 'both', label: 'Both' },
]

/** What the Playground shows when it opens. */
const START = { kind: 'primary' as ButtonKind, variant: 'filled' as ButtonVariant, size: 'medium' as ButtonSize, icons: 'none' as Icons, iconOnly: false, label: 'Save', disabled: false, pending: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || 'Button'
  const props = [
    p.kind !== 'primary' && `kind="${p.kind}"`,
    p.variant !== 'filled' && `variant="${p.variant}"`,
    p.size !== 'medium' && `size="${p.size}"`,
    !p.iconOnly && (p.icons === 'leading' || p.icons === 'both') && 'leadingIcon={<ArrowLeftIcon />}',
    !p.iconOnly && (p.icons === 'trailing' || p.icons === 'both') && 'trailingIcon={<ArrowRightIcon />}',
    p.iconOnly && `icon={<CopyIcon />} aria-label=${jsxAttr(label)}`,
    p.disabled && 'disabled',
    p.pending && 'onClick={save}',
  ].filter(Boolean)
  const open = `<Button${props.length ? ` ${props.join(' ')}` : ''}`
  const tag = p.iconOnly ? `${open} />` : `${open}>${jsxText(label)}</Button>`
  const note = p.pending ? '// save() returns a Promise: the button stays pending until it settles.\n' : ''
  return `import { Button } from '@/components/ui/Button'\n\n${note}${tag}`
}

/** One live Button and a control for each of its props; the code under it follows them. */
function ButtonPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const label = p.label.trim() || 'Button'
  const look = { kind: p.kind, variant: p.variant, size: p.size, disabled: p.disabled, onClick: p.pending ? () => wait(2000) : undefined }
  const live = p.iconOnly ? (
    <Button {...look} icon={<CopyIcon />} aria-label={label} />
  ) : (
    <Button {...look} leadingIcon={p.icons === 'leading' || p.icons === 'both' ? <ArrowLeftIcon /> : undefined} trailingIcon={p.icons === 'trailing' || p.icons === 'both' ? <ArrowRightIcon /> : undefined}>
      {label}
    </Button>
  )
  return (
    <Playground
      label="Button playground"
      live={live}
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Kind" value={p.kind} options={KINDS} onChange={set('kind')} />
          <PlaygroundSelect label="Style" value={p.variant} options={VARIANTS} onChange={set('variant')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Icons" value={p.icons} options={ICONS} onChange={set('icons')} disabled={p.iconOnly} />
          <PlaygroundText label={p.iconOnly ? 'Label (aria-label)' : 'Label'} value={p.label} placeholder="Button" onChange={set('label')} />
          <PlaygroundSwitch label="Icon only" checked={p.iconOnly} onChange={set('iconOnly')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
          <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />
        </>
      }
    />
  )
}

/** A picture of one state, so hover and focus show without pointing or tabbing. */
function Specimen({ kind, variant, size, state, iconOnly }: { kind: ButtonKind; variant: ButtonVariant; size: ButtonSize; state: State; iconOnly?: boolean }) {
  const look = { kind, variant, size, state }
  return iconOnly ? <ButtonPicture {...look} icon={<CopyIcon />} /> : <ButtonPicture {...look} leadingIcon={<ArrowLeftIcon />} trailingIcon={<ArrowRightIcon />}>Button</ButtonPicture>
}

/** Every kind, variant, size and state, as the Figma component set lays them out: a table per kind, states down, variants across. */
function StateTable() {
  const [size, setSize] = useState<ButtonSize>('medium')
  return (
    <div className="bp-matrix">
      <div className="bp-matrix-head">
        <p id="bp-size-label">Size</p>
        <SegmentedControl className="bp-size" aria-labelledby="bp-size-label" value={size} onValueChange={(v) => setSize(v as ButtonSize)}>
          <SegmentedControlIndicator />
          {SIZES.map((s) => (
            <SegmentedControlItem key={s.value} value={s.value}>{s.label} ({s.px})</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      {KINDS.map((k) => (
        <div className="bp-matrix-kind" key={k.value}>
          <h4>{k.label}</h4>
          <table className="bp-table" data-size={size}>
            <caption className="ds-visually-hidden">{k.label} buttons, {SIZES.find((s) => s.value === size)!.label}, every variant in every state</caption>
            <thead>
              <tr>
                <td />
                {VARIANTS.map((v) => <th key={v.value} scope="col">{v.label}</th>)}
              </tr>
            </thead>
            <tbody>
              {STATES.map((st) => (
                <tr key={st.value}>
                  <th scope="row">{st.label}</th>
                  {VARIANTS.map((v) => (
                    <td key={v.value} data-label={v.label}>
                      <span className="bp-pair" role="img" aria-label={`${k.label} ${v.label}, ${st.label.toLowerCase()}: with icons, and icon only`}>
                        <Specimen kind={k.value} variant={v.value} size={size} state={st.value} />
                        <Specimen kind={k.value} variant={v.value} size={size} state={st.value} iconOnly />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  )
}

/* Figma variable names behind each pair, as the CSS sets them. */
const NAMES: Record<ButtonKind, Record<'solid' | 'solidHover' | 'on' | 'tone' | 'strong' | 'soft', string>> = {
  primary: { solid: 'primary-base', solidHover: 'primary-dark', on: 'static/static-white', tone: 'primary-base', strong: 'primary-base', soft: 'alpha/primary-alpha-10' },
  neutral: { solid: 'bg/surface-800', solidHover: 'bg/strong-950', on: 'text/white-0', tone: 'text/sub-600', strong: 'text/strong-950', soft: 'bg/weak-50' },
  error: { solid: 'state/error/base', solidHover: 'red/700', on: 'static/static-white', tone: 'state/error/base', strong: 'state/error/base', soft: 'alpha/red/alpha-10' },
}
function namesOf(kind: ButtonKind, variant: ButtonVariant, state: State) {
  const n = NAMES[kind]
  const page = 'bg/white-0'
  if (variant === 'filled') return { text: n.on, fill: state === 'hover' ? n.solidHover : n.solid }
  if (state === 'focus') return { text: n.strong, fill: 'bg/white-0' }
  if (state === 'hover') return { text: n.strong, fill: variant === 'lighter' ? 'bg/white-0' : n.soft }
  return { text: n.tone, fill: variant === 'stroke' ? 'bg/white-0' : variant === 'lighter' ? n.soft : page }
}

type Flag = { id: string; kind: ButtonKind; variant: ButtonVariant; states: State[]; what: 'Text' | 'Focus ring'; token: string; on: string; value: number; needs: number }

/** Reads every pair from the running CSS and keeps those below AA. Disabled is left out: WCAG asks no contrast of a control that can't be used. */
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
      // One row per pair: a pair shared by several states (Error Filled default and focus) lists them together.
      const add = (flag: Flag) => {
        const same = flags.find((f) => f.id === flag.id)
        if (same) same.states.push(...flag.states)
        else flags.push(flag)
      }
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe]')) {
        const kind = el.dataset.kind as ButtonKind
        const variant = el.dataset.variant as ButtonVariant
        const state = (el.dataset.preview ?? 'default') as State
        const css = getComputedStyle(el)
        const fill = over(coloursIn(css.backgroundColor)[0] ?? [0, 0, 0, 0], page)
        const text = over(coloursIn(css.color)[0], fill)
        const names = namesOf(kind, variant, state)
        const textRatio = ratio(text, fill)
        checked++
        if (textRatio < 4.5) add({ id: `${kind}-${variant}-${names.text}-${names.fill}`, kind, variant, states: [state], what: 'Text', token: names.text, on: names.fill, value: textRatio, needs: 4.5 })
        if (state === 'focus' && variant === 'filled') {
          // The ring's outer layer, against the page around it (WCAG 1.4.11 non-text contrast, 3:1).
          const halo = coloursIn(css.boxShadow).at(-1)
          if (halo) {
            const ring = ratio(over(halo, page), page)
            checked++
            if (ring < 3) add({ id: `${kind}-ring`, kind, variant, states: [state], what: 'Focus ring', token: kind === 'neutral' ? 'alpha/slate/alpha-16' : kind === 'error' ? 'alpha/red/alpha-10' : 'alpha/primary-alpha-10', on: 'bg/white-0', value: ring, needs: 3 })
          }
        }
      }
      setResult({ checked, flags: [...flags.filter((f) => f.what === 'Text'), ...flags.filter((f) => f.what !== 'Text')] })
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
    <div className="bp-contrast">
      <div ref={probes} className="bp-probes dp-stage" aria-hidden="true">
        {KINDS.map((k) =>
          VARIANTS.map((v) =>
            (['default', 'hover', 'focus'] as const).map((st) => (
              <span key={`${k.value}-${v.value}-${st}`} data-probe className="al-button" data-size="medium" data-kind={k.value} data-variant={v.value} data-preview={st === 'default' ? undefined : st}>Aa</span>
            )),
          ),
        )}
      </div>
      <p className="bp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Button colour pairs below WCAG AA"
          columns={['Button', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="bp-flag-name">
              <span className="bp-flag-specimen" aria-hidden="true">
                <ButtonPicture kind={f.kind} variant={f.variant} size="2x-small" state={f.states[0]}>Button</ButtonPicture>
              </span>
              <span>{cap(f.kind)} {cap(f.variant)}, {f.states.join(' and ')}</span>
            </span>,
            <span className="bp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="bp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

export function ButtonPage() {
  return (
    <article className="dp-page bp-page">
      <DocsPageHeader title="Button" lede="Runs an action, in one of three kinds and four styles, at four sizes, with or without icons. It looks like AlignUI and behaves like UI SDK's Button.">
        <CodeBlock code="import { Button } from '@/components/ui/Button'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a kind, style and size, add icons, change the label, and turn on Disabled or Pending. The code under it follows what you pick; press the button to try it.">
        <ButtonPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every kind, style and size in every state, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <Button>Save</Button> },
            { name: 'Hover', how: 'Point at it.', specimen: <Button>Save</Button> },
            { name: 'Focus', how: 'Tab to it.', specimen: <Button>Save</Button> },
            { name: 'Disabled', how: 'Set disabled. Tab skips it.', specimen: <Button disabled>Save</Button> },
            { name: 'Pending', how: 'Press it: a spinner shows before its label for 2 seconds, and more presses are ignored.', specimen: <Button onClick={() => wait(2000)} pendingAnnouncement="Saving">Save</Button> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every variant in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or tabbing. Pick a size to see it in all of them.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which kind and style to pick, and what to use instead.">
        <dl className="bp-pick">
          {KINDS.map((k) => (
            <div key={k.value}>
              <dt>{k.label}</dt>
              <dd>{k.note}</dd>
            </div>
          ))}
          {VARIANTS.map((v) => (
            <div key={v.value}>
              <dt>{v.label}</dt>
              <dd>{v.note}</dd>
            </div>
          ))}
          <div>
            <dt>Sizes</dt>
            <dd>Medium (40) for forms and pages, Small (36) and X-Small (32) in denser layouts, 2X-Small (28) inside tables and toolbars.</dd>
          </div>
          <div>
            <dt>Icons</dt>
            <dd>An icon before the label, after it, or both. It repeats what the label says; it never replaces it. Icon only just where the icon is plain to everyone, like Copy: its aria-label is the name people and screen readers get.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Run an action on this page: save, send, export, delete.', 'Submit or reset a form.', 'Show the one main action of a view as Filled, and the others as Stroke, Lighter or Ghost.']}
          avoid={['Go to another page: use a link.', 'Turn a setting on or off: use a switch.', 'Show a status that nobody presses: use a badge.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="bp-row"><Button kind="neutral" variant="stroke">Cancel</Button><Button>Save changes</Button></span>, text: 'One Filled button for the main action, the rest quieter, so the next step is obvious.' },
            { tone: 'dont', specimen: <span className="bp-row"><Button>Save draft</Button><Button>Publish</Button></span>, text: 'Two Filled buttons side by side. Neither reads as the main action.' },
            { tone: 'do', specimen: <Button kind="error" variant="stroke">Delete project</Button>, text: 'Name what the action does. The label is the only promise people get before they press.' },
            { tone: 'dont', specimen: <Button kind="error" variant="stroke">OK</Button>, text: "Use a vague label. OK doesn't say that it deletes anything." },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Presses the button. A button rendered as a link follows it.'],
            [<kbd>Space</kbd>, 'Presses the button.'],
            [<kbd>Tab</kbd>, 'Moves focus to it, and shows the focus ring. A disabled button is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <ul className="bp-notes">
          <li>A screen reader hears its label and “button”. An icon-only button is named by its <code>aria-label</code>; its icons are hidden from screen readers.</li>
          <li>While its action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>Every size is at least 28 px tall, above the 24 px target WCAG 2.2 asks for (2.5.8).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the label (1.4.3), 3:1 for the focus ring (1.4.11). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="bp-built">
          <p>
            <b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>). The AlignUI Button is UI SDK's Button with AlignUI's look: every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A real button.</b> It renders a native <code>&lt;button&gt;</code>, so Enter and Space press it, Tab reaches it, and screen readers call it a button.</li>
            <li><b>Waits while its action runs.</b> When <code>onClick</code> returns a Promise, it stays pending until the Promise settles: it keeps focus, ignores more presses, so a form can't be sent twice, and tells screen readers it's working after a second.</li>
            <li><b>Disabled, and focusable when disabled.</b> Disabled stops presses and leaves the tab order. With <code>focusableWhenDisabled</code> it stays reachable, so it can say why it's unavailable.</li>
            <li><b>Works as a link.</b> Given an <code>&lt;a&gt;</code> through <code>render</code>, it keeps the link's address and behaviour, opening in a new tab included.</li>
            <li><b>Works in forms.</b> <code>type="submit"</code> sends its form, <code>type="reset"</code> restores it.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge with its label, so an agent can find it and press it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look only:</b> the kind, style and size, the icons, and their colours, text style, radius and focus ring, all from the AlignUI tokens. It adds no behaviour of its own. Four things the Figma file doesn't draw are listed under <a href={hrefFor('button', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="States and behaviours the Button needs that the AlignUI Figma file doesn't draw, what each looks like here, and how to see it.">
        <ul className="bp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="bp-row">
                <Button onClick={() => wait(2000)} pendingAnnouncement="Saving">Save</Button>
                <Button kind="neutral" variant="stroke" icon={<CopyIcon />} aria-label="Copy" onClick={() => wait(2000)} pendingAnnouncement="Copying" />
                <Button kind="neutral" variant="stroke" leadingIcon={<CopyIcon />} onClick={() => wait(2000)} pendingAnnouncement="Copying">Copy link</Button>
                <Button size="2x-small" onClick={() => wait(2000)} pendingAnnouncement="Saving">Save</Button>
              </span>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look for Button. While its action runs, a spinner shows before the label, in the icon's colour and size: “Save” becomes a spinner then “Save”. It stands in for a leading icon, so that button keeps its width; a button with no leading icon grows by the spinner. Icon only and 2X-Small show the spinner alone and keep their width. It ignores more presses, and a screen reader still hears its label and that it's busy. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade.</p>
              <p className="bp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="bp-added-picture" role="img" aria-label="Primary Filled and Neutral Stroke, disabled, with focus">
                <ButtonPicture state="disabled-focus">Save</ButtonPicture>
                <ButtonPicture kind="neutral" variant="stroke" state="disabled-focus">Export</ButtonPicture>
              </span>
            </div>
            <div>
              <h3>Focus on a disabled button</h3>
              <p>Figma has no focus look for a disabled button. A disabled button can keep focus with <code>focusableWhenDisabled</code>, so it can say why it's unavailable. It then keeps its disabled colours and gets its kind's focus ring, so people using a keyboard can see where they are.</p>
              <p>
                That ring is faint: it uses the same Figma tokens as the Filled focus ring, kept exactly, so it falls below the 3:1 AA asks for. See <a href={hrefFor('button', 'contrast')} onClick={onLinkClick}>Colour pairs below AA</a>.
              </p>
              <p className="bp-added-how">
                Tab to this one to see it: <Button size="2x-small" disabled focusableWhenDisabled>Save</Button>
              </p>
            </div>
          </li>
          <li className="bp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Figma draws the button's edge and focus ring as shadows, and forced colours (Windows contrast themes) remove shadows. So there the button gets an outline in the system's colours for its edge, and a thicker one when it has focus, so it stays visible and people using a keyboard can see where they are. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="bp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="bp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.</p>
              <p className="bp-added-how">To see it, point at a button with a mouse; on a phone, tap one: it keeps its default look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first five are AlignUI's; the rest are UI SDK's Button's own.">
        <SpecTable
          caption="Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>kind</code>, <code>"primary" | "neutral" | "error"</code>, 'The colour. Figma: Type. Default "primary".'],
            [<code>variant</code>, <code>"filled" | "stroke" | "lighter" | "ghost"</code>, 'The style. Figma: Style. Default "filled".'],
            [<code>size</code>, <code>"medium" | "small" | "x-small" | "2x-small"</code>, 'The height: 40, 36, 32 or 28 px. Figma: Size. Default "medium".'],
            [<code>leadingIcon, trailingIcon</code>, <code>ReactNode</code>, 'An icon before or after the label, 20 px. Figma: Left Icon, Right Icon.'],
            [<code>icon</code>, <code>ReactNode</code>, 'Icon only, in place of a label; needs aria-label. Figma: Only Icon.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, 'Keeps a disabled button in the tab order, so it can say why.'],
            [<code>type</code>, <code>"button" | "reset" | "submit"</code>, 'What it does in a form. Default "button".'],
            [<code>pendingAnnouncement</code>, <code>string</code>, 'What screen readers hear once it has been pending for a second.'],
            [<code>onClick</code>, <code>(event, details) =&gt; unknown</code>, 'Runs on a press. Return a Promise to keep it pending until it settles.'],
            [<code>render</code>, <code>ReactElement</code>, 'Renders another element, like a link, that acts as the button.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}

