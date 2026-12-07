import { useState } from 'react'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { jsxText } from '../../../design-system/playground-code.ts'
import { Button } from '../../../../components/ui/Button.tsx'
import { HintTextDraft, HintTextErrorDraft, HintTextPicture } from '../components/HintTextDraft.tsx'
import { LabelDraft } from '../components/LabelDraft.tsx'
import { TextInputDraft, TextInputField } from '../components/TextInputDraft.tsx'
import { InformationIcon } from '../components/field-icons.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import './hint-text-page.css'

/* Sample content, in one place. Figma: "Hint Text [1.1]" (266:5284), Base Components › Key Components. */
const SAMPLE = { hint: 'We’ll send the receipt here.', error: 'Enter an email address like hello@alignui.com.', label: 'Email address', placeholder: 'hello@alignui.com' }

type State = 'default' | 'error' | 'disabled'
const STATES: { value: State; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'error', label: 'Error' },
  { value: 'disabled', label: 'Disabled' },
]

/** What the Playground shows when it opens: Figma's own default (Default, with its icon). */
const START = { text: SAMPLE.hint, icon: true, state: 'default' as State }
type Props = typeof START

function codeOf(p: Props) {
  const text = p.text.trim() || SAMPLE.hint
  const icon = p.icon ? ' icon={<InformationIcon />}' : ''
  return `import { HintText } from '@/components/ui/HintText'
import { Label } from '@/components/ui/Label'
import { TextInput, TextInputField } from '@/components/ui/TextInput'

${p.icon ? '// InformationIcon stands for your own icon component (AlignUI’s icons are Remix Icon).\n' : ''}<TextInputField name="email"${p.state === 'error' ? ' invalid' : p.state === 'disabled' ? ' disabled' : ''}>
  <Label>${SAMPLE.label}</Label>
  <TextInput type="email" placeholder="${SAMPLE.placeholder}" />
  <HintText${icon}>${jsxText(text)}</HintText>
</TextInputField>`
}

function HintPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Hint Text playground"
      live={
        <TextInputField name="email" invalid={p.state === 'error' ? true : undefined} disabled={p.state === 'disabled'} className="hnt-field">
          <LabelDraft>{SAMPLE.label}</LabelDraft>
          <TextInputDraft type="email" placeholder={SAMPLE.placeholder} autoComplete="off" />
          <HintTextDraft icon={p.icon ? <InformationIcon /> : undefined}>{p.text.trim() || SAMPLE.hint}</HintTextDraft>
        </TextInputField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="State" value={p.state} options={STATES} onChange={set('state')} />
          <PlaygroundText label="Hint" value={p.text} placeholder={SAMPLE.hint} onChange={set('text')} />
          <PlaygroundSwitch label="Icon" checked={p.icon} onChange={set('icon')} />
        </>
      }
    />
  )
}

/** A real form: the error shows once Subscribe finds the field empty or not an email, and goes as it is fixed. */
function ErrorSample() {
  return (
    <form className="hnt-form" noValidate={false} onSubmit={(e) => e.preventDefault()}>
      <TextInputField name="receipt-email" className="hnt-field">
        <LabelDraft>{SAMPLE.label}</LabelDraft>
        <TextInputDraft type="email" required placeholder={SAMPLE.placeholder} autoComplete="off" />
        <HintTextErrorDraft match="valueMissing" icon={<InformationIcon />}>Enter your email address.</HintTextErrorDraft>
        <HintTextErrorDraft match="typeMismatch" icon={<InformationIcon />}>{SAMPLE.error}</HintTextErrorDraft>
      </TextInputField>
      <Button size="small">Subscribe</Button>
    </form>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <>
      <span className="al-hint-text">
        <span className="al-hint-text-icon" data-check="icon" data-what="Icon, default" data-token="icon/soft-400" data-on={on}><InformationIcon /></span>
        <span className="al-hint-text-label" data-check="text" data-what="Hint, default" data-token="text/sub-600" data-on={on}>Hint</span>
      </span>
      <span className="al-hint-text" data-error="">
        <span className="al-hint-text-icon" data-check="icon" data-what="Icon, error" data-token="state/error/base" data-on={on}><InformationIcon /></span>
        <span className="al-hint-text-label" data-check="text" data-what="Hint, error" data-token="state/error/base" data-on={on}>Hint</span>
      </span>
    </>
  )
}

