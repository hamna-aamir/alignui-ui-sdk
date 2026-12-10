import { useState, type ReactNode } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { jsxText } from '../playground-code.ts'
import { hrefFor, onLinkClick } from '../route.ts'
import { Button } from '../../../components/ui/Button.tsx'
import { ButtonGroup, ButtonGroupItem } from '../../../components/ui/ButtonGroup.tsx'
import { ContentDivider, ContentDividerPicture, type ContentDividerType } from '../../../components/ui/ContentDivider.tsx'
import { AddLineIcon, ArrowLeftSIcon, ArrowRightSIcon } from './divider-icons.tsx'
import './content-divider-page.css'

/* Sample content, in one place. Figma: "Content Divider [1.1]" (414:4401); the list and form samples follow its [Examples] frame. */

const TYPES: { value: ContentDividerType; label: string; note: string }[] = [
  { value: 'line', label: 'Line', note: 'A thin line, and nothing else. Between parts that already have room around them.' },
  { value: 'line-spacing', label: 'Line Spacing', note: 'The line in a 4 px band, so it keeps a little room above and below. Between the rows of a list.' },
  { value: 'text-line', label: 'Text & Line Divider', note: 'A short word between two lines, like “Or” between two ways to sign in.' },
  { value: 'text', label: 'Text Divider', note: 'A label with no line, to name the list or group below it, like “Saved recipients”.' },
  { value: 'solid-text', label: 'Solid Text Divider', note: 'The label on a grey band across the width, to open a section of a long form.' },
  { value: 'icon-button', label: 'Icon Button', note: 'An icon Button between two lines, to add something at that point, like a step or a row.' },
  { value: 'icon-button-group', label: 'Icon Button Group', note: 'A few icon buttons joined in a Button Group between two lines, like previous, add and next.' },
  { value: 'text-button', label: 'Text Button', note: 'A Button with a word between two lines, when an icon alone wouldn’t say what it does.' },
  { value: 'text-button-group', label: 'Text Button Group', note: 'A few worded buttons joined in a Button Group between two lines.' },
]
const isLine = (t: ContentDividerType) => t === 'line' || t === 'line-spacing'
const isText = (t: ContentDividerType) => t === 'text-line' || t === 'text' || t === 'solid-text'

/** Figma's words for each type that has any (Edit Text "OR"; the Solid Text variant shows "Amount & Account"; the Text Button "Add"), written as said: the style shows them in capitals. */
const FIGMA_TEXT: Partial<Record<ContentDividerType, string>> = { 'text-line': 'Or', text: 'Or', 'solid-text': 'Amount & account', 'text-button': 'Add' }

/** The middle of each button type, as Figma draws it: Neutral Stroke, X-Small (32). */
function Middle({ type, label = 'Add' }: { type: ContentDividerType; label?: string }) {
  if (type === 'icon-button') return <Button kind="neutral" variant="stroke" size="x-small" icon={<AddLineIcon />} aria-label="Add" />
  if (type === 'text-button') return <Button kind="neutral" variant="stroke" size="x-small">{label}</Button>
  if (type === 'icon-button-group') {
    return (
      <ButtonGroup size="x-small" aria-label="Steps">
        <ButtonGroupItem icon={<ArrowLeftSIcon />} aria-label="Previous" />
        <ButtonGroupItem icon={<AddLineIcon />} aria-label="Add" />
        <ButtonGroupItem icon={<ArrowRightSIcon />} aria-label="Next" />
      </ButtonGroup>
    )
  }
  return (
    <ButtonGroup size="x-small" aria-label="Actions">
      <ButtonGroupItem>Button</ButtonGroupItem>
      <ButtonGroupItem>Button</ButtonGroupItem>
      <ButtonGroupItem>Button</ButtonGroupItem>
    </ButtonGroup>
  )
}

/** One live divider of any type, with Figma's words. */
function Sample({ type, text, decorative }: { type: ContentDividerType; text?: string; decorative?: boolean }) {
  if (isLine(type)) return <ContentDivider type={type as 'line'} decorative={decorative} />
  if (isText(type)) return <ContentDivider type={type as 'text'}>{text ?? FIGMA_TEXT[type]}</ContentDivider>
  return <ContentDivider type={type as 'icon-button'}><Middle type={type} label={text} /></ContentDivider>
}

/** What the Playground shows when it opens: Figma's default type (Line), announced as a separator. */
const START = { type: 'line' as ContentDividerType, text: '', decorative: false }
type Props = typeof START

