import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectLabel, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { createToaster, Toast, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@ui-sdk/react/toast'
import { useEffect, useState, type ReactNode } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, SpecTable } from '../../../design-system/docs-parts.tsx'
import { THEMES, useAppearance, type Theme } from '../../../design-system/appearance.ts'
import { CopyStatus, TokenName } from '../../../design-system/foundations/token-name.tsx'
import { useCopy } from '../../../design-system/foundations/use-copy.ts'
import { Icon } from '../../../design-system/icons.tsx'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { contrast } from './contrast.ts'
import { CORE_SET } from './outline.ts'
import { SLATE_OVERLAY, SWAPS, THEME_MAP } from './theme-map.ts'
import './theming-page.css'

/*
 * The UI SDK theming page: UI SDK's own components, unchanged and with no class of ours, in the AlignUI look that
 * ui-sdk.css gives them. Every specimen follows the mode, neutral and theme in the header. Sample data first, so it
 * is plain what a reader sees.
 */
const SAMPLE = {
  roles: [
    { value: 'viewer', label: 'Viewer' },
    { value: 'editor', label: 'Editor' },
    { value: 'admin', label: 'Admin' },
  ],
  tabs: [
    { value: 'overview', label: 'Overview', panel: 'Three projects are due this week.' },
    { value: 'activity', label: 'Activity', panel: 'Sophia Williams commented on Brand refresh.' },
    { value: 'billing', label: 'Billing', panel: 'Billing is set up by an admin.', disabled: true },
  ],
  toast: { title: 'Changes saved', description: 'Your profile is up to date.' },
  errorToast: { title: "Couldn't save", description: 'Check your connection and try again.' },
}

const PLAIN_CODE = `import '@ui-sdk/core/web.css'
import './theme/ui-sdk.css'

<Button data-variant="solid">Save</Button>`

/** A component's states side by side, each named under its specimen. */
function States({ items }: { items: { name: string; specimen: ReactNode }[] }) {
  return (
    <ul className="tp-states">
      {items.map((s) => (
        <li key={s.name}>
          <div className="tp-specimen">{s.specimen}</div>
          <span>{s.name}</span>
        </li>
      ))}
    </ul>
  )
}

function Item({ id, note, wide, children }: { id: string; note: ReactNode; wide?: boolean; children: ReactNode }) {
  const title = CORE_SET.find((c) => c.id === id)!.title
  return (
    <div className="tp-item" id={id}>
      <h3>{title}</h3>
      <p>{note}</p>
      <div className="dp-stage tp-stage" data-wide={wide || undefined}>{children}</div>
    </div>
  )
}

// UI SDK draws the tick, and the dash while mixed, itself.
const Tick = () => <CheckboxIndicator />

