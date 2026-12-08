import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { useState } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { ContrastFlags } from '../../../design-system/field-docs/ContrastFlags.tsx'
import { jsxText } from '../../../design-system/playground-code.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { BadgeDraft, type BadgeColor, type BadgeSize, type BadgeVariant } from '../components/BadgeDraft.tsx'
import { FlashlightIcon } from './sample-icons.tsx'
import './badge-page.css'

/* Sample content, in one place. Figma: "Badge [1.1]" (118:2324), Base Components › Badge (119:2863). */

/** Figma's four types, and Number (a variant of Basic in Figma), as the Playground's one Type control. */
type Kind = 'basic' | 'dot' | 'left-icon' | 'right-icon' | 'number'
const KINDS: { value: Kind; label: string; figma: string }[] = [
  { value: 'basic', label: 'Basic', figma: 'Type Basic' },
  { value: 'dot', label: 'With dot', figma: 'Type With Dot' },
  { value: 'left-icon', label: 'Left icon', figma: 'Type Left Icon' },
  { value: 'right-icon', label: 'Right icon', figma: 'Type Right Icon' },
  { value: 'number', label: 'Number', figma: 'Number On' },
]
const kindProps = (kind: Kind) => ({
  dot: kind === 'dot',
  number: kind === 'number',
  icon: kind === 'left-icon' || kind === 'right-icon' ? <FlashlightIcon /> : undefined,
  iconSide: kind === 'right-icon' ? ('end' as const) : ('start' as const),
})

const STYLES: { value: BadgeVariant; label: string; note: string }[] = [
  { value: 'filled', label: 'Filled', note: 'The colour itself, with white text. The strongest: one badge that must be seen, like a count of new messages.' },
  { value: 'light', label: 'Light', note: 'A pale fill with dark text. Calmer, for a status that sits in a list of many.' },
  { value: 'lighter', label: 'Lighter', note: 'The palest fill with the colour as text. Quiet, beside text that matters more.' },
  { value: 'stroke', label: 'Stroke', note: 'An outline in the colour, no fill. Lightest of all, on a white or grey surface.' },
]

/** Figma's ten colours, each the state family Figma paints it with. */
const COLOURS: { value: BadgeColor; label: string; state: string }[] = [
  { value: 'gray', label: 'Gray', state: 'faded' },
  { value: 'blue', label: 'Blue', state: 'information' },
  { value: 'orange', label: 'Orange', state: 'warning' },
  { value: 'red', label: 'Red', state: 'error' },
  { value: 'green', label: 'Green', state: 'success' },
  { value: 'yellow', label: 'Yellow', state: 'away' },
  { value: 'purple', label: 'Purple', state: 'feature' },
  { value: 'sky', label: 'Sky', state: 'verified' },
  { value: 'pink', label: 'Pink', state: 'highlighted' },
  { value: 'teal', label: 'Teal', state: 'stable' },
]

const SIZES: { value: BadgeSize; label: string; figma: string }[] = [
  { value: 'small', label: 'Small (16)', figma: 'Small (16)' },
  { value: 'medium', label: 'Medium (20)', figma: 'Medium (20)' },
]

/** What the Playground shows when it opens: Figma's defaults (Basic, Filled, Gray, Small, "Badge"). */
const START = { kind: 'basic' as Kind, variant: 'filled' as BadgeVariant, color: 'gray' as BadgeColor, size: 'small' as BadgeSize, text: 'Badge', disabled: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const props = [
    p.variant !== 'filled' && `variant="${p.variant}"`,
    p.color !== 'gray' && `color="${p.color}"`,
    p.size !== 'small' && `size="${p.size}"`,
    p.kind === 'dot' && 'dot',
    (p.kind === 'left-icon' || p.kind === 'right-icon') && 'icon={<FlashlightIcon />}',
    p.kind === 'right-icon' && 'iconSide="end"',
    p.kind === 'number' && 'number',
    p.disabled && 'disabled',
  ].filter(Boolean)
  return `import { Badge } from '@/components/ui/Badge'\n\n<Badge${props.length ? ` ${props.join(' ')}` : ''}>${jsxText(p.text)}</Badge>`
}

function BadgePlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const fallback = p.kind === 'number' ? '2' : 'Badge'
  const text = p.text.trim() || fallback
  return (
    <Playground
      label="Badge playground"
      live={
        <BadgeDraft variant={p.variant} color={p.color} size={p.size} disabled={p.disabled} {...kindProps(p.kind)}>
          {text}
        </BadgeDraft>
      }
      code={codeOf({ ...p, text })}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.kind} options={KINDS} onChange={(v) => setP((prev) => ({ ...prev, kind: v, text: v === 'number' ? '2' : prev.kind === 'number' ? 'Badge' : prev.text }))} />
          <PlaygroundSelect label="Style" value={p.variant} options={STYLES} onChange={set('variant')} />
          <PlaygroundSelect label="Colour" value={p.color} options={COLOURS} onChange={set('color')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES} onChange={set('size')} />
          <PlaygroundText label={p.kind === 'number' ? 'Number' : 'Text'} value={p.text} placeholder={fallback} onChange={set('text')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** The ten columns of a style's table: each type at Small, then at Medium. */
const COLUMNS = SIZES.flatMap((s) => KINDS.map((k) => ({ size: s, kind: k })))

/** All 440 Figma variants: for each style, the ten colours and Disabled down, every type at both sizes across. */
function VariantTable({ variant }: { variant: BadgeVariant }) {
  const style = STYLES.find((s) => s.value === variant)!
  const rows: { key: string; label: string; color: BadgeColor; disabled: boolean }[] = [
    ...COLOURS.map((c) => ({ key: c.value, label: c.label, color: c.value, disabled: false })),
    { key: 'disabled', label: 'Disabled', color: 'gray', disabled: true },
  ]
  return (
    <div className="bdg-matrix">
      <table className="bdg-table">
        <caption className="ds-visually-hidden">Badges, {style.label} style, every colour, type and size</caption>
        <thead>
          <tr>
            <td rowSpan={2} />
            {SIZES.map((s) => (
              <th key={s.value} scope="colgroup" colSpan={KINDS.length}>{s.label}</th>
            ))}
          </tr>
          <tr>
            {COLUMNS.map((c) => (
              <th key={`${c.size.value}-${c.kind.value}`} scope="col">{c.kind.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row">{r.label}</th>
              {COLUMNS.map((c) => (
                <td key={`${c.size.value}-${c.kind.value}`} data-label={`${c.kind.label}, ${c.size.label}`}>
                  <BadgeDraft variant={variant} color={r.color} size={c.size.value} disabled={r.disabled} {...kindProps(c.kind.value)}>
                    {c.kind.value === 'number' ? '2' : 'Badge'}
                  </BadgeDraft>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Each style and colour's text against its fill (or, for Stroke, the page): the pairs the reader checks. Disabled is exempt (WCAG 1.4.3). */
const PROBES = STYLES.flatMap((s) =>
  COLOURS.map((c) => (
    <BadgeDraft
      key={`${s.value}-${c.value}`}
      variant={s.value}
      color={c.value}
      data-check="text"
      data-what={`${s.label}, ${c.label}: text`}
      data-token={s.value === 'filled' ? 'static/static-white' : `state/${c.state}/${s.value === 'light' ? 'dark' : 'base'}`}
      data-on={s.value === 'stroke' ? 'bg/white-0 (the page)' : `state/${c.state}/${s.value === 'filled' ? 'base' : s.value}`}
    >
      Badge
    </BadgeDraft>
  )),
)

/** A switch whose label holds a Badge: how a badge is read, by people and by the agent bridge, as part of what it sits on. */
function InLabelSample() {
  const [on, setOn] = useState(false)
  return (
    <label className="dp-control dp-control-switch bdg-in-label">
      <span className="bdg-in-label-text">
        Weekly digest{' '}
        <BadgeDraft variant="lighter" color="blue">New</BadgeDraft>
      </span>
      <Switch checked={on} onCheckedChange={(next) => setOn(next)}>
        <SwitchThumb />
      </Switch>
    </label>
  )
}

export function BadgePage() {
  return (
    <article className="dp-page bdg-page">
      <DocsPageHeader title="Badge" lede="A short status word or a count beside something: a New beside a setting, a 2 beside a filter. Four styles, ten colours and two sizes, with a dot, an icon or a number. It is only shown; its text is read as part of what it sits on.">
        <CodeBlock code="import { Badge } from '@/components/ui/Badge'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type, a style, a colour and a size, change the text, or disable it. The code under it follows what you pick.">
        <BadgePlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="A badge is shown, never pressed, so it has no hover, focus or pressed look. These are its looks, live, then all 440 Figma variants, one table per style.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it rests. Small, its text in capitals.', specimen: <span className="bdg-row"><BadgeDraft>Badge</BadgeDraft><BadgeDraft variant="light" color="blue">Badge</BadgeDraft><BadgeDraft variant="lighter" color="green">Badge</BadgeDraft><BadgeDraft variant="stroke" color="red">Badge</BadgeDraft></span> },
            { name: 'Medium', how: '20 px tall, its text as typed.', specimen: <span className="bdg-row"><BadgeDraft size="medium">Badge</BadgeDraft><BadgeDraft size="medium" variant="lighter" color="purple">Badge</BadgeDraft></span> },
            { name: 'With dot or icon', how: 'A dot, or an icon before or after the text, in the text’s colour.', specimen: <span className="bdg-row"><BadgeDraft dot color="green" variant="lighter">Badge</BadgeDraft><BadgeDraft icon={<FlashlightIcon />} color="orange" variant="lighter">Badge</BadgeDraft><BadgeDraft icon={<FlashlightIcon />} iconSide="end" color="orange" variant="lighter">Badge</BadgeDraft></span> },
            { name: 'Number', how: 'A circle for a count; it widens for two digits or more.', specimen: <span className="bdg-row"><BadgeDraft number color="red">2</BadgeDraft><BadgeDraft number color="red">12</BadgeDraft><BadgeDraft number size="medium" color="red">2</BadgeDraft><BadgeDraft number size="medium" color="red">128</BadgeDraft></span> },
            { name: 'Disabled', how: 'For a badge on something disabled: an outline and greyed text, the same in every style and colour.', specimen: <span className="bdg-row"><BadgeDraft disabled>Badge</BadgeDraft><BadgeDraft disabled dot size="medium">Badge</BadgeDraft><BadgeDraft disabled number>2</BadgeDraft></span> },
          ]}
        />
        <div className="dp-example" id="variant-table">
          <h3>Every type, style, colour and size</h3>
          <p>All 440 Figma variants: for each style, the ten colours and Disabled down, and each type at Small and at Medium across.</p>
          {STYLES.map((s) => (
            <div key={s.value} className="bdg-style">
              <h4>{s.label}</h4>
              <VariantTable variant={s.value} />
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which style, colour and size to pick, and what to use instead.">
        <dl className="bdg-pick">
          {STYLES.map((s) => (
            <div key={s.value}>
              <dt>{s.label}<span className="bdg-figma-name">Figma: Style</span></dt>
              <dd>{s.note}</dd>
            </div>
          ))}
          <div>
            <dt>Colour<span className="bdg-figma-name">Figma: Color</span></dt>
            <dd>
              Each colour is one of AlignUI’s state colours: Gray faded, Blue information, Orange warning, Red error, Green success, Yellow away, Purple feature, Sky verified, Pink highlighted, Teal stable. Pick by meaning, and keep a status in the same colour on every screen.
            </dd>
          </div>
          <div>
            <dt>Small and Medium<span className="bdg-figma-name">Figma: Size</span></dt>
            <dd>Small (16), its text in capitals, or Medium (20), its text as typed. Keep one size in a row.</dd>
          </div>
          <div>
            <dt>Number<span className="bdg-figma-name">Figma: Number</span></dt>
            <dd>A count, like unread messages or results.</dd>
          </div>
          <div>
            <dt>Disabled<span className="bdg-figma-name">Figma: Disabled</span></dt>
            <dd>Only for a badge on something disabled, like a switch that can’t be used. It doesn’t disable anything itself.</dd>
          </div>
        </dl>
        <UsageLists
          use={['A status beside a name, like New, Beta or Paid.', 'A count beside a filter, a tab or a menu item.', 'Marking one option among several, like Recommended on a plan.']}
          avoid={['An action: a badge can’t be pressed, so use a Button or a Link Button.', 'A filter someone set and can remove: use a Tag.', 'A long message: use Hint Text, or an alert when it matters.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="bdg-row bdg-beside">Two-factor sign-in{' '}<BadgeDraft variant="lighter" color="blue">New</BadgeDraft></span>, text: 'Put it right after what it describes, so it reads as part of it.' },
            { tone: 'dont', specimen: <span className="bdg-row"><BadgeDraft variant="lighter" color="blue">New</BadgeDraft><BadgeDraft color="red">Beta</BadgeDraft><BadgeDraft variant="stroke" color="green">Paid</BadgeDraft></span>, text: 'Stack several badges on one thing. Pick the one that matters most.' },
            { tone: 'do', specimen: <span className="bdg-row bdg-beside">Inbox{' '}<BadgeDraft number color="red">12</BadgeDraft></span>, text: 'Use Number for a count, so the circle stays small.' },
            { tone: 'dont', specimen: <span className="bdg-row"><BadgeDraft size="medium" variant="lighter">Waiting for the other team to reply</BadgeDraft></span>, text: 'Write a sentence in a badge. It stays on one line and pushes out of its row.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="bdg-notes">
          <li>A badge is text: a screen reader reads it with what it sits on, in reading order. So write it as a word that makes sense there, like “Weekly digest, New”.</li>
          <li>Small shows its text in capitals, but it is read as typed: write “New”, not “NEW”, or some screen readers spell it out.</li>
          <li>Leave a space between the words and the badge, as in <code>Weekly digest &lt;Badge&gt;New&lt;/Badge&gt;</code>, so they are read as two words, not “digestNew”.</li>
          <li>Its dot and icon are hidden from screen readers, so the text must say what they show.</li>
          <li>A badge takes no focus and answers no keys: Tab goes past it.</li>
          <li>Disabled is only a look. Disable the control it sits on, and it will be read as disabled.</li>
          <li>A Number badge says only the number. Put what it counts beside it, like “Inbox 12”, so “12” isn’t heard alone.</li>
        </ul>
        <div className="dp-example" id="in-a-label">
          <h3>In a control’s label</h3>
          <p>This switch’s label holds a Badge. A screen reader says “Weekly digest New, switch, off”, and UI SDK’s agent bridge lists the switch with the label “Weekly digest New”.</p>
          <div className="dp-stage" data-size="small">
            <InLabelSample />
          </div>
        </div>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the text against its fill, or against the page for Stroke (1.4.3; 11 and 12 px are never large). A disabled badge is exempt, and the dot and icon sit beside text that says the same. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Badge" probes={<div className="dp-stage">{PROBES}</div>} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="bdg-built">
          <p>
            UI SDK has no Badge, so it is <b>built from UI SDK core</b>. It is shown only: it takes no focus, keys or presses, so it needs none of core’s behaviours, and it is a plain <code>&lt;span&gt;</code> with its text inside.
          </p>
          <ul>
            <li><b>Read with what it sits on.</b> Its text is ordinary text, so a screen reader and a label read it in place, with no role of its own.</li>
            <li><b>Readable by agents through what holds it.</b> UI SDK’s agent bridge lists the parts people use, not text that is only shown. Inside a control’s label, the badge’s text is part of that control’s name, as in <a href={hrefFor('badge', 'in-a-label')} onClick={onLinkClick}>In a control’s label</a>.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the four styles, ten colours, two sizes, the dot, the icons and the number, from the AlignUI tokens and the Figma file, and the few things listed under <a href={hrefFor('badge', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Badge does that the AlignUI Figma file doesn't draw, what each looks like here, and how to see it.">
        <ul className="bdg-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="bdg-row"><BadgeDraft disabled color="blue">Badge</BadgeDraft><BadgeDraft disabled color="red" variant="lighter">Badge</BadgeDraft></span>
            </div>
            <div>
              <h3>Disabled in every colour</h3>
              <p>Figma draws Disabled on Gray only, and it looks the same in all four styles. Here a disabled badge of any colour takes that same look, so a badge never shows its colour on something that can’t be used.</p>
              <p className="bdg-added-how">Pick a colour and turn on Disabled in the <a href={hrefFor('badge', 'playground')} onClick={onLinkClick}>Playground</a>.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="bdg-row"><BadgeDraft number color="red">12</BadgeDraft><BadgeDraft number color="red">128</BadgeDraft></span>
            </div>
            <div>
              <h3>Numbers wider than one digit</h3>
              <p>Figma draws Number with one digit, a circle. Here the circle is its smallest size: two digits or more widen it into a pill, keeping its 2 px padding, so a count never spills out.</p>
              <p className="bdg-added-how">Type 12 or 128 as the Number in the <a href={hrefFor('badge', 'playground')} onClick={onLinkClick}>Playground</a>.</p>
            </div>
          </li>
          <li className="bdg-added-text">
            <div>
              <h3>Right-to-left</h3>
              <p>Figma draws left to right. Here the icon’s side is the start or the end of the text, so in a right-to-left language Left Icon’s icon sits on the right, before the text as it reads.</p>
              <p className="bdg-added-how">To see it, set <code>dir="rtl"</code> on the page in the browser’s developer tools.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Badge props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The text, or the number with number. Figma: Edit Text, Edit Number. Small shows it in capitals; it is read as typed.'],
            [<code>variant</code>, <code>"filled" | "light" | "lighter" | "stroke"</code>, 'The style. Figma: Style. Default "filled".'],
            [<code>color</code>, <code>"gray" | "blue" | "orange" | "red" | "green" | "yellow" | "purple" | "sky" | "pink" | "teal"</code>, 'The colour. Figma: Color. Default "gray".'],
            [<code>size</code>, <code>"small" | "medium"</code>, 'Small (16) or Medium (20). Figma: Size. Default "small".'],
            [<code>dot</code>, <code>boolean</code>, 'A dot before the text, in its colour. Figma: Type With Dot.'],
            [<code>icon</code>, <code>ReactNode</code>, 'A 12 px (Small) or 16 px (Medium) icon, in the text’s colour: draw it in currentColor. Figma: Type Left Icon or Right Icon, Pick Icon.'],
            [<code>iconSide</code>, <code>"start" | "end"</code>, 'Where the icon sits: "start" is Left Icon, "end" is Right Icon. Default "start".'],
            [<code>number</code>, <code>boolean</code>, 'A circle for a short count, widening for more digits. Figma: Number On.'],
            [<code>disabled</code>, <code>boolean</code>, 'The disabled look: an outline and greyed text, in any style or colour. Only a look. Figma: Disabled.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
