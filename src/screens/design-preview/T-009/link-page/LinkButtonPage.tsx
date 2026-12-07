import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../../../design-system/appearance.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists, type Option } from '../../../design-system/docs-parts.tsx'
import { coloursIn, over, ratio } from '../../../design-system/button/contrast.ts'
import { ArrowLeftIcon, ArrowRightIcon } from '../../../design-system/button/sample-icons.tsx'
import { jsxAttr, jsxText } from '../../../design-system/playground-code.ts'
import { Button } from '../../../../components/ui/Button.tsx'
import { LinkButtonDraft as LinkButton, LinkButtonPicture, type LinkButtonSize, type LinkButtonVariant } from '../components/LinkButtonDraft.tsx'
import './link-page.css'

/* Sample content, in one place. Figma: "Link Buttons [1.1]" (168:4889), Base Components › Button. */
const VARIANTS: { value: LinkButtonVariant; label: string; note: string }[] = [
  { value: 'gray', label: 'Gray', note: 'A quiet link that shouldn’t pull the eye, like “Forgot password?” under a field or “Skip” at the end of a step.' },
  { value: 'black', label: 'Black', note: 'A link with the weight of the text around it, like “Edit” beside a heading.' },
  { value: 'primary', label: 'Primary', note: 'The link people are most likely to want, like “View all” or “Learn more”.' },
  { value: 'error', label: 'Error', note: 'A link that removes or undoes something, like “Remove” or “Cancel subscription”.' },
  { value: 'modifiable', label: 'Modifiable', note: 'A link in a colour you choose: Figma’s guideline says Modifiable takes other colours. Here it is white by default, as the Figma file draws it, for a dark or coloured surface; color sets any other colour, and "inherit" takes the colour of the text around it. This page shows the white one on black so it can be seen.' },
]
const SIZES: { value: LinkButtonSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 20 },
  { value: 'small', label: 'Small', px: 16 },
]
const STATES = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
  { value: 'disabled', label: 'Disabled' },
] as const
type State = (typeof STATES)[number]['value']

/** Modifiable's colour (its color prop). White is Figma's own; the others show it can be changed, with tokens only. */
type ColourPick = 'white' | 'inherit' | 'primary'
const COLOURS: (Option<ColourPick> & { css?: string })[] = [
  { value: 'white', label: 'White (default)' },
  { value: 'inherit', label: 'Text around it (inherit)', css: 'inherit' },
  { value: 'primary', label: 'Primary', css: 'var(--primary-base)' },
]
const colourOf = (pick: ColourPick) => COLOURS.find((c) => c.value === pick)!.css

/** What it is: a link when it goes to a page (an <a> through render, UI SDK's way), a button when it does something here. */
type Kind = 'link' | 'button'
const KINDS: Option<Kind>[] = [
  { value: 'link', label: 'Link (goes to a page)' },
  { value: 'button', label: 'Button (does something here)' },
]
/** Where the sample link in the code goes. The live one goes to this Playground (an in-page link, so pressing it keeps you on this page). */
const SAMPLE_HREF = '/pricing'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** What the Playground shows when it opens: Figma's own defaults (Gray, Medium (20), both arrows, Underline off, "Link Button"). */
const START = { variant: 'gray' as LinkButtonVariant, size: 'medium' as LinkButtonSize, kind: 'link' as Kind, colour: 'white' as ColourPick, label: 'Link Button', leading: true, trailing: true, underline: false, disabled: false, pending: false }
type Props = typeof START

