import type { CheckedState } from '@ui-sdk/react/checkbox'
import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr, jsxText } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Badge } from '../../../components/ui/Badge.tsx'
import { LinkButton, LinkButtonPicture } from '../../../components/ui/LinkButton.tsx'
import { CheckboxLabel, CheckboxLabelPicture } from '../../../components/ui/CheckboxLabel.tsx'
import './checkbox-label-page.css'

/* Sample content, in one place. Figma: "Checkbox Label [1.1]" (231:4897), Checkbox page; it shows "Label (Sublabel) NEW". */
const SAMPLE = {
  label: 'Email me product news',
  sublabel: '(Optional)',
  badge: 'New',
  description: 'A short email when we ship something, about once a month. Unsubscribe anytime.',
  action: 'See an example',
  terms: 'I agree to the Terms and Privacy Policy',
  termsAction: 'Read the terms',
  narrow: 'Share my usage data with the team',
  narrowDescription: 'So they can improve search.',
  narrowAction: 'How we use your usage data',
  long: 'Share my usage data with the team so they can improve search, sorting and the suggestions in every workspace',
  figma: { label: 'Label', sublabel: '(Sublabel)', badge: 'NEW', description: 'Insert the checkbox description here.', action: 'Link Button' },
}

type Checked = 'unchecked' | 'checked' | 'indeterminate'
const CHECKED: { value: Checked; label: string; state: CheckedState }[] = [
  { value: 'unchecked', label: 'Unchecked', state: false },
  { value: 'checked', label: 'Checked', state: true },
  { value: 'indeterminate', label: 'Indeterminate', state: 'indeterminate' },
]
const toChecked = (s: CheckedState): Checked => (s === 'indeterminate' ? 'indeterminate' : s ? 'checked' : 'unchecked')

/** What the Playground shows when it opens: Figma's defaults (unchecked, no description, not flipped; Sublabel, Badge and Link Button on, the link drawn only once Description is on). */
const START = { label: '', checked: 'unchecked' as Checked, sublabel: true, badge: true, description: false, action: true, flip: false, disabled: false }
type Props = typeof START

const badgeOf = (disabled?: boolean) => <Badge variant="light" color="blue" size="small" disabled={disabled}>{SAMPLE.badge}</Badge>
const actionOf = (disabled?: boolean) => <LinkButton variant="primary" size="small" disabled={disabled}>{SAMPLE.action}</LinkButton>

function codeOf(p: Props) {
  const label = p.label.trim() || SAMPLE.label
  const state = CHECKED.find((c) => c.value === p.checked)!.state
  const props = [
    state === true && 'defaultChecked',
    state === 'indeterminate' && 'defaultChecked="indeterminate"',
    p.sublabel && `sublabel=${jsxAttr(SAMPLE.sublabel)}`,
    p.badge && `badge={<Badge variant="light" color="blue"${p.disabled ? ' disabled' : ''}>${SAMPLE.badge}</Badge>}`,
    p.description && `description=${jsxAttr(SAMPLE.description)}`,
    p.description && p.action && `action={<LinkButton variant="primary" size="small"${p.disabled ? ' disabled' : ''}>${SAMPLE.action}</LinkButton>}`,
    p.flip && 'flip',
    p.disabled && 'disabled',
    'name="news"',
  ].filter(Boolean)
  const imports = [
    `import { CheckboxLabel } from '@/components/ui/CheckboxLabel'`,
    p.badge && `import { Badge } from '@/components/ui/Badge'`,
    p.description && p.action && `import { LinkButton } from '@/components/ui/LinkButton'`,
  ].filter(Boolean)
  return `${imports.join('\n')}\n\n<CheckboxLabel\n${props.map((x) => `  ${x}`).join('\n')}\n>\n  ${jsxText(label)}\n</CheckboxLabel>`
}

function LabelPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Checkbox Label playground"
      live={
        <CheckboxLabel
          className="cbl-sample"
          name="playground-news"
          checked={CHECKED.find((c) => c.value === p.checked)!.state}
          onCheckedChange={(next) => set('checked')(toChecked(next))}
          sublabel={p.sublabel ? SAMPLE.sublabel : undefined}
          badge={p.badge ? badgeOf(p.disabled) : undefined}
          description={p.description ? SAMPLE.description : undefined}
          action={p.action ? actionOf(p.disabled) : undefined}
          flip={p.flip}
          disabled={p.disabled}
        >
          {p.label.trim() || SAMPLE.label}
        </CheckboxLabel>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundText label="Label" value={p.label} placeholder={SAMPLE.label} onChange={set('label')} />
          <PlaygroundSelect label="Checked" value={p.checked} options={CHECKED} onChange={set('checked')} />
          <PlaygroundSwitch label="Sublabel" checked={p.sublabel} onChange={set('sublabel')} />
          <PlaygroundSwitch label="Badge" checked={p.badge} onChange={set('badge')} />
          <PlaygroundSwitch label="Description" checked={p.description} onChange={set('description')} />
          <PlaygroundSwitch label="Link Button" checked={p.action} onChange={set('action')} />
          <PlaygroundSwitch label="Flip" checked={p.flip} onChange={set('flip')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Figma's eight variants: unchecked and checked, description off and on, flipped or not, with Figma's own text. */
function VariantTable() {
  const f = SAMPLE.figma
  const rows = [
    { name: 'Description off', description: false },
    { name: 'Description on', description: true },
  ]
  const cols = [
    { name: 'Unchecked', checked: false, flip: false },
    { name: 'Checked', checked: true, flip: false },
    { name: 'Unchecked, flipped', checked: false, flip: true },
    { name: 'Checked, flipped', checked: true, flip: true },
  ]
  return (
    <ul className="cbl-variants">
      {rows.flatMap((r) =>
        cols.map((c) => (
          <li key={`${r.name}-${c.name}`}>
            <span className="cbl-picture" role="img" aria-label={`Checkbox Label, ${c.name.toLowerCase()}, ${r.name.toLowerCase()}`}>
              <CheckboxLabelPicture
                checked={c.checked}
                flip={c.flip}
                sublabel={f.sublabel}
                badge={<Badge variant="light" color="blue" size="small">{f.badge}</Badge>}
                description={r.description ? f.description : undefined}
                action={r.description ? <LinkButtonPicture variant="primary" size="small">{f.action}</LinkButtonPicture> : undefined}
              >
                {f.label}
              </CheckboxLabelPicture>
            </span>
            <span className="cbl-variant-name">{c.name} · {r.name.toLowerCase()}</span>
          </li>
        )),
      )}
    </ul>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <div>
      <span className="al-checkbox-label">
        <span className="al-checkbox-label-name" data-check="text" data-what="Label" data-token="text/strong-950" data-on={on}>Label</span>
        <span className="al-checkbox-label-sublabel" data-check="text" data-what="Sublabel" data-token="text/sub-600" data-on={on}>(Sublabel)</span>
        <span className="al-checkbox-label-description" data-check="text" data-what="Description" data-token="text/sub-600" data-on={on}>Description</span>
      </span>
    </div>
  )
}

export function CheckboxLabelPage() {
  return (
    <article className="dp-page cbl-page">
      <DocsPageHeader title="Checkbox Label" lede="A Checkbox with its label, for an option in a list or a yes to one thing, like agreeing to the terms. It can add a sublabel, a badge, a description and a link, with the box before the text or at the far end. It looks like AlignUI and behaves like UI SDK's Checkbox in a Field.">
        <CodeBlock code="import { CheckboxLabel } from '@/components/ui/CheckboxLabel'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Change the label, check it, turn each part on or off, flip it and disable it. The Link Button shows under a description, as Figma draws it, so turn Description on to see it. The code under it follows what you pick; press the box or the label, or Tab to it and press Space, to try it.">
        <LabelPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then Figma's eight variants with its own text.">
        <StateGrid
          states={[
            { name: 'Unchecked', how: 'As it first renders.', specimen: <CheckboxLabel name="state-unchecked" sublabel={SAMPLE.sublabel}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'Checked', how: 'Press the box or the label, or Tab to it and press Space.', specimen: <CheckboxLabel name="state-checked" defaultChecked sublabel={SAMPLE.sublabel}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'Hover and focus', how: 'Point at the box with a mouse, or Tab to it: the box shows the Checkbox’s Hover or Focused look.', specimen: <CheckboxLabel name="state-focus" badge={badgeOf()}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'With description and link', how: 'The label turns Medium, the description sits under it and the link under that.', specimen: <CheckboxLabel name="state-description" description={SAMPLE.description} action={actionOf()}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'Flipped', how: 'The box at the far end of the row.', specimen: <CheckboxLabel className="cbl-sample" name="state-flip" flip defaultChecked sublabel={SAMPLE.sublabel}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'Disabled', how: 'Disable it: box and text grey, and Tab skips it (see Added beyond Figma).', specimen: <CheckboxLabel name="state-disabled" disabled defaultChecked sublabel={SAMPLE.sublabel} badge={badgeOf(true)}>{SAMPLE.label}</CheckboxLabel> },
            { name: 'Long label', how: 'A label longer than its row wraps; the box stays on the first line.', specimen: <CheckboxLabel name="state-long" sublabel={SAMPLE.sublabel}>{SAMPLE.long}</CheckboxLabel> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Figma's eight variants, with its own text: unchecked and checked, without and with a description, the box before the text and flipped. Hover, focus and disabled are the <a href={hrefFor('checkbox', 'state-table')} onClick={onLinkClick}>Checkbox's own</a>.</p>
          <VariantTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how to write it, and what to use instead.">
        <dl className="cbl-pick">
          <div>
            <dt>Label</dt>
            <dd>Say what checking it does, in a few words, as a statement: “Email me product news”, not “Newsletter?”. It names the box, so a screen reader reads it with the box's state.</dd>
          </div>
          <div>
            <dt>Sublabel and badge</dt>
            <dd>A sublabel for a short aside, like “(Optional)”; a <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a>, Light, Blue, Small, for one word like New. Both are read as part of the name, so keep them short.</dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>One or two short lines on what follows from checking it. It is read after the name.</dd>
          </div>
          <div>
            <dt>Link</dt>
            <dd>A <a href={hrefFor('link-button')} onClick={onLinkClick}>Link Button</a>, Primary, Small, under the description, for more detail, like the terms. It shows only with a description, as Figma draws it. Make it a real link when it opens a page. It is its own tab stop, and pressing it never checks the box.</dd>
          </div>
          <div>
            <dt>Flip</dt>
            <dd>The box at the far end, for settings lists where the text leads. Keep one side across a list.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Offer one option among several in a list, each with its own label.', 'Ask for one yes that takes effect when a form is sent, like agreeing to the terms on sign-up.', 'Explain an option in a line under it, with a link for the rest.']}
          avoid={['Pick exactly one option: use a Radio.', 'Turn a setting on or off at once: use a Switch.', 'Make a whole card the option: use the Checkbox Card.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: <CheckboxLabel className="cbl-sample" name="do-terms" required action={<LinkButton variant="primary" size="small">{SAMPLE.termsAction}</LinkButton>} description="We keep your data in the EU and never sell it.">{SAMPLE.terms}</CheckboxLabel>,
              text: 'Put the link to the terms under its description, as its own control.',
            },
            {
              tone: 'dont',
              specimen: <CheckboxLabel className="cbl-sample" name="dont-terms">I have read and agree to everything in the Terms of Service, the Privacy Policy, the Cookie Policy and the Acceptable Use Policy</CheckboxLabel>,
              text: 'Pack every document into the label. It becomes the box’s whole name, read every time.',
            },
            {
              tone: 'do',
              specimen: <CheckboxLabel className="cbl-sample" name="do-short" sublabel={SAMPLE.sublabel}>{SAMPLE.label}</CheckboxLabel>,
              text: 'Say what checking it does.',
            },
            {
              tone: 'dont',
              specimen: <CheckboxLabel className="cbl-sample" name="dont-negative">Don’t email me product news</CheckboxLabel>,
              text: 'Word it as a “don’t”: checking a box to say no makes people stop and think twice.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Checkbox Label keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves to the box, then to the link when there is one. A disabled row is skipped (its link keeps its own state).'],
            [<kbd>Space</kbd>, 'Checks or unchecks the box. A mixed one becomes checked.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the box. On the link, follows it.'],
          ]}
        />
        <ul className="cbl-notes">
          <li>The label, sublabel and badge are the box's name, through UI SDK's Field: “Email me product news (Optional) New, checkbox, not checked”. The description is its description, read after it.</li>
          <li>Pressing the label toggles the box once; pressing the description or the space beside the text does nothing, as UI SDK's Field.</li>
          <li>Flip moves the box only on screen: it stays first in the reading and tab order, so the name is still heard with it.</li>
          <li>The box is 20 px, under WCAG 2.2's 24 px (2.5.8), but the label beside it can be pressed too, so the target is the box and its label together.</li>
          <li>The Badge's and the Link Button's own colour pairs are on their pages.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04). This reads the text, which needs 4.5:1 (1.4.3); the box's own pairs are on the <a href={hrefFor('checkbox', 'contrast')} onClick={onLinkClick}>Checkbox page</a>. Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Checkbox Label" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="cbl-built">
          <p>
            <b>UI SDK's Checkbox in a Field</b> (<code>@ui-sdk/react/checkbox</code>, <code>@ui-sdk/react/field</code>): the AlignUI <a href={hrefFor('checkbox')} onClick={onLinkClick}>Checkbox</a>, Medium, with the field's label and description. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Named by its label.</b> FieldLabel names the box and a press on it toggles the box; FieldDescription describes it.</li>
            <li><b>Everything the Checkbox does.</b> Three states, Space and presses, forms (<code>name</code>, <code>value</code>, <code>required</code>, reset), read-only, and a place in a <code>CheckboxGroup</code>, as Select all with <code>parent</code> or as one of the list with <code>value</code>.</li>
            <li><b>Disabled reaches every part.</b> A disabled field disables the box and marks the label and description, which take the disabled look.</li>
            <li><b>Readable by agents.</b> In development the box joins UI SDK's agent bridge by its label, so an agent can find it by what it says, read it and check it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the row, its spacing and text styles, the <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a> and the <a href={hrefFor('link-button')} onClick={onLinkClick}>Link Button</a> in their places, and Flip. Things the Figma file doesn't draw are listed under <a href={hrefFor('checkbox-label', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Checkbox Label does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="cbl-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbl-picture" role="img" aria-label="Checkbox Label, disabled and checked">
                <CheckboxLabelPicture state="disabled" checked sublabel={SAMPLE.sublabel} badge={<Badge variant="light" color="blue" size="small" disabled>{SAMPLE.badge}</Badge>} description={SAMPLE.description}>{SAMPLE.label}</CheckboxLabelPicture>
              </span>
            </div>
            <div>
              <h3>Disabled</h3>
              <p>Figma draws the row enabled only. Disabled, the box takes the Checkbox's Disabled look and the label, sublabel and description turn text/disabled-300, the <a href={hrefFor('label')} onClick={onLinkClick}>Label</a>'s disabled look. Give the Badge and the Link Button <code>disabled</code> too: they are yours to pass in.</p>
              <p className="cbl-added-how">Turn on Disabled in the Playground.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbl-picture" role="img" aria-label="Checkbox Label, indeterminate">
                <CheckboxLabelPicture checked="indeterminate">Select all</CheckboxLabelPicture>
              </span>
            </div>
            <div>
              <h3>Indeterminate</h3>
              <p>Figma's row is checked or unchecked. The Checkbox inside it can be mixed, so a Checkbox Label can be a list's Select all, with <code>parent</code> in a <code>CheckboxGroup</code>.</p>
              <p className="cbl-added-how">Pick Indeterminate in the Playground, or see the list on the Checkbox page.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="cbl-picture cbl-picture-narrow" role="img" aria-label="Checkbox Label in a narrow row: the label, the description and the link each wrap">
                <CheckboxLabelPicture sublabel={SAMPLE.sublabel} badge={<Badge variant="light" color="blue" size="small">{SAMPLE.badge}</Badge>} description={SAMPLE.narrowDescription} action={<LinkButtonPicture variant="primary" size="small">{SAMPLE.narrowAction}</LinkButtonPicture>}>{SAMPLE.narrow}</CheckboxLabelPicture>
              </span>
            </div>
            <div>
              <h3>Long labels wrap</h3>
              <p>Figma's label and link are one line each. A longer label wraps under itself, the sublabel and badge follow it, and the box stays beside the first line. A Link Button, one line everywhere else, wraps here too, so a narrow row never runs off the screen.</p>
              <p className="cbl-added-how">See Long label under States, or make the window narrow with Description on in the Playground.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first six are AlignUI's; the rest are UI SDK's Checkbox's own, passed to the box.">
        <SpecTable
          caption="Checkbox Label props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label, and the box’s name. Figma: Edit Label.'],
            [<code>sublabel</code>, <code>ReactNode</code>, 'A short aside after the label, like “(Optional)”. Part of the name. Figma: Sublabel.'],
            [<code>badge</code>, <code>ReactNode</code>, 'A Badge after the label (Light, Blue, Small in Figma). Part of the name. Figma: Badge.'],
            [<code>description</code>, <code>ReactNode</code>, 'A line or two under the label, read as its description. Turns the label Medium. Figma: Description.'],
            [<code>action</code>, <code>ReactNode</code>, 'A Link Button under the description (Primary, Small in Figma), shown only with a description. Its own tab stop. Figma: Link Button.'],
            [<code>flip</code>, <code>boolean</code>, 'The box at the far end of the row. Figma: Flip.'],
            [<code>checked</code>, <code>boolean | "indeterminate"</code>, 'Whether it is checked, for a controlled box. Figma: Active.'],
            [<code>defaultChecked</code>, <code>boolean | "indeterminate"</code>, 'Whether it starts checked. A form reset returns to it.'],
            [<code>onCheckedChange</code>, <code>(checked, details) =&gt; void</code>, 'Runs when a press, Space, a reset or a controller changes it, with why.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the box and greys the text (Added beyond Figma).'],
            [<code>readOnly</code>, <code>boolean</code>, 'Focusable and submitted, but presses don’t change it.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form until it is checked.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under.'],
            [<code>value</code>, <code>string</code>, 'What it submits while checked, and its value in a CheckboxGroup. Default "on".'],
            [<code>form</code>, <code>string</code>, 'The id of a form to join, when it isn’t inside it.'],
            [<code>parent</code>, <code>boolean</code>, 'Makes it its CheckboxGroup’s Select all.'],
            [<code>controller</code>, <code>CheckboxController</code>, <>Toggles, reads or sets it from elsewhere. Create one with <code>createCheckboxController()</code>.</>],
          ]}
        />
      </DocsSection>
    </article>
  )
}
