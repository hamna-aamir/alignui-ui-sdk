import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../../../design-system/appearance.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists, type Option } from '../../../design-system/docs-parts.tsx'
import { coloursIn, over, ratio } from '../../../design-system/button/contrast.ts'
import { ArrowRightIcon, CopyIcon } from '../../../design-system/button/sample-icons.tsx'
import { jsxAttr } from '../../../design-system/playground-code.ts'
import { Button } from '../../../../components/ui/Button.tsx'
import { CompactButtonDraft as CompactButton, CompactButtonPicture, type CompactButtonSize, type CompactButtonVariant } from '../components/CompactButtonDraft.tsx'
import { CloseIcon } from './sample-icons.tsx'
import './compact-page.css'

/* Sample content, in one place. Figma: "Compact Button [1.1]" (189:3646), Base Components › Button. */
const VARIANTS: { value: CompactButtonVariant; label: string; note: string }[] = [
  { value: 'stroke', label: 'Stroke', note: 'On a plain surface where the button needs its own edge, like the corner of a card or a banner.' },
  { value: 'ghost', label: 'Ghost', note: 'Beside text or in a row of actions, where an edge would be noise: closing a dialog, clearing a field.' },
  { value: 'white', label: 'White', note: 'On a grey or tinted surface, where a white fill lifts it off the background.' },
  { value: 'modifiable', label: 'Modifiable', note: 'An icon with no fill, in a colour you choose (color), as Figma\'s guideline says: white by default, for a dark or coloured surface, or "inherit" to take the colour of the text around it. This page shows the white one on black so it can be seen.' },
]
const SIZES: { value: CompactButtonSize; label: string; px: number }[] = [
  { value: 'large', label: 'Large', px: 24 },
  { value: 'medium', label: 'Medium', px: 20 },
]
const STATES = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'active', label: 'Active' },
  { value: 'disabled', label: 'Disabled' },
] as const
type State = (typeof STATES)[number]['value']

type IconPick = 'close' | 'copy' | 'arrow'
const ICONS: (Option<IconPick> & { glyph: () => ReactNode; code: string })[] = [
  { value: 'close', label: 'Close', glyph: CloseIcon, code: 'CloseIcon' },
  { value: 'copy', label: 'Copy', glyph: CopyIcon, code: 'CopyIcon' },
  { value: 'arrow', label: 'Arrow right', glyph: ArrowRightIcon, code: 'ArrowRightIcon' },
]
const iconOf = (pick: IconPick) => ICONS.find((i) => i.value === pick)!

/** Modifiable's colour (its color prop). White is Figma's own; the others show it can be changed, with tokens only. */
type ColourPick = 'white' | 'inherit' | 'primary'
const COLOURS: (Option<ColourPick> & { css?: string })[] = [
  { value: 'white', label: 'White (default)' },
  { value: 'inherit', label: 'Text around it (inherit)', css: 'inherit' },
  { value: 'primary', label: 'Primary', css: 'var(--primary-base)' },
]
const colourOf = (pick: ColourPick) => COLOURS.find((c) => c.value === pick)!.css

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** What the Playground shows when it opens. */
const START = { variant: 'stroke' as CompactButtonVariant, size: 'large' as CompactButtonSize, icon: 'close' as IconPick, colour: 'white' as ColourPick, label: 'Close', fullRadius: false, disabled: false, pending: false }
type Props = typeof START

/** Modifiable is white with no fill by default (as Figma draws it), so on this page every white sample of it sits on black, to be seen. */
const OnColour = ({ on, children }: { on: boolean; children: ReactNode }) => (on ? <span className="cp-on-colour">{children}</span> : <>{children}</>)

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || 'Close'
  const colour = p.variant === 'modifiable' ? colourOf(p.colour) : undefined
  const props = [
    p.variant !== 'stroke' && `variant="${p.variant}"`,
    p.size !== 'large' && `size="${p.size}"`,
    p.fullRadius && 'fullRadius',
    `icon={<${iconOf(p.icon).code} />}`,
    colour && `color="${colour}"`,
    `aria-label=${jsxAttr(label)}`,
    p.disabled && 'disabled',
    p.pending && 'onClick={save}',
  ].filter(Boolean)
  const notes = [
    `// ${iconOf(p.icon).code} stands for your own icon component (AlignUI's icons are Remix Icon).`,
    p.pending && '// save() returns a Promise: the button stays pending until it settles.',
  ].filter(Boolean)
  return `import { CompactButton } from '@/components/ui/CompactButton'\n\n${notes.map((n) => `${n}\n`).join('')}<CompactButton ${props.join(' ')} />`
}