function codeOf(p: Props, text: string) {
  const typeAttr = p.type === 'line' ? '' : ` type="${p.type}"`
  let body: string
  if (isLine(p.type)) body = `<ContentDivider${typeAttr}${p.decorative ? ' decorative' : ''} />`
  else if (isText(p.type)) body = `<ContentDivider${typeAttr}>${jsxText(text)}</ContentDivider>`
  else {
    const button = `<Button kind="neutral" variant="stroke" size="x-small"`
    const inner =
      p.type === 'icon-button'
        ? `  ${button} icon={<AddLineIcon />} aria-label="Add" />`
        : p.type === 'text-button'
          ? `  ${button}>${jsxText(text)}</Button>`
          : p.type === 'icon-button-group'
            ? `  <ButtonGroup size="x-small" aria-label="Steps">\n    <ButtonGroupItem icon={<ArrowLeftSIcon />} aria-label="Previous" />\n    <ButtonGroupItem icon={<AddLineIcon />} aria-label="Add" />\n    <ButtonGroupItem icon={<ArrowRightSIcon />} aria-label="Next" />\n  </ButtonGroup>`
            : `  <ButtonGroup size="x-small" aria-label="Actions">\n    <ButtonGroupItem>Button</ButtonGroupItem>\n    <ButtonGroupItem>Button</ButtonGroupItem>\n    <ButtonGroupItem>Button</ButtonGroupItem>\n  </ButtonGroup>`
    body = `<ContentDivider${typeAttr}>\n${inner}\n</ContentDivider>`
  }
  const lines = [`import { ContentDivider } from '@/components/ui/ContentDivider'`]
  if (p.type === 'icon-button' || p.type === 'text-button') lines.push(`import { Button } from '@/components/ui/Button'`)
  if (p.type === 'icon-button-group' || p.type === 'text-button-group') lines.push(`import { ButtonGroup, ButtonGroupItem } from '@/components/ui/ButtonGroup'`)
  const icons = p.type === 'icon-button' ? ['AddLineIcon'] : p.type === 'icon-button-group' ? ['ArrowLeftSIcon', 'AddLineIcon', 'ArrowRightSIcon'] : []
  if (icons.length) lines.push(`// ${icons.join(', ')} stand${icons.length === 1 ? 's' : ''} for your own icon component${icons.length === 1 ? '' : 's'} (AlignUI's icons are Remix Icon).`)
  return `${lines.join('\n')}\n\n${body}`
}

function ContentDividerPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const hasText = isText(p.type) || p.type === 'text-button'
  const text = p.text.trim() || (FIGMA_TEXT[p.type] ?? '')
  return (
    <Playground
      label="Content Divider playground"
      live={
        <div className="cdv-frame">
          <Sample type={p.type} text={text} decorative={p.decorative} />
        </div>
      }
      code={codeOf(p, text)}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={TYPES} onChange={(type) => setP((prev) => ({ ...prev, type, text: '' }))} />
          {hasText && <PlaygroundText label="Text" value={p.text} placeholder={FIGMA_TEXT[p.type] ?? ''} onChange={set('text')} />}
          {isLine(p.type) && <PlaygroundSwitch label="Decorative" checked={p.decorative} onChange={set('decorative')} />}
        </>
      }
    />
  )
}

/** Each type's words against what is behind them: the pairs the reader checks (4.5:1, WCAG 1.4.3). */
const PROBES = (
  <div className="dp-stage">
    <span className="cdv-frame">
      <ContentDividerPicture type="text-line" data-check="text" data-what="Text & Line Divider: words" data-token="text/soft-400" data-on="bg/white-0">Or</ContentDividerPicture>
    </span>
    <span className="cdv-frame">
      <ContentDividerPicture type="text" data-check="text" data-what="Text Divider: words" data-token="text/soft-400" data-on="bg/white-0">Or</ContentDividerPicture>
    </span>
    <span className="cdv-frame">
      <ContentDividerPicture type="solid-text" data-check="text" data-what="Solid Text Divider: words" data-token="text/soft-400" data-on="bg/weak-50">Amount and account</ContentDividerPicture>
    </span>
  </div>
)

