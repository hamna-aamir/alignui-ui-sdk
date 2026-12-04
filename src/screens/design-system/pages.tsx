import { Button } from '@ui-sdk/react/button'
import { useState } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from './docs-parts.tsx'
import { DOCS_PAGES, type DocsPage } from './docs-pages.ts'
import { hrefFor, onLinkClick, openSearch } from './route.ts'
import { jsxText } from './playground-code.ts'

/* Sample content lives here, in one place: the template page fills each block in for UI SDK's own Button. */
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const Link = ({ slug, section, children }: { slug: string; section?: string; children: React.ReactNode }) => (
  <a href={hrefFor(slug, section)} onClick={onLinkClick}>{children}</a>
)

export function OverviewPage() {
  const foundations = DOCS_PAGES.filter((p) => p.group === 'foundations')
  const components = DOCS_PAGES.filter((p) => p.group === 'components')
  return (
    <article className="dp-page">
      <DocsPageHeader
        title="AlignUI design system"
        lede="AlignUI's tokens, text styles and components in code, built on UI SDK. Every value on these pages is read from the code as it runs, in the mode, neutral and theme you choose."
      />
      <DocsSection id="foundations" title="Foundations" lede="The values everything else is made from. Each page shows every token with its name and value, in light and dark.">
        <ul className="dp-index">
          {foundations.map((p) => (
            <li key={p.slug}>
              <span className="dp-index-name">
                <Link slug={p.slug}>{p.label}</Link>
                {!p.written && <span className="ds-soon">Soon</span>}
              </span>
              <span>{p.summary}</span>
            </li>
          ))}
        </ul>
      </DocsSection>
      <DocsSection id="components" title="Components" lede="AlignUI's components, each built on UI SDK. Each page shows every variant, size and state, live, and what it is built on.">
        <ul className="dp-index">
          {components.map((p) => (
            <li key={p.slug}>
              <span className="dp-index-name">
                <Link slug={p.slug}>{p.label}</Link>
              </span>
              <span>{p.summary}</span>
            </li>
          ))}
        </ul>
      </DocsSection>
      <DocsSection id="using-the-system" title="Using the system">
        <ol className="dp-rules">
          <li><b>A token for every value.</b> Colour, spacing, radius and shadow come from a token, never a raw value.</li>
          <li><b>A text style for all text.</b> Size, weight and line height come from a named text style.</li>
          <li><b>Components before screens.</b> Where a component exists, use it. Where one is missing, add it to the system first, with its page here.</li>
        </ol>
        <p className="dp-note">The full rules are in <code>DESIGN.md</code> at the root of the repository.</p>
      </DocsSection>
    </article>
  )
}

export function NotWrittenPage({ page }: { page: DocsPage }) {
  return (
    <article className="dp-page">
      <DocsPageHeader title={page.label} lede={page.summary} />
      <div className="dp-empty" role="status">
        <p>This page isn't written yet.</p>
        <p>It arrives {page.arrives ?? 'soon'}. Until then, <Link slug="colours">Colours</Link> shows how a foundation page reads.</p>
      </div>
    </article>
  )
}

export function NotFoundPage() {
  return (
    <article className="dp-page">
      <DocsPageHeader title="No page here" lede="This address doesn't match a docs page. It may have moved, or the link may be mistyped." />
      <div className="dp-empty">
        <p>Find it by name, or start from the overview.</p>
        <div className="dp-actions">
          <Button data-variant="solid" onClick={openSearch}>Search docs</Button>
          <Button render={<a href={hrefFor('overview')} onClick={onLinkClick} />}>Go to the overview</Button>
        </div>
      </div>
    </article>
  )
}

const VARIANTS = [
  { value: 'default', label: 'Default' },
  { value: 'solid', label: 'Solid' },
  { value: 'destructive', label: 'Destructive' },
] as const
type Variant = (typeof VARIANTS)[number]['value']

/** The template's Playground, filled in for UI SDK's own Button: a control per prop, and the code that follows them. */
function TemplatePlayground() {
  const [variant, setVariant] = useState<Variant>('default')
  const [label, setLabel] = useState('Save')
  const [disabled, setDisabled] = useState(false)
  const [pending, setPending] = useState(false)
  const text = label.trim() || 'Button'
  const props = [variant !== 'default' && `data-variant="${variant}"`, disabled && 'disabled', pending && 'onClick={save}'].filter(Boolean)
  const code = `import { Button } from '@ui-sdk/react/button'\n\n${pending ? '// save() returns a Promise: the button stays pending until it settles.\n' : ''}<Button${props.length ? ` ${props.join(' ')}` : ''}>${jsxText(text)}</Button>`
  return (
    <Playground
      label="Button playground"
      live={<Button data-variant={variant === 'default' ? undefined : variant} disabled={disabled} onClick={pending ? () => wait(2000) : undefined}>{text}</Button>}
      code={code}
      controls={
        <>
          <PlaygroundSelect label="Variant" value={variant} options={[...VARIANTS]} onChange={setVariant} />
          <PlaygroundText label="Label" value={label} placeholder="Button" onChange={setLabel} />
          <PlaygroundSwitch label="Disabled" checked={disabled} onChange={setDisabled} />
          <PlaygroundSwitch label="Pending on press" checked={pending} onChange={setPending} />
        </>
      }
    />
  )
}

