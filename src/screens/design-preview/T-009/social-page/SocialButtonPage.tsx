import { useEffect, useRef, useState } from 'react'
import { useAppearance } from '../../../design-system/appearance.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { coloursIn, over, ratio, type Rgba } from '../../../design-system/button/contrast.ts'
import { jsxText, wait } from '../../../design-system/playground-code.ts'
import { SocialButtonDraft as SocialButton, SocialButtonPicture, type SocialBrand, type SocialButtonVariant } from '../components/SocialButtonDraft.tsx'
import './social-page.css'

/* Sample content, in one place. Figma: "Social Buttons [1.1]" (180:4264), Base Components › Button. */
const BRANDS: { value: SocialBrand; label: string; name: string; fill: string; over: 'white' | 'black' }[] = [
  { value: 'apple', label: 'Apple', name: 'Apple', fill: '#000000', over: 'white' },
  { value: 'x', label: 'X (Twitter)', name: 'X', fill: '#000000', over: 'white' },
  { value: 'google', label: 'Google', name: 'Google', fill: '#F14336', over: 'black' },
  { value: 'facebook', label: 'Facebook', name: 'Facebook', fill: '#1977F3', over: 'black' },
  { value: 'linkedin', label: 'LinkedIn', name: 'LinkedIn', fill: '#0077B5', over: 'black' },
  { value: 'github', label: 'GitHub', name: 'GitHub', fill: '#24292F', over: 'white' },
  { value: 'dropbox', label: 'Dropbox', name: 'Dropbox', fill: '#3984FF', over: 'black' },
]
const brandOf = (b: SocialBrand) => BRANDS.find((x) => x.value === b)!
const VARIANTS: { value: SocialButtonVariant; label: string; note: string }[] = [
  { value: 'filled', label: 'Filled', note: 'The brand’s own colour, with its label and logo in white. It stands out, for the way in a page leads with, like a single “Login with Google” on a sign-in page. The colours are the brands’ and stay the same in dark mode.' },
  { value: 'stroke', label: 'Stroke', note: 'The page’s colour with a soft edge, and the logo in the brand’s colours. Quieter, for several services side by side, so no brand looks more important than the others. It follows dark mode; Apple’s, X’s and GitHub’s logos turn white there.' },
]
/** Figma draws Default, Hover and Focus. */
const STATES = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
] as const
type State = (typeof STATES)[number]['value']

const autoLabel = (b: SocialBrand) => `Login with ${brandOf(b).name}`

/** What the Playground shows when it opens: Figma's own defaults (Apple, Filled, a label), its "Login with Brand" filled in. */
const START = { brand: 'apple' as SocialBrand, variant: 'filled' as SocialButtonVariant, iconOnly: false, label: '', disabled: false, pending: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || autoLabel(p.brand)
  const props = [
    `brand="${p.brand}"`,
    p.variant !== 'filled' && `variant="${p.variant}"`,
    p.iconOnly && `aria-label="${label.replaceAll('"', '&quot;')}"`,
    p.disabled && 'disabled',
    p.pending && 'onClick={signIn}',
  ].filter(Boolean)
  const notes = [p.pending && '// signIn() returns a Promise: the button stays pending until it settles.'].filter(Boolean)
  const open = `<SocialButton ${props.join(' ')}`
  return `import { SocialButton } from '@/components/ui/SocialButton'\n\n${notes.map((n) => `${n}\n`).join('')}${p.iconOnly ? `${open} />` : `${open}>${jsxText(label)}</SocialButton>`}`
}

