import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useEffect, useRef, useState } from 'react'
import { useAppearance } from '../../../design-system/appearance.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists, type Option } from '../../../design-system/docs-parts.tsx'
import { coloursIn, over, ratio, type Rgba } from '../../../design-system/button/contrast.ts'
import { ArrowLeftIcon, ArrowRightIcon } from '../../../design-system/button/sample-icons.tsx'
import { jsxText, wait } from '../../../design-system/playground-code.ts'
import { FancyButtonDraft as FancyButton, FancyButtonPicture, type FancyButtonKind, type FancyButtonSize } from '../components/FancyButtonDraft.tsx'
import './fancy-page.css'

/* Sample content, in one place. Figma: "Fancy Buttons [1.1]" (181:5291), Base Components › Button. */
const KINDS: { value: FancyButtonKind; label: string; note: string }[] = [
  { value: 'neutral', label: 'Neutral', note: 'The action that should stand out where the brand colour would compete. Dark on a light page; in dark mode it turns light, as its colour token does. There its colour and its sheen are both white, so hover and focus look the same as its default: pointing at it shows nothing, and keyboard focus shows only its faint ring. These are Figma’s colours, kept; see Colour pairs below AA.' },
  { value: 'primary', label: 'Primary', note: 'The one action a page most wants pressed, like Get started or Upgrade plan.' },
  { value: 'destructive', label: 'Destructive', note: 'An action that deletes or can’t be undone, when it is the main action, like Delete account in its confirm dialog.' },
  { value: 'basic', label: 'Basic', note: 'The action beside a fancy one, like Cancel next to Upgrade plan: the page’s own colour with a soft edge and no sheen, so it stays quieter.' },
]
const SIZES: { value: FancyButtonSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 40 },
  { value: 'small', label: 'Small', px: 36 },
  { value: 'x-small', label: 'X-Small', px: 32 },
]
/** Figma draws Default, Hover and Disabled; Focus is added (see Added beyond Figma). */
const STATES = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus (added)' },
  { value: 'disabled', label: 'Disabled' },
] as const
type State = (typeof STATES)[number]['value']

type Icons = 'none' | 'leading' | 'trailing' | 'both'
const ICONS: Option<Icons>[] = [
  { value: 'both', label: 'Both' },
  { value: 'leading', label: 'Before' },
  { value: 'trailing', label: 'After' },
  { value: 'none', label: 'None' },
]
const hasLeading = (i: Icons) => i === 'leading' || i === 'both'
const hasTrailing = (i: Icons) => i === 'trailing' || i === 'both'

/** What the Playground shows when it opens: Figma's own defaults (Neutral, Medium (40), both arrows, "Button"). */
const START = { kind: 'neutral' as FancyButtonKind, size: 'medium' as FancyButtonSize, icons: 'both' as Icons, label: 'Button', disabled: false, pending: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || 'Button'
  const props = [
    p.kind !== 'neutral' && `kind="${p.kind}"`,
    p.size !== 'medium' && `size="${p.size}"`,
    hasLeading(p.icons) && 'leadingIcon={<ArrowLeftIcon />}',
    hasTrailing(p.icons) && 'trailingIcon={<ArrowRightIcon />}',
    p.disabled && 'disabled',
    p.pending && 'onClick={save}',
  ].filter(Boolean)
  const icons = [hasLeading(p.icons) && 'ArrowLeftIcon', hasTrailing(p.icons) && 'ArrowRightIcon'].filter(Boolean)
  const notes = [
    icons.length > 0 && `// ${icons.join(' and ')} stand${icons.length === 1 ? 's' : ''} for your own icon component${icons.length === 1 ? '' : 's'} (AlignUI's icons are Remix Icon).`,
    p.pending && '// save() returns a Promise: the button stays pending until it settles.',
  ].filter(Boolean)
  return `import { FancyButton } from '@/components/ui/FancyButton'\n\n${notes.map((n) => `${n}\n`).join('')}<FancyButton${props.length ? ` ${props.join(' ')}` : ''}>${jsxText(label)}</FancyButton>`
}

