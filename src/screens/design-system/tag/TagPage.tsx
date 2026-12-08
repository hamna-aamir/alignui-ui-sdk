import { useEffect, useRef, useState, type ReactNode } from 'react'
import { LinkButton } from '../../../components/ui/LinkButton.tsx'
import { useAppearance } from '../appearance.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { coloursIn, over, ratio } from '../button/contrast.ts'
import { jsxText } from '../playground-code.ts'
import { Tag, TagPicture, type TagRemoveDetails, type TagVariant } from '../../../components/ui/Tag.tsx'
import { ApexLogo, MondayLogo, PushpinIcon, UnitedStatesFlag } from './sample-pictures.tsx'
import './tag-page.css'

/* Sample content, in one place. Figma: "Tag [1.1]" (431:16147), Base Components › Tag (417:12348). */

const PHOTOS = import.meta.glob<string>('../avatar/samples/james-brown-photo.webp', { eager: true, query: '?url', import: 'default' })
const JAMES = { name: 'James Brown', src: Object.values(PHOTOS)[0], color: 'gray' as const }

/** Figma's six types, each with Figma's default picture and a label that suits it. */
type Kind = 'basic' | 'icon' | 'avatar' | 'country' | 'brand' | 'company'
const TYPES: { value: Kind; label: string; figma: string; text: string; note: string }[] = [
  { value: 'basic', label: 'Basic', figma: 'Basic', text: 'Design', note: 'Text alone. The usual choice: a filter, a category, a skill.' },
  { value: 'icon', label: 'Left icon', figma: 'Left Icon', text: 'Pinned', note: 'An icon before the text, in the tag’s own grey, where a small sign helps people scan a row.' },
  { value: 'avatar', label: 'Avatar', figma: 'Avatar', text: 'James Brown', note: 'A person: their Avatar at 16 px before their name.' },
  { value: 'country', label: 'Country', figma: 'Country', text: 'United States', note: 'A country or a language: its round flag before its name.' },
  { value: 'brand', label: 'Brand', figma: 'Brand', text: 'Monday.com', note: 'A product or an app: its logo before its name, like a connected tool.' },
  { value: 'company', label: 'Company', figma: 'Company', text: 'Apex', note: 'A company or a team: its round logo before its name.' },
]
const typeOf = (v: Kind) => TYPES.find((t) => t.value === v)!

/** The props for each type's picture: what the Tag takes for Figma's Pick Left, Pick Country, Pick Brand and Pick Company. */
function leadOf(kind: Kind) {
  if (kind === 'icon') return { icon: <PushpinIcon /> }
  if (kind === 'avatar') return { avatar: JAMES }
  if (kind === 'country') return { flag: <UnitedStatesFlag /> }
  if (kind === 'brand') return { logo: <MondayLogo /> }
  if (kind === 'company') return { logo: <ApexLogo /> }
  return {}
}
const LEAD_CODE: Record<Kind, string | false> = {
  basic: false,
  icon: 'icon={<PushpinIcon />}',
  avatar: 'avatar={{ name: "James Brown", src: jamesPhotoUrl }}',
  country: 'flag={<UnitedStatesFlag />}',
  brand: 'logo={<MondayLogo />}',
  company: 'logo={<ApexLogo />}',
}

const STYLES: { value: TagVariant; label: string; note: string }[] = [
  { value: 'stroke', label: 'Stroke', note: 'White with a grey edge; grey on hover. On a white page or card.' },
  { value: 'gray', label: 'Gray', note: 'Grey with no edge; white with an edge on hover. Where tags sit close together, or on a grey surface.' },
]
const STATES = ['default', 'hover', 'active', 'disabled'] as const

/**
 * Figma's two hover colours that break its own pattern, kept exactly as Figma has them and flagged where they show
 * (team decision, 2026-12-07, as the Colours page's values: "do as we have in figma and like flag there"):
 * with the dismiss icon, a Left Icon stays soft-400 on hover; in Gray, the dismiss icon stays soft-400 on hover.
 */
