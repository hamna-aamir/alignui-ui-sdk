import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { HintText, HintTextPicture } from '../../../components/ui/HintText.tsx'
import { Label, LabelPicture } from '../../../components/ui/Label.tsx'
import { TextArea, TextAreaField, TextAreaPicture, type TextAreaPictureState } from '../../../components/ui/TextArea.tsx'
import { InformationIcon } from '../field-docs/field-icons.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import './text-area-page.css'

/* Sample content, in one place. Figma: "Text Area [1.1]" (435:5725), Base Components › Text Area. */
const SAMPLE = {
  label: 'Message',
  sublabel: '(Optional)',
  hint: 'We reply within two working days.',
  error: 'Write at least 20 characters.',
  placeholder: 'Tell us what you need help with…',
  filled: 'Our invoices from March show the old address. Could you resend them with the new one?',
  short: 'Invoices',
  max: 200,
}

const STATES: { value: TextAreaPictureState; label: string; how: string }[] = [
  { value: 'default', label: 'Default', how: 'Empty, as it first renders.' },
  { value: 'hover', label: 'Hover', how: 'Point at it with a mouse.' },
  { value: 'focus', label: 'Focus', how: 'Type in it.' },
  { value: 'filled', label: 'Filled', how: 'Holds text, without focus.' },
  { value: 'disabled', label: 'Disabled', how: 'Disable its field.' },
  { value: 'error', label: 'Error', how: 'Mark its field invalid, or submit it wrong.' },
]

/** What the Playground shows when it opens: Figma's default (Label, Hint Text, Counter and its grip on, Default). */
const START = { placeholder: SAMPLE.placeholder, label: true, hint: true, counter: true, resizable: true, error: false, disabled: false }
type Props = typeof START

function codeOf(p: Props) {
  const box = [p.counter ? `maxLength={${SAMPLE.max}}` : 'counter={false}', !p.resizable && 'resizable={false}', p.placeholder.trim() && `placeholder="${p.placeholder.trim()}"`].filter(Boolean).join(' ')
  // Under an invalid field the Hint Text turns red by itself, so it can say what to fix.
  const hint = `  <HintText icon={<InformationIcon />}>${p.error ? SAMPLE.error : SAMPLE.hint}</HintText>`
  const lines = [
    p.hint && "import { HintText } from '@/components/ui/HintText'",
    p.label && "import { Label } from '@/components/ui/Label'",
    "import { TextArea, TextAreaField } from '@/components/ui/TextArea'",
    '',
    p.hint && '// InformationIcon stands for your own icon component (AlignUI’s icons are Remix Icon).',
    `<TextAreaField name="message"${p.error ? ' invalid' : ''}${p.disabled ? ' disabled' : ''}>`,
    p.label && `  <Label sublabel="${SAMPLE.sublabel}">${SAMPLE.label}</Label>`,
    `  <TextArea ${box} />`,
    p.hint && hint,
    '</TextAreaField>',
  ]
  return lines.filter((l) => l !== false).join('\n')
}

function TextAreaPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Text Area playground"
      live={
        <TextAreaField key={`${p.error}-${p.counter}`} name="playground-message" invalid={p.error ? true : undefined} disabled={p.disabled} className="txa-field">
          {p.label && <Label sublabel={SAMPLE.sublabel}>{SAMPLE.label}</Label>}
          <TextArea
            aria-label={p.label ? undefined : SAMPLE.label}
            maxLength={p.counter ? SAMPLE.max : undefined}
            counter={p.counter}
            resizable={p.resizable}
            placeholder={p.placeholder.trim() || undefined}
          />
          {p.hint && <HintText icon={<InformationIcon />}>{p.error ? SAMPLE.error : SAMPLE.hint}</HintText>}
        </TextAreaField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundText label="Placeholder" value={p.placeholder} placeholder={SAMPLE.placeholder} onChange={set('placeholder')} />
          <PlaygroundSwitch label="Label" checked={p.label} onChange={set('label')} />
          <PlaygroundSwitch label="Hint Text" checked={p.hint} onChange={set('hint')} />
          <PlaygroundSwitch label="Counter" checked={p.counter} onChange={set('counter')} />
          <PlaygroundSwitch label="Resize" checked={p.resizable} onChange={set('resizable')} />
          <PlaygroundSwitch label="Error" checked={p.error} onChange={set('error')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** One live field per state for the States grid. Hover and focus are the Default field, pointed at or typed in. */
function LiveState({ state }: { state: TextAreaPictureState }) {
  const filled = state === 'filled' || state === 'error' || state === 'disabled'
  return (
    <TextAreaField name={`state-${state}`} invalid={state === 'error' ? true : undefined} disabled={state === 'disabled'} className="txa-field">
      <Label>{SAMPLE.label}</Label>
      <TextArea maxLength={SAMPLE.max} placeholder={SAMPLE.placeholder} defaultValue={filled ? (state === 'error' ? SAMPLE.short : SAMPLE.filled) : undefined} />
      <HintText icon={<InformationIcon />}>{state === 'error' ? SAMPLE.error : SAMPLE.hint}</HintText>
    </TextAreaField>
  )
}

/** Figma's component set: the whole field in each state, as pictures, so hover and focus show without pointing or typing. */
function StatePictures() {
  return (
    <ul className="txa-pictures">
      {STATES.map((s) => {
        const text = s.value === 'default' || s.value === 'hover' ? SAMPLE.placeholder : s.value === 'error' ? SAMPLE.short : SAMPLE.filled
        const count = text === SAMPLE.placeholder ? 0 : text.length
        return (
          <li key={s.value}>
            <p className="txa-picture-name">{s.label}</p>
            <span className="txa-picture" role="img" aria-label={`Text Area, ${s.label.toLowerCase()}`}>
              <LabelPicture>{SAMPLE.label}</LabelPicture>
              <TextAreaPicture state={s.value} text={text} count={count} max={SAMPLE.max} />
              <HintTextPicture icon={<InformationIcon />} state={s.value === 'error' ? 'error' : s.value === 'disabled' ? 'disabled' : 'default'}>
                {s.value === 'error' ? SAMPLE.error : SAMPLE.hint}
              </HintTextPicture>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <>
      <span className="al-text-area" data-check="edge" data-what="Edge, at rest" data-token="stroke/soft-200" data-on={on}>
        <span className="al-text-area-control" data-shows="placeholder" data-check="text" data-what="Placeholder" data-token="text/soft-400" data-on="bg/white-0">Aa</span>
      </span>
      <span className="al-text-area">
        <span className="al-text-area-control" data-shows="value" data-check="text" data-what="Text" data-token="text/strong-950" data-on="bg/white-0">Aa</span>
      </span>
      <span className="al-text-area" data-preview="hover">
        <span className="al-text-area-control" data-shows="placeholder" data-check="text" data-what="Placeholder, hover" data-token="text/sub-600" data-on="bg/weak-50">Aa</span>
      </span>
      <span className="al-text-area" data-preview="focus" data-check="ring" data-what="Focus ring" data-token="alpha/slate/alpha-16" data-on={on}>
        <span className="al-text-area-control" data-shows="value">Aa</span>
      </span>
      <span className="al-text-area" data-preview="focus" data-invalid="" data-check="ring" data-what="Focus ring, error" data-token="alpha/red/alpha-10" data-on={on}>
        <span className="al-text-area-control" data-shows="value">Aa</span>
      </span>
      <span className="al-text-area" data-preview="focus" data-check="edge" data-what="Edge, focus" data-token="stroke/strong-950" data-on={on}>
        <span className="al-text-area-control" data-shows="value">Aa</span>
      </span>
      <span className="al-text-area" data-invalid="" data-check="edge" data-what="Edge, error" data-token="state/error/base" data-on={on}>
        <span className="al-text-area-control" data-shows="value">Aa</span>
      </span>
      <span className="al-character-counter">
        <span className="al-character-counter-number" data-check="text" data-what="Count" data-token="text/soft-400" data-on="bg/white-0">0/200</span>
        <span className="al-character-counter-grip" data-check="icon" data-what="Grip" data-token="icon/soft-400" data-on="bg/white-0" />
      </span>
    </>
  )
}

export function TextAreaPage() {
  return (
    <article className="dp-page txa-page">
      <DocsPageHeader title="Text Area" lede="A text field for more than one line, with the Character Counter and its resize grip in the corner, and its label and hint. It looks like AlignUI and works like UI SDK's Textarea.">
        <CodeBlock code="import { TextArea, TextAreaField } from '@/components/ui/TextArea'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Turn the parts on or off and set the field's state. Type in it to see the count change; drag the corner to make it taller. The code under it follows what you pick.">
        <TextAreaPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Figma's six states, live. Point at the Default one to see Hover; type in it to see Focus.">
        <StateGrid
          states={STATES.filter((s) => s.value !== 'hover' && s.value !== 'focus').map((s) => ({
            name: s.value === 'default' ? 'Default, Hover and Focus' : s.label,
            how: s.value === 'default' ? 'Empty, as it first renders. Point at it, then type in it.' : s.how,
            specimen: <LiveState state={s.value} />,
          }))}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of the whole field in each state, as Figma's component set draws them.</p>
          <StatePictures />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which parts to turn on, and what to use instead.">
        <dl className="txa-pick">
          <div>
            <dt>Counter</dt>
            <dd>Give it a <code>maxLength</code> and the <a href={hrefFor('character-counter')} onClick={onLinkClick}>Character Counter</a> counts against it in the corner; the field takes no more text. Without a limit, set <code>counter</code> to false.</dd>
          </div>
          <div>
            <dt>Resize</dt>
            <dd>People can drag the corner to make the box taller; the grip shows where. Set <code>resizable</code> to false where the layout can't grow, and the text scrolls inside the box.</dd>
          </div>
          <div>
            <dt>Label and hint</dt>
            <dd>Wrap it in a TextAreaField with a <a href={hrefFor('label')} onClick={onLinkClick}>Label</a> above and a <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a> under it. The field ties them to the text; its invalid reaches all three, and its disabled the box, the counter and the Hint Text (the Label stays Normal, as Figma draws it).</dd>
          </div>
        </dl>
        <UsageLists
          use={['Ask for more than one line: a message, a note, a description, a bio.', 'Let people write freely, with a limit shown as they type.']}
          avoid={[<>Ask for one line, like a name or an email address: use the <a href={hrefFor('text-input')} onClick={onLinkClick}>Text Input</a>.</>, 'Pick from a list: use a Select.', 'Format text with bold and lists: a rich text editor is not part of AlignUI yet.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <span className="txa-picture">
                  <LabelPicture>{SAMPLE.label}</LabelPicture>
                  <TextAreaPicture text={SAMPLE.placeholder} count={0} />
                </span>
              ),
              text: 'Name it with a Label above it. The placeholder is an example of what to write.',
            },
            {
              tone: 'dont',
              specimen: (
                <span className="txa-picture">
                  <TextAreaPicture text="Message" count={0} />
                </span>
              ),
              text: 'Use the placeholder as the label. It disappears as people type, and its grey is hard to read.',
            },
            {
              tone: 'do',
              specimen: (
                <span className="txa-picture">
                  <TextAreaPicture state="error" text={SAMPLE.short} count={SAMPLE.short.length} />
                  <HintTextPicture icon={<InformationIcon />} state="error">{SAMPLE.error}</HintTextPicture>
                </span>
              ),
              text: 'Say what to fix in the Hint Text under an error.',
            },
            {
              tone: 'dont',
              specimen: (
                <span className="txa-picture">
                  <TextAreaPicture text={SAMPLE.short} count={SAMPLE.short.length} max={20000} />
                </span>
              ),
              text: 'Count against a limit no one will reach. Turn the counter off instead.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="How it works by keyboard and with a screen reader, and the colour pairs below AA.">
        <ul className="txa-notes">
          <li>It is a native text area: Tab moves into it, Enter starts a new line, and Tab moves on. Its Label names it.</li>
          <li>The Hint Text and the counter both describe it: a screen reader reads the hint and “0 of 200 characters” with the field.</li>
          <li>An error marks it invalid, and its message is read with it. The red edge is never the only sign.</li>
          <li>The resize grip is a picture, hidden from screen readers. Dragging the corner is a mouse and touch extra: the text scrolls inside the box at its first height.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for text (1.4.3), and 3:1 for the edge, the grip and the focus ring (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Text Area" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="txa-built">
          <p>
            <b>UI SDK's Textarea</b> (<code>Textarea</code> from <code>@ui-sdk/react/textarea</code>) inside <b>UI SDK's Field</b> (<code>@ui-sdk/react/field</code>). Every behaviour below is UI SDK's or the browser's, unchanged.
          </p>
          <ul>
            <li><b>A native text area.</b> Typing, pasting, undo, spelling checks and the phone's keyboard work as the browser does them.</li>
            <li><b>Joins its field.</b> The field's Label names it, its Hint Text and counter describe it, its disabled and invalid reach it, and its errors show after a submit.</li>
            <li><b>The limit holds.</b> <code>maxLength</code> stops typing and pasting past it.</li>
            <li><b>Controlled or not.</b> Give it <code>value</code> and <code>onValueChange</code>, or a <code>defaultValue</code>.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the box, its six states, the <a href={hrefFor('character-counter')} onClick={onLinkClick}>Character Counter</a> in the corner, counting for you, and the field's spacing. A press on the box's padding or the counter puts the caret in the text. What the Figma file doesn't show is listed under <a href={hrefFor('text-area', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Text Area does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="txa-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="txa-picture" role="img" aria-label="Text Area, in error, with focus">
                <TextAreaPicture state="error-focus" text={SAMPLE.short} count={SAMPLE.short.length} />
              </span>
            </div>
            <div>
              <h3>Error while typing</h3>
              <p>Figma draws Error and Focus apart. Typing in a field in error keeps its red edge and adds the red focus ring, as the Text Input does, so it still says something is wrong while people fix it.</p>
              <p className="txa-added-how">Type in the Error sample under States to see it.</p>
            </div>
          </li>
          <li className="txa-added-text">
            <div>
              <h3>Resizing by the corner</h3>
              <p>Figma draws the grip but can't drag it. Here the box grows taller from its corner, never shorter than Figma's 112 px, and not while disabled or with <code>resizable</code> off.</p>
            </div>
          </li>
          <li className="txa-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, as the Button's and the Text Input's, so on a phone a tapped field doesn't stay grey.</p>
            </div>
          </li>
          <li className="txa-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there a focused field gets an outline in the system's colours instead.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. TextArea takes every prop of UI SDK's Textarea too, like placeholder, value, defaultValue, onValueChange and rows.">
        <SpecTable
          caption="Text Area props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>maxLength</code>, <code>number</code>, 'The most characters it takes. The counter counts against it.'],
            [<code>counter</code>, <code>boolean</code>, 'Shows the Character Counter in the corner. Needs maxLength. Figma: Counter. Default true.'],
            [<code>resizable</code>, <code>boolean</code>, 'The box can be made taller from its corner, and the counter shows the grip. Default true.'],
            [<code>className</code>, <code>string</code>, 'A class for the box.'],
          ]}
        />
        <SpecTable
          caption="Text Area Field props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>name</code>, <code>string</code>, 'The name the text is sent under with a form.'],
            [<code>invalid</code>, <code>boolean</code>, 'Shows the field in error now (true), or never (false). Leave it out to show the browser’s checks after a submit.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the box and greys the counter and the Hint Text.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