export function HintTextPage() {
  return (
    <article className="dp-page hnt-page">
      <DocsPageHeader title="Hint Text" lede="The line under a field: help to fill it, or what went wrong. An optional icon and one line of text that turns red while its field is in error and grey while it is disabled. It looks like AlignUI and is UI SDK's field description and error.">
        <CodeBlock code="import { HintText, HintTextError } from '@/components/ui/HintText'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a state, change the hint, and turn its icon on or off. The state is its field's: Error marks the field invalid, Disabled disables it. The code under it follows what you pick.">
        <HintPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Figma's three states, live, then a real error message, then each state as a picture.">
        <StateGrid
          states={[
            {
              name: 'Default',
              how: 'As it first renders.',
              specimen: <TextInputField name="hint-default" className="hnt-field"><TextInputDraft aria-label={SAMPLE.label} placeholder={SAMPLE.placeholder} autoComplete="off" /><HintTextDraft icon={<InformationIcon />}>{SAMPLE.hint}</HintTextDraft></TextInputField>,
            },
            {
              name: 'Error',
              how: 'Mark the field invalid: the hint and its icon turn red.',
              specimen: <TextInputField name="hint-error" invalid className="hnt-field"><TextInputDraft aria-label={SAMPLE.label} placeholder={SAMPLE.placeholder} autoComplete="off" /><HintTextDraft icon={<InformationIcon />}>{SAMPLE.hint}</HintTextDraft></TextInputField>,
            },
            {
              name: 'Disabled',
              how: 'Disable the field: the hint turns grey.',
              specimen: <TextInputField name="hint-disabled" disabled className="hnt-field"><TextInputDraft aria-label={SAMPLE.label} placeholder={SAMPLE.placeholder} autoComplete="off" /><HintTextDraft icon={<InformationIcon />}>{SAMPLE.hint}</HintTextDraft></TextInputField>,
            },
          ]}
        />
        <div className="dp-example">
          <h3>An error message</h3>
          <p>HintTextError shows only once the field is invalid, for the problem it names. Press Subscribe with the field empty, then type something that isn't an email: each message shows in turn, the first invalid field takes focus, and the message goes as you fix it.</p>
          <div className="dp-stage" data-size="small"><ErrorSample /></div>
        </div>
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state, with the icon and without, as Figma draws them.</p>
          <div className="hnt-matrix">
            {STATES.map((s) => (
              <div key={s.value} className="hnt-matrix-row">
                <p>{s.label}</p>
                <span className="hnt-pictures" role="img" aria-label={`${s.label}, with the icon, and without`}>
                  <HintTextPicture state={s.value} icon={<InformationIcon />}>This is a hint text to help user.</HintTextPicture>
                  <HintTextPicture state={s.value}>This is a hint text to help user.</HintTextPicture>
                </span>
              </div>
            ))}
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which part, and what to use instead.">
        <dl className="hnt-pick">
          <div>
            <dt>HintText</dt>
            <dd>Help that is always true of the field, like the format it takes or what it's used for. It turns red with its field, so a hint about the format becomes the reason for the error.</dd>
          </div>
          <div>
            <dt>HintTextError</dt>
            <dd>A message for one problem, like “Enter your email address.” for an empty required field. It shows only while the field has that problem. Use one per problem, with match.</dd>
          </div>
          <div>
            <dt>Icon</dt>
            <dd>Optional, 16 px, at the start of the first line. It is hidden from screen readers, so the text says it all.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Say how to fill a field, or why it is asked for.', 'Say what is wrong with a field, and how to fix it.']}
          avoid={['Name the field: use a Label.', 'Count the characters typed: use the Character Counter.', 'Say something about the whole form: use an alert above it.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: <span className="hnt-sample"><HintTextPicture state="error" icon={<InformationIcon />}>{SAMPLE.error}</HintTextPicture></span>,
              text: 'Say what went wrong and how to fix it.',
            },
            {
              tone: 'dont',
              specimen: <span className="hnt-sample"><HintTextPicture state="error" icon={<InformationIcon />}>Invalid input.</HintTextPicture></span>,
              text: 'Say only that something is wrong. People are left to guess the fix.',
            },
            {
              tone: 'do',
              specimen: <span className="hnt-sample"><HintTextPicture icon={<InformationIcon />}>Use at least 8 characters.</HintTextPicture></span>,
              text: 'Keep a hint true for the field as it is now.',
            },
            {
              tone: 'dont',
              specimen: <span className="hnt-sample"><HintTextPicture state="disabled" icon={<InformationIcon />}>Use at least 8 characters.</HintTextPicture></span>,
              text: 'Leave a hint about typing under a disabled field. Say why it is disabled, or leave the hint out.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="hnt-notes">
          <li>A screen reader reads the hint after the field's name, as its description. An error that shows is read the same way, and the field is marked invalid.</li>
          <li>The icon is hidden from screen readers. Red is never the only sign of an error: the field is marked invalid, and the message says what is wrong (1.4.1).</li>
          <li>An error from a submit moves focus to the first invalid field, and its message is read with it.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for the hint against the page (1.4.3), and 3:1 for the icon (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Hint Text" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="hnt-built">
          <p>
            <b>UI SDK's Field description and error</b> (<code>FieldDescription</code> and <code>FieldError</code> from <code>@ui-sdk/react/field</code>). HintText is the field's description; HintTextError is one of its errors. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Describes its control.</b> The field ties it to the control with <code>aria-describedby</code>, so it is read after the control's name.</li>
            <li><b>Follows its field.</b> The field marks it invalid and disabled with itself.</li>
            <li><b>Errors show when they should.</b> An error stays hidden until a submit finds the field invalid, or until you mark the field invalid; it updates as the value changes, and a form reset hides it. With no text of its own it shows the browser's message.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the icon, the text style and the three states' colours, from the AlignUI tokens. It sits under a <a href={hrefFor('text-input')} onClick={onLinkClick}>Text Input</a>, 4 px below it. One thing the Figma file doesn't draw is listed under <a href={hrefFor('hint-text', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Hint Text does that the AlignUI Figma file doesn't draw or do.">
        <ul className="hnt-added">
          <li>
            <h3>An error message of its own</h3>
            <p>Figma's Error state turns the hint red. HintTextError is the same look for a message that shows only for one problem, from UI SDK's field errors, so a field can keep its hint and still say exactly what went wrong. See it under States › An error message.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. HintText and HintTextError share the first two.">
        <SpecTable
          caption="Hint Text props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The hint or the message. Figma: Edit Hint Text. Leave it out on HintTextError to show the browser’s message.'],
            [<code>icon</code>, <code>ReactNode</code>, 'A 16 px icon before it, hidden from screen readers. Figma: Left Icon and Pick Left.'],
            [<code>match</code>, <code>boolean | ValidityKey</code>, <>HintTextError only: when it shows. <code>"valueMissing"</code>, <code>"typeMismatch"</code> and the like for that problem; <code>true</code> always while the field is invalid. Without it, any problem shows it.</>],
            [<code>className</code>, <code>string</code>, 'A class for the line.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