/** Modifiable is white by default (as Figma draws it), so on this page every white sample of it sits on black, to be seen. */
const OnColour = ({ on, children }: { on: boolean; children: ReactNode }) => (on ? <span className="lp-on-colour">{children}</span> : <>{children}</>)

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || 'Link Button'
  const colour = p.variant === 'modifiable' ? colourOf(p.colour) : undefined
  const pending = p.kind === 'button' && p.pending
  const props = [
    p.variant !== 'gray' && `variant="${p.variant}"`,
    p.size !== 'medium' && `size="${p.size}"`,
    p.underline && 'underline',
    p.leading && 'leadingIcon={<ArrowLeftIcon />}',
    p.trailing && 'trailingIcon={<ArrowRightIcon />}',
    colour && `color="${colour}"`,
    p.disabled && 'disabled',
    p.kind === 'link' ? `render={<a href=${jsxAttr(SAMPLE_HREF)} />}` : pending ? 'onClick={save}' : 'onClick={run}',
  ].filter(Boolean)
  const icons = [p.leading && 'ArrowLeftIcon', p.trailing && 'ArrowRightIcon'].filter(Boolean)
  const notes = [
    icons.length > 0 && `// ${icons.join(' and ')} stand${icons.length === 1 ? 's' : ''} for your own icon component${icons.length === 1 ? '' : 's'} (AlignUI's icons are Remix Icon).`,
    pending && '// save() returns a Promise: it stays pending until it settles.',
  ].filter(Boolean)
  return `import { LinkButton } from '@/components/ui/LinkButton'\n\n${notes.map((n) => `${n}\n`).join('')}<LinkButton ${props.join(' ')}>${jsxText(label)}</LinkButton>`
}

/** One live Link Button and a control for each of its props; the code under it follows them. */
function LinkPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const label = p.label.trim() || 'Link Button'
  return (
    <Playground
      label="Link Button playground"
      live={
        <OnColour on={p.variant === 'modifiable' && p.colour === 'white'}>
          <LinkButton
            variant={p.variant}
            size={p.size}
            underline={p.underline}
            leadingIcon={p.leading ? <ArrowLeftIcon /> : undefined}
            trailingIcon={p.trailing ? <ArrowRightIcon /> : undefined}
            color={p.variant === 'modifiable' ? colourOf(p.colour) : undefined}
            disabled={p.disabled}
            render={p.kind === 'link' ? <a href="#playground" /> : undefined}
            onClick={p.kind === 'button' && p.pending ? () => wait(2000) : undefined}
          >
            {label}
          </LinkButton>
        </OnColour>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Style" value={p.variant} options={VARIANTS} onChange={set('variant')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundSelect label="Renders as" value={p.kind} options={KINDS} onChange={set('kind')} />
          <PlaygroundSelect label="Colour (Modifiable)" value={p.colour} options={COLOURS.map(({ value, label }) => ({ value, label }))} onChange={set('colour')} disabled={p.variant !== 'modifiable'} />
          <PlaygroundText label="Label" value={p.label} placeholder="Link Button" onChange={set('label')} />
          <PlaygroundSwitch label="Leading icon" checked={p.leading} onChange={set('leading')} />
          <PlaygroundSwitch label="Trailing icon" checked={p.trailing} onChange={set('trailing')} />
          <PlaygroundSwitch label="Underline" checked={p.underline} onChange={set('underline')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
          {p.kind === 'button' && <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />}
        </>
      }
    />
  )
}

