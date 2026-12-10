import { useState } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { InfoCustomIcon, InformationIcon } from '../field-docs/field-icons.tsx'
import { HintText } from '../../../components/ui/HintText.tsx'
import { Label } from '../../../components/ui/Label.tsx'
import { TextInputField } from '../../../components/ui/TextInput.tsx'
import { TagInput, TagInputPicture, type TagInputPictureState, type TagInputSize } from '../../../components/ui/TagInput.tsx'
import './tag-input-page.css'

/* Sample content, in one place. Figma: "Tag Input [1.1]" (428:4860), Base Components › Text Input: "Add tags...", and Berlin, London and Paris. */
const SAMPLE = {
  field: 'Cities',
  placeholder: 'Add tags...',
  tags: ['Berlin', 'London', 'Paris'],
  typing: 'Rome',
  hint: 'Type a city and press Enter.',
  error: 'Add at least one city.',
}

const SIZES: { value: TagInputSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 40 },
  { value: 'small', label: 'Small', px: 36 },
  { value: 'x-small', label: 'X-Small', px: 32 },
]

const STATES: { value: TagInputPictureState; label: string; tags?: boolean; text?: string }[] = [
  { value: 'placeholder', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus', tags: true, text: SAMPLE.typing },
  { value: 'filled', label: 'Filled', tags: true },
  { value: 'disabled', label: 'Disabled' },
  { value: 'error', label: 'Error' },
]

/** What the Playground shows when it opens: Figma's defaults (Medium, Label and Hint Text on, Right Icon off), with Figma's three tags. */
const START = { size: 'medium' as TagInputSize, label: true, hint: true, trailingIcon: false, error: false, disabled: false, placeholder: '' }
type Props = typeof START

function codeOf(p: Props) {
  const placeholder = p.placeholder.trim() || SAMPLE.placeholder
  const props = [p.size !== 'medium' && `size="${p.size}"`, `placeholder=${jsxAttr(placeholder)}`, p.trailingIcon && 'trailingIcon={<InfoCustomIcon />}', 'value={cities}', 'onValueChange={setCities}'].filter(Boolean)
  const imports = [
    `import { TagInput } from '@/components/ui/TagInput'`,
    `import { TextInputField } from '@/components/ui/TextInput'`,
    p.label && `import { Label } from '@/components/ui/Label'`,
    p.hint && `import { HintText } from '@/components/ui/HintText'`,
  ].filter(Boolean)
  const notes = [`// Icons stand for your own icon components (AlignUI’s icons are Remix Icon).`, `const [cities, setCities] = useState(['Berlin', 'London', 'Paris'])`]
  const field = [
    `<TextInputField name="cities"${p.error ? ' invalid' : ''}${p.disabled ? ' disabled' : ''}>`,
    p.label && `  <Label>${SAMPLE.field}</Label>`,
    `  <TagInput ${props.join(' ')} />`,
    p.hint && `  <HintText icon={<InformationIcon />}>${p.error ? SAMPLE.error : SAMPLE.hint}</HintText>`,
    '</TextInputField>',
  ].filter(Boolean)
  return `${imports.join('\n')}\n\n${notes.join('\n')}\n${field.join('\n')}`
}

function TagPlayground() {
  const [p, setP] = useState<Props>(START)
  const [cities, setCities] = useState(SAMPLE.tags)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Tag Input playground"
      live={
        <TextInputField name="playground-cities" invalid={p.error ? true : undefined} disabled={p.disabled} className="tgn-field">
          {p.label && <Label>{SAMPLE.field}</Label>}
          <TagInput size={p.size} placeholder={p.placeholder.trim() || SAMPLE.placeholder} trailingIcon={p.trailingIcon ? <InfoCustomIcon /> : undefined} value={cities} onValueChange={setCities} aria-label={p.label ? undefined : SAMPLE.field} />
          {p.hint && <HintText icon={<InformationIcon />}>{p.error ? SAMPLE.error : SAMPLE.hint}</HintText>}
        </TextInputField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundText label="Placeholder (shown when empty)" value={p.placeholder} placeholder={SAMPLE.placeholder} onChange={set('placeholder')} />
          <PlaygroundSwitch label="Label" checked={p.label} onChange={set('label')} />
          <PlaygroundSwitch label="Hint Text" checked={p.hint} onChange={set('hint')} />
          <PlaygroundSwitch label="Trailing icon" checked={p.trailingIcon} onChange={set('trailingIcon')} />
          <PlaygroundSwitch label="Error" checked={p.error} onChange={set('error')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state in all three sizes, as the Figma component set lays them out. The tags sit in the box, as the live field draws them. */
function StateTable() {
  return (
    <div className="tgn-matrix">
      <table className="tgn-table">
        <caption className="ds-visually-hidden">Tag Input, every state in every size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s.value} scope="col">{s.label} ({s.px})</th>)}
          </tr>
        </thead>
        <tbody>
          {STATES.map((st) => (
            <tr key={st.value}>
              <th scope="row">{st.label}</th>
              {SIZES.map((s) => (
                <td key={s.value} data-label={`${s.label} (${s.px})`}>
                  <span className="tgn-picture" role="img" aria-label={`Tag Input, ${s.label}, ${st.label.toLowerCase()}${st.tags ? `, with ${SAMPLE.tags.join(', ')}` : ''}`}>
                    <TagInputPicture size={s.value} state={st.value} tags={st.tags ? SAMPLE.tags : []} text={st.tags ? (st.text ?? '') : SAMPLE.placeholder} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** One live field in a state, its label naming it. */
function Live({ name, tags = [], invalid, disabled }: { name: string; tags?: string[]; invalid?: boolean; disabled?: boolean }) {
  return (
    <TextInputField name={`state-${name}`} invalid={invalid} disabled={disabled} className="tgn-field">
      <Label>{SAMPLE.field}</Label>
      <TagInput placeholder={SAMPLE.placeholder} defaultValue={tags} />
      {invalid && <HintText icon={<InformationIcon />}>{SAMPLE.error}</HintText>}
    </TextInputField>
  )
}

function Probes() {
  const on = 'bg/white-0 (the page)'
  const box = (attrs: Record<string, string>, child: React.ReactNode, preview?: string, invalid?: boolean) => (
    <span className="al-tag-input" data-size="medium" data-preview={preview} data-invalid={invalid ? '' : undefined} {...attrs}>
      <span className="al-tag-input-editor">{child}</span>
    </span>
  )
  return (
    <>
      {box({ 'data-check': 'edge', 'data-what': 'Edge, at rest', 'data-token': 'stroke/soft-200', 'data-on': on }, <span className="al-tag-input-text" data-shows="placeholder" data-check="text" data-what="Placeholder" data-token="text/soft-400" data-on="bg/white-0">Aa</span>)}
      {box({}, <span className="al-tag-input-text" data-shows="value" data-check="text" data-what="Typed text" data-token="text/strong-950" data-on="bg/white-0">Aa</span>)}
      {box({}, <span className="al-tag-input-text" data-shows="placeholder" data-check="text" data-what="Placeholder, hover" data-token="text/sub-600" data-on="bg/weak-50">Aa</span>, 'hover')}
      <span className="al-tag-input" data-size="medium" data-trailing="">
        <span className="al-tag-input-editor"><span className="al-tag-input-text" data-shows="placeholder">Aa</span></span>
        <span className="al-tag-input-icon" data-check="icon" data-what="Trailing icon" data-token="icon/soft-400" data-on="bg/white-0"><InfoCustomIcon /></span>
      </span>
      {box({ 'data-check': 'ring', 'data-what': 'Focus ring', 'data-token': 'alpha/slate/alpha-16', 'data-on': on }, 'Aa', 'focus')}
      {box({ 'data-check': 'edge', 'data-what': 'Edge, focus', 'data-token': 'stroke/strong-950', 'data-on': on }, 'Aa', 'focus')}
      {box({ 'data-check': 'edge', 'data-what': 'Edge, error', 'data-token': 'state/error/base', 'data-on': on }, 'Aa', undefined, true)}
      {box({ 'data-check': 'ring', 'data-what': 'Focus ring, error', 'data-token': 'alpha/red/alpha-10', 'data-on': on }, 'Aa', 'focus', true)}
    </>
  )
}

export function TagInputPage() {
  return (
    <article className="dp-page tgn-page">
      <DocsPageHeader title="Tag Input" lede="A field that turns what you type into tags: type, press Enter, and it becomes a Tag; Backspace or its cross takes it away. Three sizes, with its Label and Hint Text. It looks like AlignUI and behaves like UI SDK's Token Input; each tag is the Tag.">
        <CodeBlock code="import { TagInput } from '@/components/ui/TagInput'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a size, change the placeholder, turn the label, the hint and the icon on or off, and mark it in error or disabled. The code under it follows what you pick; type a city and press Enter to try it.">
        <TagPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every state in every size, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Default', how: 'Empty, showing its placeholder, as it first renders.', specimen: <Live name="default" /> },
            { name: 'Hover', how: 'Point at it with a mouse: it fills grey.', specimen: <Live name="hover" /> },
            { name: 'Focus', how: 'Click it or Tab to it: a dark edge and a ring.', specimen: <Live name="focus" tags={SAMPLE.tags} /> },
            { name: 'Filled', how: 'Type and press Enter: each tag sits before the caret.', specimen: <Live name="filled" tags={SAMPLE.tags} /> },
            { name: 'Disabled', how: 'Disable its field: grey, the tags too, their cross hidden as UI SDK does, and Tab skips it.', specimen: <Live name="disabled" tags={SAMPLE.tags.slice(0, 2)} disabled /> },
            { name: 'Error', how: 'Mark its field invalid, or submit it empty when required: a red edge.', specimen: <Live name="error" invalid /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state in every size</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing, in the three sizes. Figma draws the tags in a row under the box; here they sit inside it, before the caret (see Added beyond Figma).</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which size to pick, and what to use instead.">
        <dl className="tgn-pick">
          <div>
            <dt>Adding</dt>
            <dd>Enter turns what is typed into a tag. Text on several lines (Shift+Enter, or a paste) becomes one tag a line. Say how in the hint, like “Type a city and press Enter.”</dd>
          </div>
          <div>
            <dt>Removing</dt>
            <dd>Backspace removes the tag before the caret, Delete the one after it, and a tag's cross the tag. Undo brings it back.</dd>
          </div>
          <div>
            <dt>Many tags</dt>
            <dd>The tags wrap onto new lines and the box grows with them, 4 px between lines. Keep the field as wide as the form, so a few tags fit on one line.</dd>
          </div>
          <div>
            <dt>Sizes</dt>
            <dd>Medium (40) in forms, Small (36) in dense forms and side panels, X-Small (32) in toolbars and filters. Keep one size across a form. The tags are the same 24 px Tag in all three.</dd>
          </div>
          <div>
            <dt>Label and hint</dt>
            <dd>Wrap it in a TextInputField with a <a href={hrefFor('label')} onClick={onLinkClick}>Label</a> above and a <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a> under it, as the <a href={hrefFor('text-input')} onClick={onLinkClick}>Text Input</a>.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Collect several short values people type themselves: cities, skills, keywords, email addresses.', 'Show what has been added, and let people take any of it away.']}
          avoid={['Pick several from a fixed list: use a multiple Select, or Checkboxes.', 'Ask for one value: use a Text Input.', 'Show tags people can only remove, not type, like active filters: use the Tag on its own.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-hint" className="tgn-field">
                  <Label>Skills</Label>
                  <TagInput placeholder="Add a skill..." defaultValue={['Figma', 'Research']} />
                  <HintText icon={<InformationIcon />}>Type a skill and press Enter.</HintText>
                </TextInputField>
              ),
              text: 'Say how to add a tag in the hint. Nothing on the field itself says that Enter makes one.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-hint" className="tgn-field">
                  <Label>Skills</Label>
                  <TagInput placeholder="Figma, Research" />
                </TextInputField>
              ),
              text: 'Hint at commas in the placeholder. A comma stays in the text; only Enter makes a tag.',
            },
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-short" className="tgn-field">
                  <Label>Cities</Label>
                  <TagInput placeholder="Add tags..." defaultValue={['Berlin', 'London', 'Paris']} />
                </TextInputField>
              ),
              text: 'Keep tags to a word or two, so several fit on a line and each reads at a glance.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-long" className="tgn-field">
                  <Label>Notes</Label>
                  <TagInput placeholder="Add tags..." defaultValue={['Call the venue before Friday to confirm the table for eight and the late dinner menu', 'Book a table for 8']} />
                </TextInputField>
              ),
              text: 'Use tags for sentences. They wrap the box line after line, and a tag wider than the box is cut short: use a Text Area.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Tag Input keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to the field, once; the tags are not tab stops. Tab again leaves it. A disabled one is skipped.'],
            [<kbd>Enter</kbd>, 'Turns what is typed into a tag. It never sends the form.'],
            [<span><kbd>Shift</kbd> + <kbd>Enter</kbd></span>, 'Starts a new line; Enter then makes one tag a line.'],
            [<span><kbd>Backspace</kbd> <kbd>Delete</kbd></span>, 'Removes the tag before or after the caret, and says so.'],
            [<span><kbd>←</kbd> <kbd>→</kbd></span>, 'Moves the caret past a tag in one press.'],
            [<span><kbd>⌘Z</kbd> or <kbd>Ctrl+Z</kbd></span>, 'Undoes the last step, a removed tag included. ⇧⌘Z or Ctrl+Y redoes it.'],
          ]}
        />
        <ul className="tgn-notes">
          <li>Its Label is its name and its Hint Text its description, through the field. On its own, give it an aria-label. Screen readers hear a text box that takes several lines.</li>
          <li>Each tag reads as its text and its kind, like “Berlin tag”, and adding or removing one is announced, like “Removed tag Oslo”.</li>
          <li>A tag's cross is for a pointer: it is hidden from screen readers and not a tab stop, since Backspace and Delete remove tags from the keyboard.</li>
          <li>An error marks it invalid, and its message is read with it (see <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a>). The red edge is never the only sign.</li>
          <li>Medium, Small and X-Small are 40, 36 and 32 px tall, over the 24 px WCAG 2.2 asks for (2.5.8). Pressing anywhere in the box puts the caret in it. The Tag's own colour pairs are on the <a href={hrefFor('tag')} onClick={onLinkClick}>Tag</a> page.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for the typed text and the placeholder (1.4.3); 3:1 for the icon, the box's edge and the focus ring (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Tag Input" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="tgn-built">
          <p>
            <b>UI SDK's Token Input</b> (<code>@ui-sdk/react/token-input</code>): its editor, and its token and remove parts for each tag, inside UI SDK's Field (<code>@ui-sdk/react/field</code>). Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Tags in the text.</b> Each tag moves, deletes and copies as one piece; the caret never stops inside one.</li>
            <li><b>Removing.</b> Backspace and Delete remove the tag next to the caret, a tag's cross removes it, and each removal is announced.</li>
            <li><b>Undo and redo.</b> Typing, added tags and removed tags are steps people can undo.</li>
            <li><b>Joins its field.</b> The field's Label names it, its Hint Text describes it, its disabled and invalid reach it, and its errors show after a submit.</li>
            <li><b>Works in forms.</b> <code>name</code> submits the tags as Token Input's text, <code>required</code> blocks an empty field, a reset puts back <code>defaultValue</code>.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge by its label, so an agent can read the tags and type new ones.</li>
          </ul>
          <p>
            <b>AlignUI adds the look and Enter:</b> the box, its sizes and states, from the AlignUI tokens; each tag drawn as the <a href={hrefFor('tag')} onClick={onLinkClick}>Tag</a> (Stroke, with its cross); and Enter turning the typed text into a tag, with the tags given to you as a list of strings (team, 2026-12-10). Things the Figma file doesn't draw are listed under <a href={hrefFor('tag-input', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Tag Input does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="tgn-added">
          <li>
            <div className="dp-stage" data-size="small"><span className="tgn-picture" role="img" aria-label="Tag Input with Berlin, London and Paris inside the box"><TagInputPicture state="filled" tags={SAMPLE.tags} text="" /></span></div>
            <div>
              <h3>Tags inside the box</h3>
              <p>Figma draws the tags in a row 4 px under the box, with the Hint Text gone. UI SDK's Token Input keeps its tags in its text, so here they sit inside the box, before the caret, 8 px apart as Figma's row, wrapping onto new lines as the box grows; the Hint Text stays under the box in every state (team decision, 2026-12-10).</p>
              <p className="tgn-added-how">Add a few tags in the Playground.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small"><span className="tgn-picture" role="img" aria-label="Tag Input in error, with focus"><TagInputPicture state="error-focus" text={SAMPLE.typing} /></span></div>
            <div>
              <h3>Error while typing</h3>
              <p>Figma draws Error and Focus apart. Typing in a field in error keeps its red edge and adds the Button's red focus ring, as the Text Input, so it still says something is wrong while people fix it.</p>
              <p className="tgn-added-how">Type in the Error sample under States to see it.</p>
            </div>
          </li>
          <li className="tgn-added-text">
            <div>
              <h3>A selected tag</h3>
              <p>Figma draws no selected tag. A tag inside a text selection takes the Tag's Active look, a dark edge, so people see it will be cut, copied or removed with the text.</p>
              <p className="tgn-added-how">Select across a tag with Shift and the arrow keys, or ⌘A.</p>
            </div>
          </li>
          <li className="tgn-added-text">
            <div>
              <h3>A long tag ends in an ellipsis</h3>
              <p>Figma draws short tags only. A tag never gets wider than the box: a longer one ends in “…”, its cross still showing. Screen readers read, and copying copies, the whole text.</p>
              <p className="tgn-added-how">See the last Don't under Do and don't.</p>
            </div>
          </li>
          <li className="tgn-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, as the Text Input's, so on a phone a tapped field doesn't stay grey. UI SDK shows hover on every device.</p>
            </div>
          </li>
          <li className="tgn-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there a focused field gets an outline in the system's colours instead.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Tag Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>size</code>, <code>"medium" | "small" | "x-small"</code>, 'The size: 40, 36 or 32 px tall with one line. Figma: Size. Default "medium".'],
            [<code>value</code>, <code>string[]</code>, 'The tags, for a controlled field. A change you don’t take is put back.'],
            [<code>defaultValue</code>, <code>string[]</code>, 'The tags it starts with. A form reset returns to them.'],
            [<code>onValueChange</code>, <code>(tags, details) =&gt; void</code>, 'Runs when the tags change: Enter, Backspace, Delete, a cross, undo or a controller, with why.'],
            [<code>placeholder</code>, <code>string</code>, 'Shown while it holds nothing. Figma: Edit Text, “Add tags...”.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'A 20 px icon after the text, hidden from screen readers. Figma: Right Icon and Pick Right.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops changes and leaves the tab order. Inside a field, disable the field instead.'],
            [<code>readOnly</code>, <code>boolean</code>, 'Keeps the tags as they are, but focusable and submitted; the crosses hide.'],
            [<code>required</code>, <code>boolean</code>, 'Blocks its form while it holds nothing.'],
            [<code>name</code>, <code>string</code>, 'The name it submits under, as Token Input’s text, like [@Berlin](tag:Berlin).'],
            [<code>form</code>, <code>string</code>, 'The id of a form it belongs to, when it isn’t inside it.'],
            [<code>aria-label</code>, <code>string</code>, 'Its name, when no Label names it. Goes to the editor, with id, aria-describedby and ref.'],
            [<code>controller</code>, <code>TokenInputController</code>, <>Reads, edits and focuses it from elsewhere. Create one with <code>createTokenInputController()</code>.</>],
            [<code>className</code>, <code>string</code>, 'A class for the box.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
