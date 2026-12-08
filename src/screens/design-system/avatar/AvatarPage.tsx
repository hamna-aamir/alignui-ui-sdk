import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { coloursIn, over, ratio } from '../button/contrast.ts'
import { Avatar, AvatarPicture, type AvatarBottomStatus, type AvatarColor, type AvatarSize, type AvatarTopStatus } from '../../../components/ui/Avatar.tsx'
import { SynergyLogo } from './sample-logo.tsx'
import './avatar-page.css'

/* Sample content, in one place. Figma: "Avatar [1.1]" (245:18786) and its statuses, Base Components › Avatar (210:4129). */

/** Figma's twelve personas, each with its colour; their pictures were exported from the file into ./samples. */
const PEOPLE: { value: string; label: string; color: AvatarColor }[] = [
  { value: 'james-brown', label: 'James Brown', color: 'gray' },
  { value: 'sophia-williams', label: 'Sophia Williams', color: 'yellow' },
  { value: 'arthur-taylor', label: 'Arthur Taylor', color: 'blue' },
  { value: 'emma-wright', label: 'Emma Wright', color: 'sky' },
  { value: 'matthew-johnson', label: 'Matthew Johnson', color: 'purple' },
  { value: 'laura-perez', label: 'Laura Perez', color: 'red' },
  { value: 'wei-chen', label: 'Wei Chen', color: 'gray' },
  { value: 'lena-muller', label: 'Lena Müller', color: 'blue' },
  { value: 'juma-omondi', label: 'Juma Omondi', color: 'yellow' },
  { value: 'natalia-nowak', label: 'Natalia Nowak', color: 'sky' },
  { value: 'ravi-patel', label: 'Ravi Patel', color: 'purple' },
  { value: 'nuray-aksoy', label: 'Nuray Aksoy', color: 'red' },
]
const personOf = (v: string) => PEOPLE.find((p) => p.value === v)!

const SAMPLES = import.meta.glob<string>('./samples/*.webp', { eager: true, query: '?url', import: 'default' })

/** Figma's six fills. Four are pictures; Initials and Icon are what shows without one. */
type Fill = 'photo' | 'cutout' | 'memoji' | 'illustration' | 'initials' | 'icon'
const FILLS: { value: Fill; label: string; figma: string; note: string }[] = [
  { value: 'photo', label: 'Image', figma: 'Image', note: 'A photo that fills the circle. The usual choice for a real person who has uploaded one.' },
  { value: 'cutout', label: 'Solid background', figma: 'Solid BG', note: 'A cut-out photo over the person’s colour, so a row of people reads as one set.' },
  { value: 'memoji', label: 'Memoji', figma: 'Memoji', note: 'A 3D character over the person’s colour, where people pick a character instead of a photo.' },
  { value: 'illustration', label: 'Illustration', figma: 'Illustration', note: 'A drawn character over the person’s colour, for a lighter, friendlier product.' },
  { value: 'initials', label: 'Initials', figma: 'Text', note: 'The person’s initials over their colour: two letters from 40 up, one from 32 down. It is also what shows while a picture loads, or when it fails.' },
  { value: 'icon', label: 'Icon', figma: 'Icon', note: 'A person’s outline over the colour, for someone with no name yet, like a guest or an empty seat.' },
]
const pictureOf = (person: string, fill: Fill) => (fill === 'initials' || fill === 'icon' ? undefined : SAMPLES[`./samples/${person}-${fill}.webp`])

const SIZES: AvatarSize[] = [80, 72, 64, 56, 48, 40, 32, 24, 20]
const COLOURS: { value: AvatarColor; label: string }[] = [
  { value: 'gray', label: 'Gray' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'blue', label: 'Blue' },
  { value: 'sky', label: 'Sky' },
  { value: 'purple', label: 'Purple' },
  { value: 'red', label: 'Red' },
]
const TOP: { value: AvatarTopStatus; label: string }[] = [
  { value: 'verified', label: 'Verified' },
  { value: 'pin', label: 'Pin' },
  { value: 'favorite', label: 'Favorite' },
  { value: 'add', label: 'Add' },
  { value: 'remove', label: 'Remove' },
  { value: 'notification', label: 'Notification' },
]
const BOTTOM: { value: AvatarBottomStatus; label: string }[] = [
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'Offline' },
  { value: 'busy', label: 'Busy' },
  { value: 'away', label: 'Away' },
  { value: 'company', label: 'Company' },
]
const COMPANY = { name: 'Synergy', logo: <SynergyLogo /> }
/** A picture address that doesn't exist, to show the fallback after a failed load. */
const BROKEN = '/avatars/missing.webp'

