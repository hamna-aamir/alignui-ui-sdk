import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { CharacterCounterPicture } from '../../../components/ui/CharacterCounter.tsx'
import { HintText } from '../../../components/ui/HintText.tsx'
import { Label } from '../../../components/ui/Label.tsx'
import { TextArea, TextAreaField } from '../../../components/ui/TextArea.tsx'
import { InformationIcon } from '../field-docs/field-icons.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import './character-counter-page.css'

/* Sample content, in one place. Figma: "Character Counter [1.1]" (435:5712), Base Components › Key Components. */
const SAMPLE = {
  label: 'Bio',
  hint: 'Shown on your public profile.',
  placeholder: 'Tell people a little about yourself…',
  bio: 'Product designer in Lisbon. I write about type and interfaces.',
  over: 'Product designer in Lisbon. I write about type, interfaces and the small details that make software feel calm.',
}

type State = 'default' | 'error' | 'disabled'
const STATES: { value: State; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'error', label: 'Error' },
  { value: 'disabled', label: 'Disabled' },
]

/** What the Playground shows when it opens: Figma's defaults (Number and Resize on, Default). */
const START = { number: true, resize: true, state: 'default' as State }
type Props = typeof START

/** Error is text past the limit: the sample sets a longer text from code, as when a limit is lowered after people wrote. */
const valueFor = (state: State) => (state === 'error' ? SAMPLE.over : SAMPLE.bio)
const MAX = { default: 200, error: 100, disabled: 200 } as const

function codeOf(p: Props) {
  const attrs = [p.state === 'error' ? ' invalid' : '', p.state === 'disabled' ? ' disabled' : ''].join('')
  const props = [`maxLength={${MAX[p.state]}}`, !p.resize && 'resizable={false}'].filter(Boolean).join(' ')
  return `import { HintText } from '@/components/ui/HintText'
import { Label } from '@/components/ui/Label'
import { TextArea, TextAreaField } from '@/components/ui/TextArea'

// The Text Area holds the counter and counts against maxLength.
// bio is the text people wrote before, your own data.
// Icons stand for your own icon components (AlignUI’s icons are Remix Icon).${p.number ? '' : '\n// Without the number, leave maxLength out and keep only the grip: counter={false} drops both.'}
<TextAreaField name="bio"${attrs}>
  <Label>${SAMPLE.label}</Label>
  <TextArea ${props} defaultValue={bio} />
  <HintText icon={<InformationIcon />}>${SAMPLE.hint}</HintText>
</TextAreaField>`
}

function CounterPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Character Counter playground"
      live={
        p.number ? (
          <TextAreaField key={p.state} name="playground-bio" invalid={p.state === 'error' ? true : undefined} disabled={p.state === 'disabled'} className="ccn-field">
            <Label>{SAMPLE.label}</Label>
            <TextArea maxLength={MAX[p.state]} resizable={p.resize} defaultValue={valueFor(p.state)} placeholder={SAMPLE.placeholder} />
            <HintText icon={<InformationIcon />}>{SAMPLE.hint}</HintText>
          </TextAreaField>
        ) : (
          <span className="ccn-sample" role="img" aria-label={`Character Counter, ${p.state}, grip only`}>
            <CharacterCounterPicture count={valueFor(p.state).length} max={MAX[p.state]} number={false} resize={p.resize} state={p.state} />
          </span>
        )
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="State" value={p.state} options={STATES} onChange={set('state')} />
          <PlaygroundSwitch label="Number" checked={p.number} onChange={set('number')} />
          <PlaygroundSwitch label="Resize" checked={p.resize} onChange={set('resize')} />
        </>
      }
    />
  )
}

/** The three parts Figma can turn on: both, the number only, the grip only. */
const PARTS = [
  { name: 'Number and grip', number: true, resize: true },
  { name: 'Number only', number: true, resize: false },
  { name: 'Grip only', number: false, resize: true },
] as const

function Probes() {
  const on = 'bg/white-0 (the box)'
  return (
    <>
      <span className="al-character-counter">
        <span className="al-character-counter-number" data-check="text" data-what="Count, default" data-token="text/soft-400" data-on={on}>0/200</span>
        <span className="al-character-counter-grip" data-check="icon" data-what="Grip, default" data-token="icon/soft-400" data-on={on} />
      </span>
      <span className="al-character-counter" data-over="">
        <span className="al-character-counter-number" data-check="text" data-what="Count, past the limit" data-token="state/error/base" data-on={on}>0/200</span>
      </span>
    </>
  )
}