/** One live Compact Button and a control for each of its props; the code under it follows them. */
function CompactPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const Glyph = iconOf(p.icon).glyph
  return (
    <Playground
      label="Compact Button playground"
      live={
        <OnColour on={p.variant === 'modifiable' && p.colour === 'white'}>
          <CompactButton
            variant={p.variant}
            size={p.size}
            fullRadius={p.fullRadius}
            icon={<Glyph />}
            color={p.variant === 'modifiable' ? colourOf(p.colour) : undefined}
            aria-label={p.label.trim() || 'Close'}
            disabled={p.disabled}
            onClick={p.pending ? () => wait(2000) : undefined}
          />
        </OnColour>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Style" value={p.variant} options={VARIANTS} onChange={set('variant')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Icon" value={p.icon} options={ICONS.map(({ value, label }) => ({ value, label }))} onChange={set('icon')} />
          <PlaygroundSelect label="Colour (Modifiable)" value={p.colour} options={COLOURS.map(({ value, label }) => ({ value, label }))} onChange={set('colour')} disabled={p.variant !== 'modifiable'} />
          <PlaygroundText label="Label (aria-label)" value={p.label} placeholder="Close" onChange={set('label')} />
          <PlaygroundSwitch label="Full radius" checked={p.fullRadius} onChange={set('fullRadius')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
          <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />
        </>
      }
    />
  )
}