/** One live Social Button and a control for each of its props; the code under it follows them. */
function SocialPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const label = p.label.trim() || autoLabel(p.brand)
  const common = { brand: p.brand, variant: p.variant, disabled: p.disabled, onClick: p.pending ? () => wait(2000) : undefined }
  return (
    <Playground
      label="Social Button playground"
      live={p.iconOnly ? <SocialButton {...common} aria-label={label} /> : <SocialButton {...common}>{label}</SocialButton>}
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Brand" value={p.brand} options={BRANDS} onChange={set('brand')} />
          <PlaygroundSelect label="Style" value={p.variant} options={VARIANTS} onChange={set('variant')} />
          <PlaygroundSwitch label="Icon only" checked={p.iconOnly} onChange={set('iconOnly')} />
          <PlaygroundText label={p.iconOnly ? 'Label (aria-label)' : 'Label'} value={p.label} placeholder={autoLabel(p.brand)} onChange={set('label')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
          <PlaygroundSwitch label="Pending on press" checked={p.pending} onChange={set('pending')} />
        </>
      }
    />
  )
}

/** All 84 Figma variants, laid out as the Figma set: per brand, its states down; Filled, Filled icon only, Stroke, Stroke icon only across. */
function StateTable() {
  const cols: { variant: SocialButtonVariant; iconOnly: boolean; label: string }[] = [
    { variant: 'filled', iconOnly: false, label: 'Filled' },
    { variant: 'filled', iconOnly: true, label: 'Filled, icon only' },
    { variant: 'stroke', iconOnly: false, label: 'Stroke' },
    { variant: 'stroke', iconOnly: true, label: 'Stroke, icon only' },
  ]
  return (
    <div className="sp-matrix">
      <table className="sp-table">
        <caption className="ds-visually-hidden">Social Buttons, every brand and style in every state</caption>
        <thead>
          <tr>
            <td />
            {cols.map((c) => <th key={c.label} scope="col">{c.label}</th>)}
          </tr>
        </thead>
        {BRANDS.map((b) => (
          <tbody key={b.value}>
            <tr className="sp-brand-row">
              <th scope="colgroup" colSpan={5}>{b.label}</th>
            </tr>
            {STATES.map((st) => (
              <tr key={st.value}>
                <th scope="row">{st.label}</th>
                {cols.map((c) => (
                  <td key={c.label} data-label={c.label}>
                    <span className="sp-picture" role="img" aria-label={`${b.name}, ${c.label.toLowerCase()}, ${st.label.toLowerCase()}`}>
                      <SocialButtonPicture brand={b.value} variant={c.variant} state={st.value}>{c.iconOnly ? undefined : 'Login with Brand'}</SocialButtonPicture>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  )
}

/* What each colour is called in the Figma file, as the CSS sets it. */
type Read = Exclude<State, 'focus'>
function fillName(brand: SocialBrand, variant: SocialButtonVariant, state: Read) {
  if (variant === 'stroke') return state === 'hover' ? 'bg/weak-50' : 'bg/white-0'
  const b = brandOf(brand)
  return state === 'hover' ? `${b.fill} + 16% ${b.over}` : `${b.fill} (brand)`
}
const labelName = (variant: SocialButtonVariant) => (variant === 'filled' ? 'static/static-white' : 'text/strong-950')
function logoName(brand: SocialBrand, variant: SocialButtonVariant, colour: string) {
  if (variant === 'filled') return 'static/static-white'
  if (brand === 'apple') return 'social/apple'
  if (brand === 'x') return 'social/twitter'
  if (brand === 'github') return 'social/github'
  return `${colour} (logo)`
}
const hex = ([r, g, b]: Rgba) => `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('').toUpperCase()}`

/** The colour a Social Button's fill paints: its gradient layers (each a flat colour, two equal stops) over the page, or its plain colour. */
function fillOf(el: HTMLElement, page: Rgba): Rgba {
  const css = getComputedStyle(el)
  const layers = coloursIn(css.backgroundImage).filter((_, i) => i % 2 === 0)
  if (layers.length === 0) return over(coloursIn(css.backgroundColor)[0] ?? [0, 0, 0, 0], page)
  return layers.reduceRight<Rgba>((under, c) => over(c, under), page)
}

type Flag = { id: string; brands: SocialBrand[]; variant: SocialButtonVariant; states: Read[]; what: 'Label' | 'Logo' | 'Focus ring'; token: string; on: string; value: number; needs: number }

/**
 * Reads every pair from the running CSS and keeps those below AA. The label is 14 px text, so it needs 4.5:1 against its
 * fill (1.4.3), at rest and on hover; Figma's Focus keeps the default fill, so the default row stands for it. An
 * icon-only button's logo is its only visible name, so a one-colour logo needs 3:1 (1.4.11); Google's and Facebook's own
 * many-colour logos on Stroke are the brands' drawings and aren't read. Then the focus ring against the page, 3:1, the
 * stronger of its two layers counting, as the Button page reads its own. Disabled is left out: WCAG asks no contrast of
 * a control that can't be used.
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
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe] > .al-social-button')) {
        const brand = el.dataset.brand as SocialBrand
        const variant = el.dataset.variant as SocialButtonVariant
        const state = (el.dataset.preview ?? 'default') as State
        if (state === 'focus') {
          const layers = coloursIn(getComputedStyle(el).boxShadow)
            .slice(-2)
            .map((c, i) => ({ token: ['bg/white-0', 'alpha/slate/alpha-16'][i], value: ratio(over(c, page), page) }))
          if (layers.length === 0) continue
          const ring = layers.reduce((a, b) => (b.value > a.value ? b : a))
          checked++
          if (ring.value < 3) flags.push({ id: 'ring', brands: [brand], variant, states: ['default'], what: 'Focus ring', token: ring.token, on: 'bg/white-0 (the page)', value: ring.value, needs: 3 })
          continue
        }
        const fill = fillOf(el, page)
        if (el.dataset.iconOnly === undefined) {
          const text = coloursIn(getComputedStyle(el.querySelector<HTMLElement>('.al-social-button-label')!).color)[0]
          const value = ratio(over(text, fill), fill)
          checked++
          if (value < 4.5) flags.push({ id: `${brand}-${variant}-${state}-label`, brands: [brand], variant, states: [state], what: 'Label', token: labelName(variant), on: fillName(brand, variant, state), value, needs: 4.5 })
          continue
        }
        const paint = getComputedStyle(el.querySelector('.al-social-button-logo path')!).fill
        const logo = coloursIn(paint)[0]
        if (!logo || (variant === 'stroke' && (brand === 'google' || brand === 'facebook'))) continue
        const value = ratio(over(logo, fill), fill)
        checked++
        if (value < 3) flags.push({ id: `${brand}-${variant}-${state}-logo`, brands: [brand], variant, states: [state], what: 'Logo', token: logoName(brand, variant, hex(logo)), on: fillName(brand, variant, state), value, needs: 3 })
      }
      const order = { Label: 0, Logo: 1, 'Focus ring': 2 }
      setResult({ checked, flags: flags.sort((a, b) => order[a.what] - order[b.what]) })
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
    <div className="sp-contrast">
      <div ref={probes} className="sp-probes dp-stage" aria-hidden="true">
        {BRANDS.map((b) =>
          (['filled', 'stroke'] as const).map((v) =>
            (['default', 'hover'] as const).map((st) =>
              [false, true].map((io) => (
                <span key={`${b.value}-${v}-${st}-${io}`} data-probe>
                  <SocialButtonPicture brand={b.value} variant={v} state={st}>{io ? undefined : 'Aa'}</SocialButtonPicture>
                </span>
              )),
            ),
          ),
        )}
        <span data-probe>
          <SocialButtonPicture brand="apple" state="focus" />
        </span>
      </div>
      <p className="sp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Social Button colour pairs below WCAG AA"
          columns={['Social Button', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="sp-flag-name">
              <span className="sp-flag-specimen" aria-hidden="true">
                {f.what === 'Focus ring' ? (
                  <SocialButtonPicture brand="apple" variant="stroke" state="focus" />
                ) : (
                  <SocialButtonPicture brand={f.brands[0]} variant={f.variant} state={f.states[0]}>{f.what === 'Label' ? 'Login' : undefined}</SocialButtonPicture>
                )}
              </span>
              <span>{f.what === 'Focus ring' ? 'Every brand and style, focus' : `${brandOf(f.brands[0]).name} ${f.variant}${f.what === 'Logo' ? ', icon only' : ''}, ${f.states[0] === 'default' ? 'default and focus' : f.states[0]}`}</span>
            </span>,
            <span className="sp-flag-colour">{f.what}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="sp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

export function SocialButtonPage() {
  return (
    <article className="dp-page sp-page">
      <DocsPageHeader title="Social Button" lede="The Button for signing in with another service: the brand's logo and a label, or the logo alone, in the brand's colour or the page's. Seven brands, two styles, one size. It looks like AlignUI and behaves like UI SDK's Button.">
        <CodeBlock code="import { SocialButton } from '@/components/ui/SocialButton'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a brand and style, show the logo alone, change its label, and turn on Disabled or Pending. The code under it follows what you pick; press it to try it.">
        <SocialPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, Filled and Stroke with the logo alone, then every brand and style in every state, with and without a label, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <span className="sp-row"><SocialButton brand="google" aria-label="Login with Google" /><SocialButton brand="google" variant="stroke" aria-label="Login with Google" /></span> },
            { name: 'Hover', how: 'Point at one: Filled darkens, or lightens on the dark brands; Stroke turns grey and drops its edge.', specimen: <span className="sp-row"><SocialButton brand="google" aria-label="Login with Google" /><SocialButton brand="google" variant="stroke" aria-label="Login with Google" /></span> },
            { name: 'Focus', how: 'Tab to one: a ring around every style, and a strong edge on Stroke.', specimen: <span className="sp-row"><SocialButton brand="google" aria-label="Login with Google" /><SocialButton brand="google" variant="stroke" aria-label="Login with Google" /></span> },
            { name: 'Disabled', how: 'Set disabled: the Button’s disabled look, as Figma draws none. Tab skips it.', specimen: <span className="sp-row"><SocialButton brand="google" aria-label="Login with Google" disabled /><SocialButton brand="google" variant="stroke" aria-label="Login with Google" disabled /></span> },
            { name: 'Pending', how: 'Press one: a spinner takes the logo’s place for 2 seconds, and more presses are ignored.', specimen: <span className="sp-row"><SocialButton brand="google" aria-label="Login with Google" onClick={() => wait(2000)} pendingAnnouncement="Signing in" /><SocialButton brand="google" variant="stroke" aria-label="Login with Google" onClick={() => wait(2000)} pendingAnnouncement="Signing in" /></span> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every brand in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or tabbing: all 84 of Figma's variants, each brand's Default, Hover and Focus in Filled and Stroke, with a label and with the logo alone. The label is Figma's own placeholder.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which style to pick, and what to use instead.">
        <dl className="sp-pick">
          {VARIANTS.map((v) => (
            <div key={v.value}>
              <dt>{v.label}</dt>
              <dd>{v.note}</dd>
            </div>
          ))}
          <div>
            <dt>Icon only</dt>
            <dd>The logo alone, 40 × 40, where several services sit in a row and space is short. Give it an <code>aria-label</code> that says the whole action, like “Login with GitHub”: it is the button's only name.</dd>
          </div>
          <div>
            <dt>Label</dt>
            <dd>Say the action and the service, like Figma's “Login with Brand” filled in: “Login with Google”. The logo repeats the service and is hidden from screen readers, so the label says it all.</dd>
          </div>
          <div>
            <dt>Social or plain</dt>
            <dd>The Social Button is only for signing in or connecting with one of these seven services. For every other action, use the <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>.</dd>
          </div>
        </dl>
        <figure className="sp-figma-note">
          <blockquote>
            <p>“The social button component shares many similarities with regular buttons but includes specific brand-related properties. It offers options for 5 popular brands, 2 styles, 3 states, an option to display only the icon, and more.”</p>
          </blockquote>
          <figcaption>AlignUI's Figma file, on the Social Button. Its component set has seven brands, all here: Apple, X (Twitter), Google, Facebook, LinkedIn, GitHub and Dropbox. One size, 40 px.</figcaption>
        </figure>
        <UsageLists
          use={['Signing in or signing up with another service: “Login with Google”.', 'Connecting an account to one: “Login with GitHub” on a settings page.', 'A row of logos alone under a labelled one, when there are many services.']}
          avoid={['Sharing to or linking to a brand’s site: use a link.', 'A service that isn’t one of the seven: the Figma file draws only these.', 'Any action other than signing in: use the Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="sp-stack"><SocialButton brand="google" variant="stroke">Login with Google</SocialButton><SocialButton brand="apple" variant="stroke">Login with Apple</SocialButton><SocialButton brand="github" variant="stroke">Login with GitHub</SocialButton></span>, text: 'One style for every service in a list, so none looks more important than the others.' },
            { tone: 'dont', specimen: <span className="sp-stack"><SocialButton brand="google">Login with Google</SocialButton><SocialButton brand="apple" variant="stroke">Login with Apple</SocialButton><SocialButton brand="github" variant="stroke">Login with GitHub</SocialButton></span>, text: 'Google in Filled among Stroke ones. It reads as the way in the page wants, with no reason given.' },
            { tone: 'do', specimen: <SocialButton brand="linkedin" variant="stroke">Login with LinkedIn</SocialButton>, text: 'A label that says the action and the service, so a screen reader hears the whole of it.' },
            { tone: 'dont', specimen: <SocialButton brand="linkedin" variant="stroke">Continue</SocialButton>, text: '“Continue” with only the logo to say where. A screen reader hears “Continue, button” and not the service.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Social Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Presses the button. A button rendered as a link follows it.'],
            [<kbd>Space</kbd>, 'Presses the button.'],
            [<kbd>Tab</kbd>, 'Moves focus to it, and shows its focus look. A disabled button is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <ul className="sp-notes">
          <li>A screen reader hears its label and “button”; an icon-only one hears its <code>aria-label</code>. The logo is hidden from screen readers.</li>
          <li>While its action runs it is busy and ignores presses. After a second it announces its <code>pendingAnnouncement</code> (“Loading” when none is set).</li>
          <li>It is 40 px tall, and 40 × 40 with the logo alone, above the 24 px target WCAG 2.2 asks for (2.5.8).</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), brand colours included, so some pairs fall below WCAG 2.2 AA: 4.5:1 for the label against its fill, at rest and on hover, as it is text (1.4.3); 3:1 for the logo of an icon-only button, its only visible name, and for the focus ring (1.4.11). Figma's Focus keeps the default fill, so the default row stands for it. Google's and Facebook's many-colour logos are the brands' own drawings and aren't read. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="sp-built">
          <p>
            <b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>), the same base as the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>. The Social Button is UI SDK's Button with AlignUI's social look: every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A real button.</b> It renders a native <code>&lt;button&gt;</code>, so Enter and Space press it, Tab reaches it, and screen readers call it a button.</li>
            <li><b>Waits while its action runs.</b> When <code>onClick</code> returns a Promise, it stays pending until the Promise settles: it keeps focus, ignores more presses, so a sign-in isn't started twice, and tells screen readers it's working after a second.</li>
            <li><b>Disabled, and focusable when disabled.</b> Disabled stops presses and leaves the tab order, with the Button's disabled look. With <code>focusableWhenDisabled</code> it stays reachable, so it can say why it's unavailable.</li>
            <li><b>Works as a link.</b> Given an <code>&lt;a&gt;</code> through <code>render</code>, like the address that starts a service's sign-in, it keeps the link's address and behaviour.</li>
            <li><b>Works in forms.</b> <code>type="submit"</code> sends its form, <code>type="reset"</code> restores it.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge with its label, or its <code>aria-label</code>, so an agent can find it and press it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look only:</b> the brand and its logo, the style, and their colours, edge, shadow, text style and radius, from the AlignUI tokens and, for the brands' own colours, from the Figma file as it has them. It adds no behaviour of its own. Four things the Figma file doesn't draw or do are listed under <a href={hrefFor('social-button', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Social Button does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="sp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="sp-row">
                <SocialButton brand="github" onClick={() => wait(2000)} pendingAnnouncement="Signing in">Login with GitHub</SocialButton>
                <SocialButton brand="google" variant="stroke" aria-label="Login with Google" onClick={() => wait(2000)} pendingAnnouncement="Signing in" />
              </span>
            </div>
            <div>
              <h3>Pending</h3>
              <p>Figma has no loading look. While its action runs, a spinner takes the logo's place, at its size and in the label's colour, as on the Button: the button keeps its width and its label, and a screen reader still hears its name and that it's busy. It ignores more presses. The spinner waits a moment before it shows, so a quick action doesn't flicker, and once shown it stays a moment longer. With reduced motion it turns slowly. It replaces UI SDK's own pending look, a fade.</p>
              <p className="sp-added-how">Press them to see it: each waits 2 seconds.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="sp-added-picture" role="img" aria-label="Google Filled and Stroke, disabled">
                <SocialButtonPicture brand="google" state="disabled">Login with Google</SocialButtonPicture>
                <SocialButtonPicture brand="google" variant="stroke" state="disabled">Login with Google</SocialButtonPicture>
              </span>
            </div>
            <div>
              <h3>Disabled</h3>
              <p>Figma draws no disabled Social Button. UI SDK's Button can be disabled, so here it takes the AlignUI Button's disabled look, the same in every brand and style: a pale fill, the label and the logo in the pale disabled grey (the brand's own colours too), no edge and no shadow. It stops presses and leaves the tab order. With <code>focusableWhenDisabled</code> it can keep focus, so it can say why it's unavailable: point <code>aria-describedby</code> at the reason. It then keeps its disabled look and adds the focus ring, as the Button does.</p>
              <p className="sp-added-how">
                Tab to this one to see it:{' '}
                <span className="sp-row sp-why">
                  <SocialButton brand="dropbox" variant="stroke" disabled focusableWhenDisabled aria-describedby="sp-dropbox-why">Login with Dropbox</SocialButton>
                  <span id="sp-dropbox-why">Dropbox sign-in is paused for maintenance.</span>
                </span>
              </p>
            </div>
          </li>
          <li className="sp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>Here the Stroke edge and the focus ring are drawn as shadows, and forced colours (Windows contrast themes) remove shadows. So there the button gets an outline in the system's colours for its edge, and a thicker one when it has focus, so it stays visible and people using a keyboard can see where they are. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="sp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
          <li className="sp-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.</p>
              <p className="sp-added-how">To see it, point at a button with a mouse; on a phone, tap one: it keeps its default look.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first four are AlignUI's; the rest are UI SDK's Button's own.">
        <SpecTable
          caption="Social Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>brand</code>, <code>"apple" | "x" | "google" | "facebook" | "linkedin" | "github" | "dropbox"</code>, 'The service, its logo and its Filled colour. Figma: Brand. Required.'],
            [<code>variant</code>, <code>"filled" | "stroke"</code>, 'The look. Figma: Style. Default "filled".'],
            [<code>children</code>, <code>ReactNode</code>, 'The label, and its name for screen readers and agents. Figma: Edit Text. Leave it out for the logo alone (Figma: Only Icon).'],
            [<code>aria-label</code>, <code>string</code>, 'The name of an icon-only button, the whole action: “Login with GitHub”. Required when there is no label.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, <>Keeps a disabled button in the tab order, so it can say why: point <code>aria-describedby</code> at the reason.</>],
            [<code>type</code>, <code>"button" | "reset" | "submit"</code>, 'What it does in a form. Default "button".'],
            [<code>pendingAnnouncement</code>, <code>string</code>, 'What screen readers hear once it has been pending for a second.'],
            [<code>onClick</code>, <code>(event, details) =&gt; unknown</code>, 'Runs on a press. Return a Promise to keep it pending until it settles.'],
            [<code>render</code>, <code>ReactElement</code>, 'Renders another element, like a link to the service’s sign-in, that acts as the button.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