export function CharacterCounterPage() {
  return (
    <article className="dp-page ccn-page">
      <DocsPageHeader title="Character Counter" lede="How many characters a field holds against its limit, with the grip that resizes it. It sits in the Text Area's corner, turns red past the limit and grey while the field is disabled. It looks like AlignUI and is UI SDK's field description.">
        <CodeBlock code="import { CharacterCounter } from '@/components/ui/CharacterCounter'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a state and turn the number and the grip on or off, in a Text Area as Figma places it. Type in it to see the count change; drag the corner to make it taller. The code under it follows what you pick.">
        <CounterPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Figma's three states, live in a Text Area, then each state as a picture.">
        <StateGrid
          states={[
            {
              name: 'Default',
              how: 'As it first renders. Type and it counts.',
              specimen: <TextAreaField name="counter-default" className="ccn-field"><TextArea aria-label={SAMPLE.label} maxLength={200} defaultValue={SAMPLE.bio} /></TextAreaField>,
            },
            {
              name: 'Error',
              how: 'More text than the limit, set from code: red. Typing can only remove text.',
              specimen: <TextAreaField name="counter-error" className="ccn-field"><TextArea aria-label={SAMPLE.label} maxLength={100} defaultValue={SAMPLE.over} /></TextAreaField>,
            },
            {
              name: 'Disabled',
              how: 'Disable the field: grey.',
              specimen: <TextAreaField name="counter-disabled" disabled className="ccn-field"><TextArea aria-label={SAMPLE.label} maxLength={200} defaultValue={SAMPLE.bio} /></TextAreaField>,
            },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state with each part Figma can turn on, as the component set draws them.</p>
          <div className="dp-table-wrap">
            <table className="ccn-table">
              <caption className="ds-visually-hidden">Character Counter, every state with each part</caption>
              <thead>
                <tr>
                  <td />
                  {STATES.map((s) => <th key={s.value} scope="col">{s.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {PARTS.map((part) => (
                  <tr key={part.name}>
                    <th scope="row">{part.name}</th>
                    {STATES.map((s) => (
                      <td key={s.value} data-label={s.label}>
                        <span className="ccn-picture" role="img" aria-label={`${part.name}, ${s.label.toLowerCase()}`}>
                          <CharacterCounterPicture count={0} max={200} number={part.number} resize={part.resize} state={s.value} />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which part, and what to use instead.">
        <dl className="ccn-pick">
          <div>
            <dt>Number</dt>
            <dd>“Count/limit”, like 62/200. Give the Text Area a <code>maxLength</code>: it counts against it, and the field takes no more text.</dd>
          </div>
          <div>
            <dt>Grip</dt>
            <dd>The resize grip. It shows where to drag to make the box taller. Turn it off with the Text Area's <code>resizable</code> set to false, and the box keeps its height.</dd>
          </div>
          <div>
            <dt>Error</dt>
            <dd>Red when the text is longer than the limit. With <code>maxLength</code> people can't type past it, so it shows only when your app sets a longer text, like an old bio under a new, lower limit.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Show how much room is left in a field with a limit.', 'Show that a field can be made taller.']}
          avoid={[<>Help to fill the field: use the <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a>.</>, 'Count in a field with no limit: leave the number off.', 'Say why the form was refused: use the Hint Text’s error.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: <span className="ccn-picture"><CharacterCounterPicture count={62} max={200} /></span>,
              text: 'Count against a limit the field enforces.',
            },
            {
              tone: 'dont',
              specimen: <span className="ccn-picture"><CharacterCounterPicture count={62} max={20000} /></span>,
              text: 'Show a limit no one will reach. It adds noise to every field.',
            },
            {
              tone: 'do',
              specimen: <span className="ccn-picture"><CharacterCounterPicture count={0} max={200} state="disabled" /></span>,
              text: 'Let it turn grey with its disabled field.',
            },
            {
              tone: 'dont',
              specimen: <span className="ccn-picture"><CharacterCounterPicture count={0} max={200} state="error" /></span>,
              text: 'Turn it red for an error that isn’t about length. Say what’s wrong in the Hint Text.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="ccn-notes">
          <li>It describes its field: a screen reader reads “62 of 200 characters” with the field's name, from UI SDK's field description.</li>
          <li>The grip is a picture, hidden from screen readers. Dragging the corner is a mouse and touch extra: the field works at its first height, and the text scrolls inside it.</li>
          <li>Red is never the only sign: the count itself says the text is longer than the limit.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for the count against the box (1.4.3), and 3:1 for the grip (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Character Counter" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="ccn-built">
          <p>
            <b>UI SDK's Field description</b> (<code>FieldDescription</code> from <code>@ui-sdk/react/field</code>), the way UI SDK shows a character count, with the native <code>maxLength</code> on the Text Area. Every behaviour below is UI SDK's or the browser's, unchanged.
          </p>
          <ul>
            <li><b>Describes its control.</b> The field ties it to the text with <code>aria-describedby</code>, beside the Hint Text.</li>
            <li><b>Follows its field.</b> The field marks it disabled with itself.</li>
            <li><b>The limit holds.</b> <code>maxLength</code> stops typing and pasting past it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the count's text style, the grip, the three states' colours, and the place in the <a href={hrefFor('text-area')} onClick={onLinkClick}>Text Area</a>'s corner. The Text Area counts for you. One thing the Figma file can't show is listed under <a href={hrefFor('character-counter', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Character Counter does that the AlignUI Figma file doesn't draw or do.">
        <ul className="ccn-added">
          <li>
            <h3>A count that reads well aloud</h3>
            <p>Figma's “0/200” is read as “0 slash 200”. Screen readers hear “0 of 200 characters” instead; the visible count stays as Figma draws it.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The Text Area sets them for you.">
        <SpecTable
          caption="Character Counter props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>count</code>, <code>number</code>, 'How many characters the field holds. Required.'],
            [<code>max</code>, <code>number</code>, 'The limit. Past it the counter turns red (Figma: Error). Required.'],
            [<code>number</code>, <code>boolean</code>, 'Shows “count/max”. Figma: Number. Default true.'],
            [<code>resize</code>, <code>boolean</code>, 'Shows the resize grip. Figma: Resize. Default true.'],
            [<code>className</code>, <code>string</code>, 'A class for the row.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