/** One live Fancy Button and a control for each of its props; the code under it follows them. */
function FancyPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Fancy Button playground"
      live={
        <FancyButton
          kind={p.kind}
          size={p.size}
          leadingIcon={hasLeading(p.icons) ? <ArrowLeftIcon /> : undefined}
          trailingIcon={hasTrailing(p.icons) ? <ArrowRightIcon /> : undefined}
          disabled={p.disabled}
          onClick={p.pending ? () => wait(2000) : undefined}
        >
          {p.label.trim() || 'Button'}
        </FancyButton>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Kind" value={p.kind} options={KINDS} onChange={set('kind')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Icons" value={p.icons} options={ICONS} onChange={set('icons')} />
          <PlaygroundText label="Label" value={p.label} placeholder="Button" onChange={set('label')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
          <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />
        </>
      }
    />
  )
}

/** Every kind, size and state, as the Figma component set lays them out: states down, kinds across, both icons on. */
function StateTable() {
  const [size, setSize] = useState<FancyButtonSize>('medium')
  const sizeLabel = SIZES.find((s) => s.value === size)!.label
  return (
    <div className="fp-matrix">
      <div className="fp-matrix-head">
        <p id="fp-size-label">Table size</p>
        <SegmentedControl className="fp-size" aria-labelledby="fp-size-label" value={size} onValueChange={(v) => setSize(v as FancyButtonSize)}>
          <SegmentedControlIndicator />
          {SIZES.map((s) => (
            <SegmentedControlItem key={s.value} value={s.value}>{s.label} ({s.px})</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <table className="fp-table">
        <caption className="ds-visually-hidden">Fancy Buttons, {sizeLabel}, every kind in every state</caption>
        <thead>
          <tr>
            <td />
            {KINDS.map((k) => <th key={k.value} scope="col">{k.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {STATES.map((st) => (
            <tr key={st.value}>
              <th scope="row">{st.label}</th>
              {KINDS.map((k) => (
                <td key={k.value} data-label={k.label}>
                  <span className="fp-picture" role="img" aria-label={`${k.label}, ${st.label.toLowerCase()}`}>
                    <FancyButtonPicture kind={k.value} size={size} state={st.value} leadingIcon={<ArrowLeftIcon />} trailingIcon={<ArrowRightIcon />}>Button</FancyButtonPicture>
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

/* Figma style and variable names behind each pair, as the CSS sets them. */
type Read = Exclude<State, 'disabled'>
const styleKind = (kind: FancyButtonKind) => (kind === 'destructive' ? 'error' : kind)
function fillName(kind: FancyButtonKind, state: Read) {
  if (kind === 'basic') return state === 'hover' ? 'bg/weak-50' : 'bg/white-0'
  return `fancy/${styleKind(kind)}/${state}`
}
function labelName(kind: FancyButtonKind, state: Read) {
  if (kind === 'neutral') return 'text/white-0'
  if (kind === 'basic') return state === 'default' ? 'text/sub-600' : 'text/strong-950'
  return 'static/static-white'
}
/* The focus ring's two layers, as components/buttons/*-focus draw them: 2 px of bg/white-0, then 2 px of the kind's alpha. */
const ringNames = (kind: FancyButtonKind) => ['bg/white-0', kind === 'primary' ? 'alpha/primary-alpha-10' : kind === 'destructive' ? 'alpha/red/alpha-10' : 'alpha/slate/alpha-16']

/**
 * The colours a label sits on. A fancy fill is a sheen over a colour (white fading top to bottom, or bottom to top on
 * focus), so the label's contrast changes down the button: read both ends, the colour alone and the colour under the
 * sheen's strongest point, and keep the worse. Basic is one colour.
 */
function fillsOf(el: HTMLElement, page: Rgba): Rgba[] {
  const css = getComputedStyle(el)
  const layers = coloursIn(css.backgroundImage)
  if (layers.length === 0) return [over(coloursIn(css.backgroundColor)[0] ?? [0, 0, 0, 0], page)]
  const base = over(layers.at(-1)!, page)
  return [base, ...layers.slice(0, -2).map((c) => over(c, base))]
}

type Flag = { id: string; kinds: FancyButtonKind[]; states: Read[]; what: 'Label' | 'Focus ring'; token: string; on: string; value: number; needs: number }
/** A kind whose hover and focus fills can't be told from its default (contrast against the default under 1.05:1 at every point read). */
type Alike = { kind: FancyButtonKind; value: number; ring: number | null }

/** The least a state's fill stands out from the default's: the largest contrast between them at the points read. */
const apart = (a: Rgba[], b: Rgba[]) => Math.max(...a.map((c, i) => ratio(c, b[i] ?? b[0])))

/**
 * Reads every label from the running CSS and keeps those below AA: the label is 14 px text, so it needs 4.5:1 against
 * its fill (WCAG 1.4.3), at rest, on hover and on focus, at the worse end of the sheen. Then each kind's focus ring,
 * which needs 3:1 against the page (1.4.11), as the Button page reads its own: of its two layers the stronger counts.
 * Kinds that share a ring share a row. Disabled is left out: WCAG asks no contrast of a control that can't be used.
 */
function useFlags(probes: React.RefObject<HTMLDivElement | null>) {
  const { mode, neutral, theme } = useAppearance()
  const [result, setResult] = useState<{ checked: number; flags: Flag[]; alike: Alike[] } | null>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const root = probes.current
      if (!root) return
      const page = coloursIn(getComputedStyle(root).backgroundColor)[0]
      const flags: Flag[] = []
      const fillsBy = new Map<string, Rgba[]>()
      const rings = new Map<FancyButtonKind, number>()
      let checked = 0
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe]')) {
        const kind = el.dataset.kind as FancyButtonKind
        const state = (el.dataset.preview ?? 'default') as Read
        const fills = fillsOf(el, page)
        fillsBy.set(`${kind}-${state}`, fills)
        const text = coloursIn(getComputedStyle(el.querySelector<HTMLElement>('.al-fancy-button-label')!).color)[0]
        const value = Math.min(...fills.map((f) => ratio(over(text, f), f)))
        checked++
        if (value < 4.5) flags.push({ id: `${kind}-${state}`, kinds: [kind], states: [state], what: 'Label', token: labelName(kind, state), on: fillName(kind, state), value, needs: 4.5 })
        if (state !== 'focus') continue
        const layers = coloursIn(getComputedStyle(el).boxShadow)
          .slice(-2)
          .map((c, i) => ({ token: ringNames(kind)[i], value: ratio(over(c, page), page) }))
        if (layers.length === 0) continue
        const ring = layers.reduce((a, b) => (b.value > a.value ? b : a))
        rings.set(kind, ring.value)
        checked++
        if (ring.value >= 3) continue
        const id = `ring-${ring.token}`
        const same = flags.find((f) => f.id === id)
        if (same) same.kinds.push(kind)
        else flags.push({ id, kinds: [kind], states: [state], what: 'Focus ring', token: ring.token, on: 'bg/white-0 (the page)', value: ring.value, needs: 3 })
      }
      const alike: Alike[] = []
      for (const k of KINDS) {
        const base = fillsBy.get(`${k.value}-default`)
        const hover = fillsBy.get(`${k.value}-hover`)
        const focus = fillsBy.get(`${k.value}-focus`)
        if (!base || !hover || !focus) continue
        const value = Math.max(apart(hover, base), apart(focus, base))
        if (value < 1.05) alike.push({ kind: k.value, value, ring: rings.get(k.value) ?? null })
      }
      setResult({ checked, flags: [...flags.filter((f) => f.what === 'Label'), ...flags.filter((f) => f.what !== 'Label')], alike })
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
    <div className="fp-contrast">
      <div ref={probes} className="fp-probes dp-stage" aria-hidden="true">
        {KINDS.map((k) =>
          (['default', 'hover', 'focus'] as const).map((st) => (
            <span key={`${k.value}-${st}`} data-probe className="al-fancy-button" data-size="medium" data-kind={k.value} data-preview={st === 'default' ? undefined : st}>
              <span className="al-fancy-button-label">Aa</span>
            </span>
          )),
        )}
      </div>
      <p className="fp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Fancy Button colour pairs below WCAG AA"
          columns={['Fancy Button', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="fp-flag-name">
              <span className="fp-flag-specimen" aria-hidden="true">
                <FancyButtonPicture kind={f.kinds[0]} size="x-small" state={f.states[0]}>Button</FancyButtonPicture>
              </span>
              <span>{f.kinds.map(cap).join(' and ')}, {f.what === 'Label' ? f.states[0] : 'focus'}</span>
            </span>,
            <span className="fp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="fp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
      {result?.alike.map((a) => (
        <p key={a.kind} className="fp-contrast-alike" data-kind={a.kind}>
          <b>{cap(a.kind)}: hover and focus look the same as its default here.</b> Its fills read {a.value.toFixed(2)}:1 against the default’s: its colour, {a.kind === 'neutral' ? <code>bg/strong-950</code> : <code>{fillName(a.kind, 'default')}</code>}, is white in this mode, and so is the sheen. So pointing at it shows nothing, and keyboard focus shows only its ring{a.ring != null ? `, at ${a.ring.toFixed(2)}:1` : ''}. These are Figma’s colours, kept exactly.
        </p>
      ))}
    </div>
  )
}

export function FancyButtonPage() {
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader title="Fancy Button" lede="The Button with a fancy look, a soft sheen, an edge and a shadow, for the action that should stand out: four kinds, three sizes, an icon on either side. It looks like AlignUI and behaves like UI SDK's Button.">
        <CodeBlock code="import { FancyButton } from '@/components/ui/FancyButton'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a kind and size, choose its icons, change its label, and turn on Disabled or Pending. The code under it follows what you pick; press it to try it.">
        <FancyPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every kind and size in every state, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <FancyButton kind="primary" trailingIcon={<ArrowRightIcon />}>Get started</FancyButton> },
            { name: 'Hover', how: 'Point at it: the sheen brightens.', specimen: <FancyButton kind="primary" trailingIcon={<ArrowRightIcon />}>Get started</FancyButton> },
            { name: 'Focus', how: 'Tab to it: the sheen turns over and a ring shows around it. Figma draws no focus; see Added beyond Figma.', specimen: <FancyButton kind="primary" trailingIcon={<ArrowRightIcon />}>Get started</FancyButton> },
            { name: 'Disabled', how: 'Set disabled. Tab skips it.', specimen: <FancyButton kind="primary" trailingIcon={<ArrowRightIcon />} disabled>Get started</FancyButton> },
            { name: 'Pending', how: 'Press it: a spinner shows before its label for 2 seconds, and more presses are ignored.', specimen: <FancyButton kind="primary" onClick={() => wait(2000)} pendingAnnouncement="Upgrading">Upgrade plan</FancyButton> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every kind in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or tabbing, with both icons, as Figma draws them. Figma's set has Default, Hover and Disabled; the Focus row is the look added here. Pick a size to see it in all of them.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which kind and size to pick, and what to use instead.">
        <dl className="fp-pick">
          {KINDS.map((k) => (
            <div key={k.value}>
              <dt>{k.label}</dt>
              <dd>{k.note}</dd>
            </div>
          ))}
          <div>
            <dt>Sizes</dt>
            <dd>Medium (40) for forms and pages, Small (36) and X-Small (32) in denser layouts. The text and icons are the same at every size; only the space round them changes.</dd>
          </div>
          <div>
            <dt>Icons</dt>
            <dd>An icon before the label, after it, or both, like an arrow on “Get started”. It repeats what the label says and is hidden from screen readers, so the label says it all.</dd>
          </div>
          <div>
            <dt>Fancy or plain</dt>
            <dd>The Fancy Button is for the one action a page or dialog leads to. For every other action, and wherever many buttons sit together, use the <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>.</dd>
          </div>
        </dl>
        <figure className="fp-figma-note">
          <blockquote>
            <p>“Regular buttons with a fancy appearance.”</p>
            <p>“The Button and Fancy Button components share same properties because the Fancy Buttons are the remarkable versions of the regular buttons.”</p>
          </blockquote>
          <figcaption>AlignUI's Figma file, on the Fancy Button. Here it takes the Button's props that Figma's Fancy Buttons have: a kind (Figma: Type), a size, and an icon on either side. Figma draws no fancy icon-only button and no 2X-Small, so it has neither.</figcaption>
        </figure>
        <UsageLists
          use={['The main action of a page or a dialog: “Get started”, “Upgrade plan”.', 'A destructive action that is the main one, in its confirm dialog: “Delete account”.', 'Beside it, the way out as Basic: “Cancel”.']}
          avoid={['Every action on a page: use the Button, and keep the fancy one for the action that matters most.', 'Many buttons in a row, a toolbar or a table: use the Button’s Stroke or Ghost.', 'Going to another page: use a link, or a Link Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="fp-row"><FancyButton kind="basic">Cancel</FancyButton><FancyButton kind="primary">Upgrade plan</FancyButton></span>, text: 'One fancy main action, with Basic beside it for the way out, so the next step is obvious.' },
            { tone: 'dont', specimen: <span className="fp-row"><FancyButton kind="primary">Start trial</FancyButton><FancyButton kind="primary">Upgrade plan</FancyButton></span>, text: 'Two fancy Primary buttons side by side. Neither reads as the main action.' },
            { tone: 'do', specimen: <span className="fp-row"><FancyButton kind="basic">Cancel</FancyButton><FancyButton kind="destructive">Delete account</FancyButton></span>, text: 'In a confirm dialog, Destructive for the action and Basic for Cancel, so the choice is plain.' },
            { tone: 'dont', specimen: <span className="fp-row"><FancyButton>Cancel</FancyButton><FancyButton kind="destructive">Delete account</FancyButton></span>, text: 'Cancel in a loud kind too. Two loud buttons pull the eye equally, and Cancel looks like an action of its own.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Fancy Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Presses the button. A button rendered as a link follows it.'],
            [<kbd>Space</kbd>, 'Presses the button.'],
            [<kbd>Tab</kbd>, 'Moves focus to it, and shows its focus look. A disabled button is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <ul className="fp-notes">
          <li>A screen reader hears its label and “button”. Its icons are hidden from screen readers.</li>
          <li>While its action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>Every size is at least 32 px tall, above the 24 px target WCAG 2.2 asks for (2.5.8).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the label against its fill, at rest, on hover and on focus, as it is text (1.4.3), and 3:1 for the focus ring (1.4.11). The sheen lightens one end of the fill, so the label is read at both ends and the worse counts. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="fp-built">
          <p>
            <b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>), the same base as the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>. The Fancy Button is UI SDK's Button with AlignUI's fancy look: every behaviour below is UI SDK's, unchanged.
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
            <b>AlignUI adds the look only:</b> the kind and size, the icons, and their sheen, edge, shadow, colours, text style and radius, all from the AlignUI tokens. It adds no behaviour of its own. Five things the Figma file doesn't draw or do are listed under <a href={hrefFor('fancy-button', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Fancy Button does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="fp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="fp-added-picture" role="img" aria-label="Neutral, Primary, Destructive and Basic, with focus">
                {KINDS.map((k) => <FancyButtonPicture key={k.value} kind={k.value} state="focus">Button</FancyButtonPicture>)}
              </span>
            </div>
            <div>
              <h3>Focus</h3>
              <p>Figma's Fancy Buttons have no focus state, so people using a keyboard couldn't see where they are. Here keyboard focus gives Neutral, Primary and Destructive the focus fill the AlignUI file has for them (fancy/…/focus: the sheen turned upside down, brighter at the bottom), keeps their edge and shadow, and adds the Button's focus ring for the kind: neutral, primary or red. Basic, which has no sheen, takes the Button's Neutral Stroke focus look: the page's colour, a strong edge and the neutral ring.</p>
              <p>
                That ring is faint: it uses the Button's focus ring tokens, kept exactly, so against the page it falls below the 3:1 AA asks for. In dark mode it is all Neutral's focus shows: there Neutral's colour and its sheen are both white, so its focus fill looks the same as its default, and so does its hover. See <a href={hrefFor('fancy-button', 'contrast')} onClick={onLinkClick}>Colour pairs below AA</a>.
              </p>
              <p className="fp-added-how">
                Tab to these to see it: <span className="fp-row"><FancyButton kind="primary" size="x-small">Upgrade plan</FancyButton><FancyButton kind="basic" size="x-small">Cancel</FancyButton></span>
              </p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="fp-row">
                <FancyButton kind="primary" onClick={() => wait(2000)} pendingAnnouncement="Upgrading">Upgrade plan</FancyButton>
                <FancyButton leadingIcon={<ArrowLeftIcon />} onClick={() => wait(2000)} pendingAnnouncement="Going back">Back</FancyButton>
              </span>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look. While its action runs, a spinner shows before the label, at the icon's size and in its colour, as on the Button: “Upgrade plan” becomes a spinner then “Upgrade plan”. It takes the leading icon's place when there is one, so that button keeps its width; one with no leading icon grows by the spinner. It ignores more presses, and a screen reader still hears its label and that it's busy. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade.</p>
              <p className="fp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="fp-added-picture" role="img" aria-label="Primary and Basic, disabled, with focus">
                <FancyButtonPicture kind="primary" state="disabled-focus">Button</FancyButtonPicture>
                <FancyButtonPicture kind="basic" state="disabled-focus">Button</FancyButtonPicture>
              </span>
            </div>
            <div>
              <h3>Focus on a disabled Fancy Button</h3>
              <p>Figma has no focus look for a disabled button. With <code>focusableWhenDisabled</code> it can keep focus, so it can say why it's unavailable: point <code>aria-describedby</code> at the reason, and a screen reader reads it after the name. It then keeps its disabled look and gets its kind's focus ring, as a disabled Button does; that ring is as faint as the one above.</p>
              <p className="fp-added-how">
                Tab to this one to see it: <FancyButton kind="primary" size="x-small" disabled focusableWhenDisabled aria-describedby="fp-upgrade-why">Upgrade plan</FancyButton>{' '}
                <span id="fp-upgrade-why">You're on the top plan already.</span>
              </p>
            </div>
          </li>
          <li className="fp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Figma draws the button's edge and the focus ring as shadows, and forced colours (Windows contrast themes) remove shadows. So there the button gets an outline in the system's colours for its edge, and a thicker one when it has focus, so it stays visible and people using a keyboard can see where they are. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="fp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="fp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.</p>
              <p className="fp-added-how">To see it, point at a button with a mouse; on a phone, tap one: it keeps its default look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first five are AlignUI's; the rest are UI SDK's Button's own.">
        <SpecTable
          caption="Fancy Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>kind</code>, <code>"neutral" | "primary" | "destructive" | "basic"</code>, 'The look. Figma: Type. Default "neutral".'],
            [<code>size</code>, <code>"medium" | "small" | "x-small"</code>, 'The height: 40, 36 or 32 px. Figma: Size. Default "medium".'],
            [<code>children</code>, <code>ReactNode</code>, 'The label, and its name for screen readers and agents. Figma: Edit Text. Required.'],
            [<code>leadingIcon</code>, <code>ReactNode</code>, 'An icon before the label, 20 px. Figma: Left Icon and Pick Left.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'An icon after the label, 20 px. Figma: Right Icon and Pick Right.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, <>Keeps a disabled button in the tab order, so it can say why: point <code>aria-describedby</code> at the reason.</>],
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