/** Every style, size, underline and state, as the Figma component set lays them out: states down, styles across, underline off and on in each cell. */
function StateTable() {
  const [size, setSize] = useState<LinkButtonSize>('medium')
  const sizeLabel = SIZES.find((s) => s.value === size)!.label
  return (
    <div className="lp-matrix">
      <div className="lp-matrix-head">
        <p id="lp-size-label">Table size</p>
        <SegmentedControl className="lp-size" aria-labelledby="lp-size-label" value={size} onValueChange={(v) => setSize(v as LinkButtonSize)}>
          <SegmentedControlIndicator />
          {SIZES.map((s) => (
            <SegmentedControlItem key={s.value} value={s.value}>{s.label} ({s.px})</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <table className="lp-table">
        <caption className="ds-visually-hidden">Link Buttons, {sizeLabel}, every style in every state, underline off and on</caption>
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
                    <span className="lp-pair" role="img" aria-label={`${v.label}, ${st.label.toLowerCase()}: underline off, and underline on`}>
                      <LinkButtonPicture variant={v.value} size={size} state={st.value} leadingIcon={<ArrowLeftIcon />} trailingIcon={<ArrowRightIcon />}>Link Button</LinkButtonPicture>
                      <LinkButtonPicture variant={v.value} size={size} state={st.value} leadingIcon={<ArrowLeftIcon />} trailingIcon={<ArrowRightIcon />} underline>Link Button</LinkButtonPicture>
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

/* Figma variable names behind each label, as the CSS sets them. Modifiable is read on this page's black backdrop. */
function nameOf(variant: LinkButtonVariant, state: Exclude<State, 'disabled'>) {
  if (variant === 'gray') return state === 'focus' ? 'text/strong-950' : 'text/sub-600'
  if (variant === 'black') return 'text/strong-950'
  if (variant === 'primary') return state === 'hover' ? 'primary-dark' : 'primary-base'
  if (variant === 'error') return state === 'hover' ? 'red/700' : 'state/error/base'
  return 'neutral/slate/0 (its default colour)'
}
const onName = (variant: LinkButtonVariant) => (variant === 'modifiable' ? 'static/static-black (this page’s backdrop)' : 'bg/white-0 (the page)')
/* The focus ring's two layers, as components/buttons/*-focus draw them: 2 px of bg/white-0, then 2 px of the style's alpha. */
const ringNames = (variant: LinkButtonVariant) => ['bg/white-0', variant === 'primary' ? 'alpha/primary-alpha-10' : variant === 'error' ? 'alpha/red/alpha-10' : 'alpha/slate/alpha-16']

type Flag = { id: string; variants: LinkButtonVariant[]; states: State[]; what: 'Label' | 'Focus ring'; token: string; on: string; value: number; needs: number }

/**
 * Reads every label from the running CSS and keeps those below AA: the label is text (14 and 12 px, not large), so it
 * needs 4.5:1 against what it sits on (WCAG 1.4.3), at rest, on hover and on focus. Then each style's focus ring, which
 * needs 3:1 against what it sits on (1.4.11), as the Button page reads its own: the ring's stronger layer counts (on this
 * page's white or dark surface that is the outer alpha; the inner layer is the page's own colour). Styles that share a
 * ring and a surface share a row. Disabled is left out: WCAG asks no contrast of a control that can't be used.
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
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe]')) {
        const variant = el.dataset.variant as LinkButtonVariant
        const state = (el.dataset.preview ?? 'default') as Exclude<State, 'disabled'>
        const holder = el.closest<HTMLElement>('.lp-on-colour')
        const behind = holder ? over(coloursIn(getComputedStyle(holder).backgroundColor)[0], page) : page
        const text = over(coloursIn(getComputedStyle(el.querySelector<HTMLElement>('.al-link-button-label')!).color)[0], behind)
        const value = ratio(text, behind)
        const token = nameOf(variant, state)
        checked++
        if (value < 4.5) {
          const id = `${variant}-${token}`
          const same = flags.find((f) => f.id === id)
          if (same) same.states.push(state)
          else flags.push({ id, variants: [variant], states: [state], what: 'Label', token, on: onName(variant), value, needs: 4.5 })
        }
        if (state !== 'focus') continue
        const layers = coloursIn(getComputedStyle(el).boxShadow).map((c, i) => ({ token: ringNames(variant)[i], value: ratio(over(c, behind), behind) }))
        if (layers.length === 0) continue
        const ring = layers.reduce((a, b) => (b.value > a.value ? b : a))
        checked++
        if (ring.value >= 3) continue
        const id = `ring-${ring.token}-${onName(variant)}`
        const same = flags.find((f) => f.id === id)
        if (same) same.variants.push(variant)
        else flags.push({ id, variants: [variant], states: [state], what: 'Focus ring', token: ring.token, on: onName(variant), value: ring.value, needs: 3 })
      }
      setResult({ checked, flags: [...flags.filter((f) => f.what === 'Label'), ...flags.filter((f) => f.what !== 'Label')] })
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
    <div className="lp-contrast">
      <div ref={probes} className="lp-probes dp-stage" aria-hidden="true">
        {VARIANTS.map((v) =>
          (['default', 'hover', 'focus'] as const).map((st) => (
            <OnColour key={`${v.value}-${st}`} on={v.value === 'modifiable'}>
              <span data-probe className="al-link-button" data-size="medium" data-variant={v.value} data-preview={st === 'default' ? undefined : st}>
                <span className="al-link-button-label">Aa</span>
              </span>
            </OnColour>
          )),
        )}
      </div>
      <p className="lp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Link Button colour pairs below WCAG AA"
          columns={['Link Button', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="lp-flag-name">
              <span className="lp-flag-specimen" aria-hidden="true">
                <OnColour on={f.variants[0] === 'modifiable'}>
                  <LinkButtonPicture variant={f.variants[0]} state={f.states[0]}>Link</LinkButtonPicture>
                </OnColour>
              </span>
              <span>{f.variants.map(cap).join(' and ')}, {f.states.join(' and ')}</span>
            </span>,
            <span className="lp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="lp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

export function LinkButtonPage() {
  return (
    <article className="dp-page lp-page">
      <DocsPageHeader title="Link Button" lede="A button that looks like a link, for going to a page or for a small action beside text: five styles, two sizes, an underline, and an icon on either side. It looks like AlignUI and behaves like UI SDK's Button, as a real link when it goes to a page.">
        <CodeBlock code="import { LinkButton } from '@/components/ui/LinkButton'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a style and size, make it a link or a button, give Modifiable a colour, change its label and icons, underline it, and turn on Disabled or Pending. The code under it follows what you pick; press it to try it.">
        <LinkPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every style and size in every state, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <LinkButton variant="primary" trailingIcon={<ArrowRightIcon />} render={<a href="#states" />}>View all</LinkButton> },
            { name: 'Hover', how: 'Point at it: the label underlines.', specimen: <LinkButton variant="primary" trailingIcon={<ArrowRightIcon />} render={<a href="#states" />}>View all</LinkButton> },
            { name: 'Focus', how: 'Tab to it: the label underlines and a ring shows around it.', specimen: <LinkButton variant="primary" trailingIcon={<ArrowRightIcon />} render={<a href="#states" />}>View all</LinkButton> },
            { name: 'Disabled', how: 'Set disabled. Tab skips it, and as a link it doesn’t go anywhere.', specimen: <LinkButton variant="primary" trailingIcon={<ArrowRightIcon />} disabled render={<a href="#states" />}>View all</LinkButton> },
            { name: 'Pending', how: 'Press it: a spinner shows before the label for 2 seconds, and more presses are ignored.', specimen: <LinkButton variant="primary" onClick={() => wait(2000)} pendingAnnouncement="Sending">Resend code</LinkButton> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every style in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or tabbing, each with the underline off and on, and both icons, as Figma draws them. Modifiable is shown in its default white, so it sits on black here, to be seen. Pick a size to see it in all of them.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which style, size and underline to pick, link or button, and what to use instead.">
        <dl className="lp-pick">
          {VARIANTS.map((v) => (
            <div key={v.value}>
              <dt>{v.label}</dt>
              <dd>{v.note}</dd>
            </div>
          ))}
          <div>
            <dt>Sizes</dt>
            <dd>Medium (20) beside 14 px text, Small (16) beside 12 px text, like a hint under a field. Keep space around it (see Accessibility).</dd>
          </div>
          <div>
            <dt>Underline</dt>
            <dd>On inside a sentence, or anywhere colour alone would set it apart from the text around it. Off where it stands on its own, like “View all” at the end of a list: it underlines on hover and focus.</dd>
          </div>
          <div>
            <dt>Icons</dt>
            <dd>Optional, one on either side, like an arrow for “Back” or “Next”. They follow the label’s colour and are hidden from screen readers, so the label says it all.</dd>
          </div>
          <div>
            <dt>Link or button</dt>
            <dd>Goes to another page or place: make it a link, <code>render={'{<a href="…" />}'}</code>, so it can open in a new tab and screen readers call it a link. Does something on this page, like “Resend code”: leave it a button.</dd>
          </div>
        </dl>
        <figure className="lp-figma-note">
          <blockquote>
            <p>“You can select a style from options like gray, black, primary, error, and modifiable. The "Modifiable" style allows you to apply different colors using "Selection Colors", providing flexibility in color choices compared to the predefined colors of other styles.”</p>
            <p>“Since link buttons mostly represent hyperlinks, you can easily toggle the underline feature on or off.”</p>
          </blockquote>
          <figcaption>AlignUI's Figma guideline for the Link Button. Here Modifiable is white by default, as the Figma file draws it, and its <code>color</code> prop sets any other colour for its label and icons; <code>"inherit"</code> takes the colour of the text around it. Try it in the Playground.</figcaption>
        </figure>
        <UsageLists
          use={['Go to another page or section: “View all”, “Learn more”.', 'Run a small action beside a field or a line of text: “Forgot password?”, “Resend code”.', 'Link inside a sentence, with the underline on.']}
          avoid={['The main action of a form or dialog: use a Button.', 'An action shown by an icon alone: use a Compact Button.', 'A row of tabs or a menu: use Tabs or a Menu.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <p className="lp-sentence">Didn’t get the code? <LinkButton variant="primary" underline onClick={() => undefined}>Resend code</LinkButton></p>, text: 'Inside a sentence, turn the underline on, so the link is found by its shape, not only its colour.' },
            { tone: 'dont', specimen: <p className="lp-sentence">Didn’t get the code? <LinkButton onClick={() => undefined}>Resend code</LinkButton></p>, text: 'Leave a Gray link without its underline in grey text. Nothing but its weight sets it apart, so it is easily missed.' },
            { tone: 'do', specimen: <span className="lp-row"><Button kind="neutral" variant="stroke">Cancel</Button><Button>Save changes</Button></span>, text: 'Give a form its main action as a Button, so the next step is plain to see.' },
            { tone: 'dont', specimen: <span className="lp-row"><LinkButton variant="gray" onClick={() => undefined}>Cancel</LinkButton><LinkButton variant="primary" onClick={() => undefined}>Save changes</LinkButton></span>, text: 'Use Link Buttons for a form’s main action. They are too quiet to be the next step.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Link Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Follows the link, or presses the button.'],
            [<kbd>Space</kbd>, 'Presses the button. A link ignores it, as every link does.'],
            [<kbd>Tab</kbd>, 'Moves focus to it, and shows its focus look. A disabled one is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <ul className="lp-notes">
          <li>A screen reader hears its label and “link” or “button”, as it renders. The icons are hidden from screen readers.</li>
          <li>As a button, while its action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>Medium is 20 px tall and Small 16 px, under the 24 px WCAG 2.2 asks for (2.5.8). Inside a sentence that is fine (the inline exception). Anywhere else, keep space between it and the next thing you can press above or below: 4 px for Medium and 8 px for Small, so a 24 px circle around each never touches another.</li>
          <li>With the underline off, it is told apart from the text around it by colour and weight only, so turn the underline on inside a sentence (1.4.1).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the label against the page, at rest, on hover and on focus, as it is text (1.4.3), and 3:1 for the focus ring (1.4.11). Modifiable is read in its default white on black, as this page shows it; where it sits and the colour you give it decide its contrast. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="lp-built">
          <p>
            <b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>), the same base as the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>. The Link Button is UI SDK's Button with AlignUI's look: every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A real button, or a real link.</b> By default it renders a native <code>&lt;button&gt;</code>: Enter and Space press it, and screen readers call it a button. Given an <code>&lt;a href&gt;</code> through <code>render</code>, it renders that link: it keeps its address, opens in a new tab, follows on Enter, and screen readers call it a link. A router's link works the same way.</li>
            <li><b>Waits while its action runs.</b> When <code>onClick</code> returns a Promise, it stays pending until the Promise settles: it keeps focus, ignores more presses, and tells screen readers it's working after a second.</li>
            <li><b>Disabled, and focusable when disabled.</b> Disabled stops presses, leaves the tab order, and stops a link going anywhere. With <code>focusableWhenDisabled</code> it stays reachable, so it can say why it's unavailable.</li>
            <li><b>Works in forms.</b> As a button, <code>type="submit"</code> sends its form, <code>type="reset"</code> restores it.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge with its label, so an agent can find it and press it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look only:</b> the style, size and underline, the icons, and their colours, from the AlignUI tokens. It adds no behaviour of its own. Five things the Figma file doesn't draw or do are listed under <a href={hrefFor('link-button', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Link Button does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="lp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="lp-row">
                <LinkButton variant="black" underline render={<a href="#added-beyond-figma" />}>Edit</LinkButton>
                <LinkButton variant="primary" underline trailingIcon={<ArrowRightIcon />} render={<a href="#added-beyond-figma" />}>View all</LinkButton>
                <LinkButton variant="error" underline size="small" onClick={() => undefined}>Remove</LinkButton>
              </span>
            </div>
            <div>
              <h3>Focus ring</h3>
              <p>Figma's Focus look underlines the label (and turns Gray darker). With the underline already on, Black, Primary, Error and Modifiable look the same focused as not, so people using a keyboard couldn't see where they are. So keyboard focus also shows the style's focus ring, as on the Button: neutral for Gray, Black and Modifiable, primary for Primary, red for Error.</p>
              <p>
                That ring is faint: it uses the Button's focus ring tokens, kept exactly, so against the page it falls below the 3:1 AA asks for. See <a href={hrefFor('link-button', 'contrast')} onClick={onLinkClick}>Colour pairs below AA</a>.
              </p>
              <p className="lp-added-how">Tab to these to see it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="lp-row">
                <LinkButton variant="primary" onClick={() => wait(2000)} pendingAnnouncement="Sending">Resend code</LinkButton>
                <LinkButton variant="black" size="small" leadingIcon={<ArrowLeftIcon />} onClick={() => wait(2000)} pendingAnnouncement="Loading">Load earlier</LinkButton>
              </span>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look. While its action runs, a spinner shows before the label, at the icon's size and in its colour, as on the Button. It takes the leading icon's place when there is one, so the Link Button keeps its width. It ignores more presses, and a screen reader still hears its label and that it's busy. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade.</p>
              <p className="lp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="lp-added-picture" role="img" aria-label="Gray and Primary, disabled, with focus">
                <LinkButtonPicture state="disabled-focus">Link Button</LinkButtonPicture>
                <LinkButtonPicture variant="primary" state="disabled-focus" underline>Link Button</LinkButtonPicture>
              </span>
            </div>
            <div>
              <h3>Focus on a disabled Link Button</h3>
              <p>Figma has no focus look for a disabled one. With <code>focusableWhenDisabled</code> it can keep focus, so it can say why it's unavailable: point <code>aria-describedby</code> at the reason, and a screen reader reads it after the name. It then keeps its disabled look and gets the Button's neutral focus ring, as a disabled Button does; that ring is as faint as the one above.</p>
              <p className="lp-added-how">
                Tab to this one to see it: <LinkButton disabled focusableWhenDisabled aria-describedby="lp-resend-why" onClick={() => undefined}>Resend code</LinkButton>{' '}
                <span id="lp-resend-why">You can ask again in 30 seconds.</span>
              </p>
            </div>
          </li>
          <li className="lp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there keyboard focus gets an outline in the system's colours instead, so people using a keyboard can still see where they are. Everywhere else it looks exactly as described above.</p>
              <p className="lp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="lp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped Link Button doesn't stay underlined. UI SDK shows hover on every device.</p>
              <p className="lp-added-how">To see it, point at one with a mouse; on a phone, tap one: it keeps its default look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first seven are AlignUI's; the rest are UI SDK's Button's own.">
        <SpecTable
          caption="Link Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>variant</code>, <code>"gray" | "black" | "primary" | "error" | "modifiable"</code>, 'The style. Figma: Style. Default "gray".'],
            [<code>size</code>, <code>"medium" | "small"</code>, 'The size: 20 or 16 px tall. Figma: Size. Default "medium".'],
            [<code>underline</code>, <code>boolean</code>, 'Underlines the label at rest; hover and focus always do. Figma: Underline.'],
            [<code>children</code>, <code>ReactNode</code>, 'The label, and its name for screen readers and agents. Figma: Edit Text. Required.'],
            [<code>leadingIcon</code>, <code>ReactNode</code>, 'An icon before the label: 20 px at Medium, 16 px at Small. Figma: Left Icon and Pick Left.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'An icon after the label, at the same size. Figma: Right Icon and Pick Right.'],
            [<code>color</code>, <code>string</code>, <>Modifiable only: its colour, any CSS colour, for the label and icons. Default white (neutral/slate/0); <code>"inherit"</code> takes the colour of the text around it. The other styles ignore it.</>],
            [<code>render</code>, <code>ReactElement | (props, state) =&gt; ReactElement</code>, <>What it renders in place of a <code>&lt;button&gt;</code>. Pass <code>&lt;a href="…" /&gt;</code> (or a router's link) when it goes to a page.</>],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses, leaves the tab order, and stops a link going anywhere.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, <>Keeps a disabled one in the tab order, so it can say why: point <code>aria-describedby</code> at the reason.</>],
            [<code>type</code>, <code>"button" | "reset" | "submit"</code>, 'What it does in a form, as a button. Default "button". Ignored as a link.'],
            [<code>pendingAnnouncement</code>, <code>string</code>, 'What screen readers hear once it has been pending for a second.'],
            [<code>onClick</code>, <code>(event, details) =&gt; unknown</code>, 'Runs on a press. Return a Promise to keep it pending until it settles.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
