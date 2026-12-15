import { RadioGroup } from '@ui-sdk/react/radio'
import { useId, useState, type ReactNode } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr, jsxText } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Badge } from '../../../components/ui/Badge.tsx'
import type { RadioPictureState } from '../../../components/ui/Radio.tsx'
import { RadioCard, RadioCardPicture, type RadioCardProps, type RadioCardType } from '../../../components/ui/RadioCard.tsx'
import { FIGMA, TYPES, typeOf, type SampleCard } from './samples.tsx'
import './radio-card-page.css'

const badgeOf = (disabled?: boolean) => <Badge variant="light" color="blue" size="small" disabled={disabled}>{FIGMA.badge}</Badge>
const mediaOf = (card: SampleCard) => ({ media: card.media, avatar: card.avatar })

/** What the Playground shows when it opens: Figma's defaults (Basic, unchecked, Sublabel and Badge on). */
const START = { type: 'basic' as RadioCardType, label: '', checked: false, sublabel: true, badge: true, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const t = typeOf(p.type)
  const card = t.cards[0]
  const group = [`aria-label=${jsxAttr(t.list)}`, `name="${t.name}"`, p.checked && `defaultValue="${card.value}"`].filter(Boolean)
  const props = [
    `value="${card.value}"`,
    p.type !== 'basic' && `type="${p.type}"`,
    card.mediaCode && `media={${card.mediaCode}}`,
    card.avatar && `avatar={{ name: '${card.avatar.name}', src: jamesPhoto }}`,
    p.sublabel && `sublabel=${jsxAttr(card.sublabel)}`,
    p.badge && `badge={<Badge variant="light" color="blue"${p.disabled ? ' disabled' : ''}>${FIGMA.badge}</Badge>}`,
    `description=${jsxAttr(card.description)}`,
    p.disabled && 'disabled',
  ].filter(Boolean)
  const imports = [`import { RadioGroup } from '@ui-sdk/react/radio'`, `import { RadioCard } from '@/components/ui/RadioCard'`, p.badge && `import { Badge } from '@/components/ui/Badge'`].filter(Boolean)
  const yours = {
    basic: '',
    'left-icon': 'your own icon, 20 px, painted in currentColor',
    avatar: 'the address of their photo; leave src out for their initials',
    provider: 'your own picture of the card, 32 × 24',
    brand: 'your own logo, 40 px',
    company: 'your own logo, 40 px',
  }[p.type]
  const name = card.mediaCode?.replace(/[</> ]/g, '') ?? 'jamesPhoto'
  return `${imports.join('\n')}\n\n${yours && `// ${name} is ${yours}.\n`}<RadioGroup ${group.join(' ')}>\n  <RadioCard\n${props.map((x) => `    ${x}`).join('\n')}\n  >\n    ${jsxText(p.label.trim() || card.label)}\n  </RadioCard>\n</RadioGroup>`
}

function CardPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const t = typeOf(p.type)
  const card = t.cards[0]
  return (
    <Playground
      label="Radio Card playground"
      live={
        <RadioGroup className="rdc-sample" aria-label={t.list} name="playground-card" value={p.checked ? card.value : null} onValueChange={(next) => set('checked')(next === card.value)}>
          <RadioCard
            value={card.value}
            {...mediaOf(card)}
            type={p.type}
            sublabel={p.sublabel ? card.sublabel : undefined}
            badge={p.badge ? badgeOf(p.disabled) : undefined}
            description={card.description}
            disabled={p.disabled}
          >
            {p.label.trim() || card.label}
          </RadioCard>
        </RadioGroup>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={TYPES} onChange={set('type')} />
          <PlaygroundText label="Label" value={p.label} placeholder={card.label} onChange={set('label')} />
          <PlaygroundSwitch label="Checked" checked={p.checked} onChange={set('checked')} />
          <PlaygroundSwitch label="Sublabel" checked={p.sublabel} onChange={set('sublabel')} />
          <PlaygroundSwitch label="Badge" checked={p.badge} onChange={set('badge')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** One live card in its own group, named for its state, as a card always sits in a RadioGroup. */
function One({ name, checked, card, cardType, ...rest }: { name: string; checked?: boolean; card: SampleCard; cardType?: RadioCardType } & Partial<Omit<RadioCardProps, 'value' | 'type'>>) {
  return (
    <RadioGroup className="rdc-sample" aria-label={name} defaultValue={checked ? card.value : undefined}>
      <RadioCard value={card.value} {...mediaOf(card)} type={cardType} sublabel={card.sublabel} description={card.description} {...rest}>
        {rest.children ?? card.label}
      </RadioCard>
    </RadioGroup>
  )
}

/** A sample group named by the heading shown above it, so screen readers and the agent bridge use the words on screen. */
function Headed({ title, children }: { title: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div className="rdc-list">
      <b id={id}>{title}</b>
      {children(id)}
    </div>
  )
}

/** A list of one type's cards in UI SDK's RadioGroup, named by its heading. */
function CardList({ type, picked, count }: { type: RadioCardType; picked?: string; count?: number }) {
  const id = useId()
  const t = typeOf(type)
  return (
    <div className="rdc-list">
      <b id={id}>{t.list}</b>
      <RadioGroup className="rdc-group" aria-labelledby={id} defaultValue={picked}>
        {t.cards.slice(0, count).map((c) => (
          <RadioCard key={c.value} value={c.value} {...mediaOf(c)} type={type} sublabel={c.sublabel} description={c.description}>{c.label}</RadioCard>
        ))}
      </RadioGroup>
    </div>
  )
}

const DRAWN: { name: string; state: RadioPictureState; checked: boolean }[] = [
  { name: 'Default', state: 'default', checked: false },
  { name: 'Hover', state: 'hover', checked: false },
  { name: 'Active', state: 'default', checked: true },
  { name: 'Disabled', state: 'disabled', checked: true },
]

/**
 * Figma's 24 variants: six types, four states each, with Figma's own text and pictures. One is drawn differently and
 * flagged on the page (the team's rule for Figma slips, T-001): Company, Disabled (515:4551) holds an enabled, empty
 * radio in Figma, drawn here Disabled On like the other five.
 */
const DIFFERS = { type: 'company' as RadioCardType, state: 'Disabled' }

function VariantTable() {
  return (
    <div className="rdc-types">
      {TYPES.map((t) => (
        <section key={t.value} aria-label={`${t.label}, every state`}>
          <h4>{t.label}</h4>
          <ul>
            {DRAWN.map((s) => (
              <li key={s.name}>
                <span className="rdc-picture" role="img" aria-label={`Radio Card, ${t.label}, ${s.name.toLowerCase()}`}>
                  <RadioCardPicture {...mediaOf(t.cards[0])} type={t.value} state={s.state} checked={s.checked} sublabel={FIGMA.sublabel} badge={badgeOf(s.state === 'disabled')} description={FIGMA.description}>
                    {FIGMA.label}
                  </RadioCardPicture>
                </span>
                <span className="rdc-state-name">{t.value === DIFFERS.type && s.name === DIFFERS.state ? `${s.name}, differs from Figma` : s.name}</span>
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
      <span className="al-choice-card al-radio-card" data-preview={hover ? 'hover' : undefined}>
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
      {part('rdc-probe-edge', 'edge', 'Card edge', 'stroke/soft-200')}
      {part('rdc-probe-edge rdc-probe-active', 'edge', 'Card edge, active', 'primary-base')}
      {part('rdc-probe-ring', 'ring', 'Focus ring', 'alpha/primary-alpha-10')}
    </>
  )
}

const james = typeOf('avatar').cards[0]
const team = typeOf('left-icon').cards[0]
const standard = typeOf('basic').cards[0]
const express = typeOf('basic').cards[1]
const synergy = typeOf('company').cards[0]
const LONG = 'Standard delivery to your door, or to a parcel locker near you'

export function RadioCardPage() {
  return (
    <article className="dp-page rdc-page">
      <DocsPageHeader title="Radio Card" lede="A card people choose one of, pressable all over, for options worth a line of explanation or a picture: a person, a payment card, an app or a company. Choosing a card clears the one chosen before. It looks like AlignUI and behaves like UI SDK's Radio in a Field.">
        <CodeBlock code={`import { RadioGroup } from '@ui-sdk/react/radio'\nimport { RadioCard } from '@/components/ui/RadioCard'`} label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type, change the label, check the card, turn the sublabel and badge on or off, and disable it. The code under it follows what you pick. Press anywhere on the card, or Tab to it and press Space, to try it.">
        <CardPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then Figma's six types in its four states with its own text.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders: a grey edge and a faint shadow.', specimen: <One name="Default" cardType="left-icon" card={team} /> },
            { name: 'Hover', how: 'Point at the card with a mouse: a grey fill with no edge, and the radio takes its own Hover.', specimen: <One name="Hover" card={standard} sublabel={undefined} badge={badgeOf()} /> },
            { name: 'Active', how: 'Press the card, or Tab to it and press Space: an edge in the theme colour and a checked radio.', specimen: <One name="Active" checked cardType="company" card={synergy} /> },
            { name: 'Focused', how: 'Tab to the card: a ring in the theme colour around it. Figma draws no focus; see Added beyond Figma.', specimen: <One name="Focused" cardType="avatar" card={james} /> },
            { name: 'Disabled, checked', how: 'Disable it: grey text, radio and badge. The picture keeps its colours, as Figma draws it. Tab skips the card.', specimen: <One name="Disabled, checked" checked disabled cardType="avatar" card={james} sublabel={undefined} badge={badgeOf(true)} /> },
            { name: 'Disabled, unchecked', how: 'The same, with an empty radio.', specimen: <One name="Disabled, unchecked" disabled card={express} /> },
            { name: 'Long label', how: 'The label and description wrap; the radio and the picture stay level with the first line.', specimen: <One name="Long label" cardType="left-icon" card={team} sublabel={standard.sublabel} description="It arrives in 3 to 5 working days, and we text you a code the morning it comes.">{LONG}</One> },
            { name: 'In a group', how: 'A list of cards in one RadioGroup: choosing one clears the other. Arrow keys move between them.', specimen: <CardList type="provider" picked="mastercard" /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every type and state</h3>
          <p>Figma's 24 variants as pictures, with its own text, so hover shows without pointing. One is drawn differently: Figma's Company, Disabled holds an enabled, empty radio, where the other five Disabled variants hold a disabled, checked one. It reads as a slip in the file, and a disabled card always disables its radio, so it is drawn like the other five. Focused isn't in the Figma file; it is under <a href={hrefFor('radio-card', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>, with Disabled and unchecked.</p>
          <VariantTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which type to pick, how to write it, and what to use instead.">
        <dl className="rdc-pick">
          <div>
            <dt>Basic</dt>
            <dd>Words are enough: a delivery speed, a plan, a size.</dd>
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
            <dd>Name the option in a few words; add a sublabel for a short aside, like “(Free)”. Both name the radio, with the badge's text.</dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>Every card has one: a line on what choosing it means, or what tells this option from the next. It is read after the name.</dd>
          </div>
          <div>
            <dt>Badge</dt>
            <dd>One word, like New, in a <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a>, Light, Blue, Small.</dd>
          </div>
          <div>
            <dt>Groups</dt>
            <dd>A Radio Card always sits in UI SDK's <code>RadioGroup</code>, named by a heading or <code>aria-label</code>, with a <code>name</code> for its form. Give each card a <code>value</code>. Keep one type across a group.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Let people choose one of a few options that each need a line of explanation.', 'Show options people know by a face or a logo: people, payment cards, apps, companies.', 'Give each option a large area to press, as on a phone.']}
          avoid={[<>Let people pick several options: use the <a href={hrefFor('checkbox-card')} onClick={onLinkClick}>Checkbox Card</a>.</>, <>Show a long list, or options that need no description: use the <a href={hrefFor('radio-label')} onClick={onLinkClick}>Radio Label</a>.</>, <>Turn a setting on or off at once, with no form to send: use a <a href={hrefFor('switch')} onClick={onLinkClick}>Switch</a>.</>]}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <CardList type="avatar" picked="james" />, text: 'Name the group, and say in each description what tells the cards apart.' },
            {
              tone: 'dont',
              specimen: (
                <Headed title="Emails you get">
                  {(id) => (
                    <RadioGroup className="rdc-group" aria-labelledby={id} defaultValue="summary">
                      <RadioCard value="summary" description="Every Monday.">Weekly summary</RadioCard>
                      <RadioCard value="news" description="When we ship something.">Product news</RadioCard>
                    </RadioGroup>
                  )}
                </Headed>
              ),
              text: 'Use it where people may want more than one: choosing one clears the other. Use the Checkbox Card.',
            },
            {
              tone: 'do',
              specimen: (
                <Headed title={typeOf('left-icon').list}>
                  {(id) => (
                    <RadioGroup className="rdc-group" aria-labelledby={id}>
                      <RadioCard value={team.value} {...mediaOf(team)} type="left-icon" description={team.description}>{team.label}</RadioCard>
                    </RadioGroup>
                  )}
                </Headed>
              ),
              text: 'Keep the card to words and one picture: the whole card is the radio.',
            },
            { tone: 'dont', specimen: <span className="rdc-picture" role="img" aria-label="Radio Card with a link inside its description"><RadioCardPicture {...mediaOf(team)} type="left-icon" description={<>{team.description} <u>Manage the team</u></>}>{team.label}</RadioCardPicture></span>, text: 'Put a link or a button inside it. A press there chooses the card instead. Put the link under the group.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Radio Card keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves into the group, onto the checked card, or the first enabled one when none is checked; then out of the group. A group is one stop. A disabled card is skipped.'],
            [<kbd>Arrow keys</kbd>, 'Move to the next or previous card and check it, skipping disabled cards.'],
            [<kbd>Space</kbd>, 'Checks the focused card.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the choice.'],
          ]}
        />
        <ul className="rdc-notes">
          <li>The card is one radio. Its label, sublabel and badge are its name, through UI SDK's Field: “Standard (Free), radio button, not checked”. The description is its description, read after it. The group's own name is read on the way in.</li>
          <li>The picture is hidden from screen readers: the label beside it already says who or what it shows. Say it in the label, never in the picture alone.</li>
          <li>A press anywhere on the card checks it once, so the target is the whole card, well over WCAG 2.2's 24 px (2.5.8). Nothing inside it can be pressed on its own.</li>
          <li>Active is never colour alone: the radio shows its dot as well as the edge changing colour (1.4.1).</li>
          <li>The radio's, the Badge's, the Key Icon's and the Avatar's own colour pairs are on their pages.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04). This reads the text, which needs 4.5:1 (1.4.3), and the card's edges and focus ring, which need 3:1 (1.4.11). A pale card edge takes nothing away: the radio and the text say what the card is. Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Radio Card" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="rdc-built">
          <p>
            <b>UI SDK's Radio in a Field</b> (<code>@ui-sdk/react/radio</code>, <code>@ui-sdk/react/field</code>): the AlignUI <a href={hrefFor('radio')} onClick={onLinkClick}>Radio</a> with the field's label and description, in UI SDK's <code>RadioGroup</code>, as UI SDK's own choice card. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Named by its label.</b> FieldLabel names the radio and a press on it checks the radio; FieldDescription describes it. AlignUI stretches the label's press area over the card.</li>
            <li><b>Everything the Radio does.</b> One value per group, one Tab stop, arrow keys, Space, forms (<code>name</code>, <code>required</code>, reset, on the group) and read-only.</li>
            <li><b>Disabled reaches every part.</b> Disabling the card, its group or its field set disables the radio, which the arrow keys then skip, and greys the card.</li>
            <li><b>Readable by agents.</b> In development its group joins UI SDK's agent bridge by the group's name, listing each card by its label, sublabel and badge, so an agent can find a card by what it says, read which is checked and check it. A disabled card takes no action.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the card, its four states and the fades between them, and the <a href={hrefFor('key-icon')} onClick={onLinkClick}>Key Icon</a>, <a href={hrefFor('avatar')} onClick={onLinkClick}>Avatar</a> and <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a> in their places, on the same frame as the <a href={hrefFor('checkbox-card')} onClick={onLinkClick}>Checkbox Card</a>. Things the Figma file doesn't draw are listed under <a href={hrefFor('radio-card', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Radio Card does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="rdc-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdc-picture rdc-pair" role="img" aria-label="Radio Card, focused, unchecked and checked">
                <RadioCardPicture state="focus" {...mediaOf(team)} type="left-icon" description={team.description}>{team.label}</RadioCardPicture>
                <RadioCardPicture state="focus" checked {...mediaOf(team)} type="left-icon" description={team.description}>{team.label}</RadioCardPicture>
              </span>
            </div>
            <div>
              <h3>Focused</h3>
              <p>Figma draws no focus for the card. On keyboard focus the card takes the Primary Button's focus ring: a 2 px gap in the page colour, then a 2 px ring in the theme colour, light. The radio inside takes the Radio's own Focused look. It shows at once, with no fade.</p>
              <p className="rdc-added-how">Tab to a card under States.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdc-picture" role="img" aria-label="Radio Card, checked, under the pointer">
                <RadioCardPicture state="hover" checked description={standard.description}>{standard.label}</RadioCardPicture>
              </span>
            </div>
            <div>
              <h3>Hover on a checked card</h3>
              <p>Figma's Active card doesn't change under the pointer, and neither does this one. Only its radio does: it takes the Radio's own Hover, a shade apart.</p>
              <p className="rdc-added-how">Point at a checked card.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdc-picture" role="img" aria-label="Radio Card, disabled and unchecked">
                <RadioCardPicture state="disabled" sublabel={express.sublabel} description={express.description}>{express.label}</RadioCardPicture>
              </span>
            </div>
            <div>
              <h3>Disabled and unchecked</h3>
              <p>Figma draws a disabled card checked. Unchecked, it is the same card with the Radio's own disabled, empty ring. Give the Badge <code>disabled</code> too: it is yours to pass in.</p>
              <p className="rdc-added-how">Turn on Disabled in the Playground with Checked off.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdc-picture rdc-picture-narrow" role="img" aria-label="Radio Card in a narrow space: the text and the radio sit under the picture, and the label wraps">
                <RadioCardPicture {...mediaOf(synergy)} type="company" sublabel={synergy.sublabel} description={synergy.description}>{synergy.label}</RadioCardPicture>
              </span>
            </div>
            <div>
              <h3>Long labels and narrow cards</h3>
              <p>Figma's card is 360 px wide with one line each. This one fills the space it is given. A longer label or description wraps under itself. When the text would get less than about ten characters of room, as on a small phone with enlarged text, the text and the radio move under the picture, and if that isn't enough, the radio moves under the text. A name is never broken into a few letters a line.</p>
              <p className="rdc-added-how">See Long label under States, or make the window narrow.</p>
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

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first seven are AlignUI's; the rest are UI SDK's Radio's own, passed to the radio. The group's props (checked, name, required, read-only) are on the Radio page.">
        <SpecTable
          caption="Radio Card props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label, and the radio’s name. Figma: Edit Label.'],
            [<code>description</code>, <code>ReactNode</code>, 'The line under the label, read as its description. Every card has one. Figma: Edit Description.'],
            [<code>type</code>, <code>"basic" | "left-icon" | "avatar" | "provider" | "brand" | "company"</code>, 'What sits at the start. Default "basic", nothing. Figma: Type.'],
            [<code>media</code>, <code>ReactNode</code>, 'The picture: a 20 px icon in currentColor for "left-icon", a 32 × 24 card for "provider", a 40 px logo for "brand" and "company". Figma: Pick Provider, Pick Brand, Pick Company.'],
            [<code>avatar</code>, <code>{'{ name: string; src?: string }'}</code>, 'The person, for "avatar": their photo, or their initials without src.'],
            [<code>sublabel</code>, <code>ReactNode</code>, 'A short aside after the label, like “(Free)”. Part of the name. Figma: Sublabel.'],
            [<code>badge</code>, <code>ReactNode</code>, 'A Badge after the label (Light, Blue, Small in Figma). Part of the name. Figma: Badge.'],
            [<code>value</code>, <code>string</code>, 'Required. What its RadioGroup’s value becomes when it is checked. Figma: State Active.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the card, which the arrow keys then skip. Figma: State Disabled.'],
            [<code>ref</code>, <code>Ref&lt;HTMLButtonElement&gt;</code>, 'The radio itself, for focusing it.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