/** Every style, size, radius and state, as the Figma component set lays them out: states down, styles across, both radii in each cell. */
function StateTable() {
  const [size, setSize] = useState<CompactButtonSize>('large')
  const sizeLabel = SIZES.find((s) => s.value === size)!.label
  return (
    <div className="cp-matrix">
      <div className="cp-matrix-head">
        <p id="cp-size-label">Size</p>
        <SegmentedControl className="cp-size" aria-labelledby="cp-size-label" value={size} onValueChange={(v) => setSize(v as CompactButtonSize)}>
          <SegmentedControlIndicator />
          {SIZES.map((s) => (
            <SegmentedControlItem key={s.value} value={s.value}>{s.label} ({s.px})</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <table className="cp-table">
        <caption className="ds-visually-hidden">Compact Buttons, {sizeLabel}, every style in every state, soft and full radius</caption>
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
                  <OnColour on={v.value === 'modifiable'}>
                    <span className="cp-pair" role="img" aria-label={`${v.label}, ${st.label.toLowerCase()}: soft radius, and full radius`}>
                      <CompactButtonPicture variant={v.value} size={size} state={st.value} icon={<CloseIcon />} />
                      <CompactButtonPicture variant={v.value} size={size} state={st.value} icon={<CloseIcon />} fullRadius />
                    </span>
                  </OnColour>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* Figma variable names behind each pair, as the CSS sets them. Modifiable is read on this page's black backdrop. */
function namesOf(variant: CompactButtonVariant, state: State) {
  if (variant === 'modifiable') return { icon: 'neutral/slate/0 (its default colour)', fill: state === 'default' ? 'static/static-black (this page\'s backdrop)' : 'alpha/white/alpha-16 on static/static-black' }
  if (state === 'active') return { icon: 'icon/white-0', fill: 'bg/surface-800' }
  if (state === 'hover') return { icon: 'icon/strong-950', fill: 'bg/weak-50' }
  return { icon: 'icon/sub-600', fill: variant === 'ghost' ? 'bg/white-0 (the page)' : 'bg/white-0' }
}

type Flag = { id: string; variant: CompactButtonVariant; states: State[]; what: 'Icon' | 'Focus'; token: string; on: string; value: number; needs: number }

/**
 * Reads every pair from the running CSS and keeps those below AA: the icon on its fill (WCAG 1.4.11, 3:1, as the icon is
 * the only thing that says what it does), and the Active fill against the page, as it is also the focus look (1.4.11,
 * 3:1). Disabled is left out: WCAG asks no contrast of a control that can't be used.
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
      const add = (flag: Flag) => {
        const same = flags.find((f) => f.id === flag.id)
        if (same) same.states.push(...flag.states)
        else flags.push(flag)
      }
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe]')) {
        const variant = el.dataset.variant as CompactButtonVariant
        const state = (el.dataset.preview ?? 'default') as State
        const holder = el.closest<HTMLElement>('.cp-on-colour')
        const behind = holder ? over(coloursIn(getComputedStyle(holder).backgroundColor)[0], page) : page
        const fill = over(coloursIn(getComputedStyle(el).backgroundColor)[0] ?? [0, 0, 0, 0], behind)
        const icon = over(coloursIn(getComputedStyle(el.firstElementChild as HTMLElement).color)[0], fill)
        const names = namesOf(variant, state)
        const iconRatio = ratio(icon, fill)
        checked++
        if (iconRatio < 3) add({ id: `${variant}-${names.icon}-${names.fill}`, variant, states: [state], what: 'Icon', token: names.icon, on: names.fill, value: iconRatio, needs: 3 })
        if (state === 'active' && variant !== 'modifiable') {
          const focus = ratio(fill, behind)
          checked++
          if (focus < 3) add({ id: `${variant}-focus`, variant, states: [state], what: 'Focus', token: 'bg/surface-800', on: 'bg/white-0 (the page)', value: focus, needs: 3 })
        }
      }
      setResult({ checked, flags: [...flags.filter((f) => f.what === 'Icon'), ...flags.filter((f) => f.what !== 'Icon')] })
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
    <div className="cp-contrast">
      <div ref={probes} className="cp-probes dp-stage" aria-hidden="true">
        {VARIANTS.map((v) =>
          (['default', 'hover', 'active'] as const).map((st) => (
            <OnColour key={`${v.value}-${st}`} on={v.value === 'modifiable'}>
              <span data-probe className="al-compact-button" data-size="large" data-variant={v.value} data-preview={st === 'default' ? undefined : st}>
                <span className="al-compact-button-icon" />
              </span>
            </OnColour>
          )),
        )}
      </div>
      <p className="cp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Compact Button colour pairs below WCAG AA"
          columns={['Compact Button', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="cp-flag-name">
              <span className="cp-flag-specimen" aria-hidden="true">
                <OnColour on={f.variant === 'modifiable'}>
                  <CompactButtonPicture variant={f.variant} state={f.states[0]} icon={<CloseIcon />} />
                </OnColour>
              </span>
              <span>{cap(f.variant)}, {f.states.join(' and ')}</span>
            </span>,
            <span className="cp-flag-colour">{f.what === 'Icon' ? 'Icon' : 'Active fill (also its focus)'}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="cp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

export function CompactButtonPage() {
  return (
    <article className="dp-page cp-page">
      <DocsPageHeader title="Compact Button" lede="A small icon button, 24 or 20 px, for tight spots like closing a card or clearing a field: four styles, two sizes, soft or full radius. It looks like AlignUI and behaves like UI SDK's Button.">
        <CodeBlock code="import { CompactButton } from '@/components/ui/CompactButton'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a style, size and icon, give Modifiable a colour, name it, round it, and turn on Disabled or Pending. The code under it follows what you pick; press the button to try it.">
        <CompactPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every style and size in every state, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <CompactButton icon={<CloseIcon />} aria-label="Close" /> },
            { name: 'Hover', how: 'Point at it.', specimen: <CompactButton icon={<CloseIcon />} aria-label="Close" /> },
            { name: 'Active', how: 'Press it, or Tab to it: keyboard focus shows the same look.', specimen: <CompactButton icon={<CloseIcon />} aria-label="Close" /> },
            { name: 'Disabled', how: 'Set disabled. Tab skips it.', specimen: <CompactButton icon={<CloseIcon />} aria-label="Close" disabled /> },
            { name: 'Pending', how: 'Press it: a spinner takes the icon’s place for 2 seconds, and more presses are ignored.', specimen: <CompactButton icon={<CopyIcon />} aria-label="Copy" onClick={() => wait(2000)} pendingAnnouncement="Copying" /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every style in every state</h3>
          <p>Pictures of each state, so hover and active show without pointing or pressing, each with a soft and a full radius. Modifiable is shown in its default white, with no fill, so it sits on black here, to be seen. Pick a size to see it in all of them.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which style and size to pick, and what to use instead.">
        <dl className="cp-pick">
          {VARIANTS.map((v) => (
            <div key={v.value}>
              <dt>{v.label}</dt>
              <dd>{v.note}</dd>
            </div>
          ))}
          <div>
            <dt>Sizes</dt>
            <dd>Large (24) wherever it fits. Medium (20) only inside something small, like a tag or a field, with room around it (see Accessibility).</dd>
          </div>
          <div>
            <dt>Radius</dt>
            <dd>Soft by default. Full radius where the shapes around it are round, like a round avatar or a pill.</dd>
          </div>
          <div>
            <dt>Icon</dt>
            <dd>One icon whose meaning is plain to everyone, like Close or Copy. Its <code>aria-label</code> is the name people and screen readers get.</dd>
          </div>
        </dl>
        <figure className="cp-figma-note">
          <blockquote>
            <p>“You can choose from 4 styles: stroke, ghost, white, and modifiable, where the "modifiable" property functions similarly to the link button style, enabling you to tailor the button's color to your preferences.”</p>
          </blockquote>
          <figcaption>AlignUI's Figma guideline for Modifiable. Here it is white by default, as the Figma file draws it, and its <code>color</code> prop sets any other colour: its icon and its Active edge take it, and <code>"inherit"</code> takes the colour of the text around it. Try it in the Playground.</figcaption>
        </figure>
        <UsageLists
          use={['Close or dismiss a card, banner, tag or dialog.', 'Clear a field or remove one item from a list.', 'Run a small action beside text, like Copy.']}
          avoid={['The main action of a view: use a Button.', 'An action whose icon needs explaining: use a Button with a label.', 'Go to another page: use a link.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="cp-header-sample"><b>Invite members</b><CompactButton variant="ghost" icon={<CloseIcon />} aria-label="Close" /></span>, text: 'Close a dialog or card from its header line, with an icon everyone knows.' },
            { tone: 'dont', specimen: <span className="cp-row"><Button kind="neutral" variant="stroke">Cancel</Button><CompactButton icon={<ArrowRightIcon />} aria-label="Continue" /></span>, text: 'Use it for the main action. At 24 px it is too small and too quiet to be the next step: use a Button.' },
            { tone: 'do', specimen: <span className="cp-row" data-gap="roomy"><CompactButton size="medium" variant="ghost" icon={<CopyIcon />} aria-label="Copy" /><CompactButton size="medium" variant="ghost" icon={<CloseIcon />} aria-label="Remove" /></span>, text: 'Keep Medium buttons 4 px or more apart, so a finger or a shaky pointer hits the one it means.' },
            { tone: 'dont', specimen: <span className="cp-row" data-gap="none"><CompactButton size="medium" variant="ghost" icon={<CopyIcon />} aria-label="Copy" /><CompactButton size="medium" variant="ghost" icon={<CloseIcon />} aria-label="Remove" /></span>, text: 'Put Medium buttons edge to edge. At 20 px each, a press easily lands on the wrong one.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Compact Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Presses the button.'],
            [<kbd>Space</kbd>, 'Presses the button.'],
            [<kbd>Tab</kbd>, 'Moves focus to it, and shows its Active look. A disabled button is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <ul className="cp-notes">
          <li>A screen reader hears its <code>aria-label</code> and “button”. The label is required, as the icon is all it shows; the icon is hidden from screen readers.</li>
          <li>While its action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>Large is 24 px, the target size WCAG 2.2 asks for (2.5.8). Medium is 20 px, under it, so it passes only with space around it: keep at least 4 px between it and anything else you can press, so a 24 px circle around each never touches another.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 3:1 for the icon on its fill, and for the Active fill against the page, as it also shows focus (1.4.11). Modifiable is read in its default white on black, as this page shows it; where it sits and the colour you give it decide its contrast. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cp-built">
          <p>
            <b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>), the same base as the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>. The Compact Button is UI SDK's Button with AlignUI's look and an icon in place of a label: every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A real button.</b> It renders a native <code>&lt;button&gt;</code>, so Enter and Space press it, Tab reaches it, and screen readers call it a button.</li>
            <li><b>Waits while its action runs.</b> When <code>onClick</code> returns a Promise, it stays pending until the Promise settles: it keeps focus, ignores more presses, and tells screen readers it's working after a second.</li>
            <li><b>Disabled, and focusable when disabled.</b> Disabled stops presses and leaves the tab order. With <code>focusableWhenDisabled</code> it stays reachable, so it can say why it's unavailable.</li>
            <li><b>Works in forms.</b> <code>type="submit"</code> sends its form, <code>type="reset"</code> restores it.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge with its <code>aria-label</code>, so an agent can find it and press it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look only:</b> the style, size and radius, the icon, and their colours, from the AlignUI tokens. It adds no behaviour of its own. Five things the Figma file doesn't draw or do are listed under <a href={hrefFor('compact-button', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Compact Button does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="cp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cp-row">
                <CompactButton icon={<CloseIcon />} aria-label="Close" />
                <CompactButton variant="ghost" icon={<CloseIcon />} aria-label="Close" fullRadius />
                <CompactButton variant="white" size="medium" icon={<CloseIcon />} aria-label="Close" />
              </span>
            </div>
            <div>
              <h3>Focus</h3>
              <p>Figma has no focus look for the Compact Button, only Active. So keyboard focus shows the Active look (bg/surface-800 behind an icon/white-0 icon; Modifiable adds its white edge), the same as while it is pressed, so people using a keyboard can see where they are.</p>
              <p className="cp-added-how">Tab to these to see it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cp-row">
                <CompactButton icon={<CopyIcon />} aria-label="Copy" onClick={() => wait(2000)} pendingAnnouncement="Copying" />
                <CompactButton variant="ghost" size="medium" icon={<CloseIcon />} aria-label="Remove" onClick={() => wait(2000)} pendingAnnouncement="Removing" />
              </span>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look. While its action runs, a spinner takes the icon's place, at the icon's size and in its colour, as on an icon-only Button, so the button keeps its size. It ignores more presses, and a screen reader still hears its label and that it's busy. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade.</p>
              <p className="cp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cp-added-picture" role="img" aria-label="Stroke and Ghost, disabled, with focus">
                <CompactButtonPicture state="disabled-focus" icon={<CloseIcon />} />
                <CompactButtonPicture variant="ghost" state="disabled-focus" icon={<CloseIcon />} />
              </span>
            </div>
            <div>
              <h3>Focus on a disabled button</h3>
              <p>Figma has no focus look for a disabled button. With <code>focusableWhenDisabled</code> it can keep focus, so it can say why it's unavailable: point <code>aria-describedby</code> at the reason, and a screen reader reads it after the name. It then keeps its disabled look and gets the Button's neutral focus ring, as a disabled Button does.</p>
              <p className="cp-added-how">
                Tab to this one to see it: <CompactButton icon={<CloseIcon />} aria-label="Close" disabled focusableWhenDisabled aria-describedby="cp-close-why" />{' '}
                <span id="cp-close-why">Nothing to close yet.</span>
              </p>
            </div>
          </li>
          <li className="cp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Here the edge is drawn as an inset shadow, and forced colours (Windows contrast themes) remove shadows and fills. So there the button gets an outline in the system's colours for its edge, and a thicker one when it has focus, so it stays visible and people using a keyboard can see where they are. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="cp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="cp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.</p>
              <p className="cp-added-how">To see it, point at a button with a mouse; on a phone, tap one: it keeps its default look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first six are AlignUI's; the rest are UI SDK's Button's own.">
        <SpecTable
          caption="Compact Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>variant</code>, <code>"stroke" | "ghost" | "white" | "modifiable"</code>, 'The style. Figma: Style. Default "stroke".'],
            [<code>size</code>, <code>"large" | "medium"</code>, 'The size: 24 or 20 px square. Figma: Size. Default "large".'],
            [<code>fullRadius</code>, <code>boolean</code>, 'Round, in place of the soft 6 px corners. Figma: Full Radius.'],
            [<code>icon</code>, <code>ReactNode</code>, 'The icon: 20 px at Large, 18 px at Medium. Figma: Pick Icon. Required.'],
            [<code>color</code>, <code>string</code>, <>Modifiable only: its colour, any CSS colour, for the icon and the Active edge. Default white (neutral/slate/0); <code>"inherit"</code> takes the colour of the text around it. The other styles ignore it.</>],
            [<code>aria-label</code>, <code>string</code>, 'Its name, for screen readers and agents. Required.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, <>Keeps a disabled button in the tab order, so it can say why: point <code>aria-describedby</code> at the reason.</>],
            [<code>type</code>, <code>"button" | "reset" | "submit"</code>, 'What it does in a form. Default "button".'],
            [<code>pendingAnnouncement</code>, <code>string</code>, 'What screen readers hear once it has been pending for a second.'],
            [<code>onClick</code>, <code>(event, details) =&gt; unknown</code>, 'Runs on a press. Return a Promise to keep it pending until it settles.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