const asFigma = (variant: TagVariant, kind: Kind, dismiss: boolean, state: (typeof STATES)[number]) =>
  state === 'hover' && dismiss && (variant === 'gray' || kind === 'icon')
const STATE_NAMES = { default: 'Default', hover: 'Hover', active: 'Active', disabled: 'Disabled' }

/** The tags in the Removing example. */
const FILTERS = ['Design', 'Research', 'Marketing', 'Sales']

/** What the Playground shows when it opens: Figma's defaults (Basic, Stroke, Default, no dismiss icon, no sublabel). */
const START = { kind: 'basic' as Kind, variant: 'stroke' as TagVariant, text: 'Design', sublabel: false, dismiss: false, disabled: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const props = [
    p.variant !== 'stroke' && `variant="${p.variant}"`,
    LEAD_CODE[p.kind],
    p.sublabel && 'sublabel="(4)"',
    p.dismiss && 'onRemove={(text) => remove(text)}',
    p.disabled && 'disabled',
  ].filter(Boolean)
  return `import { Tag } from '@/components/ui/Tag'\n\n<Tag${props.length ? ` ${props.join(' ')}` : ''}>${jsxText(p.text)}</Tag>`
}

function TagPlayground() {
  const [p, setP] = useState<Props>(START)
  const [removed, setRemoved] = useState(false)
  const again = useRef<HTMLButtonElement>(null)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const text = p.text.trim() || typeOf(p.kind).text
  return (
    <Playground
      label="Tag playground"
      live={
        removed ? (
          <span className="tgp-removed">
            <span>{text} was removed.</span>
            <LinkButton ref={again} variant="primary" underline onClick={() => { setRemoved(false); requestAnimationFrame(() => document.querySelector<HTMLElement>('.tgp-page .dp-playground-stage .al-tag-remove')?.focus()) }}>Show it again</LinkButton>
          </span>
        ) : (
          <Tag variant={p.variant} sublabel={p.sublabel ? '(4)' : undefined} disabled={p.disabled} onRemove={p.dismiss ? () => setRemoved(true) : undefined} fieldRef={again} {...leadOf(p.kind)}>
            {text}
          </Tag>
        )
      }
      code={codeOf({ ...p, text })}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.kind} options={TYPES} onChange={(v) => setP((prev) => ({ ...prev, kind: v, text: typeOf(v).text }))} />
          <PlaygroundSelect label="Style" value={p.variant} options={STYLES} onChange={set('variant')} />
          <PlaygroundText label="Text" value={p.text} placeholder={typeOf(p.kind).text} onChange={set('text')} />
          <PlaygroundSwitch label="Sublabel" checked={p.sublabel} onChange={set('sublabel')} />
          <PlaygroundSwitch label="Dismiss icon" checked={p.dismiss} onChange={(v) => { set('dismiss')(v); setRemoved(false) }} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Four filters, each with a dismiss icon, in a box that stands in for the field they belong to. */
function RemovingSample() {
  const [tags, setTags] = useState(FILTERS)
  const [last, setLast] = useState<{ text: string; details: TagRemoveDetails }>()
  const field = useRef<HTMLDivElement>(null)
  const remove = (text: string, details: TagRemoveDetails) => {
    setTags((all) => all.filter((x) => x !== text))
    setLast({ text, details })
  }
  return (
    <div className="tgp-field" ref={field} tabIndex={-1} role="group" aria-labelledby="tgp-field-label">
      <span className="tgp-field-label" id="tgp-field-label">Filters</span>
      {tags.length ? (
        <ul className="tgp-tags">
          {tags.map((t) => (
            <li key={t}>
              <Tag onRemove={remove} fieldRef={field}>{t}</Tag>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tgp-field-empty">No filters. Focus is on this box, the field the tags belonged to.</p>
      )}
      <p className="tgp-field-change">
        {last ? (
          <>
            Last removal reported: <code>"{last.text}"</code>, reason <code>{last.details.reason}</code>, source <code>{last.details.source}</code>.
          </>
        ) : (
          'Each removal is reported as a change: the text, the reason and how it happened.'
        )}
      </p>
      <LinkButton variant="primary" underline disabled={tags.length === FILTERS.length} focusableWhenDisabled onClick={() => { setTags(FILTERS); setLast(undefined) }}>Put them all back</LinkButton>
    </div>
  )
}

/** All 96 Figma variants: for each style, the six types with and without the dismiss icon down, the four states across. */
function VariantTable({ variant }: { variant: TagVariant }) {
  const style = STYLES.find((s) => s.value === variant)!
  return (
    <div className="tgp-matrix">
      <table className="tgp-table">
        <caption className="ds-visually-hidden">Tags, {style.label} style, every type and state</caption>
        <thead>
          <tr>
            <td />
            {STATES.map((s) => <th key={s} scope="col">{STATE_NAMES[s]}</th>)}
          </tr>
        </thead>
        <tbody>
          {TYPES.flatMap((t) =>
            [false, true].map((dismiss) => (
              <tr key={`${t.value}-${dismiss}`}>
                <th scope="row">
                  {t.label}
                  <span className="tgp-row-note">{dismiss ? 'Dismiss icon' : 'No dismiss icon'}</span>
                </th>
                {STATES.map((s) => (
                  <td key={s} data-label={STATE_NAMES[s]} data-as-figma={asFigma(variant, t.value, dismiss, s) ? '' : undefined}>
                    <span className="tgp-picture" role="img" aria-label={`${t.text}, ${style.label}, ${STATE_NAMES[s].toLowerCase()}${dismiss ? ', with dismiss icon' : ''}`}>
                      <TagPicture variant={variant} dismiss={dismiss} disabled={s === 'disabled'} state={s === 'disabled' ? 'default' : s} {...leadOf(t.value)}>
                        {t.text}
                      </TagPicture>
                    </span>
                    {asFigma(variant, t.value, dismiss, s) && <span className="tgp-as-figma">As in Figma, see Hover colours</span>}
                  </td>
                ))}
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  )
}

/* Contrast: every pair the Tag paints that WCAG asks for, read from the running CSS in the picked mode, neutral and theme. */
type Flag = { id: string; sample: ReactNode; what: string; token: string; on: string; value: number; needs: number }

const BG_TOKENS: Record<TagVariant, Record<'default' | 'hover' | 'active', string>> = {
  stroke: { default: 'bg/white-0', hover: 'bg/weak-50', active: 'bg/white-0' },
  gray: { default: 'bg/weak-50', hover: 'bg/white-0', active: 'bg/white-0' },
}
const LABEL_TOKENS = { default: 'text/sub-600', hover: 'text/sub-600', active: 'text/strong-950' }
const CLOSE_TOKENS: Record<TagVariant, Record<'default' | 'hover' | 'active', string>> = {
  stroke: { default: 'icon/soft-400', hover: 'icon/sub-600', active: 'icon/strong-950' },
  gray: { default: 'icon/soft-400', hover: 'icon/soft-400', active: 'icon/strong-950' },
}
const paintOf = (el: Element | null | undefined, prop: 'color' | 'backgroundColor') => (el ? coloursIn(getComputedStyle(el)[prop])[0] : undefined)

/**
 * The label and the sublabel are text, so they need 4.5:1 on the tag (1.4.3; 12 px is never large). The dismiss icon is
 * the only sign of a control, so it needs 3:1 (1.4.11). The Active edge is what shows keyboard focus on the Remove button,
 * so it needs 3:1 against the page (1.4.11). A disabled tag is exempt (1.4.3), and the leading pictures sit beside text
 * that says the same, so they aren't read.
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
      const check = (id: string, value: number, needs: number, rest: Omit<Flag, 'id' | 'value' | 'needs'>) => {
        checked++
        if (value < needs) flags.push({ id, value, needs, ...rest })
      }
      for (const el of root.querySelectorAll<HTMLElement>('.al-tag')) {
        const variant = el.dataset.variant as TagVariant
        const state = (el.dataset.preview ?? 'default') as 'default' | 'hover' | 'active'
        const bg = over(paintOf(el, 'backgroundColor')!, page)
        const name = `${STYLES.find((s) => s.value === variant)!.label}, ${STATE_NAMES[state].toLowerCase()}`
        const sample = <TagPicture variant={variant} state={state} sublabel="(4)" dismiss>Design</TagPicture>
        const label = paintOf(el.querySelector('.al-tag-label'), 'color')
        const sub = paintOf(el.querySelector('.al-tag-sublabel'), 'color')
        const close = paintOf(el.querySelector('.al-tag-remove'), 'color')
        if (label) check(`${variant}-${state}-label`, ratio(over(label, bg), bg), 4.5, { sample, what: `${name}: label`, token: LABEL_TOKENS[state], on: BG_TOKENS[variant][state] })
        if (sub) check(`${variant}-${state}-sub`, ratio(over(sub, bg), bg), 4.5, { sample, what: `${name}: sublabel`, token: 'text/soft-400', on: BG_TOKENS[variant][state] })
        if (close) check(`${variant}-${state}-close`, ratio(over(close, bg), bg), 3, { sample, what: `${name}: dismiss icon`, token: CLOSE_TOKENS[variant][state], on: BG_TOKENS[variant][state] })
        if (state === 'active') {
          const edge = coloursIn(getComputedStyle(el).boxShadow)[0]
          if (edge) check(`${variant}-edge`, ratio(over(edge, page), page), 3, { sample, what: `${name}: edge, which shows focus`, token: 'stroke/strong-950', on: 'bg/white-0 (the page)' })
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
    <div className="tgp-contrast">
      <div ref={probes} className="tgp-probes dp-stage" aria-hidden="true">
        {STYLES.map((s) =>
          (['default', 'hover', 'active'] as const).map((state) => (
            <TagPicture key={`${s.value}-${state}`} variant={s.value} state={state} sublabel="(4)" dismiss>Design</TagPicture>
          )),
        )}
      </div>
      <p className="tgp-contrast-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption="Tag colour pairs below WCAG AA"
          columns={['Tag', 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span className="tgp-flag-name">
              <span className="tgp-flag-specimen" aria-hidden="true">{f.sample}</span>
              <span>{f.what}</span>
            </span>,
            <code>{f.token}</code>,
            <code>{f.on}</code>,
            <span className="tgp-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {f.needs}:1</span>,
          ])}
        />
      )}
    </div>
  )
}

export function TagPage() {
  return (
    <article className="dp-page tgp-page">
      <DocsPageHeader title="Tag" lede="A short label for a filter, a choice, a person or a place, with an optional icon, avatar, flag or logo before it and a dismiss icon after it. Two styles and six types. The tag itself is only shown; its dismiss icon is a UI SDK Button that removes it.">
        <CodeBlock code="import { Tag } from '@/components/ui/Tag'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type and a style, change the text, add a sublabel or the dismiss icon, or disable it. The code under it follows what you pick.">
        <TagPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Each state live, then removing tags with the keyboard, then every type, style and state laid out as the Figma component set is. The state samples’ dismiss icons only show the look; they remove nothing.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it rests.', specimen: <span className="tgp-row"><Tag onRemove={() => {}}>Design</Tag><Tag variant="gray" onRemove={() => {}}>Design</Tag></span> },
            { name: 'Hover', how: 'Point at the tag. Stroke turns grey, Gray turns white with an edge.', specimen: <span className="tgp-row"><Tag icon={<PushpinIcon />}>Pinned</Tag><Tag variant="gray" icon={<PushpinIcon />}>Pinned</Tag></span> },
            { name: 'Active', how: 'Press the dismiss icon and hold, or Tab to it. The edge and text turn dark.', specimen: <span className="tgp-row"><Tag onRemove={() => {}}>Design</Tag><Tag variant="gray" onRemove={() => {}}>Design</Tag></span> },
            { name: 'Disabled', how: 'Greyed out; its dismiss icon can’t be pressed, and Tab skips it.', specimen: <span className="tgp-row"><Tag disabled onRemove={() => {}}>Design</Tag><Tag variant="gray" disabled onRemove={() => {}}>Design</Tag></span> },
            { name: 'Sublabel', how: 'Grey text after the label, like a count.', specimen: <span className="tgp-row"><Tag sublabel="(4)">Design</Tag><Tag variant="gray" sublabel="(4)">Design</Tag></span> },
          ]}
        />
        <div className="tgp-callout" id="hover-colours">
          <p><b>Two hover colours differ from the pattern of the rest.</b> They are kept exactly as Figma has them and flagged in the table below, so they can be changed in one place if Figma changes:</p>
          <ul>
            <li>
              <span className="tgp-row" aria-hidden="true">
                <TagPicture icon={<PushpinIcon />} state="hover">Pinned</TagPicture>
                <TagPicture icon={<PushpinIcon />} dismiss state="hover">Pinned</TagPicture>
              </span>
              <span>A Left Icon turns <code>icon/sub-600</code> on hover only without the dismiss icon. With it, the icon stays <code>icon/soft-400</code>.</span>
            </li>
            <li>
              <span className="tgp-row" aria-hidden="true">
                <TagPicture dismiss state="hover">Design</TagPicture>
                <TagPicture variant="gray" dismiss state="hover">Design</TagPicture>
              </span>
              <span>The dismiss icon turns <code>icon/sub-600</code> on hover in Stroke, but stays <code>icon/soft-400</code> in Gray.</span>
            </li>
          </ul>
        </div>
        <div className="dp-example" id="removing">
          <h3>Removing tags</h3>
          <p>Press a dismiss icon, or Tab to one and press Enter or Space. The tag goes, and focus moves to the next tag’s dismiss icon, or the one before it after the last, or to the field the tags belong to when none is left. Here the box stands in for that field.</p>
          <RemovingSample />
        </div>
        <div className="dp-example" id="variant-table">
          <h3>Every type, style and state</h3>
          <p>Pictures of all 96 Figma variants: for each style, the six types with and without the dismiss icon, in the four states. Each type shows Figma’s default picture.</p>
          {STYLES.map((s) => (
            <div key={s.value} className="tgp-style">
              <h4>{s.label}</h4>
              <VariantTable variant={s.value} />
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which type and style to pick, and what to use instead.">
        <dl className="tgp-pick">
          {TYPES.map((t) => (
            <div key={t.value}>
              <dt>{t.label}<span className="tgp-figma-name">Figma: {t.figma}</span></dt>
              <dd>{t.note}</dd>
            </div>
          ))}
          {STYLES.map((s) => (
            <div key={s.value}>
              <dt>{s.label}<span className="tgp-figma-name">Figma: Style</span></dt>
              <dd>{s.note}</dd>
            </div>
          ))}
          <div>
            <dt>Dismiss icon<span className="tgp-figma-name">Figma: Dismiss Icon</span></dt>
            <dd>Where people can take the tag away, like a filter they set or a person they added. Leave it off where the tag only describes something.</dd>
          </div>
          <div>
            <dt>Sublabel<span className="tgp-figma-name">Figma: Sublabel</span></dt>
            <dd>A short addition in grey after the label, like how many results a filter has: “(4)”.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Showing the filters someone has set, each one removable.', 'Labelling an item with its categories, skills or status words.', 'Listing the people, places or tools picked in a form.']}
          avoid={['An action: use a Button or a Link Button.', 'Switching a filter on and off: a Tag is only shown, so use a Toggle or a Checkbox.', 'Typing tags in: Tag Input, which comes later and is made of Tags.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason. Their dismiss icons remove nothing; remove a tag in the Playground or under Removing tags.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="tgp-row"><Tag onRemove={() => {}}>Design</Tag><Tag onRemove={() => {}}>Research</Tag></span>, text: 'Keep the text to a word or two, so a row of tags reads at a glance.' },
            { tone: 'dont', specimen: <span className="tgp-row"><TagPicture dismiss>Everything the design team worked on</TagPicture></span>, text: 'Put a sentence in a tag. It doesn’t wrap, so it pushes out of its row.' },
            { tone: 'do', specimen: <span className="tgp-row"><Tag flag={<UnitedStatesFlag />}>United States</Tag></span>, text: 'Name what the flag, logo or avatar shows. A screen reader hears only the text.' },
            { tone: 'dont', specimen: <span className="tgp-row"><Tag icon={<PushpinIcon />}>Design</Tag><Tag variant="gray">Research</Tag></span>, text: 'Mix styles or add an icon to one tag in a row. Tags that mean the same kind of thing look the same.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, the keys the dismiss icon answers to, and the colour pairs below AA.">
        <ul className="tgp-notes">
          <li>A tag is text: a screen reader reads its label and sublabel. Its icon, avatar, flag or logo is hidden from it, so the text must say what they show.</li>
          <li>The dismiss icon is a button named “Remove” and the tag’s text, “Remove Design”. Tab reaches it, and Enter or Space removes the tag.</li>
          <li>When the removed tag’s button had focus, focus moves to the next tag’s dismiss icon, or the one before it, or the field when none is left, so it never drops to the top of the page.</li>
          <li>A disabled tag’s dismiss icon is disabled, and Tab skips it.</li>
          <li>The dismiss icon is 16 px, smaller than 24 px, and passes WCAG 2.5.8 by its spacing: a 24 px circle round it stays clear of every other control, as each sits at the end of its own tag.</li>
        </ul>
        <SpecTable
          caption="Tag keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to the next dismiss icon. Its tag shows the Active look. A tag without one is skipped.'],
            [<kbd>Enter</kbd>, 'Removes the tag; focus moves to the next tag’s dismiss icon.'],
            [<kbd>Space</kbd>, 'Removes the tag; focus moves to the next tag’s dismiss icon.'],
          ]}
        />
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the label and sublabel against the tag (1.4.3); 3:1 for the dismiss icon against the tag, and for the dark Active edge that shows focus against the page (1.4.11). A disabled tag is exempt, and the pictures sit beside text that says the same. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="tgp-built">
          <p>
            UI SDK has no Tag, so it is <b>built from UI SDK core</b>. The tag itself is only shown: it takes no focus, keys or presses. Its dismiss icon is <b>UI SDK’s Button</b> (<code>@ui-sdk/react/button</code>), and core’s focus recovery (<code>createFocusRecovery</code> from <code>@ui-sdk/core</code>) moves focus when a tag goes.
          </p>
          <ul>
            <li><b>A real button.</b> The dismiss icon is a <code>&lt;button&gt;</code>, reached by Tab and pressed with Enter or Space, with its name said in words.</li>
            <li><b>Disabled properly.</b> On a disabled tag the button is disabled, so it can’t be pressed and Tab skips it.</li>
            <li><b>Focus that doesn’t get lost.</b> When a tag goes while its button has focus, focus moves to the next one, the one before, or the field, a moment after the tag leaves the page.</li>
            <li><b>Removal reported as a change.</b> Pressing the dismiss icon calls <code>onRemove</code> through core’s <code>dispatch</code>, the way every UI SDK component reports something that happened: with the tag’s text, the reason <code>"remove-press"</code>, the event, how it was done (mouse, touch, pen, keyboard, a screen reader’s virtual click, or an agent) and <code>cancel()</code>. Your list decides what shows, so the tag goes when you take it out, and <code>cancel()</code>, as with any controlled UI SDK change, changes nothing.</li>
            <li><b>Readable by agents.</b> In development, each dismiss icon joins UI SDK’s agent bridge as a button named “Remove” and the tag’s text, so an agent can find and press it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the two styles, the four states, the six types and their 16 px pictures, the sublabel and the dismiss icon, from the AlignUI tokens and the Figma file. It also adds the button’s name, a focus look and an outline in forced colours, listed under <a href={hrefFor('tag', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Tag does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it. The dismiss icons here remove nothing.">
        <ul className="tgp-added">
          <li>
            <div className="dp-stage" data-size="small">
              <Tag onRemove={() => {}}>Design</Tag>
            </div>
            <div>
              <h3>The dismiss icon’s name</h3>
              <p>Figma draws the dismiss icon as a cross only. Here it is a button named “Remove” and the tag’s text, so a screen reader says “Remove Design, button”, and an agent finds it by that name. Nothing changes on screen.</p>
              <p className="tgp-added-how">To hear it, turn on a screen reader and Tab to the cross.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="tgp-added-picture" role="img" aria-label="Design tag, its dismiss icon with focus">
                <TagPicture state="active" dismiss>Design</TagPicture>
              </span>
            </div>
            <div>
              <h3>Focus, as Active</h3>
              <p>Figma draws no focus for a tag. While its dismiss icon has keyboard focus, the tag shows Figma’s Active look, its dark edge and text, as the Compact Button does (team decision, 2026-12-04).</p>
              <p className="tgp-added-how">
                Tab to this one to see it:{' '}
                <span className="tgp-why">
                  <Tag variant="gray" onRemove={() => {}}>Research</Tag>
                </span>
              </p>
            </div>
          </li>
          <li className="tgp-added-text">
            <div>
              <h3>Focus moves when a tag goes</h3>
              <p>Figma shows a tag, not what happens after it is removed. When the removed tag’s dismiss icon had focus, focus moves to the next tag’s, the one before it, or the field, as the product’s component list asks.</p>
              <p className="tgp-added-how">
                Try it in <a href={hrefFor('tag', 'removing')} onClick={onLinkClick}>Removing tags</a>.
              </p>
            </div>
          </li>
          <li className="tgp-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The tag’s edge is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there each tag gets an outline in the system’s colours, and its dismiss icon a thicker one when it has focus. Everywhere else it looks exactly as Figma draws it.</p>
              <p className="tgp-added-how">To see it, turn on a contrast theme in Windows, or emulate forced colours in the browser’s developer tools.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Tag props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>string</code>, 'The tag’s text. Figma: Edit Text.'],
            [<code>variant</code>, <code>"stroke" | "gray"</code>, 'The style. Figma: Style. Default "stroke".'],
            [<code>sublabel</code>, <code>string</code>, 'Grey text after the label, like a count. Figma: Sublabel and Edit Sublabel.'],
            [<code>icon</code>, <code>ReactNode</code>, 'A 16 px icon before the text, in the tag’s own grey (draw it in currentColor). Figma: Left Icon, Pick Left.'],
            [<code>avatar</code>, <code>{'{ name: string; src?: string; color?: AvatarColor }'}</code>, 'A person’s Avatar before the text, at 16 px. Figma: Avatar.'],
            [<code>flag</code>, <code>ReactNode</code>, 'A 16 px round flag before the text. Figma: Country, Pick Country.'],
            [<code>logo</code>, <code>ReactNode</code>, 'A 16 px logo before the text. Figma: Brand and Company, Pick Brand and Pick Company.'],
            [<code>onRemove</code>, <code>(text: string, details: TagRemoveDetails) =&gt; void</code>, 'Shows the dismiss icon, a button named “Remove” and the text. A press is reported as a UI SDK change: the tag’s text, then reason "remove-press", the event, source (mouse, touch, pen, keyboard, virtual, agent) and cancel(). Take the tag out of your list there. The tag is controlled by your list, so cancel() changes nothing: it stays while it is in the list. Figma: Dismiss Icon.'],
            [<code>fieldRef</code>, <code>RefObject&lt;HTMLElement&gt;</code>, 'Where focus goes when this tag is removed with focus on its dismiss icon and no other tag has one: the field the tags belong to.'],
            [<code>disabled</code>, <code>boolean</code>, 'Greys it out and disables the dismiss icon. Figma: State Disabled.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
