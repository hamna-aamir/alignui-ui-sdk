import { Button } from '@ui-sdk/react/button'
import { CodeBlock, DocsExample, DocsPageHeader, DocsSection, Guidance, SpecTable, StateGrid, UsageLists } from './docs-parts.tsx'
import { DOCS_PAGES, type DocsPage } from './docs-pages.ts'
import { hrefFor, onLinkClick, openSearch } from './route.ts'

/* Sample content lives here, in one place: the template page fills each block in for UI SDK's own Button. */
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const Link = ({ slug, section, children }: { slug: string; section?: string; children: React.ReactNode }) => (
  <a href={hrefFor(slug, section)} onClick={onLinkClick}>{children}</a>
)

export function OverviewPage() {
  const foundations = DOCS_PAGES.filter((p) => p.group === 'foundations')
  return (
    <article className="dp-page">
      <DocsPageHeader
        title="AlignUI design system"
        lede="AlignUI's tokens, text styles and components in code, built on UI SDK. Every value on these pages is read from the code as it runs, in the mode, neutral and theme chosen at the top."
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
      <DocsSection id="components" title="Components">
        <div className="dp-empty">
          <p>No components yet.</p>
          <p>
            Each component adds its page here when it ships, made from the <Link slug="component-page-template">component page template</Link>.
          </p>
        </div>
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
  { id: 'example-default', title: 'Default', variant: undefined, note: 'Most actions: Cancel, Edit, Export.' },
  { id: 'example-solid', title: 'Solid', variant: 'solid', note: 'The one main action of a view: Save, Send.' },
  { id: 'example-destructive', title: 'Destructive', variant: 'destructive', note: 'An action that deletes or cannot be undone.' },
] as const

const codeFor = (variant?: string, label = 'Save') =>
  `import { Button } from '@ui-sdk/react/button'\n\n<Button${variant ? ` data-variant="${variant}"` : ''}>${label}</Button>`

export function TemplatePage() {
  return (
    <article className="dp-page">
      <DocsPageHeader
        title="Component page template"
        lede="Every component page has these sections, in this order. Each section below says what goes in it, then shows it filled in for UI SDK's own Button, in UI SDK's default look, as a stand-in until AlignUI's first component ships."
      >
        <p className="dp-note">The live examples keep UI SDK's default look for now, so the Theme picked at the top doesn't change them yet. They follow it once UI SDK takes the AlignUI look.</p>
      </DocsPageHeader>

      <DocsSection id="page-header" title="Page header" lede="The component's name as the page title, one sentence on what it is for, and the line that imports it.">
        <div className="dp-sample">
          <p className="dp-sample-title">Button</p>
          <p className="dp-lede">Runs an action, shows that it's working, and stays reachable when disabled.</p>
          <CodeBlock code="import { Button } from '@ui-sdk/react/button'" label="Import" />
        </div>
      </DocsSection>

      <DocsSection id="examples" title="Examples" lede="One example per variant, named by the variant: a line on when to pick it, the live component, and the exact code that renders it.">
        {VARIANTS.map((v) => (
          <DocsExample key={v.id} id={v.id} title={v.title} note={v.note} code={codeFor(v.variant)}>
            <Button data-variant={v.variant}>Save</Button>
          </DocsExample>
        ))}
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