/** What the Playground shows when it opens: Figma's defaults (James Brown, 80, Image, no status). */
const START = { person: 'james-brown', fill: 'photo' as Fill, size: 80 as AvatarSize, color: 'gray' as AvatarColor, top: 'none' as AvatarTopStatus | 'none', bottom: 'none' as AvatarBottomStatus | 'none', fails: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const person = personOf(p.person)
  const picture = p.fill !== 'initials' && p.fill !== 'icon'
  const props = [
    p.size !== 80 && `size={${p.size}}`,
    p.color !== 'gray' && `color="${p.color}"`,
    p.fill !== 'icon' && `name="${person.label}"`,
    picture && `src={${p.fails ? 'missingPicture' : `${p.fill === 'photo' ? 'photo' : p.fill}Url`}}`,
    p.top !== 'none' && `topStatus="${p.top}"`,
    p.bottom !== 'none' && `bottomStatus="${p.bottom}"`,
    p.bottom === 'company' && 'company={{ name: "Synergy", logo: <SynergyLogo /> }}',
  ].filter(Boolean)
  const notes = [
    p.fill === 'icon' && '// No name: the person icon shows. Give it a name as soon as there is one.',
    p.fails && '// The picture fails to load, so the initials stay.',
  ].filter(Boolean)
  return `import { Avatar } from '@/components/ui/Avatar'\n\n${notes.map((n) => `${n}\n`).join('')}<Avatar${props.length ? ` ${props.join(' ')}` : ''} />`
}

function AvatarPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const person = personOf(p.person)
  const src = p.fails && p.fill !== 'initials' && p.fill !== 'icon' ? BROKEN : pictureOf(p.person, p.fill)
  return (
    <Playground
      label="Avatar playground"
      live={
        <Avatar
          key={`${src}-${p.fill}`}
          size={p.size}
          color={p.color}
          name={p.fill === 'icon' ? undefined : person.label}
          src={src}
          topStatus={p.top === 'none' ? undefined : p.top}
          bottomStatus={p.bottom === 'none' ? undefined : p.bottom}
          company={COMPANY}
        />
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Person" value={p.person} options={PEOPLE} onChange={(v) => setP((prev) => ({ ...prev, person: v, color: personOf(v).color }))} />
          <PlaygroundSelect label="Fill" value={p.fill} options={FILLS} onChange={set('fill')} />
          <PlaygroundSelect label="Size" value={String(p.size)} options={SIZES.map((s) => ({ value: String(s), label: `${s} px` }))} onChange={(v) => set('size')(Number(v) as AvatarSize)} />
          <PlaygroundSelect label="Colour" value={p.color} options={COLOURS} onChange={set('color')} />
          <PlaygroundSelect label="Top status" value={p.top} options={[{ value: 'none', label: 'None' }, ...TOP]} onChange={set('top')} />
          <PlaygroundSelect label="Bottom status" value={p.bottom} options={[{ value: 'none', label: 'None' }, ...BOTTOM]} onChange={set('bottom')} />
          <PlaygroundSwitch label="Picture fails to load" checked={p.fails} onChange={set('fails')} />
        </>
      }
    />
  )
}