function RoleSelect({ label, defaultValue, disabled }: { label: string; defaultValue?: string; disabled?: boolean }) {
  return (
    <Select placeholder="Select a role" defaultValue={defaultValue ?? null} disabled={disabled}>
      <SelectLabel>{label}</SelectLabel>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {SAMPLE.roles.map((r) => (
          <SelectItem key={r.value} value={r.value}>
            {r.label}
            <SelectItemIndicator />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function CoreSet() {
  const [toaster] = useState(() => createToaster())
  useEffect(() => () => toaster.dismiss(), [toaster])
  return (
    <DocsSection id="core-set" title="Core set" lede="Eight UI SDK components as an app would write them. Tab to any control to see its focus ring.">
      <Item id="theming-button" note="Default for most actions; solid for the one main action; destructive for one that deletes.">
        <States
          items={[
            { name: 'Default', specimen: <Button>Cancel</Button> },
            { name: 'Solid', specimen: <Button data-variant="solid">Save changes</Button> },
            { name: 'Destructive', specimen: <Button data-variant="destructive">Delete</Button> },
            { name: 'Disabled', specimen: <Button data-variant="solid" disabled>Save changes</Button> },
          ]}
        />
      </Item>

      <Item id="theming-input" wide note="In a field, with its label, description and error.">
        <States
          items={[
            {
              name: 'Default',
              specimen: (
                <Field>
                  <FieldLabel>Full name</FieldLabel>
                  <Input placeholder="Sophia Williams" autoComplete="off" />
                  <FieldDescription>As it appears on your ID.</FieldDescription>
                </Field>
              ),
            },
            {
              name: 'Error',
              specimen: (
                <Field invalid>
                  <FieldLabel>Email</FieldLabel>
                  <Input type="email" defaultValue="sophia@" autoComplete="off" />
                  <FieldError match>Enter a whole email address.</FieldError>
                </Field>
              ),
            },
            {
              name: 'Disabled',
              specimen: (
                <Field disabled>
                  <FieldLabel>Company</FieldLabel>
                  <Input defaultValue="Synergy" autoComplete="off" />
                  <FieldDescription>Set by your admin.</FieldDescription>
                </Field>
              ),
            },
          ]}
        />
      </Item>

      <Item id="theming-checkbox" note="Unchecked, checked and mixed, each named by its label.">
        <States
          items={[
            { name: 'Unchecked', specimen: <label className="tp-choice"><Checkbox><Tick /></Checkbox>Email me updates</label> },
            { name: 'Checked', specimen: <label className="tp-choice"><Checkbox defaultChecked><Tick /></Checkbox>Email me updates</label> },
            { name: 'Mixed', specimen: <label className="tp-choice"><Checkbox defaultChecked="indeterminate"><Tick /></Checkbox>All projects</label> },
            { name: 'Disabled', specimen: <label className="tp-choice"><Checkbox defaultChecked disabled><Tick /></Checkbox>Email me updates</label> },
          ]}
        />
      </Item>

      <Item id="theming-switch" note="A setting that takes effect at once.">
        <States
          items={[
            { name: 'Off', specimen: <label className="tp-choice"><Switch><SwitchThumb /></Switch>Weekly digest</label> },
            { name: 'On', specimen: <label className="tp-choice"><Switch defaultChecked><SwitchThumb /></Switch>Weekly digest</label> },
            { name: 'Disabled', specimen: <label className="tp-choice"><Switch defaultChecked disabled><SwitchThumb /></Switch>Weekly digest</label> },
          ]}
        />
      </Item>

      <Item id="theming-select" wide note="Open one to see the list: its surface, highlight and tick.">
        <States
          items={[
            { name: 'Placeholder', specimen: <RoleSelect label="Role" /> },
            { name: 'Chosen', specimen: <RoleSelect label="Role" defaultValue="editor" /> },
            { name: 'Disabled', specimen: <RoleSelect label="Role" defaultValue="viewer" disabled /> },
          ]}
        />
      </Item>

      <Item id="theming-tabs" note="The selected tab is underlined; Billing is disabled.">
        <Tabs defaultValue="overview" className="tp-tabs">
          <TabsList aria-label="Project">
            {SAMPLE.tabs.map((t) => (
              <TabsTab key={t.value} value={t.value} disabled={t.disabled}>{t.label}</TabsTab>
            ))}
          </TabsList>
          {SAMPLE.tabs.map((t) => (
            <TabsPanel key={t.value} value={t.value}>{t.panel}</TabsPanel>
          ))}
        </Tabs>
      </Item>

      <Item id="theming-dialog" note="Open it: the backdrop, the surface and its shadow are AlignUI's. Esc or Cancel closes it.">
        <Dialog>
          <DialogTrigger>Remove member</DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>Remove Sophia Williams?</DialogTitle>
            <DialogDescription>They lose access to every project in Synergy. You can invite them again later.</DialogDescription>
            <div className="tp-dialog-actions">
              <DialogClose>Cancel</DialogClose>
              <DialogClose data-variant="destructive">Remove</DialogClose>
            </div>
          </DialogContent>
        </Dialog>
      </Item>

      <Item id="theming-toast" note="Each button shows a toast at the bottom of the page, for five seconds.">
        <Button onClick={() => toaster(SAMPLE.toast.title, { description: SAMPLE.toast.description })}>Show a toast</Button>
        <Button onClick={() => toaster.error(SAMPLE.errorToast.title, { description: SAMPLE.errorToast.description })}>Show an error toast</Button>
        <ToastRegion toaster={toaster}>
          {() => (
            <Toast>
              <ToastTitle />
              <ToastClose aria-label="Dismiss" />
              <ToastDescription />
            </Toast>
          )}
        </ToastRegion>
      </Item>
    </DocsSection>
  )
}

function LightAndDark() {
  return (
    <DocsSection
      id="light-and-dark"
      title="Light and dark together"
      lede="The same components in a light and a dark panel on one page. Each panel sets its own mode; the neutral and theme come from the header."
    >
      <div className="tp-modes">
        {(['light', 'dark'] as const).map((mode) => (
          <div key={mode} className="tp-mode" data-mode={mode} role="group" aria-label={`${mode === 'light' ? 'Light' : 'Dark'} panel`}>
            <p className="tp-mode-name">{mode === 'light' ? 'Light' : 'Dark'}</p>
            <Field>
              <FieldLabel>Project name</FieldLabel>
              <Input defaultValue="Brand refresh" autoComplete="off" />
            </Field>
            <div className="tp-mode-row">
              <label className="tp-choice"><Checkbox defaultChecked><Tick /></Checkbox>Public</label>
              <label className="tp-choice"><Switch defaultChecked><SwitchThumb /></Switch>Notify</label>
            </div>
            <div className="tp-mode-row">
              <Button>Cancel</Button>
              <Button data-variant="solid">Save</Button>
            </div>
          </div>
        ))}
      </div>
    </DocsSection>
  )
}

/** Reads the running CSS on each render; the appearance hook renders again on every change (choose() sets the attributes first). */
function useMeasured<T>(read: () => T): T {
  useAppearance()
  return read()
}

const valueOf = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()

function TokenMap() {
  const copy = useCopy()
  const { neutral } = useAppearance()
  const live = useMeasured(() => THEME_MAP.map((r) => valueOf(r.ui)))
  return (
    <DocsSection id="token-map" title="Token map" lede="Each UI SDK token and the AlignUI token it takes. The swatch is the value now, for the appearance in the header.">
      <SpecTable
        caption="UI SDK tokens and the AlignUI tokens they take"
        columns={['UI SDK token', 'AlignUI token', 'What it drives']}
        rows={THEME_MAP.map((r, i) => {
          const alignui = r.ui === 'ui-overlay' && neutral === 'slate' ? SLATE_OVERLAY : r.alignui
          const differs = live[i] !== valueOf(alignui)
          return [
            <code className="tp-ui-token">--{r.ui}</code>,
            <div className="tp-alignui">
              {r.kind === 'colour' && <span className="tp-swatch" style={{ background: `var(--${r.ui})` }} aria-hidden />}
              <TokenName token={alignui} figma={alignui} copy={copy} />
              {differs && <b className="fp-differs">Differs from the map</b>}
            </div>,
            r.drives,
          ]
        })}
      />
      <p className="dp-note">
        Focus takes AlignUI's focus ring shape in place of UI SDK's outline: a 2 px gap in <code>--ui-background</code>, then a 2 px ring in{' '}
        <code>--ui-ring</code>, or in <code>--ui-destructive</code> on an invalid field or a destructive button. Error text takes{' '}
        <code>--state-error-dark</code>. Three tokens here are not AlignUI's first choice; <a href={hrefFor('ui-sdk-theming', 'contrast')} onClick={onLinkClick}>Contrast</a> says why.
      </p>
      <CopyStatus copy={copy} />
    </DocsSection>
  )
}

type Pair = { name: string; fg: string; bg: string; min: 3 | 4.5 }

const PAIRS: Pair[] = [
  { name: 'Text', fg: 'ui-foreground', bg: 'ui-background', min: 4.5 },
  { name: 'Descriptions and placeholders', fg: 'ui-muted-foreground', bg: 'ui-background', min: 4.5 },
  { name: 'Descriptions on a muted fill', fg: 'ui-muted-foreground', bg: 'ui-muted', min: 4.5 },
  { name: 'Text on primary', fg: 'ui-primary-foreground', bg: 'ui-primary', min: 4.5 },
  { name: 'Error text', fg: 'state-error-dark', bg: 'ui-background', min: 4.5 },
  { name: 'Invalid edges', fg: 'ui-destructive', bg: 'ui-background', min: 3 },
  { name: 'Control edges', fg: 'ui-input', bg: 'ui-background', min: 3 },
  { name: 'Checked fill', fg: 'ui-primary', bg: 'ui-background', min: 3 },
  { name: 'Focused field edge', fg: 'ui-ring-border', bg: 'ui-background', min: 3 },
  { name: 'Focus ring', fg: 'ui-ring', bg: 'ui-background', min: 3 },
]

function Verdict({ ratio, min }: { ratio: number | null; min: number }) {
  if (ratio == null) return <span className="tp-verdict">Couldn't measure</span>
  const ok = ratio >= min
  return (
    <span className="tp-verdict" data-ok={ok}>
      <Icon name={ok ? 'check' : 'cross'} />
      {ratio}:1 · {ok ? 'Passes' : `Below ${min}:1`}
    </span>
  )
}

/** Measures inside a throwaway element in the given mode, for the rows that compare both modes. */
function inMode<T>(mode: 'light' | 'dark', read: (host: Element) => T): T {
  const host = document.createElement('div')
  host.dataset.mode = mode
  host.hidden = true
  document.body.append(host)
  const value = read(host)
  host.remove()
  return value
}

function Contrast() {
  const ratios = useMeasured(() => PAIRS.map((p) => contrast(document.body, `var(--${p.fg})`, `var(--${p.bg})`)))
  const swaps = useMeasured(() => SWAPS.map((w) => [w.alignui, w.now].map((t) => contrast(document.body, `var(--${t})`, 'var(--bg-white-0)'))))
  const themes = useMeasured(() =>
    (['light', 'dark'] as const).map((mode) => inMode(mode, (host) => THEMES.map((t) => contrast(host, 'var(--static-static-white)', `var(--theme-${t}-base)`)))),
  )
  const { mode, neutral, theme } = useAppearance()
  return (
    <DocsSection
      id="contrast"
      title="Contrast"
      lede={`Measured in the browser for ${mode}, ${neutral} and ${theme}. Text needs 4.5:1; control edges, fills and focus need 3:1 (WCAG 2.2 1.4.3 and 1.4.11).`}
    >
      <div>
        <SpecTable
          caption="Contrast of the themed UI SDK colours"
          columns={['Pair', 'Colours', 'Ratio']}
          rows={PAIRS.map((p, i) => [
            p.name,
            <span className="tp-pair"><code>--{p.fg}</code> on <code>--{p.bg}</code></span>,
            <Verdict ratio={ratios[i]} min={p.min} />,
          ])}
        />
        <h3 className="tp-subhead">Where the theme departs from AlignUI</h3>
        <p className="dp-note">
          Three AlignUI tokens are below WCAG 2.2 AA on <code>--bg-white-0</code>, so the theme takes another AlignUI token in their place.
        </p>
        <SpecTable
          caption="AlignUI tokens below AA and the tokens used instead"
          columns={['Where', "AlignUI's token", 'Used instead']}
          rows={SWAPS.map((w, i) => [
            w.what,
            <span className="tp-pair"><code>--{w.alignui}</code> <Verdict ratio={swaps[i][0]} min={w.min} /></span>,
            <span className="tp-pair"><code>--{w.now}</code> <Verdict ratio={swaps[i][1]} min={w.min} /></span>,
          ])}
        />
        <h3 className="tp-subhead">Text on primary, every theme</h3>
        <p className="dp-note">
          A solid button's label, <code>--static-static-white</code>, on each theme's primary-base in both modes. Where it is below 4.5:1 the
          fix belongs to AlignUI's palette, so the theme keeps it and this table shows it.
        </p>
        <SpecTable
          caption="White text on each theme's primary-base"
          columns={['Theme', 'Light', 'Dark']}
          rows={THEMES.map((t: Theme, i) => [
            t[0].toUpperCase() + t.slice(1),
            <Verdict ratio={themes[0][i]} min={4.5} />,
            <Verdict ratio={themes[1][i]} min={4.5} />,
          ])}
        />
      </div>
    </DocsSection>
  )
}

export function ThemingPage() {
  return (
    <article className="dp-page tp-page">
      <DocsPageHeader
        title="UI SDK theming"
        lede="UI SDK's own components in the AlignUI look: colour, type, radius and focus ring come from the AlignUI tokens, and follow the mode, neutral and theme in the header."
      />
      <DocsSection id="how-theming-works" title="How the theme works">
        <p className="dp-note">
          UI SDK draws its default look from a few <code>--ui-*</code> tokens. One stylesheet, <code>ui-sdk.css</code>, loads after UI SDK's
          and sets each of them to an AlignUI token, and swaps UI SDK's focus outline for AlignUI's focus ring. Nothing in UI SDK is changed,
          and a component needs no class of ours: the markup below is all it takes.
        </p>
        <CodeBlock code={PLAIN_CODE} label="Using a themed component" />
        <p className="dp-note">These are UI SDK's components themed, not AlignUI's own components: those come one by one, each with its own page.</p>
      </DocsSection>
      <CoreSet />
      <LightAndDark />
      <TokenMap />
      <Contrast />
      <DocsSection id="what-stays" title="What stays UI SDK's">
        <ul className="tp-stays">
          <li><b>Sizes.</b> Heights, paddings and gaps are UI SDK's, in steps of <code>spacing-4</code>: a button or field is 32 px tall.</li>
          <li><b>Icons.</b> Chevrons, ticks and the close cross are UI SDK's own drawings. AlignUI's icons are not part of the system yet.</li>
          <li><b>Line height.</b> UI SDK's 1.5 times the text size, one value for every part.</li>
          <li><b>Components AlignUI has none of.</b> They take the same tokens and are left as they come.</li>
        </ul>
      </DocsSection>
    </article>
  )
}
