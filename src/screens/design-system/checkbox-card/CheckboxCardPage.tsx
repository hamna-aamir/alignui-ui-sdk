import { CheckboxGroup, type CheckedState } from '@ui-sdk/react/checkbox'
import { useId, useState, type ReactNode } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr, jsxText } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Badge } from '../../../components/ui/Badge.tsx'
import type { CheckboxPictureState } from '../../../components/ui/Checkbox.tsx'
import { CheckboxCard, CheckboxCardPicture, type CheckboxCardType } from '../../../components/ui/CheckboxCard.tsx'
import { FIGMA, TYPES, typeOf, type SampleCard } from './samples.tsx'
import './checkbox-card-page.css'

const badgeOf = (disabled?: boolean) => <Badge variant="light" color="blue" size="small" disabled={disabled}>{FIGMA.badge}</Badge>
const mediaOf = (card: SampleCard) => ({ media: card.media, avatar: card.avatar })

/** What the Playground shows when it opens: Figma's defaults (Basic, unchecked, Sublabel and Badge on). */
const START = { type: 'basic' as CheckboxCardType, label: '', checked: false as CheckedState, sublabel: true, badge: true, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const card = typeOf(p.type).cards[0]
  const props = [
    p.type !== 'basic' && `type="${p.type}"`,
    card.mediaCode && `media={${card.mediaCode}}`,
    card.avatar && `avatar={{ name: '${card.avatar.name}', src: jamesPhoto }}`,
    p.checked && 'defaultChecked',
    p.sublabel && `sublabel=${jsxAttr(card.sublabel)}`,
    p.badge && `badge={<Badge variant="light" color="blue"${p.disabled ? ' disabled' : ''}>${FIGMA.badge}</Badge>}`,
    `description=${jsxAttr(card.description)}`,
    p.disabled && 'disabled',
    `name="${card.value}"`,
  ].filter(Boolean)
  const imports = [`import { CheckboxCard } from '@/components/ui/CheckboxCard'`, p.badge && `import { Badge } from '@/components/ui/Badge'`].filter(Boolean)
  const yours = {
    basic: '',
    'left-icon': 'your own icon, 20 px, painted in currentColor',
    avatar: 'the address of their photo; leave src out for their initials',
    provider: 'your own picture of the card, 32 × 24',
    brand: 'your own logo, 40 px',
    company: 'your own logo, 40 px',
  }[p.type]
  const name = card.mediaCode?.replace(/[</> ]/g, '') ?? 'jamesPhoto'
  return `${imports.join('\n')}\n\n${yours && `// ${name} is ${yours}.\n`}<CheckboxCard\n${props.map((x) => `  ${x}`).join('\n')}\n>\n  ${jsxText(p.label.trim() || card.label)}\n</CheckboxCard>`
}

function CardPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const card = typeOf(p.type).cards[0]
  return (
    <Playground
      label="Checkbox Card playground"
      live={
        <CheckboxCard
          className="cbc-sample"
          name="playground-card"
          type={p.type}
          {...mediaOf(card)}
          checked={p.checked}
          onCheckedChange={(next) => set('checked')(next)}
          sublabel={p.sublabel ? card.sublabel : undefined}
          badge={p.badge ? badgeOf(p.disabled) : undefined}
          description={card.description}
          disabled={p.disabled}
        >
          {p.label.trim() || card.label}
        </CheckboxCard>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={TYPES} onChange={set('type')} />
          <PlaygroundText label="Label" value={p.label} placeholder={card.label} onChange={set('label')} />
          <PlaygroundSwitch label="Checked" checked={p.checked === true} onChange={set('checked')} />
          <PlaygroundSwitch label="Sublabel" checked={p.sublabel} onChange={set('sublabel')} />
          <PlaygroundSwitch label="Badge" checked={p.badge} onChange={set('badge')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** A list of one type's cards in UI SDK's CheckboxGroup, named by its heading. */
function CardList({ type, picked, count }: { type: CheckboxCardType; picked: string[]; count?: number }) {
  const id = useId()
  const t = typeOf(type)
  return (
    <div className="cbc-list">
      <b id={id}>{t.list}</b>
      <CheckboxGroup className="cbc-group" aria-labelledby={id} defaultValue={picked}>
        {t.cards.slice(0, count).map((c) => (
          <CheckboxCard key={c.value} type={type} value={c.value} {...mediaOf(c)} sublabel={c.sublabel} description={c.description}>{c.label}</CheckboxCard>
        ))}
      </CheckboxGroup>
    </div>
  )
}

const DRAWN: { name: string; state: CheckboxPictureState; checked: boolean }[] = [
  { name: 'Default', state: 'default', checked: false },
  { name: 'Hover', state: 'hover', checked: false },
  { name: 'Active', state: 'default', checked: true },
  { name: 'Disabled', state: 'disabled', checked: true },
]

/** Figma's 24 variants: six types, four states each, with Figma's own text and pictures. */
function VariantTable() {
  return (
    <div className="cbc-types">
      {TYPES.map((t) => (
        <section key={t.value} aria-label={`${t.label}, every state`}>
          <h4>{t.label}</h4>
          <ul>
            {DRAWN.map((s) => (
              <li key={s.name}>
                <span className="cbc-picture" role="img" aria-label={`Checkbox Card, ${t.label}, ${s.name.toLowerCase()}`}>
                  <CheckboxCardPicture type={t.value} {...mediaOf(t.cards[0])} state={s.state} checked={s.checked} sublabel={FIGMA.sublabel} badge={badgeOf(s.state === 'disabled')} description={FIGMA.description}>
                    {FIGMA.label}
                  </CheckboxCardPicture>
                </span>
                <span className="cbc-state-name">{s.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Probes() {
  const page = 'bg/white-0 (the page)'
  const text = (hover: boolean) => (
    <div>
      <span className="al-choice-card" data-preview={hover ? 'hover' : undefined}>
        <span className="al-choice-card-name" data-check="text" data-what={hover ? 'Label, hover' : 'Label'} data-token="text/strong-950" data-on={hover ? 'bg/weak-50' : 'bg/white-0'}>Label</span>
        <span className="al-choice-card-sublabel" data-check="text" data-what={hover ? 'Sublabel and description, hover' : 'Sublabel and description'} data-token="text/sub-600" data-on={hover ? 'bg/weak-50' : 'bg/white-0'}>(Sublabel)</span>
      </span>
    </div>
  )
  const part = (className: string, check: string, what: string, token: string): ReactNode => (
    <div>
      <span className={className} data-check={check} data-what={what} data-token={token} data-on={page} />
    </div>
  )
  return (
    <>
      {text(false)}
      {text(true)}
      {part('cbc-probe-edge', 'edge', 'Card edge', 'stroke/soft-200')}
      {part('cbc-probe-edge cbc-probe-active', 'edge', 'Card edge, active', 'primary-base')}
      {part('cbc-probe-ring', 'ring', 'Focus ring', 'alpha/primary-alpha-10')}
    </>
  )
}

const james = typeOf('avatar').cards[0]
const team = typeOf('left-icon').cards[0]
const summary = typeOf('basic').cards[0]
const synergy = typeOf('company').cards[0]
const LONG = 'Send me a summary of everything my team finished, reviewed and shipped last week'

export function CheckboxCardPage() {
  return (
    <article className="dp-page cbc-page">
      <DocsPageHeader title="Checkbox Card" lede="A card people check, pressable all over, for options worth a line of explanation or a picture: a person, a payment card, an app or a company. People can check as many cards as they like. It looks like AlignUI and behaves like UI SDK's Checkbox in a Field.">
        <CodeBlock code="import { CheckboxCard } from '@/components/ui/CheckboxCard'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type, change the label, check the card, turn the sublabel and badge on or off, and disable it. The code under it follows what you pick. Press anywhere on the card, or Tab to it and press Space, to try it.">
        <CardPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then Figma's six types in its four states with its own text.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders: a grey edge and a faint shadow.', specimen: <CheckboxCard className="cbc-sample" name="state-default" type="left-icon" {...mediaOf(team)} sublabel={team.sublabel} description={team.description}>{team.label}</CheckboxCard> },
            { name: 'Hover', how: 'Point at the card with a mouse: a grey fill with no edge, and the box takes its own Hover.', specimen: <CheckboxCard className="cbc-sample" name="state-hover" badge={badgeOf()} description={summary.description}>{summary.label}</CheckboxCard> },
            { name: 'Active', how: 'Press the card, or Tab to it and press Space: an edge in the theme colour and a checked box.', specimen: <CheckboxCard className="cbc-sample" name="state-active" defaultChecked type="company" {...mediaOf(synergy)} sublabel={synergy.sublabel} description={synergy.description}>{synergy.label}</CheckboxCard> },
            { name: 'Focused', how: 'Tab to the card: a ring in the theme colour around it. Figma draws no focus; see Added beyond Figma.', specimen: <CheckboxCard className="cbc-sample" name="state-focus" type="avatar" {...mediaOf(james)} sublabel={james.sublabel} description={james.description}>{james.label}</CheckboxCard> },
            { name: 'Disabled, checked', how: 'Disable it: grey text, box and badge. The picture keeps its colours, as Figma draws it. Tab skips the card.', specimen: <CheckboxCard className="cbc-sample" name="state-disabled" disabled defaultChecked type="avatar" {...mediaOf(james)} badge={badgeOf(true)} description={james.description}>{james.label}</CheckboxCard> },
            { name: 'Disabled, unchecked', how: 'The same, with an empty box.', specimen: <CheckboxCard className="cbc-sample" name="state-disabled-off" disabled sublabel={summary.sublabel} description={summary.description}>{summary.label}</CheckboxCard> },
            { name: 'Long label', how: 'The label and description wrap; the box and the picture stay level with the first line.', specimen: <CheckboxCard className="cbc-sample" name="state-long" type="left-icon" {...mediaOf(team)} sublabel={summary.sublabel} description="It comes every Monday morning, in the language you use here, and you can stop it at any time from the email itself.">{LONG}</CheckboxCard> },
            { name: 'In a group', how: 'A list of cards in one CheckboxGroup: check any number of them.', specimen: <CardList type="provider" picked={['mastercard']} /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every type and state</h3>
          <p>Figma's 24 variants as pictures, with its own text, so hover shows without pointing. Focused isn't in the Figma file; it is under <a href={hrefFor('checkbox-card', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.</p>
          <VariantTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which type to pick, how to write it, and what to use instead.">
        <dl className="cbc-pick">
          <div>
            <dt>Basic</dt>
            <dd>Words are enough: an email to get, a feature to turn on with the form.</dd>
          </div>
          <div>
            <dt>Left Icon</dt>
            <dd>An icon helps tell the cards apart. It shows in a <a href={hrefFor('key-icon')} onClick={onLinkClick}>Key Icon</a>, Stroke, Gray, 40 px.</dd>
          </div>
          <div>
            <dt>Avatar</dt>
            <dd>The options are people: their photo, or their initials, in an <a href={hrefFor('avatar')} onClick={onLinkClick}>Avatar</a> at 40 px.</dd>
          </div>
          <div>
            <dt>Card Provider, Brand, Company</dt>
            <dd>The options are payment cards (a 32 × 24 picture), apps or companies (a 40 px logo), in their own colours.</dd>
          </div>
          <div>
            <dt>Label and sublabel</dt>
            <dd>Name the option in a few words; add a sublabel for a short aside, like “(Owner)”. Both name the box, with the badge's text.</dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>Every card has one: a line on what checking it means, or what tells this option from the next. It is read after the name.</dd>
          </div>
          <div>
            <dt>Badge</dt>
            <dd>One word, like New, in a <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a>, Light, Blue, Small.</dd>
          </div>
          <div>
            <dt>Groups</dt>
            <dd>Put related cards in UI SDK's <code>CheckboxGroup</code> with a name, so the form gets one list of checked values. Keep one type across a group.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Let people pick any number of a few options that each need a line of explanation.', 'Show options people know by a face or a logo: people, payment cards, apps, companies.', 'Give an option a large area to press, as on a phone.']}
          avoid={['Pick exactly one option: use a Radio.', <>Show a long list, or options that need no description: use the <a href={hrefFor('checkbox-label')} onClick={onLinkClick}>Checkbox Label</a>.</>, <>Turn a setting on or off at once, with no form to send: use a <a href={hrefFor('switch')} onClick={onLinkClick}>Switch</a>.</>]}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <CardList type="avatar" picked={['james']} />, text: 'Name the group, and say in each description what tells the cards apart.' },
            {
              tone: 'dont',
              specimen: (
                <div className="cbc-list">
                  <b>Plan</b>
                  <div className="cbc-group">
                    <CheckboxCard name="dont-monthly" defaultChecked description="9 a month, stop anytime.">Monthly</CheckboxCard>
                    <CheckboxCard name="dont-yearly" defaultChecked description="90 a year, two months free.">Yearly</CheckboxCard>
                  </div>
                </div>
              ),
              text: 'Use it for a choice of one, like a plan: people can check both. Use a Radio.',
            },
            { tone: 'do', specimen: <CheckboxCard className="cbc-sample" name="do-team" type="left-icon" {...mediaOf(team)} description={team.description}>{team.label}</CheckboxCard>, text: 'Keep the card to words and one picture: the whole card is the checkbox.' },
            { tone: 'dont', specimen: <span className="cbc-picture" role="img" aria-label="Checkbox Card with a link inside its description"><CheckboxCardPicture type="left-icon" {...mediaOf(team)} description={<>{team.description} <u>Manage the team</u></>}>{team.label}</CheckboxCardPicture></span>, text: 'Put a link or a button inside it. A press there checks the card instead. Put the link under the card.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Checkbox Card keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves to the card, then to the next one: each card in a group is its own stop. A disabled card is skipped.'],
            [<kbd>Space</kbd>, 'Checks or unchecks the card.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the card.'],
          ]}
        />
        <ul className="cbc-notes">
          <li>The card is one checkbox. Its label, sublabel and badge are its name, through UI SDK's Field: “Your team (12 people), checkbox, not checked”. The description is its description, read after it.</li>
          <li>The picture is hidden from screen readers: the label beside it already says who or what it shows. Say it in the label, never in the picture alone.</li>
          <li>A press anywhere on the card toggles it once, so the target is the whole card, well over WCAG 2.2's 24 px (2.5.8). Nothing inside it can be pressed on its own.</li>
          <li>Active is never colour alone: the box shows its check as well as the edge changing colour (1.4.1).</li>
          <li>The box's, the Badge's, the Key Icon's and the Avatar's own colour pairs are on their pages.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04). This reads the text, which needs 4.5:1 (1.4.3), and the card's edges and focus ring, which need 3:1 (1.4.11). A pale card edge takes nothing away: the box and the text say what the card is. Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Checkbox Card" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cbc-built">
          <p>
            <b>UI SDK's Checkbox in a Field</b> (<code>@ui-sdk/react/checkbox</code>, <code>@ui-sdk/react/field</code>): the AlignUI <a href={hrefFor('checkbox')} onClick={onLinkClick}>Checkbox</a>, Medium, with the field's label and description. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Named by its label.</b> FieldLabel names the box and a press on it toggles the box; FieldDescription describes it. AlignUI stretches the label's press area over the card.</li>
            <li><b>Everything the Checkbox does.</b> Space and presses, forms (<code>name</code>, <code>value</code>, <code>required</code>, reset), read-only, and a place in a <code>CheckboxGroup</code> with <code>value</code>.</li>
            <li><b>Disabled reaches every part.</b> Disabling the card, its group or its field set disables the box and greys the card.</li>
            <li><b>Readable by agents.</b> In development the box joins UI SDK's agent bridge by its label, so an agent can find it by what it says, read it and check it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the card, its four states and the fades between them, and the <a href={hrefFor('key-icon')} onClick={onLinkClick}>Key Icon</a>, <a href={hrefFor('avatar')} onClick={onLinkClick}>Avatar</a> and <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a> in their places. Things the Figma file doesn't draw are listed under <a href={hrefFor('checkbox-card', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Checkbox Card does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="cbc-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbc-picture cbc-pair" role="img" aria-label="Checkbox Card, focused, unchecked and checked">
                <CheckboxCardPicture state="focus" type="left-icon" {...mediaOf(team)} description={team.description}>{team.label}</CheckboxCardPicture>
                <CheckboxCardPicture state="focus" checked type="left-icon" {...mediaOf(team)} description={team.description}>{team.label}</CheckboxCardPicture>
              </span>
            </div>
            <div>
              <h3>Focused</h3>
              <p>Figma draws no focus for the card. On keyboard focus the card takes the Primary Button's focus ring: a 2 px gap in the page colour, then a 2 px ring in the theme colour, light. The box inside takes the Checkbox's own Focused look. It shows at once, with no fade.</p>
              <p className="cbc-added-how">Tab to a card under States.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbc-picture" role="img" aria-label="Checkbox Card, checked, under the pointer">
                <CheckboxCardPicture state="hover" checked description={summary.description}>{summary.label}</CheckboxCardPicture>
              </span>
            </div>
            <div>
              <h3>Hover on a checked card</h3>
              <p>Figma's Active card doesn't change under the pointer, and neither does this one. Only its box does: it takes the Checkbox's own Hover, a shade apart.</p>
              <p className="cbc-added-how">Point at a checked card.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbc-picture" role="img" aria-label="Checkbox Card, disabled and unchecked">
                <CheckboxCardPicture state="disabled" sublabel={summary.sublabel} description={summary.description}>{summary.label}</CheckboxCardPicture>
              </span>
            </div>
            <div>
              <h3>Disabled and unchecked</h3>
              <p>Figma draws a disabled card checked. Unchecked, it is the same card with the Checkbox's own disabled, empty box. Give the Badge <code>disabled</code> too: it is yours to pass in.</p>
              <p className="cbc-added-how">Turn on Disabled in the Playground with Checked off.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbc-picture cbc-picture-narrow" role="img" aria-label="Checkbox Card in a narrow space: the text and the box sit under the picture, and the label wraps">
                <CheckboxCardPicture type="company" {...mediaOf(synergy)} sublabel={synergy.sublabel} description={synergy.description}>{synergy.label}</CheckboxCardPicture>
              </span>
            </div>
            <div>
              <h3>Long labels and narrow cards</h3>
              <p>Figma's card is 360 px wide with one line each. This one fills the space it is given. A longer label or description wraps under itself. When the text would get less than about ten characters of room, as on a small phone with enlarged text, the text and the box move under the picture, and if that isn't enough, the box moves under the text. A name is never broken into a few letters a line.</p>
              <p className="cbc-added-how">See Long label under States, or make the window narrow.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbc-picture" role="img" aria-label="Checkbox Card, indeterminate">
                <CheckboxCardPicture checked="indeterminate" description="Two of the three teams are included.">All teams</CheckboxCardPicture>
              </span>
            </div>
            <div>
              <h3>Indeterminate</h3>
              <p>Figma's card is checked or not. The Checkbox inside it can be mixed, so a card can be its group's Select all, with <code>parent</code>. Mixed, it has the Active edge.</p>
              <p className="cbc-added-how">Pass <code>defaultChecked="indeterminate"</code>.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Unchecking fades in 200 ms</h3>
              <p>Figma's prototype fades into Active and out of it in 250 ms. Here checking takes 250 ms, and unchecking takes 200 ms, the same as leaving Hover. A fade in CSS takes its length from the state it ends in, so a 250 ms way out of Active would slow every way back to Default, leaving Hover too.</p>
              <p className="cbc-added-how">Press a card with a mouse, then press it again.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Touch and forced colours</h3>
              <p>Hover shows only where there is a mouse, so a tapped card never stays looking hovered. Forced colours (Windows contrast themes) remove fills and shadows, so there the card gets an outline in the system's text colour, in its highlight colour when checked, and a thicker one on focus.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first seven are AlignUI's; the rest are UI SDK's Checkbox's own, passed to the box.">
        <SpecTable
          caption="Checkbox Card props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label, and the box’s name. Figma: Edit Label.'],
            [<code>description</code>, <code>ReactNode</code>, 'The line under the label, read as its description. Every card has one. Figma: Edit Description.'],
            [<code>type</code>, <code>"basic" | "left-icon" | "avatar" | "provider" | "brand" | "company"</code>, 'What sits at the start. Default "basic", nothing. Figma: Type.'],
            [<code>media</code>, <code>ReactNode</code>, 'The picture: a 20 px icon in currentColor for "left-icon", a 32 × 24 card for "provider", a 40 px logo for "brand" and "company". Figma: Pick Provider, Pick Brand, Pick Company.'],
            [<code>avatar</code>, <code>{'{ name: string; src?: string }'}</code>, 'The person, for "avatar": their photo, or their initials without src.'],
            [<code>sublabel</code>, <code>ReactNode</code>, 'A short aside after the label, like “(Optional)”. Part of the name. Figma: Sublabel.'],
            [<code>badge</code>, <code>ReactNode</code>, 'A Badge after the label (Light, Blue, Small in Figma). Part of the name. Figma: Badge.'],
            [<code>checked</code>, <code>boolean | "indeterminate"</code>, 'Whether it is checked, for a controlled card. Figma: State Active.'],
            [<code>defaultChecked</code>, <code>boolean | "indeterminate"</code>, 'Whether it starts checked. A form reset returns to it.'],
            [<code>onCheckedChange</code>, <code>(checked, details) =&gt; void</code>, 'Runs when a press, Space, a reset or a controller changes it, with why.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the card. Figma: State Disabled.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Focusable and submitted, but presses don’t change it.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until it is checked.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under.'],
            [<code>value</code>, <code>string</code>, 'What it submits while checked, and its value in a CheckboxGroup. Default "on".'],
            [<code>form</code>, <code>string</code>, 'The id of a form to join, when it isn’t inside it.'],
            [<code>parent</code>, <code>boolean</code>, 'Makes it its CheckboxGroup’s Select all.'],
            [<code>controller</code>, <code>CheckboxController</code>, <>Toggles, reads or sets it from elsewhere. Create one with <code>createCheckboxController()</code>.</>],
            [<code>ref</code>, <code>Ref&lt;HTMLButtonElement&gt;</code>, 'The checkbox itself, for focusing it.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