/** All 648 Figma variants: per person (picked above it), the six fills down and the nine sizes across, as the Figma set. */
function FillTable() {
  const [person, setPerson] = useState('james-brown')
  const who = personOf(person)
  return (
    <div className="avp-matrix">
      <div className="avp-matrix-pick">
        <PlaygroundSelect label="Person" value={person} options={PEOPLE} onChange={setPerson} />
      </div>
      <table className="avp-table">
        <caption className="ds-visually-hidden">Avatars, {who.label}, every fill in every size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s} scope="col">{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {FILLS.map((f) => (
            <tr key={f.value}>
              <th scope="row">{f.label}</th>
              {SIZES.map((s) => (
                <td key={s} data-label={String(s)}>
                  <span className="avp-picture" role="img" aria-label={`${who.label}, ${f.label.toLowerCase()}, ${s} px`}>
                    <AvatarPicture size={s} color={who.color} name={f.value === 'icon' ? undefined : who.label} src={pictureOf(person, f.value)} />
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

/** Every status at every size, on James Brown's photo, as Figma's set shows each one when it is turned on. */
function StatusTable() {
  const photo = pictureOf('james-brown', 'photo')
  const rows: { key: string; label: string; place: 'Top' | 'Bottom'; top?: AvatarTopStatus; bottom?: AvatarBottomStatus }[] = [
    ...TOP.map((t) => ({ key: t.value, label: t.label, place: 'Top' as const, top: t.value })),
    ...BOTTOM.map((b) => ({ key: b.value, label: b.label, place: 'Bottom' as const, bottom: b.value })),
  ]
  return (
    <div className="avp-matrix">
      <table className="avp-table">
        <caption className="ds-visually-hidden">Avatars, every status in every size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s} scope="col">{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row">
                {r.label}
                <span className="avp-place">{r.place}</span>
              </th>
              {SIZES.map((s) => (
                <td key={s} data-label={String(s)}>
                  <span className="avp-picture" role="img" aria-label={`James Brown, ${r.label}, ${s} px`}>
                    <AvatarPicture size={s} name="James Brown" src={photo} topStatus={r.top} bottomStatus={r.bottom} company={COMPANY} />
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

/* Contrast: every pair the Avatar paints, read from the running CSS in the picked mode, neutral and theme. */
type Flag = { id: string; sample: ReactNode; what: string; token: string; on: string; value: number; needs: number }

const COLOUR_TOKENS: Record<AvatarColor, [string, string]> = {
  gray: ['static/static-black', 'neutral/gray/200'],
  yellow: ['yellow/950', 'yellow/200'],
  blue: ['blue/950', 'blue/200'],
  sky: ['sky/950', 'sky/200'],
  purple: ['purple/950', 'purple/200'],
  red: ['red/950', 'red/200'],
}
const STATUS_TOKENS: Record<string, string> = {
  verified: 'state/verified/base',
  pin: 'state/feature/base',
  favorite: 'state/success/base',
  add: 'state/faded/base',
  remove: 'state/error/base',
  notification: 'state/error/base',
  online: 'state/success/base',
  offline: 'state/faded/base',
  busy: 'state/error/base',
  away: 'state/away/base',
}
const MARKED = new Set(['verified', 'pin', 'favorite', 'add', 'remove'])
const paintOf = (el: Element | null | undefined, prop: 'fill' | 'color' | 'backgroundColor') => (el ? coloursIn(getComputedStyle(el)[prop])[0] : undefined)

/**
 * Initials are text, so they need 4.5:1 on their colour (1.4.3), or 3:1 at 80, 72 and 64, where Title/H5 is 24 px, large
 * text. The person icon and each status are pictures that carry meaning, so they need 3:1 (1.4.11): the icon's body and
 * head against the colour, a status's colour against its white edge, and its mark against its colour. The focus ring of an
 * Avatar that is a button needs 3:1 against the page, the stronger of its two layers counting, as the Button page reads it.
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
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe="colour"] > .al-avatar')) {
        const colour = el.dataset.color as AvatarColor
        const bg = over(paintOf(el, 'backgroundColor')!, page)
        const [fgName, bgName] = COLOUR_TOKENS[colour]
        for (const [size, needs, style] of [[80, 3, 'Title/H5'], [56, 4.5, 'Label/Large to X Small']] as const) {
          if (Number(el.dataset.size) !== size) continue
          const text = paintOf(el.querySelector('.al-avatar-initials'), 'color')
          if (!text) continue
          const value = ratio(over(text, bg), bg)
          checked++
          if (value < needs) flags.push({ id: `${colour}-${size}`, sample: <AvatarPicture size={size === 80 ? 40 : 32} color={colour} name="Ada Lovelace" />, what: `Initials, ${style}`, token: fgName, on: bgName, value, needs })
        }
        const bodyEl = el.querySelector('.al-avatar-icon ellipse')
        const headEl = el.querySelector('.al-avatar-icon circle')
        if (bodyEl && headEl) {
          const body = getComputedStyle(bodyEl)
          const head = getComputedStyle(headEl)
          const white = coloursIn(body.fill)[0]
          if (white) {
            const parts = [Number(body.fillOpacity), Number(head.opacity)].map((alpha) => ratio(over([white[0], white[1], white[2], alpha], bg), bg))
            const value = Math.min(...parts)
            checked++
            if (value < 3) flags.push({ id: `${colour}-icon`, sample: <AvatarPicture size={32} color={colour} />, what: `Person icon (body ${parts[0].toFixed(2)}, head ${parts[1].toFixed(2)})`, token: 'static/static-white at 72% (body) and 90% (head)', on: bgName, value, needs: 3 })
          }
        }
      }
      for (const el of root.querySelectorAll<HTMLElement>('[data-probe="status"] .al-avatar-status')) {
        const status = el.dataset.status!
        const shapes = [...el.querySelectorAll<SVGElement>('svg circle, svg path')]
        const edge = paintOf(shapes[0], 'fill')
        const dot = paintOf(shapes[1], 'fill')
        if (!edge || !dot) continue
        const edgeOnPage = over(edge, page)
        const value = ratio(over(dot, edgeOnPage), edgeOnPage)
        const sample = <AvatarPicture size={40} name="Ada Lovelace" topStatus={el.dataset.place === 'top' ? (status as AvatarTopStatus) : undefined} bottomStatus={el.dataset.place === 'bottom' ? (status as AvatarBottomStatus) : undefined} />
        const label = [...TOP, ...BOTTOM].find((s) => s.value === status)!.label
        checked++
        if (value < 3) flags.push({ id: `${status}-dot`, sample, what: `${label} status`, token: STATUS_TOKENS[status], on: 'bg/white-0 (its edge)', value, needs: 3 })
        if (MARKED.has(status)) {
          const mark = paintOf(shapes[2], 'fill')
          if (!mark) continue
          const dotOnEdge = over(dot, edgeOnPage)
          const v = ratio(over(mark, dotOnEdge), dotOnEdge)
          checked++
          if (v < 3) flags.push({ id: `${status}-mark`, sample, what: `${label} mark`, token: 'icon/white-0', on: STATUS_TOKENS[status], value: v, needs: 3 })
        }
      }
      const ring = root.querySelector<HTMLElement>('[data-probe="focus"] > .al-avatar')
      if (ring) {
        const layers = coloursIn(getComputedStyle(ring).boxShadow)
          .slice(-2)
          .map((c, i) => ({ token: ['bg/white-0', 'alpha/slate/alpha-16'][i], value: ratio(over(c, page), page) }))
        if (layers.length) {
          const best = layers.reduce((a, b) => (b.value > a.value ? b : a))
          checked++
          if (best.value < 3) flags.push({ id: 'ring', sample: <AvatarPicture size={40} name="Ada Lovelace" preview="focus" />, what: 'Focus ring, as a button', token: best.token, on: 'bg/white-0 (the page)', value: best.value, needs: 3 })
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
    <div className="avp-contrast">
      <div ref={probes} className="avp-probes dp-stage" aria-hidden="true">
        {COLOURS.map((c) =>
          ([80, 56] as const).map((s) => (
            <span key={`${c.value}-${s}`} data-probe="colour">
              <AvatarPicture size={s} color={c.value} name="Ada Lovelace" />
            </span>
          )),
        )}
        {COLOURS.map((c) => (
          <span key={`${c.value}-icon`} data-probe="colour">
            <AvatarPicture size={80} color={c.value} />
          </span>
        ))}
        <span data-probe="status">
          {TOP.map((t) => <AvatarPicture key={t.value} size={80} name="Ada Lovelace" topStatus={t.value} />)}
          {BOTTOM.filter((b) => b.value !== 'company').map((b) => <AvatarPicture key={b.value} size={80} name="Ada Lovelace" bottomStatus={b.value} />)}
        </span>
        <span data-probe="focus">
          <span className="al-avatar" data-size="40" data-color="gray" data-preview="focus" />
        </span>
      </div>
      <p className="avp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Avatar colour pairs below WCAG AA"
          columns={['Avatar', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="avp-flag-name">
              <span className="avp-flag-specimen" aria-hidden="true">{f.sample}</span>
              <span>{f.what}</span>
            </span>,
            <code>{f.token}</code>,
            <code>{f.on}</code>,
            <span className="avp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

const photo = (person: string) => pictureOf(person, 'photo')
const cutout = (person: string) => pictureOf(person, 'cutout')

export function AvatarPage() {
  return (
    <article className="dp-page avp-page">
      <DocsPageHeader title="Avatar" lede="A person's picture, their initials or a placeholder, in a circle. Nine sizes, six fills and a status in either corner. It looks like AlignUI and behaves like UI SDK's Avatar: the initials show until the picture loads, and stay if it fails.">
        <CodeBlock code="import { Avatar } from '@/components/ui/Avatar'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a person, a fill, a size, a colour and a status, or make the picture fail. The code under it follows what you pick.">
        <AvatarPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="What it shows with a picture, without one, while one loads and when one fails, live; then every fill and every status in every size, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Picture', how: 'The picture has loaded and replaces the initials.', specimen: <span className="avp-row"><Avatar size={40} name="Emma Wright" color="sky" src={photo('emma-wright')} /><Avatar size={40} name="Emma Wright" color="sky" src={cutout('emma-wright')} /></span> },
            { name: 'No picture', how: 'No src: the initials, or the person icon when there is no name.', specimen: <span className="avp-row"><Avatar size={40} name="Emma Wright" color="sky" /><Avatar size={40} color="sky" /></span> },
            { name: 'Loading', how: 'While the picture loads the initials show, as here. Slow the network in the browser’s developer tools to see it live.', specimen: <span className="avp-row" role="img" aria-label="Emma Wright, while her picture loads"><AvatarPicture size={56} name="Emma Wright" color="sky" src={photo('emma-wright')} showing="fallback" /></span> },
            { name: 'Picture fails', how: 'Its src doesn’t load: the initials stay.', specimen: <span className="avp-row"><Avatar size={56} name="Emma Wright" color="sky" src={BROKEN} /></span> },
            { name: 'Focus', how: 'Only as a button: Tab to it. The Button’s focus ring, as Figma draws none.', specimen: <span className="avp-row"><Avatar size={56} name="Emma Wright" color="sky" src={photo('emma-wright')} render={<button type="button" aria-label="Emma Wright’s profile" />} /></span> },
          ]}
        />
        <div className="dp-example" id="fill-table">
          <h3>Every fill in every size</h3>
          <p>Pictures of every fill at every size, for the person you pick: Figma's twelve personas, six fills and nine sizes, all 648 of its variants. Initials are two letters from 40 up and one from 32 down, as Figma draws them.</p>
          <FillTable />
        </div>
        <div className="dp-example" id="status-table">
          <h3>Every status in every size</h3>
          <p>Each of Figma's six top and five bottom statuses at every size. A status grows and shrinks with the Avatar and stands a little past its edge, as in Figma. Company shows the company's own logo, here Figma's sample, Synergy.</p>
          <StatusTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which fill, size and status to pick, and what to use instead.">
        <dl className="avp-pick">
          {FILLS.map((f) => (
            <div key={f.value}>
              <dt>{f.label}<span className="avp-figma-name">Figma: {f.figma}</span></dt>
              <dd>{f.note}</dd>
            </div>
          ))}
          <div>
            <dt>Colour</dt>
            <dd>Each person keeps one colour everywhere: behind their picture, their initials and their icon. Figma pairs each persona with one of six; give a person theirs, for example from their account.</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>80 to 56 for a profile header or a card about one person; 48 to 32 in lists, comments and menus; 24 and 20 beside a line of text, like a name in a Tag.</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Top for something about the person (Verified, Pin, Favorite, Add, Remove, a Notification); bottom for whether they are around (Online, Offline, Busy, Away) or the company they belong to. At most one of each.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Showing who someone is: in a comment, a member list, an account menu or a Tag.', 'Showing whether they are around, with a bottom status.', 'A guest or an empty seat, with the person icon.']}
          avoid={['A company or product on its own: use its logo.', 'An action: put a Button beside it, or make the Avatar a button that opens the person’s profile.', 'Many people at once: Avatar Group, which comes later.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="avp-row"><Avatar size={40} name="Sophia Williams" color="yellow" /><Avatar size={40} name="Arthur Taylor" color="blue" /><Avatar size={40} name="Laura Perez" color="red" /></span>, text: 'Give each person a name, so the initials show if their picture doesn’t load, and a screen reader hears who it is.' },
            { tone: 'dont', specimen: <span className="avp-row"><Avatar size={40} color="yellow" /><Avatar size={40} color="blue" /><Avatar size={40} color="red" /></span>, text: 'Leave the name out for people who have one. Three outlines tell nobody apart, and a screen reader hears nothing.' },
            { tone: 'do', specimen: <span className="avp-row"><Avatar size={40} name="Wei Chen" src={photo('wei-chen')} bottomStatus="online" /><span className="avp-beside">Wei Chen<br />Online</span></span>, text: 'Say the status in words too, where there is room. The dot alone is small, and its colours are close for some people.' },
            { tone: 'dont', specimen: <span className="avp-row"><Avatar size={24} name="Wei Chen" src={photo('wei-chen')} topStatus="verified" bottomStatus="busy" /></span>, text: 'Two statuses at 24 or 20. They are 12 and 10 px there, too small to tell apart.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, the keys an Avatar answers to when it is a button, and the colour pairs below AA.">
        <ul className="avp-notes">
          <li>A screen reader hears the person's name, the same with the picture, while it loads and after it fails: the Avatar is one image named after the person. The picture, the initials and the icon inside it are hidden from it, so the name is said once.</li>
          <li>Each status is said in words after the name, “Emma Wright, Verified, Online”, and Company says the company's name. Figma's names are used: Verified, Pin, Favorite, Add, Remove, Notification, Online, Offline, Busy, Away.</li>
          <li>With no name it is a picture with nothing to say, which suits an empty seat. A person always gets their name.</li>
          <li>It is not a control and takes no focus. Where it opens a profile, make it a button with <code>render</code> and an <code>aria-label</code>; then it is reached by Tab and shows the Button's focus ring.</li>
        </ul>
        <SpecTable
          caption="Avatar keyboard, as a button"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to an Avatar that is a button, and shows its focus ring. A plain Avatar is skipped.'],
            [<kbd>Enter</kbd>, 'Presses it.'],
            [<kbd>Space</kbd>, 'Presses it.'],
          ]}
        />
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for initials against their colour, 3:1 at 80, 72 and 64, where they are large text (1.4.3); 3:1 for the person icon against its colour, each status's colour against its white edge, its mark against its colour, and the focus ring of an Avatar that is a button (1.4.11). Pictures are the people's own and aren't read. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="avp-built">
          <p>
            <b>UI SDK's Avatar</b> (<code>@ui-sdk/react/avatar</code>): its root, image and fallback. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A real image.</b> The picture is an <code>&lt;img&gt;</code>, so the browser fetches it as soon as the page loads. AlignUI names the Avatar itself after the person (an image named by the <code>name</code> and the statuses), so a screen reader and the agent bridge read the name with or without the picture; the <code>&lt;img&gt;</code> inside has an empty alt, so the name is said once.</li>
            <li><b>Initials until it loads.</b> The fallback shows while the picture loads and stays if it fails, and the picture replaces it once it has loaded. A cached picture doesn't flash the fallback.</li>
            <li><b>A delay, if you want one.</b> <code>fallbackDelay</code> waits before showing the initials, so a quick picture appears without them flashing first.</li>
            <li><b>Tells you how loading went.</b> <code>onLoadingStatusChange</code> says when the picture is loading, has loaded or has failed.</li>
            <li><b>Works as a button.</b> Given a <code>&lt;button&gt;</code> through <code>render</code>, it is reached by Tab and pressed with Enter or Space.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the nine sizes, the six colours behind the picture and of the initials, the initials' text styles, the person icon and the eleven statuses, from the AlignUI tokens and the Figma file. It also adds the status words and a focus ring, listed under <a href={hrefFor('avatar', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Avatar does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="avp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <Avatar size={56} name="Natalia Nowak" color="sky" src={photo('natalia-nowak')} topStatus="verified" bottomStatus="away" />
            </div>
            <div>
              <h3>Statuses in words</h3>
              <p>Figma draws each status as a picture only. Here each one is also said in words after the person's name, Figma's name for it, so a screen reader hears “Natalia Nowak, Verified, Away”. Company says the company's name. Nothing changes on screen.</p>
              <p className="avp-added-how">To hear it, turn on a screen reader and move to the Avatar.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="avp-added-picture" role="img" aria-label="Emma Wright as a button, with focus">
                <AvatarFocusPicture />
              </span>
            </div>
            <div>
              <h3>Focus, as a button</h3>
              <p>Figma draws an Avatar that is only a picture. UI SDK's can be a button, for opening someone's profile, and then it needs a focus look: here it takes the Button's neutral focus ring round its circle. It has no hover look, as Figma draws none.</p>
              <p className="avp-added-how">
                Tab to this one to see it:{' '}
                <span className="avp-why">
                  <Avatar size={40} name="Emma Wright" color="sky" src={photo('emma-wright')} render={<button type="button" aria-label="Emma Wright’s profile" />} />
                </span>
              </p>
            </div>
          </li>
          <li className="avp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there an Avatar that is a button gets an outline in the system's colours when it has focus. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="avp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser's developer tools.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first nine are AlignUI's; the rest are UI SDK's Avatar's own.">
        <SpecTable
          caption="Avatar props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>name</code>, <code>string</code>, 'The person’s name: the Avatar’s own name, which a screen reader and the agent bridge read with or without a picture, and where the initials come from. Leave it out only for someone with no name: the person icon shows.'],
            [<code>src</code>, <code>string</code>, 'The picture: a photo, or a cut-out, memoji or illustration over the colour. Figma: Image, Solid BG, Memoji, Illustration.'],
            [<code>size</code>, <code>80 | 72 | 64 | 56 | 48 | 40 | 32 | 24 | 20</code>, 'Its width and height in px. Figma: Size. Default 80.'],
            [<code>color</code>, <code>"gray" | "yellow" | "blue" | "sky" | "purple" | "red"</code>, 'The colour behind the picture and of the initials and icon. Default "gray".'],
            [<code>initials</code>, <code>string</code>, 'Letters to show instead of the name’s first and last initials. From 32 down only the first shows. Figma: Text.'],
            [<code>topStatus</code>, <code>"verified" | "pin" | "favorite" | "add" | "remove" | "notification"</code>, 'The status at the top corner. Figma: Top Status.'],
            [<code>bottomStatus</code>, <code>"online" | "offline" | "busy" | "away" | "company"</code>, 'The status at the bottom corner. Figma: Bottom Status.'],
            [<code>company</code>, <code>{'{ name: string; logo: ReactNode }'}</code>, 'The company for bottomStatus="company": its round logo and its name, which a screen reader hears. Figma: Pick Company.'],
            [<code>fallbackDelay</code>, <code>number</code>, 'Milliseconds to wait before showing the initials or icon, so a quick picture doesn’t flash them. UI SDK’s fallback delay.'],
            [<code>onLoadingStatusChange</code>, <code>(status, details) =&gt; void</code>, 'Runs when the picture’s status changes: "loading", "loaded", "error" or "idle".'],
            [<code>render</code>, <code>ReactElement</code>, 'Renders another element, like a button that opens the person’s profile. Give it an aria-label: it names the button in place of the name.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}

/** The focus look, drawn: an Avatar that is a button, with its ring, as a picture. */
function AvatarFocusPicture() {
  return <AvatarPicture size={56} color="sky" name="Emma Wright" src={photo('emma-wright')} preview="focus" />
}