/** A list from Figma's [Examples] frame: a Text Divider names it, Line Spacing splits its rows. */
function RecipientList({ split = 'line-spacing' }: { split?: 'line-spacing' | 'none' }) {
  const people = [
    ['James Brown', 'james@alignui.com'],
    ['Sophia Williams', '+44 01 2345 6789'],
    ['Emma Wright', 'emma@alignui.com'],
  ]
  return (
    <div className="cdv-card">
      <ContentDivider type="text" id="cdv-recipients">Saved recipients</ContentDivider>
      <ul className="cdv-list" aria-labelledby="cdv-recipients">
        {people.map(([name, detail], i) => (
          <li key={name}>
            {i > 0 && split === 'line-spacing' && <ContentDivider type="line-spacing" decorative />}
            <span className="cdv-person">
              <b>{name}</b>
              <span>{detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Two ways to sign in with "Or" between them: the sign-up screen's use. */
function SignInWays({ divider }: { divider: ReactNode }) {
  return (
    <div className="cdv-card cdv-ways">
      <Button kind="neutral" variant="stroke" size="x-small">Google</Button>
      {divider}
      <Button size="x-small">Email</Button>
    </div>
  )
}

export function ContentDividerPage() {
  return (
    <article className="dp-page cdv-page">
      <DocsPageHeader title="Content Divider" lede="A line, a few words or a button that splits a page, a list or a form into parts. Nine types: a plain line, a line with room around it, a word between two lines, a label alone or on a grey band, and a button or a group of buttons between two lines.">
        <CodeBlock code="import { ContentDivider } from '@/components/ui/ContentDivider'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type, change its words, and hide a plain line from screen readers when it only decorates. The code under it follows what you pick.">
        <ContentDividerPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="A Content Divider is never pressed or focused, so it has no states of its own. A button inside it has the Button’s states. These are its looks, live, then every Figma type.">
        <StateGrid
          states={[
            { name: 'Line', how: 'Heard as a separator by a screen reader.', specimen: <span className="cdv-frame"><ContentDivider /></span> },
            { name: 'Decorative line', how: 'Drawn the same, but a screen reader skips it.', specimen: <span className="cdv-frame"><ContentDivider decorative /></span> },
            { name: 'Words between lines', how: 'The words are read; the two lines are skipped.', specimen: <span className="cdv-frame"><ContentDivider type="text-line">Or</ContentDivider></span> },
            { name: 'Button hover and focus', how: 'Point at the button, or Tab to it: the Button’s own Neutral Stroke look.', specimen: <span className="cdv-frame"><ContentDivider type="icon-button"><Button kind="neutral" variant="stroke" size="x-small" icon={<AddLineIcon />} aria-label="Add" /></ContentDivider></span> },
          ]}
        />
        <div className="dp-example" id="type-table">
          <h3>Every type</h3>
          <p>All nine Figma types, live, with Figma’s words, each as wide as Figma draws it (480) or the column, whichever is narrower.</p>
          <ul className="cdv-types">
            {TYPES.map((t) => (
              <li key={t.value}>
                <p className="cdv-type-name">
                  <b>{t.label}</b>
                  <code>{t.value === 'line' ? '<ContentDivider />' : `type="${t.value}"`}</code>
                </p>
                <div className="dp-stage" data-size="small">
                  <div className="cdv-frame">
                    <Sample type={t.value} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="Which type to pick, and what to use instead.">
        <dl className="cdv-pick">
          {TYPES.map((t) => (
            <div key={t.value}>
              <dt>{t.label}<span className="cdv-figma-name">type="{t.value}"</span></dt>
              <dd>{t.note}</dd>
            </div>
          ))}
        </dl>
        <UsageLists
          use={['Splitting a card, a panel or a form into parts people take in one at a time.', 'Naming a list or a group with a short label above it.', '“Or” between two ways to do the same thing, like signing in.', 'An action that belongs between two parts, like adding a step there.']}
          avoid={['Space alone, when the parts are already far apart: a line adds noise.', 'A page’s title or a section’s heading: use a real heading.', 'Splitting buttons in a toolbar: the Button Group joins them already.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <SignInWays divider={<ContentDivider type="text-line">Or</ContentDivider>} />, text: 'Put “Or” between two ways to do the same thing. The word says they are choices, not steps.' },
            { tone: 'dont', specimen: <SignInWays divider={<span className="cdv-stack"><ContentDivider /><ContentDivider type="text-line">Or</ContentDivider><ContentDivider /></span>} />, text: 'Stack dividers. Three lines read as three breaks, and the choice gets lost.' },
            { tone: 'do', specimen: <RecipientList />, text: 'Name a list with a Text Divider and split its rows with Line Spacing, as Figma’s examples do.' },
            { tone: 'dont', specimen: <div className="cdv-card"><ContentDivider type="solid-text">Saved recipients</ContentDivider><ContentDivider type="solid-text">James Brown</ContentDivider></div>, text: 'Use a Solid Text band for each row. The bands are for sections, so every row reads as a new section.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, what an agent sees, and the colour pairs below AA.">
        <ul className="cdv-notes">
          <li><b>Line and Line Spacing</b> are a separator: a screen reader says “separator” as it passes. Set <code>decorative</code> when the line only repeats what the space or the words already show, and it skips the line.</li>
          <li><b>Text & Line</b>: the words are read, and the two lines are skipped, as in UI SDK’s own “or” example.</li>
          <li><b>Text and Solid Text</b> are read as their words. When one names the list below it, give it an <code>id</code> and point the list’s <code>aria-labelledby</code> at it, as the recipient list above does.</li>
          <li>Write the words as you would say them (“Saved recipients”, “Or”): the style shows them in capitals, and a screen reader reads what you wrote, not letter by letter.</li>
          <li><b>Button types</b>: the lines are skipped; the Button or Button Group takes focus, keys and presses as on its own page. An icon-only button needs an <code>aria-label</code>, and a group needs one too.</li>
          <li>It never takes focus itself: Tab goes past a divider, and stops only on a button inside it.</li>
          <li>UI SDK’s agent bridge never lists a separator, as it has nothing to read or change. It lists the buttons inside one, which an agent reads and presses as anywhere else.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA. The words need 4.5:1 against what is behind them (1.4.3). The lines are left out: they are light on purpose, and a line only repeats the split the space and the words already show. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Content Divider" probes={PROBES} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cdv-built">
          <p>
            The lines are UI SDK’s <b>Separator</b>. Line and Line Spacing are the Separator itself; every other type puts its words or buttons between two decorative Separators.
          </p>
          <ul>
            <li><b>Separator.</b> Announced as a separator, running across (<code>aria-orientation="horizontal"</code>), and never focusable. With <code>decorative</code> it gets <code>role="none"</code>, so screen readers skip it. Agents never list it.</li>
            <li><b>Words.</b> Text & Line, Text and Solid Text show your words as plain text, so they are read as they are. No UI SDK part is needed for text.</li>
            <li><b>Buttons.</b> The button types hold the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a> (on UI SDK’s Button) or <a href={hrefFor('button-group')} onClick={onLinkClick}>Button Group</a> (a named group of UI SDK Buttons) you pass in, with all their behaviour: focus, keys, press, disabled and pending.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the nine types, from the AlignUI tokens and the Figma file, and what is listed under <a href={hrefFor('content-divider', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Content Divider does that the AlignUI Figma file doesn't draw, what it looks like here, and how to see it.">
        <ul className="cdv-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cdv-frame cdv-narrow"><ContentDivider type="text-line">Or continue with your work account</ContentDivider></span>
            </div>
            <div>
              <h3>Long words wrap</h3>
              <p>Figma keeps the Text & Line words on one line. Here, when the row runs out of room, they wrap and stay centred between the lines, which keep 16 px each, so a long label never runs past a phone’s screen and still reads as a divider. Text and Solid Text already wrap in Figma.</p>
              <p className="cdv-added-how">To see it, make the window narrow, or set a long label in the Playground.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cdv-frame cdv-wrap"><Sample type="icon-button-group" /></span>
            </div>
            <div>
              <h3>A Button Group wraps</h3>
              <p>Figma draws the Button Group on one row. In a divider, when the row runs out of room (a phone, large text), the lines keep 16 px each and the group’s buttons wrap onto a second row. The buttons on each row grow to fill the group, so it stays one box, with a line between the rows, and never runs past the divider. A single Button keeps its width, as it does anywhere.</p>
              <p className="cdv-added-how">To see it, make the window narrow or the text larger. This sample, Figma’s Icon Button Group, is kept narrow on purpose, so it wraps at every width.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cdv-frame"><ContentDivider decorative /></span>
            </div>
            <div>
              <h3>A decorative line</h3>
              <p>Figma draws the line only. Here <code>decorative</code>, UI SDK’s own option, hides Line and Line Spacing from screen readers when the line only decorates. Nothing changes on screen.</p>
              <p className="cdv-added-how">To hear it, turn on a screen reader and move past this line: it isn’t announced.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. Any other prop goes to the outer element, like an id for aria-labelledby.">
        <SpecTable
          caption="Content Divider props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>type</code>, <code>"line" | "line-spacing" | "text-line" | "text" | "solid-text" | "icon-button" | "icon-button-group" | "text-button" | "text-button-group"</code>, 'Which of the nine looks. Figma: Type. Default "line". The four button types lay out the same way, a line on each side of what you pass; the type names which one you mean, so it reads like Figma.'],
            [<code>children</code>, <code>ReactNode</code>, 'The words (text-line, text, solid-text; Figma: Edit Text), or the Button or Button Group (the four button types). Not for line and line-spacing.'],
            [<code>decorative</code>, <code>boolean</code>, 'Line and line-spacing only: hides the line from screen readers (role="none"), as UI SDK’s Separator does. Default false.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
