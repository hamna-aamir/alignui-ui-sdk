import { RadioGroup } from '@ui-sdk/react/radio'
import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr, jsxText } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { Badge } from '../../../components/ui/Badge.tsx'
import { LinkButton, LinkButtonPicture } from '../../../components/ui/LinkButton.tsx'
import { RadioLabel, RadioLabelPicture } from '../../../components/ui/RadioLabel.tsx'
import './radio-label-page.css'

/* Sample content, in one place. Figma: "Radio Label [1.1]" (515:4282), Radio page; it shows "Label (Sublabel) NEW", and its Examples frame picks a diet. */
const SAMPLE = {
  group: 'Choose your dietary preference',
  value: 'vegan',
  label: 'Vegan',
  sublabel: '(Gluten-free)',
  badge: 'New',
  description: 'No meat, fish, eggs or dairy, and nothing made with wheat.',
  action: 'See the menu',
  diets: [
    { value: 'veggie', label: 'Veggie', description: 'No meat or fish.' },
    { value: 'halal', label: 'Halal', description: 'Halal meat, and no pork.' },
    { value: 'vegan', label: 'Vegan', description: 'No meat, fish, eggs or dairy.' },
  ],
  speeds: [
    { value: 'standard', label: 'Standard', description: 'Free, in 5 to 7 days.' },
    { value: 'express', label: 'Express', description: '$9, in 2 days.' },
  ],
  speedAction: 'Delivery times',
  crammed: 'Express: $9, in 2 days when you order before noon, or 3 days after',
  themes: ['Light', 'Dark', 'Same as the system'],
  narrow: 'Vegan, with no gluten at all',
  narrowDescription: 'Made in a separate kitchen.',
  narrowAction: 'How we keep it separate',
  long: 'Vegan, with nothing made with wheat, barley or rye, cooked in a kitchen kept apart from the others',
  figma: { label: 'Label', sublabel: '(Sublabel)', badge: 'NEW', description: 'Insert the checkbox description here.', action: 'Link Button' },
}

/** What the Playground shows when it opens: Figma's defaults (unchecked, no description, not flipped; Sublabel, Badge and Link Button on, the link drawn only once Description is on). */
const START = { label: '', checked: false, sublabel: true, badge: true, description: false, action: true, flip: false, disabled: false }
type Props = typeof START

const badgeOf = (disabled?: boolean) => <Badge variant="light" color="blue" size="small" disabled={disabled}>{SAMPLE.badge}</Badge>
const actionOf = (disabled?: boolean) => <LinkButton variant="primary" size="small" disabled={disabled}>{SAMPLE.action}</LinkButton>

function codeOf(p: Props) {
  const label = p.label.trim() || SAMPLE.label
  const group = [`aria-label=${jsxAttr(SAMPLE.group)}`, 'name="diet"', p.checked && `defaultValue="${SAMPLE.value}"`].filter(Boolean)
  const props = [
    `value="${SAMPLE.value}"`,
    p.sublabel && `sublabel=${jsxAttr(SAMPLE.sublabel)}`,
    p.badge && `badge={<Badge variant="light" color="blue"${p.disabled ? ' disabled' : ''}>${SAMPLE.badge}</Badge>}`,
    p.description && `description=${jsxAttr(SAMPLE.description)}`,
    p.description && p.action && `action={<LinkButton variant="primary" size="small"${p.disabled ? ' disabled' : ''}>${SAMPLE.action}</LinkButton>}`,
    p.flip && 'flip',
    p.disabled && 'disabled',
  ].filter(Boolean)
  const imports = [
    `import { RadioGroup } from '@ui-sdk/react/radio'`,
    `import { RadioLabel } from '@/components/ui/RadioLabel'`,
    p.badge && `import { Badge } from '@/components/ui/Badge'`,
    p.description && p.action && `import { LinkButton } from '@/components/ui/LinkButton'`,
  ].filter(Boolean)
  return `${imports.join('\n')}\n\n<RadioGroup ${group.join(' ')}>\n  <RadioLabel\n${props.map((x) => `    ${x}`).join('\n')}\n  >\n    ${jsxText(label)}\n  </RadioLabel>\n</RadioGroup>`
}

function LabelPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Radio Label playground"
      live={
        <RadioGroup className="rdl-sample" aria-label={SAMPLE.group} name="playground-diet" value={p.checked ? SAMPLE.value : null} onValueChange={(next) => set('checked')(next === SAMPLE.value)}>
          <RadioLabel
            value={SAMPLE.value}
            sublabel={p.sublabel ? SAMPLE.sublabel : undefined}
            badge={p.badge ? badgeOf(p.disabled) : undefined}
            description={p.description ? SAMPLE.description : undefined}
            action={p.action ? actionOf(p.disabled) : undefined}
            flip={p.flip}
            disabled={p.disabled}
          >
            {p.label.trim() || SAMPLE.label}
          </RadioLabel>
        </RadioGroup>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundText label="Label" value={p.label} placeholder={SAMPLE.label} onChange={set('label')} />
          <PlaygroundSwitch label="Checked" checked={p.checked} onChange={set('checked')} />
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

/** One live row in its own group, named for its state. */
function One({ name, checked, ...row }: { name: string; checked?: boolean } & Omit<Parameters<typeof RadioLabel>[0], 'value'>) {
  return (
    <RadioGroup className="rdl-one" aria-label={name} defaultValue={checked ? SAMPLE.value : undefined}>
      <RadioLabel value={SAMPLE.value} {...row} />
    </RadioGroup>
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
    <ul className="rdl-variants">
      {rows.flatMap((r) =>
        cols.map((c) => (
          <li key={`${r.name}-${c.name}`}>
            <span className="rdl-picture" role="img" aria-label={`Radio Label, ${c.name.toLowerCase()}, ${r.name.toLowerCase()}`}>
              <RadioLabelPicture
                checked={c.checked}
                flip={c.flip}
                sublabel={f.sublabel}
                badge={<Badge variant="light" color="blue" size="small">{f.badge}</Badge>}
                description={r.description ? f.description : undefined}
                action={r.description ? <LinkButtonPicture variant="primary" size="small">{f.action}</LinkButtonPicture> : undefined}
              >
                {f.label}
              </RadioLabelPicture>
            </span>
            <span className="rdl-variant-name">{c.name} · {r.name.toLowerCase()}</span>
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
      <span className="al-radio-label">
        <span className="al-radio-label-name" data-check="text" data-what="Label" data-token="text/strong-950" data-on={on}>Label</span>
        <span className="al-radio-label-sublabel" data-check="text" data-what="Sublabel" data-token="text/sub-600" data-on={on}>(Sublabel)</span>
        <span className="al-radio-label-description" data-check="text" data-what="Description" data-token="text/sub-600" data-on={on}>Description</span>
      </span>
    </div>
  )
}

export function RadioLabelPage() {
  return (
    <article className="dp-page rdl-page">
      <DocsPageHeader title="Radio Label" lede="A Radio with its label, for one option in a list where people pick one. It can add a sublabel, a badge, a description and a link, with the radio before the text or at the far end. It looks like AlignUI and behaves like UI SDK's Radio in a Field.">
        <CodeBlock code={`import { RadioGroup } from '@ui-sdk/react/radio'\nimport { RadioLabel } from '@/components/ui/RadioLabel'`} label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Change the label, check it, turn each part on or off, flip it and disable it. The Link Button shows under a description, as Figma draws it, so turn Description on to see it. The code under it follows what you pick; press the radio or the label, or Tab to it and press Space, to try it.">
        <LabelPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then Figma's eight variants with its own text.">
        <StateGrid
          states={[
            { name: 'Unchecked', how: 'As it first renders.', specimen: <One name="Unchecked" sublabel={SAMPLE.sublabel}>{SAMPLE.label}</One> },
            { name: 'Checked', how: 'Press the radio or the label, or Tab to it and press Space.', specimen: <One name="Checked" checked sublabel={SAMPLE.sublabel}>{SAMPLE.label}</One> },
            { name: 'Hover and focus', how: 'Point at the radio with a mouse, or Tab to it: the radio shows its Hover or Focused look.', specimen: <One name="Hover and focus" badge={badgeOf()}>{SAMPLE.label}</One> },
            { name: 'With description and link', how: 'The label turns Medium, the description sits under it and the link under that.', specimen: <One name="With description and link" description={SAMPLE.description} action={actionOf()}>{SAMPLE.label}</One> },
            { name: 'Flipped', how: 'The radio at the far end of the row.', specimen: <One name="Flipped" flip checked sublabel={SAMPLE.sublabel}>{SAMPLE.label}</One> },
            { name: 'Disabled', how: 'Disable it: radio and text grey, and Tab and the arrow keys skip it (see Added beyond Figma).', specimen: <One name="Disabled" disabled checked sublabel={SAMPLE.sublabel} badge={badgeOf(true)}>{SAMPLE.label}</One> },
            { name: 'Long label', how: 'A label longer than its row wraps; the radio stays on the first line.', specimen: <One name="Long label" sublabel={SAMPLE.sublabel}>{SAMPLE.long}</One> },
            {
              name: 'In a group',
              how: 'Pick one, then use the arrow keys: the choice moves with them, and Tab leaves the list.',
              specimen: (
                <RadioGroup className="rdl-list" aria-label="Your diet">
                  {SAMPLE.diets.map((d) => <RadioLabel key={d.value} value={d.value} description={d.description}>{d.label}</RadioLabel>)}
                </RadioGroup>
              ),
            },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Figma's eight variants, with its own text (its description line is the one Figma wrote for the Checkbox Label): unchecked and checked, without and with a description, the radio before the text and flipped. Hover, focus and disabled are the <a href={hrefFor('radio', 'state-table')} onClick={onLinkClick}>Radio's own</a>.</p>
          <VariantTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, how to write it, and what to use instead.">
        <dl className="rdl-pick">
          <div>
            <dt>Label</dt>
            <dd>Name the option itself, in a word or a few: “Vegan”, “Express”. It names the radio, so a screen reader reads it with the radio's state and the group's name.</dd>
          </div>
          <div>
            <dt>Sublabel and badge</dt>
            <dd>A sublabel for a short aside, like “(Gluten-free)”; a <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a>, Light, Blue, Small, for one word like New. Both are read as part of the name, so keep them short.</dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>One or two short lines on what picking it means, like a price or a time. It is read after the name.</dd>
          </div>
          <div>
            <dt>Link</dt>
            <dd>A <a href={hrefFor('link-button')} onClick={onLinkClick}>Link Button</a>, Primary, Small, under the description, for more detail. It shows only with a description, as Figma draws it. Make it a real link when it opens a page. It is its own Tab stop, and pressing it never checks the radio.</dd>
          </div>
          <div>
            <dt>Flip</dt>
            <dd>The radio at the far end, for settings lists where the text leads. Keep one side across a list.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Offer one option in a list where people pick one, each with its own label.', 'Explain each option in a line under it, like its price or time, with a link for the rest.', 'Pick one mode in a settings list, the radios at the far end.']}
          avoid={[
            <>Let people pick several: use the <a href={hrefFor('checkbox-label')} onClick={onLinkClick}>Checkbox Label</a>.</>,
            <>Turn a setting on or off at once: use a <a href={hrefFor('switch')} onClick={onLinkClick}>Switch</a>.</>,
            <>Make a whole card the option: use the <a href={hrefFor('radio-card')} onClick={onLinkClick}>Radio Card</a>.</>,
          ]}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <RadioGroup className="rdl-list rdl-sample" aria-label="Delivery speed, do" defaultValue="standard">
                  {SAMPLE.speeds.map((s, i) => (
                    <RadioLabel key={s.value} value={s.value} description={s.description} action={i === 1 ? <LinkButton variant="primary" size="small">{SAMPLE.speedAction}</LinkButton> : undefined}>{s.label}</RadioLabel>
                  ))}
                </RadioGroup>
              ),
              text: 'Name each option in its label, and put its price or time under it.',
            },
            {
              tone: 'dont',
              specimen: (
                <RadioGroup className="rdl-list rdl-sample" aria-label="Delivery speed, don't" defaultValue="standard">
                  <RadioLabel value="standard">Standard: free, in 5 to 7 days</RadioLabel>
                  <RadioLabel value="express">{SAMPLE.crammed}</RadioLabel>
                </RadioGroup>
              ),
              text: 'Pack the detail into the label. It becomes the radio’s whole name, read every time.',
            },
            {
              tone: 'do',
              specimen: (
                <RadioGroup className="rdl-list rdl-sample" aria-label="Theme, do" defaultValue="Light">
                  {SAMPLE.themes.map((t) => <RadioLabel key={t} value={t} flip>{t}</RadioLabel>)}
                </RadioGroup>
              ),
              text: 'Keep the radios on one side across a list.',
            },
            {
              tone: 'dont',
              specimen: (
                <RadioGroup className="rdl-list rdl-sample" aria-label="Theme, don't" defaultValue="Light">
                  {SAMPLE.themes.map((t, i) => <RadioLabel key={t} value={t} flip={i === 1}>{t}</RadioLabel>)}
                </RadioGroup>
              ),
              text: 'Mix sides in one list: people lose the column of radios.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Radio Label keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves into the group, onto the checked radio, or the first enabled one when none is checked; then to each link in the list. A disabled row is skipped (its link keeps its own state).'],
            [<kbd>Arrow keys</kbd>, 'Move to the next or previous radio and check it, skipping disabled rows.'],
            [<kbd>Space</kbd>, 'Checks the focused radio.'],
            [<kbd>Enter</kbd>, 'Sends its form, and never changes the choice. On the link, follows it.'],
          ]}
        />
        <ul className="rdl-notes">
          <li>The label, sublabel and badge are the radio's name, through UI SDK's Field: “Vegan (Gluten-free) New, radio button, not checked”. The description is its description, read after it.</li>
          <li>Pressing the label checks the radio once; pressing the description or the space beside the text does nothing, as UI SDK's Field.</li>
          <li>Flip moves the radio only on screen: it stays first in the reading and Tab order, so the name is still heard with it.</li>
          <li>The radio is 20 px, under WCAG 2.2's 24 px (2.5.8), but the label beside it can be pressed too, so the target is the radio and its label together.</li>
          <li>The Badge's and the Link Button's own colour pairs are on their pages.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04). This reads the text, which needs 4.5:1 (1.4.3); the radio's own pairs are on the <a href={hrefFor('radio', 'contrast')} onClick={onLinkClick}>Radio page</a>. Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Radio Label" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="rdl-built">
          <p>
            <b>UI SDK's Radio in a Field</b> (<code>@ui-sdk/react/radio</code>, <code>@ui-sdk/react/field</code>): the AlignUI <a href={hrefFor('radio')} onClick={onLinkClick}>Radio</a> with the field's label and description, in UI SDK's <code>RadioGroup</code>. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Named by its label.</b> FieldLabel names the radio and a press on it checks the radio; FieldDescription describes it. The group keeps its own name.</li>
            <li><b>Everything the Radio does.</b> One value per group, one Tab stop, arrow keys, Space, forms (<code>name</code>, <code>required</code>, reset, on the group) and read-only.</li>
            <li><b>Disabled reaches every part.</b> A disabled field disables the radio, which the arrow keys then skip, and marks the label and description, which take the disabled look.</li>
            <li><b>Readable by agents.</b> In development its group joins UI SDK's agent bridge by the group's name, listing this radio by its label, sublabel and badge, so an agent can find it by what it says, read which is checked and check it. A disabled one takes no action.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the row, its spacing and text styles, the <a href={hrefFor('badge')} onClick={onLinkClick}>Badge</a> and the <a href={hrefFor('link-button')} onClick={onLinkClick}>Link Button</a> in their places, and Flip. Things the Figma file doesn't draw are listed under <a href={hrefFor('radio-label', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Radio Label does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="rdl-added">
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdl-picture" role="img" aria-label="Radio Label, disabled and checked">
                <RadioLabelPicture state="disabled" checked sublabel={SAMPLE.sublabel} badge={<Badge variant="light" color="blue" size="small" disabled>{SAMPLE.badge}</Badge>} description={SAMPLE.description}>{SAMPLE.label}</RadioLabelPicture>
              </span>
            </div>
            <div>
              <h3>Disabled</h3>
              <p>Figma draws the row enabled only. Disabled, the radio takes its Disabled look and the label, sublabel and description turn text/disabled-300, the <a href={hrefFor('label')} onClick={onLinkClick}>Label</a>'s disabled look. Give the Badge and the Link Button <code>disabled</code> too: they are yours to pass in.</p>
              <p className="rdl-added-how">Turn on Disabled in the Playground.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <span className="rdl-picture rdl-picture-narrow" role="img" aria-label="Radio Label in a narrow row: the label, the description and the link each wrap">
                <RadioLabelPicture sublabel={SAMPLE.sublabel} badge={<Badge variant="light" color="blue" size="small">{SAMPLE.badge}</Badge>} description={SAMPLE.narrowDescription} action={<LinkButtonPicture variant="primary" size="small">{SAMPLE.narrowAction}</LinkButtonPicture>}>{SAMPLE.narrow}</RadioLabelPicture>
              </span>
            </div>
            <div>
              <h3>Long labels wrap</h3>
              <p>Figma's label and link are one line each. A longer label wraps under itself, the sublabel and badge follow it, and the radio stays beside the first line. A Link Button, one line everywhere else, wraps here too, so a narrow row never runs off the screen.</p>
              <p className="rdl-added-how">See Long label under States, or make the window narrow with Description on in the Playground.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. The first six are AlignUI's; the rest are UI SDK's Radio's own, passed to the radio. The group's props are on the Radio page.">
        <SpecTable
          caption="Radio Label props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>children</code>, <code>ReactNode</code>, 'The label, and the radio’s name. Figma: Edit Label.'],
            [<code>sublabel</code>, <code>ReactNode</code>, 'A short aside after the label, like “(Gluten-free)”. Part of the name. Figma: Sublabel.'],
            [<code>badge</code>, <code>ReactNode</code>, 'A Badge after the label (Light, Blue, Small in Figma). Part of the name. Figma: Badge.'],
            [<code>description</code>, <code>ReactNode</code>, 'A line or two under the label, read as its description. Turns the label Medium. Figma: Description.'],
            [<code>action</code>, <code>ReactNode</code>, 'A Link Button under the description (Primary, Small in Figma), shown only with a description. Its own Tab stop. Figma: Link Button.'],
            [<code>flip</code>, <code>boolean</code>, 'The radio at the far end of the row. Figma: Flip.'],
            [<code>value</code>, <code>string</code>, 'Required. What its RadioGroup’s value becomes when it is checked. Figma: Active.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the radio and greys the text (Added beyond Figma).'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
