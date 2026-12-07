import { useState } from 'react'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { jsxAttr, jsxText } from '../../../design-system/playground-code.ts'
import { LinkButton, LinkButtonPicture } from '../../../../components/ui/LinkButton.tsx'
import { LabelDraft, LabelPicture } from '../components/LabelDraft.tsx'
import { TextInputDraft, TextInputField } from '../components/TextInputDraft.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import './label-page.css'

/* Sample content, in one place. Figma: "Label [1.1]" (266:2814), Base Components › Key Components. */
const SAMPLE = { label: 'Email address', sublabel: '(Optional)', action: 'Help?', placeholder: 'hello@alignui.com' }

/** What the Playground shows when it opens: Figma's own defaults (Required, Sublabel and Information on, Button off). */
const START = { label: SAMPLE.label, required: true, sublabel: true, sublabelText: SAMPLE.sublabel, info: true, action: false, disabled: false }
type Props = typeof START

/** The code for what the Playground shows, written from the same props, so the two can't drift apart. */
function codeOf(p: Props) {
  const label = p.label.trim() || 'Label'
  const sub = p.sublabelText.trim() || SAMPLE.sublabel
  const labelProps = [p.sublabel && `sublabel=${jsxAttr(sub)}`, p.info && 'info', p.action && `action={<LinkButton size="small" onClick={openHelp}>${SAMPLE.action}</LinkButton>}`].filter(Boolean)
  const imports = [`import { Label } from '@/components/ui/Label'`, `import { TextInput, TextInputField } from '@/components/ui/TextInput'`, p.action && `import { LinkButton } from '@/components/ui/LinkButton'`].filter(Boolean)
  if (p.disabled) labelProps.push('disabled')
  return `${imports.join('\n')}

<TextInputField name="email"${p.disabled ? ' disabled' : ''}>
  <Label${labelProps.length ? ` ${labelProps.join(' ')}` : ''}>${jsxText(label)}</Label>
  <TextInput type="email" placeholder="${SAMPLE.placeholder}"${p.required ? ' required' : ''} />
</TextInputField>`
}

function LabelPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Label playground"
      live={
        <TextInputField name="email" disabled={p.disabled} className="lbl-field">
          <LabelDraft
            disabled={p.disabled}
            sublabel={p.sublabel ? p.sublabelText.trim() || SAMPLE.sublabel : undefined}
            info={p.info}
            action={p.action ? <LinkButton size="small" disabled={p.disabled} render={<a href="#usage" />}>{SAMPLE.action}</LinkButton> : undefined}
          >
            {p.label.trim() || 'Label'}
          </LabelDraft>
          <TextInputDraft type="email" placeholder={SAMPLE.placeholder} required={p.required} autoComplete="off" />
        </TextInputField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundText label="Label" value={p.label} placeholder="Label" onChange={set('label')} />
          <PlaygroundSwitch label="Required" checked={p.required} onChange={set('required')} />
          <PlaygroundSwitch label="Sublabel" checked={p.sublabel} onChange={set('sublabel')} />
          <PlaygroundText label="Sublabel text" value={p.sublabelText} placeholder={SAMPLE.sublabel} onChange={set('sublabelText')} />
          <PlaygroundSwitch label="Information" checked={p.info} onChange={set('info')} />
          <PlaygroundSwitch label="Action" checked={p.action} onChange={set('action')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/* Every part Figma can turn on, alone and together, in both of its states. */
const PARTS = [
  { name: 'Label only', props: {} },
  { name: 'Required', props: { required: true } },
  { name: 'Sublabel', props: { sublabel: SAMPLE.sublabel } },
  { name: 'Information', props: { info: true } },
  { name: 'Action', props: { action: true } },
  { name: 'All on', props: { required: true, sublabel: SAMPLE.sublabel, info: true, action: true } },
] as const

function StateTable() {
  return (
    <div className="lbl-matrix">
      <table className="lbl-table">
        <caption className="ds-visually-hidden">Labels, every part, normal and disabled</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">Normal</th>
            <th scope="col">Disabled</th>
          </tr>
        </thead>
        <tbody>
          {PARTS.map((part) => (
            <tr key={part.name}>
              <th scope="row">{part.name}</th>
              {(['normal', 'disabled'] as const).map((state) => {
                const { action, ...rest } = part.props as { required?: boolean; sublabel?: string; info?: boolean; action?: boolean }
                return (
                  <td key={state} data-label={state === 'normal' ? 'Normal' : 'Disabled'}>
                    <span className="lbl-picture" role="img" aria-label={`${part.name}, ${state}`}>
                      <LabelPicture {...rest} state={state} action={action ? <LinkButtonPicture size="small" state={state === 'disabled' ? 'disabled' : 'default'}>{SAMPLE.action}</LinkButtonPicture> : undefined}>Label</LabelPicture>
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** The pairs to read: each part's colour at rest, drawn with the Label's own classes (disabled asks for no contrast, WCAG 1.4.3). */
function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <span className="al-label">
      <span className="al-label-text">
        <span className="al-label-name" data-check="text" data-what="Label" data-token="text/strong-950" data-on={on}>Label</span>
        <span className="al-label-required" data-shown="" data-check="text" data-what="Required mark" data-token="primary-base" data-on={on}>*</span>
        <span className="al-label-sublabel" data-check="text" data-what="Sublabel" data-token="text/sub-600" data-on={on}>{SAMPLE.sublabel}</span>
      </span>
    </span>
  )
}

export function LabelPage() {
  return (
    <article className="dp-page lbl-page">
      <DocsPageHeader title="Label" lede="The name above a field: the label, a required mark, a sublabel like “(Optional)”, an information mark, and an action at the end of the row. It looks like AlignUI and is UI SDK's field label: a press on it focuses its field.">
        <CodeBlock code="import { Label } from '@/components/ui/Label'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Change the label, make its field required, turn the sublabel, the information mark and the action on or off, and disable the field. The code under it follows what you pick. Press the label: its field takes focus.">
        <LabelPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Both of Figma's states, live, then every part in both, as the Figma component draws them.">
        <StateGrid
          states={[
            {
              name: 'Normal',
              how: 'As it first renders. Press it to focus its field.',
              specimen: (
                <TextInputField name="states-normal" className="lbl-field">
                  <LabelDraft sublabel={SAMPLE.sublabel} info>Full name</LabelDraft>
                  <TextInputDraft placeholder="James Brown" autoComplete="off" />
                </TextInputField>
              ),
            },
            {
              name: 'Disabled',
              how: 'Give it disabled: every part turns grey. A press on a disabled field does nothing.',
              specimen: (
                <TextInputField name="states-disabled" disabled className="lbl-field">
                  <LabelDraft disabled sublabel={SAMPLE.sublabel} info>Full name</LabelDraft>
                  <TextInputDraft placeholder="James Brown" autoComplete="off" />
                </TextInputField>
              ),
            },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every part in both states</h3>
          <p>Pictures of each part Figma can turn on, alone and all together, normal and disabled. The action is a Small Gray Link Button, as Figma draws it.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which parts to turn on, and what to use instead.">
        <dl className="lbl-pick">
          <div>
            <dt>Label</dt>
            <dd>A short name for what goes in the field, like “Email address”. It names the field for screen readers and agents too.</dd>
          </div>
          <div>
            <dt>Required mark</dt>
            <dd>Shows by itself when the field's control is required, so the mark and the rule can't disagree. Use the required prop only for a label outside a field.</dd>
          </div>
          <div>
            <dt>Sublabel</dt>
            <dd>A word after the label, like “(Optional)” on the few fields people can skip when most are required. It is read as part of the name.</dd>
          </div>
          <div>
            <dt>Information</dt>
            <dd>A mark that says there is more to know about this field. It is a picture only: put what people need in a Hint Text under the field, where everyone reads it.</dd>
          </div>
          <div>
            <dt>Action</dt>
            <dd>One small thing to press at the end of the row, like a Link Button “Help?” or “Forgot password?”. It sits outside the label, so it keeps its own name and a press on it never focuses the field.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Name every text field, select and text area, above it.', 'Mark the fields people can skip, or the ones they must fill.']}
          avoid={['Say how to fill the field: use a Hint Text under it.', 'Name a checkbox, radio or switch beside it: their own label parts come with those components.', 'Stand in for the label inside the field: a placeholder disappears as people type.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-short" className="lbl-field">
                  <LabelDraft>Email address</LabelDraft>
                  <TextInputDraft type="email" placeholder={SAMPLE.placeholder} autoComplete="off" />
                </TextInputField>
              ),
              text: 'Keep the label to the name of what goes in the field.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-long" className="lbl-field">
                  <LabelDraft>Enter the email address you use for work</LabelDraft>
                  <TextInputDraft type="email" placeholder={SAMPLE.placeholder} autoComplete="off" />
                </TextInputField>
              ),
              text: 'Write instructions in the label. They make the name long for screen readers; put them in a Hint Text.',
            },
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-optional" className="lbl-field">
                  <LabelDraft sublabel={SAMPLE.sublabel}>Company</LabelDraft>
                  <TextInputDraft placeholder="Apex Financial" autoComplete="off" />
                </TextInputField>
              ),
              text: 'Mark the few fields people can skip with “(Optional)” when most are required.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-both" className="lbl-field">
                  <LabelDraft sublabel={SAMPLE.sublabel}>Company</LabelDraft>
                  <TextInputDraft placeholder="Apex Financial" required autoComplete="off" />
                </TextInputField>
              ),
              text: 'Show the required mark and “(Optional)” on one field. They say opposite things.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a press does, what a screen reader hears, and the colour pairs below AA.">
        <ul className="lbl-notes">
          <li>A press on the label focuses its field, as a native label does. It takes no focus itself, so Tab skips it.</li>
          <li>The label and the sublabel are the field's name: a screen reader hears “Email address (Optional), edit text”. The required mark is hidden from screen readers; the control's own required says it (“required”).</li>
          <li>The information mark is hidden from screen readers. Anything it stands for must be said in text people can read, like a Hint Text.</li>
          <li>The action sits beside the label, not inside it, so it keeps its own name, takes its own focus, and a press on it never focuses the field.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for text against the page (1.4.3). The information mark is a picture hidden from screen readers, so its colour is not read here. Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Label" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="lbl-built">
          <p>
            <b>UI SDK's Field label</b> (<code>FieldLabel</code> from <code>@ui-sdk/react/field</code>), which is UI SDK's Label inside a Field. Outside a Field, given <code>htmlFor</code>, it is UI SDK's Label (<code>@ui-sdk/react/label</code>). Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Names its control.</b> It is a native <code>&lt;label&gt;</code> tied to the field's control, so the control's name is the label's text.</li>
            <li><b>A press reaches the control.</b> Pressing it focuses a text field, as a native label does.</li>
            <li><b>Follows its field.</b> The field marks it required when its control is required. A disabled field leaves the label's look alone: Figma's Text Input and Text Area draw it Normal, so give the label <code>disabled</code> where you want it grey.</li>
          </ul>
          <p>
            <b>AlignUI adds the look and the parts:</b> the required mark, the sublabel, the information mark and the action, their colours and spacing, from the AlignUI tokens and text styles. The action is any component you pass, like a <a href={hrefFor('link-button')} onClick={onLinkClick}>Link Button</a>. One thing the Figma file can't show is listed under <a href={hrefFor('label', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Label does that the AlignUI Figma file doesn't draw or do.">
        <ul className="lbl-added">
          <li>
            <h3>The required mark follows the control</h3>
            <p>Figma turns the mark on by hand. Here, inside a field, it shows by itself when the control is required, from UI SDK's field state, so the mark and the rule never disagree. Outside a field, the required prop shows it.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Label props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label text, and the control’s name. Figma: Edit Label. Required.'],
            [<code>sublabel</code>, <code>ReactNode</code>, 'Text after the label, like “(Optional)”, read as part of the name. Figma: Sublabel and Edit Sublabel.'],
            [<code>info</code>, <code>boolean</code>, 'Shows the information mark, hidden from screen readers. Figma: Information.'],
            [<code>action</code>, <code>ReactNode</code>, 'Something to press at the end of the row, like a Small Link Button. Figma: Button.'],
            [<code>required</code>, <code>boolean</code>, 'Shows the required mark outside a field. Inside one, it shows when the control is required. Figma: Required.'],
            [<code>htmlFor</code>, <code>string</code>, 'Outside a field: the id of the control it names.'],
            [<code>disabled</code>, <code>boolean</code>, 'The Disabled look. A disabled field leaves its label Normal, as Figma’s Text Input and Text Area draw it. Figma: State.'],
            [<code>className</code>, <code>string</code>, 'A class for the row.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
