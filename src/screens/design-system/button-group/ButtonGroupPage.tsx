import { Menu, MenuContent, MenuItem } from '@ui-sdk/react/menu'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick, useOnBack } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { coloursIn, over, ratio, type Rgba } from '../button/contrast.ts'
import { ArrowLeftIcon, ArrowRightIcon } from '../button/sample-icons.tsx'
import { jsxAttr, jsxText, wait } from '../playground-code.ts'
import {
  ButtonGroup,
  ButtonGroupItem,
  ButtonGroupItemPicture,
  ButtonGroupMenuTrigger,
  ButtonGroupPicture,
  ButtonGroupToggle,
  type ButtonGroupItemState,
  type ButtonGroupSize,
} from '../../../components/ui/ButtonGroup.tsx'
import { ArrowDownIcon, BoldIcon, ItalicIcon, UnderlineIcon } from './group-icons.tsx'
import './group-page.css'

/* Sample content, in one place. Figma: "Button Group [1.1]" (493:8644) and "Button Group Items [1.1]" (226:4669), Base Components › Button Group. */
const SIZES: { value: ButtonGroupSize; label: string; px: number; note: string }[] = [
  { value: 'small', label: 'Small', px: 36, note: 'The default, for toolbars and filters beside 36 or 40 px controls.' },
  { value: 'x-small', label: 'X-Small', px: 32, note: 'Beside 32 px controls, like a table’s toolbar.' },
  { value: '2x-small', label: '2X-Small', px: 24, note: 'Inside a card or a chart, like previous and next on a small card. Its label is 12 px.' },
]
const QUANTITIES = ['2', '3', '4', '5', '6'] as const
type Quantity = (typeof QUANTITIES)[number]
const ICONS = [
  { value: 'none', label: 'None' },
  { value: 'leading', label: 'Left' },
  { value: 'trailing', label: 'Right' },
  { value: 'both', label: 'Left and right' },
  { value: 'only', label: 'Icon only' },
] as const
type Icons = (typeof ICONS)[number]['value']
const KINDS = [
  { value: 'button', label: 'Buttons' },
  { value: 'toggle', label: 'Toggles' },
] as const
type Kind = (typeof KINDS)[number]['value']
/** Figma's states, then Focus, which it doesn't draw (Added beyond Figma). */
const STATES: { value: ButtonGroupItemState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'active', label: 'Active' },
  { value: 'disabled', label: 'Disabled' },
  { value: 'focus', label: 'Focus (added)' },
]
/** Figma's five icon layouts per state and size. */
const LAYOUTS: { value: Icons; label: string }[] = [
  { value: 'none', label: 'Label' },
  { value: 'leading', label: 'Left icon' },
  { value: 'trailing', label: 'Right icon' },
  { value: 'both', label: 'Both icons' },
  { value: 'only', label: 'Icon only' },
]
const LABELS = ['Day', 'Week', 'Month', 'Quarter', 'Year', 'All']

/** What the Playground shows when it opens: Figma's defaults (06, Small, labels, no icons), with a label per item. */
const START = { size: 'small' as ButtonGroupSize, quantity: '6' as Quantity, kind: 'button' as Kind, icons: 'none' as Icons, label: '', disabled: false, pending: false }
type Props = typeof START

const iconCode = (icons: Icons) =>
  icons === 'only' ? ' icon={<ArrowDownIcon />}' : `${icons === 'leading' || icons === 'both' ? ' leadingIcon={<ArrowLeftIcon />}' : ''}${icons === 'trailing' || icons === 'both' ? ' trailingIcon={<ArrowRightIcon />}' : ''}`

