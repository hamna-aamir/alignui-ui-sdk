import { useState, type ReactNode } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { ContrastFlags } from '../../../design-system/field-docs/ContrastFlags.tsx'
import { jsxAttr } from '../../../design-system/playground-code.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { KeyIconDraft, UserLineIcon, type KeyIconColor, type KeyIconSize, type KeyIconVariant } from '../components/KeyIconDraft.tsx'
import { PAYMENT_ICONS } from '../components/payment-icons.ts'
import './key-icon-page.css'

/* Sample content, in one place. Figma: "Key Icons [1.1]" (263:1850). */

/** A sample icon from the Payment Icons' Remix set, in currentColor. */
function Glyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d={path} fill="currentColor" />
    </svg>
  )
}

/** The Playground's icons: Figma's default (user-6-line) and three from the same Remix set. */
type IconKey = 'user' | 'lightbulb' | 'wifi' | 'home'
const ICONS: { value: IconKey; label: string; code: string; icon: ReactNode }[] = [
  { value: 'user', label: 'User (Figma’s default)', code: 'UserLineIcon', icon: <UserLineIcon /> },
  { value: 'lightbulb', label: 'Lightbulb', code: 'LightbulbFlashIcon', icon: <Glyph path={PAYMENT_ICONS.electricity.path} /> },
  { value: 'wifi', label: 'Wi-Fi', code: 'WifiIcon', icon: <Glyph path={PAYMENT_ICONS.internet.path} /> },
  { value: 'home', label: 'Home', code: 'HomeSmileIcon', icon: <Glyph path={PAYMENT_ICONS.rent.path} /> },
]
const iconOf = (v: IconKey) => ICONS.find((i) => i.value === v)!

const STYLES: { value: KeyIconVariant; label: string; note: string }[] = [
  { value: 'stroke', label: 'Stroke', note: 'White with a grey edge and a faint shadow, the icon in the colour. Stands out on a grey surface or in a row of cards.' },
  { value: 'lighter', label: 'Lighter', note: 'A pale circle in the colour. Quieter, and the colour carries more of the meaning.' },
]

/** Figma's nine colours, each the state family Figma paints it with. Teal is state/verified, as Figma has it. */
const COLOURS: { value: KeyIconColor; label: string; state: string }[] = [
  { value: 'gray', label: 'Gray', state: 'faded' },
  { value: 'blue', label: 'Blue', state: 'information' },
  { value: 'orange', label: 'Orange', state: 'warning' },
  { value: 'red', label: 'Red', state: 'error' },
  { value: 'green', label: 'Green', state: 'success' },
  { value: 'yellow', label: 'Yellow', state: 'away' },
  { value: 'purple', label: 'Purple', state: 'feature' },
  { value: 'pink', label: 'Pink', state: 'highlighted' },
  { value: 'teal', label: 'Teal', state: 'verified' },
]
const iconToken = (c: (typeof COLOURS)[number]) => (c.value === 'gray' ? 'icon/sub-600' : `state/${c.state}/base`)

const SIZES: { value: `${KeyIconSize}`; label: string }[] = [
  { value: '64', label: '2X-Large (64)' },
  { value: '56', label: 'X-Large (56)' },
  { value: '48', label: 'Large (48)' },
  { value: '40', label: 'Medium (40)' },
  { value: '32', label: 'Small (32)' },
]

/** What the Playground shows when it opens: Figma's defaults (Stroke, Gray, 2X-Large, user-6-line), hidden from screen readers. */
const START = { icon: 'user' as IconKey, variant: 'stroke' as KeyIconVariant, color: 'gray' as KeyIconColor, size: '64' as `${KeyIconSize}`, named: false, label: 'Account' }
type Props = typeof START

function codeOf(p: Props) {
  const props = [
    p.variant !== 'stroke' && `variant="${p.variant}"`,
    p.color !== 'gray' && `color="${p.color}"`,
    p.size !== '64' && `size={${p.size}}`,
    p.named && `label=${jsxAttr(p.label)}`,
  ].filter(Boolean)
  return `import { KeyIcon } from '@/components/ui/KeyIcon'\n\n<KeyIcon${props.length ? ` ${props.join(' ')}` : ''}>\n  <${iconOf(p.icon).code} />\n</KeyIcon>`
}

function KeyIconPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const label = p.label.trim() || 'Account'
  return (
    <Playground
      label="Key Icon playground"
      live={
        <KeyIconDraft variant={p.variant} color={p.color} size={Number(p.size) as KeyIconSize} label={p.named ? label : undefined}>
          {iconOf(p.icon).icon}
        </KeyIconDraft>
      }
      code={codeOf({ ...p, label })}
      controls={
        <>
          <PlaygroundSelect label="Icon" value={p.icon} options={ICONS} onChange={set('icon')} />
          <PlaygroundSelect label="Style" value={p.variant} options={STYLES} onChange={set('variant')} />
          <PlaygroundSelect label="Colour" value={p.color} options={COLOURS} onChange={set('color')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES} onChange={set('size')} />
          <PlaygroundSwitch label="Name it" checked={p.named} onChange={set('named')} />
          {p.named && <PlaygroundText label="Name" value={p.label} placeholder="Account" onChange={set('label')} />}
        </>
      }
    />
  )
}

/** All 90 Figma variants: for each style, the nine colours down and the five sizes across. */
function VariantTable({ variant }: { variant: KeyIconVariant }) {
  const style = STYLES.find((s) => s.value === variant)!
  return (
    <div className="kic-matrix">
      <table className="kic-table">
        <caption className="ds-visually-hidden">Key Icons, {style.label} style, every colour and size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s.value} scope="col">{s.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {COLOURS.map((c) => (
            <tr key={c.value}>
              <th scope="row">{c.label}</th>
              {SIZES.map((s) => (
                <td key={s.value} data-label={s.label}>
                  <KeyIconDraft variant={variant} color={c.value} size={Number(s.value) as KeyIconSize}>
                    <UserLineIcon />
                  </KeyIconDraft>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Each style and colour's icon against its circle: the pairs the reader checks (3:1, WCAG 1.4.11, for a named Key Icon). */
const PROBES = STYLES.flatMap((s) =>
  COLOURS.map((c) => (
    <KeyIconDraft
      key={`${s.value}-${c.value}`}
      variant={s.value}
      color={c.value}
      size={40}
      data-check="icon"
      data-what={`${s.label}, ${c.label}: icon`}
      data-token={iconToken(c)}
      data-on={s.value === 'stroke' ? 'bg/white-0' : c.value === 'gray' ? 'state/faded/lighter' : `state/${c.state}/lighter`}
    >
      <UserLineIcon />
    </KeyIconDraft>
  )),
)

/** A settings row: the Key Icon beside the words that name it, so it is hidden from screen readers. */
function Row({ color, icon, title, note }: { color: KeyIconColor; icon: ReactNode; title: string; note: string }) {
  return (
    <span className="kic-card">
      <KeyIconDraft variant="lighter" color={color} size={40}>{icon}</KeyIconDraft>
      <span className="kic-card-text">
        <b>{title}</b>
        <span>{note}</span>
      </span>
    </span>
  )
}

export function KeyIconPage() {
  return (
    <article className="dp-page kic-page">
      <DocsPageHeader title="Key Icon" lede="An icon in a coloured circle, to mark what a card, a row or an option is about. Two styles, nine colours and five sizes. It is only shown; beside text that names the thing it is hidden from screen readers, and on its own it is one image with a name.">
        <CodeBlock code="import { KeyIcon } from '@/components/ui/KeyIcon'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick an icon, a style, a colour and a size, and name it when no text beside it says what it is. The code under it follows what you pick.">
        <KeyIconPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="A Key Icon is shown, never pressed, so it has no hover, focus or pressed look. These are its looks, live, then all 90 Figma variants, one table per style.">
        <StateGrid
          states={[
            { name: 'Stroke', how: 'White, a grey edge and a faint shadow.', specimen: <KeyIconDraft size={48} color="blue"><UserLineIcon /></KeyIconDraft> },
            { name: 'Lighter', how: 'A pale circle in the colour.', specimen: <KeyIconDraft size={48} variant="lighter" color="green"><UserLineIcon /></KeyIconDraft> },
            { name: 'Beside its name', how: 'Hidden from screen readers: the word beside it says what it is.', specimen: <span className="kic-row kic-beside"><KeyIconDraft size={32} variant="lighter" color="red"><Glyph path={PAYMENT_ICONS.gas.path} /></KeyIconDraft><b>Gas</b></span> },
            { name: 'On its own', how: 'One image, named: a screen reader says “Electricity, image”.', specimen: <KeyIconDraft size={48} variant="lighter" color="yellow" label="Electricity"><Glyph path={PAYMENT_ICONS.electricity.path} /></KeyIconDraft> },
          ]}
        />
        <div className="dp-example" id="sizes">
          <h3>Sizes</h3>
          <p>2X-Large (64), X-Large (56), Large (48), Medium (40) and Small (32). The icon is half the circle, except at Small, where it stays 20.</p>
          <div className="dp-stage">
            <span className="kic-row kic-sizes">
              {SIZES.map((s) => <KeyIconDraft key={s.value} size={Number(s.value) as KeyIconSize} variant="lighter" color="purple"><UserLineIcon /></KeyIconDraft>)}
            </span>
          </div>
        </div>
        <div className="kic-callout" id="teal">
          <p>
            <b>Teal is sky blue.</b> Figma paints the Key Icon’s Teal with <code>state/verified</code>, the colour the Badge calls Sky, not <code>state/stable</code>, the Badge’s Teal. It is kept exactly as Figma has it, so a Teal Key Icon and a Teal Badge differ:
          </p>
          <span className="kic-row" aria-hidden="true">
            <KeyIconDraft size={40} variant="lighter" color="teal"><UserLineIcon /></KeyIconDraft>
          </span>
        </div>
        <div className="dp-example" id="variant-table">
          <h3>Every style, colour and size</h3>
          <p>All 90 Figma variants: for each style, the nine colours down and the five sizes across, with Figma’s default icon.</p>
          {STYLES.map((s) => (
            <div key={s.value} className="kic-style">
              <h4>{s.label}</h4>
              <VariantTable variant={s.value} />
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which style, colour and size to pick, when to name it, and what to use instead.">
        <dl className="kic-pick">
          {STYLES.map((s) => (
            <div key={s.value}>
              <dt>{s.label}<span className="kic-figma-name">Figma: Style</span></dt>
              <dd>{s.note}</dd>
            </div>
          ))}
          <div>
            <dt>Colour<span className="kic-figma-name">Figma: Color</span></dt>
            <dd>Each colour is one of AlignUI’s state colours. Give each kind of thing one colour and keep it on every screen, like yellow for electricity.</dd>
          </div>
          <div>
            <dt>Size<span className="kic-figma-name">Figma: Size</span></dt>
            <dd>Five sizes, from 2X-Large (64) down to Small (32). Keep one size in a list, so the icons line up.</dd>
          </div>
          <div>
            <dt>Name<span className="kic-figma-name">Not in Figma</span></dt>
            <dd>Leave it out when text beside it names the thing, as in a card or a row. Give one when it stands alone, so a screen reader can say what it shows.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Marking what a card, a row or an option is about, like a bill, a feature or a setting.', 'The top of a dialog or an empty page, to show at a glance what it is about.', 'A list where each kind of item keeps its own icon and colour.']}
          avoid={['A person: use an Avatar.', 'An action: a Key Icon can’t be pressed, so use a Button or a Compact Button.', 'A kind of bill: use the Payment Icon, which has Figma’s eight already.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <Row color="blue" icon={<Glyph path={PAYMENT_ICONS.internet.path} />} title="Internet" note="Fibre, 500 Mb/s" />, text: 'Put it beside the words that name it, at the start of the row.' },
            { tone: 'dont', specimen: <span className="kic-row"><KeyIconDraft size={40} variant="lighter" color="blue"><Glyph path={PAYMENT_ICONS.internet.path} /></KeyIconDraft><KeyIconDraft size={40} variant="lighter" color="red"><Glyph path={PAYMENT_ICONS.internet.path} /></KeyIconDraft></span>, text: 'Give the same kind of thing two colours. People read the colour as a difference.' },
            { tone: 'do', specimen: <span className="kic-row"><KeyIconDraft size={40}><UserLineIcon /></KeyIconDraft><KeyIconDraft size={40}><Glyph path={PAYMENT_ICONS.rent.path} /></KeyIconDraft></span>, text: 'Keep one style and one size in a list, so the icons line up.' },
            { tone: 'dont', specimen: <span className="kic-row"><KeyIconDraft size={56}><UserLineIcon /></KeyIconDraft><KeyIconDraft size={32} variant="lighter" color="pink"><Glyph path={PAYMENT_ICONS.rent.path} /></KeyIconDraft></span>, text: 'Mix sizes and styles side by side. The row looks uneven.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="kic-notes">
          <li>Beside text that names the thing, a Key Icon is hidden from screen readers (<code>aria-hidden</code>), so the name isn’t heard twice.</li>
          <li>On its own, give it a <code>label</code>: it is then one image with that name (<code>role="img"</code>), and the icon inside stays hidden. A screen reader says “Electricity, image”.</li>
          <li>It takes no focus and answers no keys: Tab goes past it.</li>
          <li>Its colour is never the only sign of what it is: the icon’s shape and the name say it too.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA. A named Key Icon is an image people need to make out, so its icon needs 3:1 against its circle (1.4.11). One hidden beside its name is exempt, as the text says the same. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Key Icon" probes={<div className="dp-stage">{PROBES}</div>} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="kic-built">
          <p>
            UI SDK has no Key Icon, so it is <b>built from UI SDK core</b>. It is shown only: it takes no focus, keys or presses, so it needs none of core’s behaviours. It is a <code>&lt;span&gt;</code> holding your icon.
          </p>
          <ul>
            <li><b>Hidden or named, never half.</b> Without a name it is hidden from screen readers; with one it is a single image with that name, so nobody hears an unnamed graphic.</li>
            <li><b>Not on the agent bridge.</b> UI SDK’s agent bridge lists the parts people use, not pictures that are only shown. An agent reads the text beside it, which names the same thing.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the two styles, nine colours and five sizes, from the AlignUI tokens and the Figma file, and the name, listed under <a href={hrefFor('key-icon', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Key Icon does that the AlignUI Figma file doesn't draw, what it looks like here, and how to see it.">
        <ul className="kic-added">
          <li>
            <div className="dp-stage" data-size="small">
              <KeyIconDraft size={48} variant="lighter" color="yellow" label="Electricity"><Glyph path={PAYMENT_ICONS.electricity.path} /></KeyIconDraft>
            </div>
            <div>
              <h3>A name, when it stands alone</h3>
              <p>Figma draws the icon only. Here a <code>label</code> makes it one image with that name, as the product’s component list asks; without one it is hidden. Nothing changes on screen.</p>
              <p className="kic-added-how">To hear it, turn on a screen reader and move to this one with its reading keys.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Key Icon props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The icon, drawn in currentColor so it takes the Key Icon’s colour. Its size is set for you. Figma: Pick Icon.'],
            [<code>variant</code>, <code>"stroke" | "lighter"</code>, 'The style. Figma: Style. Default "stroke".'],
            [<code>color</code>, <code>"gray" | "blue" | "orange" | "red" | "green" | "yellow" | "purple" | "pink" | "teal"</code>, 'The colour. Figma: Color. Teal is state/verified, as in Figma. Default "gray".'],
            [<code>size</code>, <code>64 | 56 | 48 | 40 | 32</code>, 'The circle in px. Figma: Size, 2X-Large (64) to Small (32). Default 64.'],
            [<code>label</code>, <code>string</code>, 'Its name, when no text beside it says what it is: it becomes one image with this name. Leave it out beside text that names the thing.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