export function TemplatePage() {
  return (
    <article className="dp-page">
      <DocsPageHeader
        title="Component page template"
        lede="Every component page has these sections, in this order. Each section below says what goes in it, then shows it filled in for UI SDK's own Button, in UI SDK's default look."
      >
        <p className="dp-note">The examples here keep UI SDK's default look on purpose: this page shows the sections, not a component. <Link slug="button">Button</Link> is a finished page.</p>
      </DocsPageHeader>

      <DocsSection id="page-header" title="Page header" lede="The component's name as the page title, one sentence on what it is for, and the line that imports it. An AlignUI component imports from '@/components/ui/<Component>', so the line works pasted into any file; the sample below imports UI SDK's own Button from its package.">
        <div className="dp-sample">
          <p className="dp-sample-title">Button</p>
          <p className="dp-lede">Runs an action, shows that it's working, and stays reachable when disabled.</p>
          <CodeBlock code="import { Button } from '@ui-sdk/react/button'" label="Import" />
        </div>
      </DocsSection>

      <DocsSection id="playground" title="Playground" lede="One live component, a control for each of its props, and one code block under it that follows the controls, with Copy. It takes the place of separate example blocks: keep it to the controls the component has.">
        <TemplatePlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state the component has, live. A state that needs a person, like hover or focus, says how to see it.">
        <StateGrid
          states={[
            { name: 'Default', how: 'As it first renders.', specimen: <Button>Save</Button> },
            { name: 'Hover', how: 'Point at it.', specimen: <Button>Save</Button> },
            { name: 'Focus', how: 'Tab to it.', specimen: <Button>Save</Button> },
            { name: 'Pending', how: 'Press it: it waits 2 seconds.', specimen: <Button onClick={() => wait(2000)} pendingAnnouncement="Saving">Save</Button> },
            { name: 'Disabled', how: 'Set disabled.', specimen: <Button disabled>Save</Button> },
          ]}
        />
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, and what to use instead.">
        <UsageLists
          use={['Run an action on this page: save, send, delete.', 'Submit a form.']}
          avoid={['Go to another page: use a link.', 'Turn a setting on or off: use a switch.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Pairs that show a right and a wrong use side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <Button>Save changes</Button>, text: 'Name the action, so the label says what happens.' },
            { tone: 'dont', specimen: <Button>OK</Button>, text: "Use a vague label. OK doesn't say what it does." },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, and what a screen reader hears.">
        <SpecTable
          caption="Button keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Enter</kbd>, 'Presses the button.'],
            [<kbd>Space</kbd>, 'Presses the button.'],
            [<kbd>Tab</kbd>, 'Moves focus to it. A disabled button is skipped, unless focusableWhenDisabled is set.'],
          ]}
        />
        <p className="dp-note">While pending it is busy and ignores presses; after a second it announces its <code>pendingAnnouncement</code>.</p>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What the component is built on, in plain words: the UI SDK component it uses and each behaviour it takes from it, or, when UI SDK has no such component, each UI SDK core behaviour it is built from. Then what AlignUI adds.">
        <div className="dp-sample">
          <p><b>UI SDK's Button</b> (<code>@ui-sdk/react/button</code>).</p>
          <ul>
            <li><b>A real button.</b> Enter and Space press it, Tab reaches it, screen readers call it a button.</li>
            <li><b>Waits while its action runs.</b> It stays pending and ignores more presses until the action settles.</li>
          </ul>
          <p><b>AlignUI adds the look only.</b></p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="Each state or behaviour the component needs that the AlignUI Figma file doesn't draw, in plain words: what Figma lacks, what was added, and how to see it. When Figma draws everything the component needs, say so in one line.">
        <div className="dp-sample">
          <p><b>Pending.</b> Figma has no loading look. While its action runs, a spinner shows before the label (alone on icon only and the smallest size), the button keeps its name, and it ignores more presses. It replaces UI SDK's own fade. On the Button page, press the Pending example under States to see it.</p>
          <p><b>Focus on a disabled button.</b> Figma has no focus look for a disabled button. One that keeps focus with <code>focusableWhenDisabled</code> shows the focus ring over its disabled look, so people using a keyboard can see where they are. The ring is faint, as Figma's tokens make it: see the component's colour pairs below AA.</p>
          <p><b>Forced colours.</b> Figma draws the edge and focus ring as shadows, which forced colours remove, so there the button gets an outline in the system's colours, thicker with focus.</p>
          <p><b>Hover on a mouse only.</b> The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.</p>
        </div>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Button props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>disabled</code>, <code>boolean</code>, 'Stops presses and leaves the tab order.'],
            [<code>focusableWhenDisabled</code>, <code>boolean</code>, 'Keeps a disabled button in the tab order, so it can say why.'],
            [<code>type</code>, <code>"button" | "reset" | "submit"</code>, 'What it does in a form.'],
            [<code>pendingAnnouncement</code>, <code>string</code>, 'What screen readers hear once it has been pending for a second.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