function labelsOf(p: Props) {
  const n = Number(p.quantity)
  const first = p.label.trim()
  return LABELS.slice(0, n).map((l, i) => (i === 0 && first ? first : l))
}

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const tag = p.kind === 'toggle' ? 'ButtonGroupToggle' : 'ButtonGroupItem'
  const labels = labelsOf(p)
  const items = labels.map((l, i) => {
    const last = i === labels.length - 1
    const extra = `${last && p.disabled ? ' disabled' : ''}${p.kind === 'button' && p.pending ? ' onClick={refresh}' : ''}`
    return p.icons === 'only'
      ? `  <${tag}${iconCode(p.icons)} aria-label=${jsxAttr(l)}${extra} />`
      : `  <${tag}${iconCode(p.icons)}${extra}>${jsxText(l)}</${tag}>`
  })
  const icons = p.icons === 'only' ? ['ArrowDownIcon'] : [(p.icons === 'leading' || p.icons === 'both') && 'ArrowLeftIcon', (p.icons === 'trailing' || p.icons === 'both') && 'ArrowRightIcon'].filter(Boolean)
  const notes = [
    icons.length > 0 && `// ${icons.join(' and ')} stand${icons.length === 1 ? 's' : ''} for your own icon component${icons.length === 1 ? '' : 's'} (AlignUI's icons are Remix Icon).`,
    p.kind === 'button' && p.pending && '// refresh() returns a Promise: the item stays pending until it settles.',
  ].filter(Boolean)
  return `import { ButtonGroup, ${tag} } from '@/components/ui/ButtonGroup'\n\n${notes.map((n) => `${n}\n`).join('')}<ButtonGroup${p.size !== 'small' ? ` size="${p.size}"` : ''} aria-label="Period">\n${items.join('\n')}\n</ButtonGroup>`
}

function iconProps(icons: Icons): { icon?: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode } {
  if (icons === 'only') return { icon: <ArrowDownIcon /> }
  return {
    leadingIcon: icons === 'leading' || icons === 'both' ? <ArrowLeftIcon /> : undefined,
    trailingIcon: icons === 'trailing' || icons === 'both' ? <ArrowRightIcon /> : undefined,
  }
}

/** A live item of either kind, with a label or the icon alone. */
function LiveItem({ kind, icons, label, disabled, onClick }: { kind: Kind; icons: Icons; label: string; disabled?: boolean; onClick?: () => Promise<void> }) {
  const ic = iconProps(icons)
  if (kind === 'toggle') {
    return icons === 'only' ? <ButtonGroupToggle icon={ic.icon} aria-label={label} disabled={disabled} /> : <ButtonGroupToggle leadingIcon={ic.leadingIcon} trailingIcon={ic.trailingIcon} disabled={disabled}>{label}</ButtonGroupToggle>
  }
  return icons === 'only' ? <ButtonGroupItem icon={ic.icon} aria-label={label} disabled={disabled} onClick={onClick} /> : <ButtonGroupItem leadingIcon={ic.leadingIcon} trailingIcon={ic.trailingIcon} disabled={disabled} onClick={onClick}>{label}</ButtonGroupItem>
}

/** One live Button Group and a control for each of its props; the code under it follows them. */
function GroupPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const labels = labelsOf(p)
  return (
    <Playground
      label="Button Group playground"
      live={
        <ButtonGroup key={`${p.kind}-${p.size}`} size={p.size} aria-label="Period">
          {labels.map((l, i) => (
            <LiveItem key={i} kind={p.kind} icons={p.icons} label={l} disabled={p.disabled && i === labels.length - 1} onClick={p.kind === 'button' && p.pending ? () => wait(2000) : undefined} />
          ))}
        </ButtonGroup>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Quantity" value={p.quantity} options={QUANTITIES.map((q) => ({ value: q, label: q }))} onChange={set('quantity')} />
          <PlaygroundSelect label="Items" value={p.kind} options={[...KINDS]} onChange={set('kind')} />
          <PlaygroundSelect label="Icons" value={p.icons} options={[...ICONS]} onChange={set('icons')} />
          <PlaygroundText label={p.icons === 'only' ? 'First label (aria-label)' : 'First label'} value={p.label} placeholder={LABELS[0]} onChange={set('label')} />
          <PlaygroundSwitch label="Last one disabled" checked={p.disabled} onChange={set('disabled')} />
          {p.kind === 'button' && <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />}
        </>
      }
    />
  )
}

function SizeSwitch({ id, value, onChange }: { id: string; value: ButtonGroupSize; onChange: (v: ButtonGroupSize) => void }) {
  return (
    <div className="gp-matrix-head">
      <p id={id}>Table size</p>
      <SegmentedControl className="gp-size" aria-labelledby={id} value={value} onValueChange={(v) => onChange(v as ButtonGroupSize)}>
        <SegmentedControlIndicator />
        {SIZES.map((s) => (
          <SegmentedControlItem key={s.value} value={s.value}>{s.label} ({s.px})</SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}

/** All 60 item variants, laid out as the Figma set: states down, icon layouts across, one size at a time. */
function StateTable() {
  const [size, setSize] = useState<ButtonGroupSize>('small')
  const sizeLabel = SIZES.find((s) => s.value === size)!.label
  return (
    <div className="gp-matrix">
      <SizeSwitch id="gp-size-label" value={size} onChange={setSize} />
      <table className="gp-table">
        <caption className="ds-visually-hidden">Button Group items, {sizeLabel}, every icon layout in every state</caption>
        <thead>
          <tr>
            <td />
            {LAYOUTS.map((l) => <th key={l.value} scope="col">{l.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {STATES.map((st) => (
            <tr key={st.value}>
              <th scope="row">{st.label}</th>
              {LAYOUTS.map((l) => (
                <td key={l.value} data-label={l.label}>
                  <span className="gp-picture" role="img" aria-label={`${sizeLabel} item, ${l.label.toLowerCase()}, ${st.label.toLowerCase()}`}>
                    <ButtonGroupPicture size={size}>
                      <ButtonGroupItemPicture state={st.value} {...iconProps(l.value)}>{l.value === 'only' ? undefined : 'Button'}</ButtonGroupItemPicture>
                    </ButtonGroupPicture>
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

/** All 15 group variants, as the Figma set: per size, six items down to two. */
function GroupTable() {
  return (
    <div className="gp-matrix gp-groups">
      {SIZES.map((s) => (
        <section key={s.value} aria-label={`${s.label} (${s.px})`}>
          <h4>{s.label} ({s.px})</h4>
          <ul>
            {[...QUANTITIES].reverse().map((q) => (
              <li key={q}>
                <span className="gp-picture" role="img" aria-label={`${q} items, ${s.label}`}>
                  <ButtonGroupPicture size={s.value}>
                    {Array.from({ length: Number(q) }, (_, i) => <ButtonGroupItemPicture key={i}>Button</ButtonGroupItemPicture>)}
                  </ButtonGroupPicture>
                </span>
                <span className="gp-count">{q} items</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/* Contrast: what each colour is called in the Figma file, as the CSS sets it. */
type Read = 'default' | 'hover' | 'active'
const FILL: Record<Read, string> = { default: 'bg/white-0', hover: 'bg/weak-50', active: 'bg/weak-50' }
const TEXT: Record<Read, string> = { default: 'text/sub-600', hover: 'text/sub-600', active: 'text/strong-950' }
const ICON: Record<Read, string> = { default: 'icon/sub-600', hover: 'icon/sub-600', active: 'icon/strong-950' }
type Flag = { id: string; state: Read | 'focus'; what: 'Label' | 'Icon' | 'Focus ring'; token: string; on: string; value: number; needs: number }

function fillOf(el: HTMLElement, page: Rgba): Rgba {
  return over(coloursIn(getComputedStyle(el).backgroundColor)[0] ?? [0, 0, 0, 0], page)
}

/**
 * Reads every pair from the running CSS and keeps those below AA: the label against its fill at 4.5:1 (14 and 12 px
 * text, 1.4.3), an icon-only item's icon at 3:1, its only visible name (1.4.11), in Default, Hover and Active; then the
 * focus ring against the page, 3:1, the stronger of its two layers counting, as the Button page reads its own. Disabled
 * is left out: WCAG asks no contrast of a control that can't be used.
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
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe] .al-button-group-item')) {
        const state = (el.dataset.preview === 'focus' ? 'focus' : el.dataset.preview === 'hover' ? 'hover' : el.dataset.pressed !== undefined ? 'active' : 'default') as Read | 'focus'
        if (state === 'focus') {
          const layers = coloursIn(getComputedStyle(el).boxShadow)
            .slice(-2)
            .map((c, i) => ({ token: ['bg/white-0', 'alpha/slate/alpha-16'][i], value: ratio(over(c, page), page) }))
          if (layers.length === 0) continue
          const ring = layers.reduce((a, b) => (b.value > a.value ? b : a))
          checked++
          if (ring.value < 3) flags.push({ id: 'ring', state, what: 'Focus ring', token: ring.token, on: 'bg/white-0 (the page)', value: ring.value, needs: 3 })
          continue
        }
        const fill = fillOf(el, page)
        const onlyIcon = el.dataset.iconOnly !== undefined
        const part = el.querySelector<HTMLElement>(onlyIcon ? '.al-button-group-icon' : '.al-button-group-label')!
        const value = ratio(over(coloursIn(getComputedStyle(part).color)[0], fill), fill)
        const needs = onlyIcon ? 3 : 4.5
        checked++
        if (value < needs) flags.push({ id: `${state}-${onlyIcon ? 'icon' : 'label'}`, state, what: onlyIcon ? 'Icon' : 'Label', token: onlyIcon ? ICON[state] : TEXT[state], on: FILL[state], value, needs })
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
    <div className="gp-contrast">
      <div ref={probes} className="gp-probes dp-stage" aria-hidden="true">
        {(['default', 'hover', 'active', 'focus'] as const).map((st) =>
          (st === 'focus' ? [false] : [false, true]).map((io) => (
            <span key={`${st}-${io}`} data-probe>
              <ButtonGroupPicture>
                <ButtonGroupItemPicture state={st} {...(io ? { icon: <ArrowDownIcon /> } : {})}>{io ? undefined : 'Aa'}</ButtonGroupItemPicture>
              </ButtonGroupPicture>
            </span>
          )),
        )}
      </div>
      <p className="gp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Button Group colour pairs below WCAG AA"
          columns={['Item', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="gp-flag-name">
              <span className="gp-flag-specimen" aria-hidden="true">
                <ButtonGroupPicture>
                  <ButtonGroupItemPicture state={f.state} {...(f.what === 'Icon' ? { icon: <ArrowDownIcon /> } : {})}>{f.what === 'Icon' ? undefined : 'Aa'}</ButtonGroupItemPicture>
                </ButtonGroupPicture>
              </span>
              <span>{f.what === 'Focus ring' ? 'Every item, focus' : `${cap(f.state)}${f.what === 'Icon' ? ', icon only' : ''}`}</span>
            </span>,
            <span className="gp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="gp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

/** Figma's text-format example: a font menu, then Bold, Italic and Underline, which can all be on. Its menu closes on browser Back, as every layer on these pages. */
function TextFormatRow({ arrowOnBold = false, size = 'small' }: { arrowOnBold?: boolean; size?: ButtonGroupSize }) {
  const [open, setOpen] = useState(false)
  useOnBack(useCallback(() => setOpen(false), []))
  return (
    <ButtonGroup size={size} aria-label="Text formatting">
      <Menu open={open} onOpenChange={setOpen}>
        <ButtonGroupMenuTrigger trailingIcon={<ArrowDownIcon />}>Inter</ButtonGroupMenuTrigger>
        <MenuContent>
          <MenuItem>Inter</MenuItem>
          <MenuItem>Georgia</MenuItem>
          <MenuItem>Menlo</MenuItem>
        </MenuContent>
      </Menu>
      {arrowOnBold ? <ButtonGroupToggle leadingIcon={<BoldIcon />} trailingIcon={<ArrowDownIcon />}>Bold</ButtonGroupToggle> : <ButtonGroupToggle icon={<BoldIcon />} aria-label="Bold" defaultPressed />}
      <ButtonGroupToggle icon={<ItalicIcon />} aria-label="Italic" />
      <ButtonGroupToggle icon={<UnderlineIcon />} aria-label="Underline" />
    </ButtonGroup>
  )
}

export function ButtonGroupPage() {
  return (
    <article className="dp-page gp-page">
      <DocsPageHeader title="Button Group" lede="Buttons joined in one row, for a few related actions or options: a toolbar, a view switcher, previous and next. Two to six items, one size for all of them; an item can stay pressed. It looks like AlignUI and behaves like UI SDK's Button, Toggle and Menu.">
        <CodeBlock code={"import {\n  ButtonGroup,\n  ButtonGroupItem,\n  ButtonGroupToggle,\n  ButtonGroupMenuTrigger,\n} from '@/components/ui/ButtonGroup'"} label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a size and how many items, make them buttons or toggles, add icons, change the first label, and turn on Disabled or Pending. The code under it follows what you pick; press the items to try them.">
        <GroupPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, on two icon-only items, then every item in every state and every group, laid out as the Figma component sets are.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem icon={<ArrowLeftIcon />} aria-label="Previous" /><ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Next" /></ButtonGroup> },
            { name: 'Hover', how: 'Point at one: its fill turns grey.', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem icon={<ArrowLeftIcon />} aria-label="Previous" /><ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Next" /></ButtonGroup> },
            { name: 'Active', how: 'Press a toggle: it stays grey with a dark icon until pressed again.', specimen: <ButtonGroup aria-label="Text style"><ButtonGroupToggle icon={<BoldIcon />} aria-label="Bold" defaultPressed /><ButtonGroupToggle icon={<ItalicIcon />} aria-label="Italic" /></ButtonGroup> },
            { name: 'Focus', how: 'Tab to one: a ring around it (added, see below).', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem icon={<ArrowLeftIcon />} aria-label="Previous" /><ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Next" /></ButtonGroup> },
            { name: 'Disabled', how: 'Set disabled: grey, with no line of its own. Tab skips it.', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem icon={<ArrowLeftIcon />} aria-label="Previous" disabled /><ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Next" /></ButtonGroup> },
            { name: 'Pending', how: 'Press one: a spinner takes the icon’s place for 2 seconds, and more presses are ignored.', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem icon={<ArrowLeftIcon />} aria-label="Previous" onClick={() => wait(2000)} pendingAnnouncement="Loading" /><ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Next" onClick={() => wait(2000)} pendingAnnouncement="Loading" /></ButtonGroup> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every item in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or tabbing: all 60 of Figma's item variants, its four states in each icon layout, one size at a time, each item in a group of one so it shows the group's edge. Focus is added (Figma draws none). The label is Figma's own placeholder.</p>
          <StateTable />
        </div>
        <div className="dp-example" id="groups">
          <h3>Every group</h3>
          <p>All 15 of Figma's group variants: two to six items in each size, joined with no gap, the end items taking the group's corners.</p>
          <GroupTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which items and size to pick, and what to use instead.">
        <dl className="gp-pick">
          <div>
            <dt>Item</dt>
            <dd>
              <code>ButtonGroupItem</code> for an action, like Previous or Refresh. <code>ButtonGroupToggle</code> for an option that stays on until pressed again, like Bold: on, it shows Figma's Active look, and several can be on at once. <code>ButtonGroupMenuTrigger</code>, inside a <code>Menu</code>, for one that opens a list, like a font name with ▾. One group can mix them, as Figma's text-format example does.
            </dd>
          </div>
          {SIZES.map((s) => (
            <div key={s.value}>
              <dt>{s.label} ({s.px})</dt>
              <dd>{s.note}</dd>
            </div>
          ))}
          <div>
            <dt>Quantity</dt>
            <dd>Two to six items, as Figma draws them. Past six, the actions are too many for one row: use a menu for the rest.</dd>
          </div>
          <div>
            <dt>Icons</dt>
            <dd>A label alone, an icon before or after it, both, or an icon alone. An icon alone needs an <code>aria-label</code>, its only name. Keep the items of one group alike: all labelled, or all icons.</dd>
          </div>
        </dl>
        <figure className="gp-figma-note">
          <blockquote>
            <p>“Button Groups, a vital component within our design system, offer a seamless way to organize and present multiple buttons or actions cohesively. … One common use case is within rich text editors, where authors can easily access formatting options like bold, italic, and more within a single, well-organized interface.”</p>
            <p>“… it is recommended to edit the size within the "Button Group" properties. This ensures uniform sizing for all buttons within the group …”</p>
          </blockquote>
          <figcaption>AlignUI's Figma file, on the Button Group. Its sets have two to six items, three sizes and four item states, all here. So here the size is set on the group only, and every item takes it.</figcaption>
        </figure>
        <UsageLists
          use={['A few related actions side by side: previous and next, zoom in and out.', 'Options that stay on, like Bold, Italic and Underline in an editor.', 'A short toolbar that mixes them, like a font menu then the text options.']}
          avoid={['Picking one of several, like a chart’s period: use the Segmented Control.', 'Moving between pages of content: use Tabs or Pagination.', 'One action alone, or unrelated ones: use the Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <ButtonGroup aria-label="Pages"><ButtonGroupItem leadingIcon={<ArrowLeftIcon />}>Previous</ButtonGroupItem><ButtonGroupItem trailingIcon={<ArrowRightIcon />}>Next</ButtonGroupItem></ButtonGroup>, text: 'Related actions in one group, each with a label and its icon, so the row reads as one set.' },
            { tone: 'dont', specimen: <ButtonGroup aria-label="Actions"><ButtonGroupItem>Share</ButtonGroupItem><ButtonGroupItem>Archive</ButtonGroupItem><ButtonGroupItem>Delete</ButtonGroupItem></ButtonGroup>, text: 'Delete joined to Share and Archive. Joined items look alike and equal, so a slip of the pointer deletes; give Delete a Button of its own.' },
            { tone: 'do', specimen: <TextFormatRow />, text: 'An arrow only on the item that opens a list, as in Figma’s text-format example: the font menu, then Bold, Italic and Underline.' },
            { tone: 'dont', specimen: <TextFormatRow arrowOnBold />, text: 'An arrow on Bold, which opens nothing. People expect a list and get a toggle.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Button Group keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus from item to item, and shows the focus ring. A disabled item is skipped, unless focusableWhenDisabled is set.'],
            [<kbd>Enter</kbd>, 'Presses an item: runs its action, turns a toggle on or off, or opens a menu.'],
            [<kbd>Space</kbd>, 'The same as Enter.'],
            [<><kbd>↓</kbd> <kbd>↑</kbd></>, 'On a menu item: opens its list on the first or last choice. In the list, they move between choices, Enter picks one and Esc closes it, back to the item.'],
          ]}
        />
        <ul className="gp-notes">
          <li>A screen reader hears the group's name, from its <code>aria-label</code> (“Text formatting”), then each item's label or <code>aria-label</code> and its role: “button”; a toggle also says “pressed” or “not pressed”; a menu item says it opens a menu and whether it's open. Icons are hidden from screen readers.</li>
          <li>While a button item's action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>Items are 36, 32 or 24 px tall. 24 px, at 2X-Small, is the smallest target WCAG 2.2 allows (2.5.8); joined items meet it with nothing to spare, so keep 2X-Small for small spaces.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so a pair may fall below WCAG 2.2 AA: 4.5:1 for the label against its fill, as it is text (1.4.3), and 3:1 for an icon-only item's icon, its only visible name, and for the focus ring (1.4.11), in Default, Hover and Active. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="gp-built">
          <p>
            <b>A named group</b> (<code>role="group"</code> with its <code>aria-label</code>) holding three UI SDK parts, each with its behaviour unchanged:
          </p>
          <ul>
            <li><b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>) for <code>ButtonGroupItem</code>, the same base as the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>: a native button that Enter and Space press and Tab reaches; it waits while an action that returns a Promise runs; disabled, or focusable when disabled; it joins the agent bridge with its label.</li>
            <li><b>UI SDK's Toggle</b> (<code>@ui-sdk/react/toggle</code>) for <code>ButtonGroupToggle</code>: a button that stays pressed until pressed again and tells screen readers with <code>aria-pressed</code>; <code>defaultPressed</code>, or <code>pressed</code> with <code>onPressedChange</code>, set it.</li>
            <li><b>UI SDK's Menu</b> (<code>@ui-sdk/react/menu</code>) for <code>ButtonGroupMenuTrigger</code>: its trigger opens the menu's list, the arrow keys move in it, Esc closes it and focus comes back to the item.</li>
          </ul>
          <p>
            <b>AlignUI adds the look only:</b> the joined row and its edge, the size, and the items' colours, lines, text styles and corners, from the AlignUI tokens. It adds no behaviour of its own; the list a menu item opens is UI SDK's own for now. Five things the Figma file doesn't draw or do are listed under <a href={hrefFor('button-group', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Button Group does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="gp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="gp-added-picture" role="img" aria-label="Three items, the middle one with focus">
                <ButtonGroupPicture>
                  <ButtonGroupItemPicture>1D</ButtonGroupItemPicture>
                  <ButtonGroupItemPicture state="focus">1W</ButtonGroupItemPicture>
                  <ButtonGroupItemPicture>1M</ButtonGroupItemPicture>
                </ButtonGroupPicture>
              </span>
            </div>
            <div>
              <h3>Focus</h3>
              <p>Figma draws no focus for the Button Group. Here an item with keyboard focus shows the AlignUI Button's focus ring for its Neutral Stroke look, outside the item and over its neighbours and the group's edge, so all of it shows. People using a keyboard need to see where they are (WCAG 2.4.7). A disabled item that keeps focus shows the same ring over its disabled look.</p>
              <p>
                That ring is faint: it uses the Button's focus ring tokens, kept exactly, so against the page it falls below the 3:1 AA asks for. See <a href={hrefFor('button-group', 'contrast')} onClick={onLinkClick}>Colour pairs below AA</a>.
              </p>
              <p className="gp-added-how">Tab to an item above to see it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <ButtonGroup aria-label="Data">
                <ButtonGroupItem leadingIcon={<ArrowLeftIcon />} onClick={() => wait(2000)} pendingAnnouncement="Loading">Earlier</ButtonGroupItem>
                <ButtonGroupItem icon={<ArrowRightIcon />} aria-label="Later" onClick={() => wait(2000)} pendingAnnouncement="Loading" />
              </ButtonGroup>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look. While a button item's action runs, a spinner shows, as on the Button: in the leading icon's place, so the item keeps its width; before the label, which then grows the item a little, when there is no icon before it; alone, over the content, on an icon-only item and at 2X-Small. The item keeps its label, and a screen reader still hears its name and that it's busy. It ignores more presses. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade. Toggles and menu items have none: they don't wait.</p>
              <p className="gp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="gp-added-picture" role="img" aria-label="Two items, the first disabled with focus">
                <ButtonGroupPicture>
                  <ButtonGroupItemPicture state="disabled">Export</ButtonGroupItemPicture>
                  <ButtonGroupItemPicture>Print</ButtonGroupItemPicture>
                </ButtonGroupPicture>
              </span>
            </div>
            <div>
              <h3>Focus on a disabled item</h3>
              <p>Disabled items leave the tab order, as UI SDK's do. With <code>focusableWhenDisabled</code> one stays reachable, so it can say why it's unavailable: point <code>aria-describedby</code> at the reason. It keeps Figma's disabled look and adds the focus ring.</p>
              <div className="gp-added-how">
                Tab to this one to see it:{' '}
                <div className="gp-row gp-why">
                  <ButtonGroup aria-label="Report">
                    <ButtonGroupItem disabled focusableWhenDisabled aria-describedby="gp-export-why">Export</ButtonGroupItem>
                    <ButtonGroupItem>Print</ButtonGroupItem>
                  </ButtonGroup>
                  <span id="gp-export-why">Export is off while the report loads.</span>
                </div>
              </div>
            </div>
          </li>
          <li className="gp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Here the lines between items and the focus ring are drawn as shadows, and forced colours (Windows contrast themes) remove shadows. So there each item gets an outline in the system's colours, and a thicker one when it has focus, so the items stay apart and people using a keyboard can see where they are. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="gp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="gp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped item doesn't stay looking hovered. UI SDK shows hover on every device.</p>
              <p className="gp-added-how">To see it, point at an item with a mouse; on a phone, tap one: it keeps its look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The group's are AlignUI's; each item takes its UI SDK part's own props too.">
        <SpecTable
          caption="ButtonGroup props"
          columns={['ButtonGroup prop', 'Type', 'Does']}
          rows={[
            [<code>size</code>, <code>"small" | "x-small" | "2x-small"</code>, 'The size of every item in it: 36, 32 or 24 px. Figma: Size. Default "small".'],
            [<code>aria-label</code>, <code>string</code>, 'The group’s name, what its items are about: “Text formatting”. Required, or aria-labelledby.'],
            [<code>children</code>, <code>ReactNode</code>, 'Two to six items. Figma: Quantity.'],
          ]}
        />
        <SpecTable
          caption="Item props"
          columns={['Item prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label, and its name for screen readers and agents. Figma: Edit Text.'],
            [<code>leadingIcon</code>, <code>ReactNode</code>, 'An icon before the label. Figma: Left Icon and Pick Left.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'An icon after the label. Figma: Right Icon and Pick Right.'],
            [<code>icon</code>, <code>ReactNode</code>, 'The icon alone, with no label. Figma: Only Icon and Pick Icon. Needs aria-label.'],
            [<code>aria-label</code>, <code>string</code>, 'The name of an icon-only item: “Bold”. Required with icon.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order. Figma: Disabled.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, <>Keeps a disabled item in the tab order, so it can say why: point <code>aria-describedby</code> at the reason.</>],
            [<code>defaultPressed</code>, <code>boolean</code>, <><code>ButtonGroupToggle</code> only: starts it pressed (Figma: Active).</>],
            [<><code>pressed</code>, <code>onPressedChange</code></>, <code>boolean</code>, <><code>ButtonGroupToggle</code> only: whether it is pressed, to control it.</>],
            [<code>onClick</code>, <code>(event, details) =&gt; unknown</code>, <><code>ButtonGroupItem</code>: runs on a press. Return a Promise to keep it pending until it settles.</>],
            [<code>pendingAnnouncement</code>, <code>string</code>, <><code>ButtonGroupItem</code> only: what screen readers hear once it has been pending for a second.</>],
          ]}
        />
      </DocsSection>
    </article>
  )
}
