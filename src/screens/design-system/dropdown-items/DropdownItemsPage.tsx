import { Select, SelectLabel, SelectList, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { useCallback, useState, type ReactNode } from 'react'
import { hrefFor, onLinkClick, useOnBack } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { ButtonPicture } from '../../../components/ui/Button.tsx'
import {
  ArrowRightIcon,
  DropdownContent,
  DropdownEmpty,
  DropdownFooter,
  DropdownItem,
  DropdownItemPicture,
  DropdownSearch,
  DropdownSearchPicture,
  type DropdownItemMark,
  type DropdownItemPictureState,
  type DropdownItemSize,
  type DropdownItemType,
} from '../../../components/ui/DropdownItems.tsx'
import { FIGMA_TEXT, LISTS, MEDIA_CODE, type SampleRow } from './samples.tsx'
import { AddIcon, GlobeIcon } from './sample-pictures.tsx'
import './dropdown-items-page.css'

const SIZES: { value: DropdownItemSize; label: string }[] = [
  { value: 'small', label: 'Small (36)' },
  { value: 'large', label: 'Large (56)' },
]

const TYPES: { value: DropdownItemType; label: string }[] = [
  { value: 'basic', label: 'Basic' },
  { value: 'country', label: 'Country' },
  { value: 'avatar', label: 'Avatar' },
  { value: 'provider', label: 'Provider' },
  { value: 'brand', label: 'Brand' },
  { value: 'company', label: 'Company' },
]

type Mark = 'none' | DropdownItemMark
const MARKS: { value: Mark; label: string }[] = [
  { value: 'none', label: 'None: pick one' },
  { value: 'checkbox', label: 'Checkbox: pick several' },
  { value: 'switch', label: 'Toggle: turn several on' },
]

type End = 'check' | 'arrow' | 'none'
const ENDS: { value: End; label: string }[] = [
  { value: 'check', label: 'Check' },
  { value: 'arrow', label: 'Arrow' },
  { value: 'none', label: 'None' },
]

/** One list's look: what every row in it shows. */
type ListLook = {
  size: DropdownItemSize
  type: DropdownItemType
  mark: Mark
  end: End
  sublabel: boolean
  description: boolean
  badge: boolean
  shortcut: boolean
  search: boolean
  caption: boolean
  disabledRow: boolean
}

/** What the Playground shows when it opens: Figma's defaults (Basic, Small, no extra parts), with the Select page's check. */
const START: ListLook = { size: 'small', type: 'basic', mark: 'none', end: 'check', sublabel: false, description: false, badge: false, shortcut: false, search: false, caption: false, disabledRow: false }

const rowParts = (look: ListLook, row: SampleRow, i: number) => ({
  size: look.size,
  type: look.type,
  media: row.media,
  avatar: row.avatar,
  sublabel: look.sublabel ? FIGMA_TEXT.sublabel : undefined,
  description: look.size === 'large' && look.description ? row.description : undefined,
  badge: look.badge && i === 0 ? 'New' : undefined,
  shortcut: look.shortcut ? `⌘${i + 1}` : undefined,
  mark: look.mark === 'none' ? undefined : look.mark,
  check: look.mark === 'none' && look.end === 'check',
  trailingIcon: look.end === 'arrow' ? <ArrowRightIcon /> : undefined,
  disabled: look.disabledRow && i === 3,
})

/** The list's rows as data (UI SDK's `items`): each row's name, for the trigger and for the agent bridge. */
const itemsOf = (look: ListLook) => LISTS[look.type].rows.map((row, i) => ({ value: row.value, label: row.label, disabled: rowParts(look, row, i).disabled }))

/**
 * A docs sample: UI SDK's own select trigger (the AlignUI Select, no. 32, has its own card) opening a list of Dropdown
 * Items. Back closes the list with the page (useOnBack), as every open-able part on the docs.
 */
function SampleList({ look, name, label }: { look: ListLook; name?: string; label?: string }) {
  const list = LISTS[look.type]
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  useOnBack(useCallback(() => setOpen(false), []))
  const several = look.mark !== 'none'
  const rows = list.rows.map((row, i) => (
    <DropdownItem key={row.value} value={row.value} {...rowParts(look, row, i)}>{row.label}</DropdownItem>
  ))
  const content = (
    <DropdownContent>
      {look.search && <DropdownSearch aria-label={`Search ${(name ?? list.name).toLowerCase()}`} query={query} onClear={() => setQuery('')} />}
      {look.search && <DropdownEmpty />}
      <SelectList>{rows}</SelectList>
      {look.caption && <DropdownFooter>{FIGMA_TEXT.caption}</DropdownFooter>}
    </DropdownContent>
  )
  const trigger = (
    <div className="dp-control ddi-trigger">
      <SelectLabel>{label ?? name ?? list.name}</SelectLabel>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
    </div>
  )
  const shared = { items: itemsOf(look), open, onOpenChange: setOpen, query, onQueryChange: (q: string) => setQuery(q), placeholder: several ? 'Pick any' : 'Pick one' }
  return several ? (
    <Select<string, true> {...shared} multiple defaultValue={[list.rows[0].value]}>
      {trigger}
      {content}
    </Select>
  ) : (
    <Select<string> {...shared} defaultValue={list.rows[0].value}>
      {trigger}
      {content}
    </Select>
  )
}

/** A States cell: a picture of one row in the state, so it shows at a glance, over a live list to try it in. */
function Specimen({ look, state, row = 0, label }: { look: ListLook; state: DropdownItemPictureState; row?: number; label: string }) {
  const r = LISTS[look.type].rows[row]
  const parts = rowParts(look, r, row)
  return (
    <div className="ddi-specimen">
      <span className="ddi-picture" role="img" aria-label={`${r.label}, ${state === 'focus' ? 'focused' : state}`}>
        <DropdownItemPicture {...parts} state={state}>{r.label}</DropdownItemPicture>
      </span>
      <SampleList look={look} label={label} />
    </div>
  )
}

function codeOf(look: ListLook) {
  const list = LISTS[look.type]
  const several = look.mark !== 'none'
  const imports = ['DropdownContent', 'DropdownItem', look.search && 'DropdownSearch', look.search && 'DropdownEmpty', look.caption && 'DropdownFooter', look.end === 'arrow' && 'ArrowRightIcon'].filter(Boolean).join(', ')
  const rows = list.rows.map((row, i) => {
    const p = rowParts(look, row, i)
    const props = [
      `value="${row.value}"`,
      look.size !== 'small' && `size="${look.size}"`,
      look.type !== 'basic' && `type="${look.type}"`,
      MEDIA_CODE[look.type](i),
      p.sublabel && `sublabel="${p.sublabel}"`,
      p.description && `description="${p.description}"`,
      p.badge && `badge="${p.badge}"`,
      p.shortcut && `shortcut="${p.shortcut}"`,
      p.mark && `mark="${p.mark}"`,
      p.check && 'check',
      p.trailingIcon && 'trailingIcon={<ArrowRightIcon />}',
      p.disabled && 'disabled',
    ].filter(Boolean)
    return `      <DropdownItem ${props.join(' ')}>${row.label}</DropdownItem>`
  })
  return [
    `import { Select, SelectLabel, SelectList, SelectTrigger, SelectValue } from '@ui-sdk/react/select'`,
    `import { ${imports} } from '@/components/ui/DropdownItems'`,
    '',
    look.search && `const [query, setQuery] = useState('')`,
    '// The rows as data: the trigger shows a name before the list opens, and an agent can choose a row by it.',
    'const items = [',
    ...itemsOf(look).map((item) => `  { value: '${item.value}', label: '${item.label}'${item.disabled ? ', disabled: true' : ''} },`),
    ']',
    '',
    `// ${several ? 'A list people pick several from: multiple, and each row shows its mark.' : 'A list people pick one from; the chosen row shows its check.'}`,
    `<Select items={items}${several ? ' multiple' : ''} defaultValue=${several ? `{['${list.rows[0].value}']}` : `"${list.rows[0].value}"`}${look.search ? ' query={query} onQueryChange={setQuery}' : ''}>`,
    `  <SelectLabel>${list.name}</SelectLabel>`,
    '  <SelectTrigger><SelectValue /></SelectTrigger>',
    '  <DropdownContent>',
    look.search && `    <DropdownSearch aria-label="Search ${list.name.toLowerCase()}" query={query} onClear={() => setQuery('')} />`,
    look.search && '    <DropdownEmpty />',
    '    <SelectList>',
    ...rows,
    '    </SelectList>',
    look.caption && `    <DropdownFooter>${FIGMA_TEXT.caption}</DropdownFooter>`,
    '  </DropdownContent>',
    '</Select>',
  ]
    .filter((l) => l !== false)
    .join('\n')
}

function DropdownItemsPlayground() {
  const [look, setLook] = useState<ListLook>(START)
  const set = <K extends keyof ListLook>(key: K) => (value: ListLook[K]) => setLook((prev) => ({ ...prev, [key]: value }))
  return (
    <Playground
      label="Dropdown Items playground"
      live={<SampleList key={`${look.type}-${look.mark}`} look={look} />}
      code={codeOf(look)}
      controls={
        <>
          <PlaygroundSelect label="Size" value={look.size} options={SIZES} onChange={set('size')} />
          <PlaygroundSelect label="Type" value={look.type} options={TYPES} onChange={set('type')} />
          <PlaygroundSelect label="Mark" value={look.mark} options={MARKS} onChange={set('mark')} />
          <PlaygroundSelect label="Right icon" value={look.end} options={ENDS} onChange={set('end')} disabled={look.mark !== 'none'} />
          <PlaygroundSwitch label="Sublabel" checked={look.sublabel} onChange={set('sublabel')} />
          <PlaygroundSwitch label="Description (Large)" checked={look.description} onChange={set('description')} />
          <PlaygroundSwitch label="Badge on the first row" checked={look.badge} onChange={set('badge')} />
          <PlaygroundSwitch label="Shortcut" checked={look.shortcut} onChange={set('shortcut')} />
          <PlaygroundSwitch label="Search row" checked={look.search} onChange={set('search')} />
          <PlaygroundSwitch label="Caption under the list" checked={look.caption} onChange={set('caption')} />
          <PlaygroundSwitch label="Last row disabled" checked={look.disabledRow} onChange={set('disabledRow')} />
        </>
      }
    />
  )
}

const STATES: { value: DropdownItemPictureState; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'hover', label: 'Hover' },
  { value: 'selected', label: 'Selected' },
  { value: 'selected-hover', label: 'Selected hover' },
  { value: 'focus', label: 'Focused' },
  { value: 'disabled', label: 'Disabled' },
]

/** A Figma default row of a type, for the pictures: "Label", its first sample picture, and Large's "Descriptions". */
function FigmaRow({ type, size, state, ...parts }: { type: DropdownItemType; size: DropdownItemSize; state: DropdownItemPictureState } & Partial<Parameters<typeof DropdownItemPicture>[0]>) {
  const row = LISTS[type].rows[type === 'country' ? 3 : 0]
  return (
    <DropdownItemPicture type={type} size={size} state={state} media={row.media} avatar={row.avatar} description={size === 'large' ? FIGMA_TEXT.description : undefined} {...parts}>
      {parts.children ?? FIGMA_TEXT.label}
    </DropdownItemPicture>
  )
}

/** Every state of one type in one size: a card per type, so the six types wrap instead of running past the page. */
function StateCard({ size, type }: { size: (typeof SIZES)[number]; type: (typeof TYPES)[number] }) {
  return (
    <section className="ddi-card" aria-labelledby={`ddi-${size.value}-${type.value}`}>
      <h4 id={`ddi-${size.value}-${type.value}`}>{type.label}</h4>
      <dl>
        {STATES.map((st) => (
          <div key={st.value}>
            <dt>{st.label}</dt>
            <dd>
              <span className="ddi-picture" role="img" aria-label={`Dropdown item, ${type.label}, ${size.label}, ${st.label.toLowerCase()}`}>
                <FigmaRow type={type.value} size={size.value} state={st.value} check />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** One optional part, in both sizes; at rest and chosen when the part shows the choice. */
function PartRow({ name, figma, note, parts, chosen }: { name: string; figma: string; note: ReactNode; parts: Partial<Parameters<typeof DropdownItemPicture>[0]>; chosen?: boolean }) {
  return (
    <li className="ddi-part">
      <div className="ddi-part-text">
        <h4>{name}</h4>
        <p><span className="ddi-figma">Figma: {figma}.</span> {note}</p>
      </div>
      <div className="ddi-part-pictures" data-chosen={chosen ? '' : undefined}>
        {SIZES.map((s) =>
          (chosen ? (['default', 'selected'] as const) : (['default'] as const)).map((st) => (
            <span key={`${s.value}-${st}`} className="ddi-picture" role="img" aria-label={`${name}, ${s.label}${chosen ? (st === 'default' ? ', at rest' : ', chosen') : ''}`}>
              <FigmaRow type="basic" size={s.value} state={st} {...parts} />
            </span>
          )),
        )}
      </div>
    </li>
  )
}

function Probes() {
  const on = 'bg/white-0 (the list)'
  const text = (cls: string, what: string, token: string, preview?: 'hover') => (
    <span className="al-dropdown-item" data-size="small" data-preview={preview}>
      <span className={cls} data-check="text" data-what={what} data-token={token} data-on={preview ? 'bg/weak-50 (hover)' : on}>{FIGMA_TEXT.label}</span>
    </span>
  )
  return (
    <>
      {text('al-dropdown-item-label', 'Label', 'text/strong-950')}
      {text('al-dropdown-item-sublabel', 'Sublabel', 'text/soft-400')}
      {text('al-dropdown-item-sublabel', 'Sublabel, hover', 'text/soft-400', 'hover')}
      <span className="al-dropdown-item" data-size="large">
        <span className="al-dropdown-item-description" data-check="text" data-what="Description" data-token="text/sub-600" data-on={on}>{FIGMA_TEXT.description}</span>
      </span>
      <span className="al-dropdown-item" data-size="small">
        <kbd className="al-dropdown-item-shortcut" data-check="text" data-what="Shortcut" data-token="text/sub-600" data-on="bg/white-0 (its key)">⌘1</kbd>
      </span>
      <span className="al-dropdown-item" data-size="small">
        <span className="al-dropdown-item-icon" data-check="icon" data-what="Left icon and right icon" data-token="icon/sub-600" data-on={on}><GlobeIcon /></span>
      </span>
      <span className="al-dropdown-item" data-size="small" data-preview="focus" data-check="ring" data-what="Focus ring (keyboard highlight)" data-token="alpha/slate/alpha-16" data-on={on}>
        <span className="al-dropdown-item-label">{FIGMA_TEXT.label}</span>
      </span>
      <span className="al-dropdown-search">
        <span className="al-dropdown-search-input" data-placeholder="" data-check="text" data-what="Search placeholder" data-token="text/soft-400" data-on={on}>Search...</span>
      </span>
      <span className="al-dropdown-empty">
        <span data-check="text" data-what="No results" data-token="text/soft-400" data-on={on}>No results</span>
      </span>
      <span className="al-dropdown-search">
        <span className="al-dropdown-search-icon" data-check="icon" data-what="Search icon, at rest" data-token="icon/soft-400" data-on={on}><GlobeIcon /></span>
      </span>
      <DropdownFooter>
        <span data-check="text" data-what="Caption" data-token="text/soft-400" data-on={on}>{FIGMA_TEXT.caption}</span>
      </DropdownFooter>
    </>
  )
}

export function DropdownItemsPage() {
  const several: ListLook = { ...START, mark: 'checkbox' }
  return (
    <article className="dp-page ddi-page">
      <DocsPageHeader title="Dropdown Items" lede="The rows of a select’s list: an icon, flag, person or logo, a label, and any of a checkbox, sublabel, badge, shortcut, toggle or right icon. Two sizes, six types, and a search row to put above the rows and a line of small print to put under them. They look like AlignUI and behave like UI SDK’s Select items.">
        <CodeBlock code="import { DropdownContent, DropdownItem, DropdownSearch, DropdownEmpty, DropdownFooter } from '@/components/ui/DropdownItems'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a size, a type and the parts every row shows, then open the list and choose. The code under it follows what you pick. The trigger is UI SDK's own select trigger: the AlignUI Select has its own page.">
        <DropdownItemsPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live in a list you open, then pictures of every state of every type in both sizes.">
        <StateGrid
          states={[
            { name: 'Default and hover', how: 'Open the list and point at a row, or move with the arrow keys: the row under the pointer or the keys turns bg/weak-50.', specimen: <Specimen look={START} state="hover" row={1} label="Region, hover" /> },
            { name: 'Selected', how: 'Choose a row: the list closes, and next time it opens on that row, with its check.', specimen: <Specimen look={{ ...START, type: 'country' }} state="selected" label="Country, selected" /> },
            { name: 'Selected with a checkbox', how: 'Choose rows: each one’s Checkbox checks, and the list stays open while you pick.', specimen: <Specimen look={several} state="selected" label="Region, several" /> },
            { name: 'Selected with a toggle', how: 'Choose rows: each one’s Toggle turns on.', specimen: <Specimen look={{ ...START, type: 'brand', mark: 'switch' }} state="selected" label="Connected apps" /> },
            { name: 'Focused', how: 'Open the list with the keyboard and move with the arrows: the row also gets the focus ring.', specimen: <Specimen look={{ ...START, type: 'avatar' }} state="focus" row={1} label="Assignee, keyboard" /> },
            { name: 'Disabled', how: 'The last row is disabled: grey, the pointer and the arrow keys pass it by.', specimen: <Specimen look={{ ...START, type: 'provider', disabledRow: true }} state="disabled" row={3} label="Payment method" /> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing. Figma’s Selected looks the same as Default unless a part shows it, so these chosen rows show the check the Select page’s lists use.</p>
          {SIZES.map((s) => (
            <div key={s.value} className="ddi-matrix">
              <h4 className="ddi-matrix-title">{s.label}</h4>
              <div className="ddi-cards">
                {TYPES.map((t) => <StateCard key={t.value} size={s} type={t} />)}
              </div>
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection id="parts" title="Parts" lede="What a row can show besides its label, each in Small and Large; the checkbox, toggle and check also chosen. Every part is optional; a row can show several.">
        <ul className="ddi-parts">
          <PartRow chosen name="Checkbox" figma="Checkbox" parts={{ mark: 'checkbox' }} note="Before the picture. For a list people pick several from: it checks while its row is chosen. It is the row’s mark, not a control of its own." />
          <PartRow name="Sublabel" figma="Sublabel" parts={{ sublabel: FIGMA_TEXT.sublabel }} note="Grey text after the label." />
          <PartRow name="Description" figma="Edit Description, Large only" parts={{}} note="A second line under the label. Small rows have none." />
          <PartRow name="Badge" figma="Badge" parts={{ badge: FIGMA_TEXT.badge }} note="The Badge, Lighter Blue Medium, after the text; grey on a disabled row." />
          <PartRow name="Shortcut" figma="Shortcut" parts={{ shortcut: FIGMA_TEXT.shortcut }} note="A key hint, like ⌘1. It only shows the keys: the app that offers the shortcut handles them." />
          <PartRow chosen name="Toggle" figma="Toggle" parts={{ mark: 'switch' }} note="The Switch at the end: on while its row is chosen. Like the Checkbox, it is the row’s mark." />
          <PartRow name="Right icon" figma="Right Icon (arrow-right-s-line), or check-line on the Select page's lists" parts={{ trailingIcon: <ArrowRightIcon /> }} note="An icon at the end. With check, the check shows only on the chosen row (below: the check)." />
          <PartRow chosen name="Right icon, check" figma="Right Icon picked as check-line" parts={{ check: true }} note="The Select page’s lists: a check on the chosen row." />
          <PartRow name="Button" figma="Button: a Link Button on Small, a Button X-Small on Large" parts={{ button: true }} note={<>Drawn here only. A row in a select’s list is an option, which can hold nothing pressable, so the button can’t be reached by keyboard there. The <b>Dropdown menu</b> gets it, as its own item, on its own page.</>} />
        </ul>
        <div className="dp-example" id="extra-rows">
          <h3>Search, button and caption rows</h3>
          <p>Figma’s Dropdown Misc Items, and the line a search shows when nothing matches. A search row goes above the rows and filters them as you type; a line of small print goes under them. Try them in the Playground: Search row, and Caption under the list. Figma’s button row is drawn here only: Tab closes a select’s list before it reaches a button, so the <b>Dropdown menu</b> gets it, on its own page.</p>
          <div className="ddi-extras">
            {(['default', 'hover', 'active', 'active-hover'] as const).map((st) => (
              <figure key={st}>
                <span className="ddi-picture" role="img" aria-label={`Search row, ${st.replace('-', ' ')}`}>
                  <DropdownSearchPicture state={st} text={st.startsWith('active') ? 'Fra' : undefined} />
                </span>
                <figcaption>Search, {{ default: 'default', hover: 'hover', active: 'active (typing)', 'active-hover': 'active hover' }[st]}</figcaption>
              </figure>
            ))}
            <figure>
              <span className="ddi-picture" role="img" aria-label="No results line">
                <span className="al-dropdown-empty">No results</span>
              </span>
              <figcaption>No results: when a search matches no row (Added beyond Figma)</figcaption>
            </figure>
            <figure>
              <span className="ddi-picture" role="img" aria-label="Button row">
                <span className="al-dropdown-footer" data-kind="button">
                  <ButtonPicture kind="neutral" variant="stroke" size="x-small" leadingIcon={<AddIcon />}>{FIGMA_TEXT.button}</ButtonPicture>
                </span>
              </span>
              <figcaption>Button: the Button, Neutral Stroke X-Small, full width. Drawn here only; the Dropdown menu gets it</figcaption>
            </figure>
            <figure>
              <span className="ddi-picture" role="img" aria-label="Caption row">
                <span className="al-dropdown-footer" data-kind="caption">{FIGMA_TEXT.caption}</span>
              </span>
              <figcaption>Caption: small print under the list</figcaption>
            </figure>
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use each size and type, and what to use instead.">
        <dl className="ddi-pick">
          <div>
            <dt>Sizes</dt>
            <dd>Small (36) for most lists: one line per row. Large (56) when a row needs a second line to tell rows apart, like an email under a name, or a card’s last digits.</dd>
          </div>
          <div>
            <dt>Types</dt>
            <dd>Basic with an icon, or no picture at all; Country with its flag, for a country or a language; Avatar for people; Provider for a payment method’s card; Brand for an app or a service; Company for a workspace or an organisation. Keep one type in a list.</dd>
          </div>
          <div>
            <dt>One or several</dt>
            <dd>For one choice, give rows <code>check</code>: the chosen row shows it, and the list closes when you choose. For several, make the Select <code>multiple</code> and give rows <code>mark="checkbox"</code>; the list stays open while people pick. A Toggle mark reads as “on or off” rather than “picked”, for a list of things to turn on, like connected apps.</dd>
          </div>
          <div>
            <dt>Search and caption</dt>
            <dd>Add the search row once a list is longer than about ten rows. Put version or legal small print in a caption row under the list. For an action under the rows, like “Add Workspace”, use the Dropdown menu: a select’s list closes on Tab before reaching a button.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Rows of a select’s list, with or without a search above them.', 'Show a picture that helps people find the row: a flag, a face or a logo.', 'Let people pick several rows, each with its checkbox.']}
          avoid={['Run actions from a menu button: use the Dropdown menu, which takes buttons, links and sub-menus.', 'Pick one of two or three options people should see at once: use a Radio or a Segmented Control.', 'Hold a form or a long text: use a Popover or a Modal.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <span className="ddi-list-picture" role="img" aria-label="A list of countries, each with its flag">
                  {LISTS.country.rows.slice(0, 3).map((r, i) => <DropdownItemPicture key={r.value} type="country" media={r.media} check state={i === 1 ? 'selected' : 'default'}>{r.label}</DropdownItemPicture>)}
                </span>
              ),
              text: 'Keep one type in a list, so every row starts with the same kind of picture.',
            },
            {
              tone: 'dont',
              specimen: (
                <span className="ddi-list-picture" role="img" aria-label="A list mixing a flag, a face and a logo">
                  <DropdownItemPicture type="country" media={LISTS.country.rows[1].media}>France</DropdownItemPicture>
                  <DropdownItemPicture type="avatar" avatar={LISTS.avatar.rows[0].avatar}>James Brown</DropdownItemPicture>
                  <DropdownItemPicture type="brand" media={LISTS.brand.rows[0].media}>Monday.com</DropdownItemPicture>
                </span>
              ),
              text: 'Mix flags, faces and logos in one list: people can no longer scan down the pictures.',
            },
            {
              tone: 'do',
              specimen: (
                <span className="ddi-list-picture" role="img" aria-label="A list with checkboxes, two checked">
                  {LISTS.basic.rows.slice(0, 3).map((r, i) => <DropdownItemPicture key={r.value} media={r.media} mark="checkbox" state={i < 2 ? 'selected' : 'default'}>{r.label}</DropdownItemPicture>)}
                </span>
              ),
              text: 'Show checkboxes when people can pick several rows.',
            },
            {
              tone: 'dont',
              specimen: (
                <span className="ddi-list-picture" role="img" aria-label="A pick-one list with checkboxes">
                  {['Monthly', 'Yearly'].map((p, i) => <DropdownItemPicture key={p} mark="checkbox" state={i === 0 ? 'selected' : 'default'}>{p}</DropdownItemPicture>)}
                </span>
              ),
              text: 'Use checkboxes for a choice of one, like a plan: they promise more than one. Use the check.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys a list answers to, what a screen reader hears, and the colour pairs below AA.">
        <SpecTable
          caption="Dropdown Items keyboard, in an open list"
          columns={['Key', 'Does']}
          rows={[
            [<><kbd>↓</kbd> <kbd>↑</kbd></>, 'Move to the next or the previous row; disabled rows are skipped. At the end they wrap to the start.'],
            [<><kbd>Home</kbd> <kbd>End</kbd></>, 'Move to the first or the last row.'],
            [<kbd>Enter</kbd>, 'Chooses the row. A pick-one list closes and focus goes back to its trigger.'],
            [<kbd>Space</kbd>, 'Chooses the row, as Enter. In a search row it types a space instead.'],
            ['Letters', 'Move to the next row whose label starts with them. In a search row they filter the rows instead.'],
            [<kbd>Esc</kbd>, 'Closes the list without choosing, and focus goes back to its trigger.'],
            [<kbd>Tab</kbd>, 'Closes the list and moves on, as a native select does. It doesn’t stop on the search’s Clear.'],
          ]}
        />
        <ul className="ddi-notes">
          <li>Screen readers hear each row as an option of a list box, with its label and “selected” or “not selected”, and its place, like “2 of 4”. A disabled row is read as dimmed.</li>
          <li>The picture at the start (icon, flag, face or logo), the checkbox, the toggle and the check are hidden from screen readers: “selected” says what they show. Name a row by its words, so the picture never carries meaning alone.</li>
          <li>The sublabel, description, badge and shortcut are read with the label, in that order. Keep them short.</li>
          <li>Rows are 36 or 56 px high, over the 24 px WCAG 2.2 asks for a target (2.5.8), and fill the list’s width. On a touch screen UI SDK makes a row at least 44 px high.</li>
          <li>The row under the keys turns bg/weak-50, a change too faint to find on its own, so the keyboard’s row also gets the Button’s Neutral focus ring.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for icons and the focus ring (1.4.11). Disabled rows are left out: WCAG asks no contrast of what can’t be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Dropdown Items" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="ddi-built">
          <p>
            <b>UI SDK’s Select</b> (<code>@ui-sdk/react/select</code>): each row is a <code>SelectItem</code>, the list frame is <code>SelectContent</code> with the rows in a <code>SelectList</code>, the picture at the start is a <code>SelectItemIcon</code> and the search row a <code>SelectInput</code>. Every behaviour below is UI SDK’s, unchanged.
          </p>
          <ul>
            <li><b>Choosing.</b> A press, Enter or Space chooses a row. A pick-one list closes and shows the choice in its trigger; with <code>multiple</code> the list stays open and each press adds or removes a row.</li>
            <li><b>Keys.</b> Arrow keys, Home and End move between rows, skipping disabled ones; typing a label’s first letters jumps to it; Esc closes without choosing.</li>
            <li><b>Search.</b> The search row filters the rows as you type, while the arrow keys still move through what is left; closing the list empties it. <code>DropdownEmpty</code> (UI SDK’s <code>SelectEmpty</code>) says when nothing matches.</li>
            <li><b>Placement.</b> The list opens under its trigger, flips above it near the bottom of the screen, never runs past the screen’s edge, and scrolls when it is taller than the room it has.</li>
            <li><b>Touch.</b> On a touch screen a row is at least 44 px high.</li>
            <li><b>Readable by agents.</b> In development the select joins UI SDK’s agent bridge by its label. Give the Select its rows as <code>items</code> (<code>{'{ value, label }'}</code>), and an agent can read each row by its name and its value, open the list and choose a row by that name, even with a sublabel or badge on it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the rows in two sizes, six types and their states, their parts, the search and caption rows and the list frame, from the AlignUI tokens; the Checkbox, Switch, Badge and Avatar are the AlignUI components. Figma’s Button on a row and its button row are drawn in the pictures only: the Dropdown menu gets them. Things the Figma file doesn’t draw are listed under <a href={hrefFor('dropdown-items', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Dropdown Items do that the AlignUI Figma file doesn't draw or do, and how to see it.">
        <ul className="ddi-added">
          <li>
            <h3>Focus ring on the keyboard’s row</h3>
            <p>Figma draws no focus. While the arrow keys move through a list, the row they are on gets the Button’s Neutral focus ring as well as the hover fill (WCAG 2.4.7), and changes at once: Figma’s 200 ms fade is kept for the pointer, so the fill never trails fast arrow presses. Open a list with Enter and press ↓ to see it.</p>
          </li>
          <li>
            <h3>The checkbox and toggle follow the row</h3>
            <p>Figma draws them as separate parts. Here they are the row’s own mark: choosing the row checks the box or turns the toggle on, and they are never pressed on their own, since an option in a list box can hold nothing pressable (team decision, 2026-12-10).</p>
          </li>
          <li>
            <h3>Figma’s buttons are pictures here</h3>
            <p>Figma’s Button on a row, and its button row under the list, are drawn in Parts only. An option can hold nothing pressable, and Tab closes a select’s list before it reaches a button row, so neither could be used by keyboard (WCAG 2.1.1). The <b>Dropdown menu</b> gets both, on its own page (team decisions, 2026-12-10).</p>
          </li>
          <li>
            <h3>Text that wraps, parts that move down</h3>
            <p>A long label, sublabel or description wraps inside its row. When the text would get less than about eight characters of room (a narrow phone with large text), the badge, shortcut, toggle, check or icon move to a second line at the row’s end. The search row’s Clear moves the same way, so nothing runs past the list. Open the Playground on a phone with 200% text to see it.</p>
          </li>
          <li>
            <h3>The list grows with text</h3>
            <p>Figma’s list is 300 px wide. Here it is 300 px at 100% text and grows with the text size, never wider than the room beside its trigger.</p>
          </li>
          <li>
            <h3>Clear search is a button</h3>
            <p>Figma draws only the close icon in the search row. Here it is a button named “Clear search”: press it to empty the search, and focus goes back to the field. It has the Button’s Neutral focus ring (WCAG 2.4.7), though Tab closes the list before reaching it: by keyboard, delete the text instead. Type in a search row to see it.</p>
          </li>
          <li>
            <h3>No results</h3>
            <p>Figma draws no empty search. When nothing matches, the list says “No results” in small grey text (text/soft-400), and a screen reader hears it. Type “zz” in a search row to see it.</p>
          </li>
          <li>
            <h3>Reduced motion</h3>
            <p>With reduced motion turned on, the fill changes at once instead of fading in Figma’s 200 ms.</p>
          </li>
          <li>
            <h3>Forced colours</h3>
            <p>Forced colours (Windows contrast themes) remove fills and shadows, which would hide the row under the keys and the list’s edge. There the row gets an outline in the system’s highlight colour, and the list an edge in its text colour.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. DropdownItem’s value, label, disabled, className and ref are UI SDK’s SelectItem’s; the rest are AlignUI’s.">
        <SpecTable
          caption="DropdownItem props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>value</code>, <code>T</code>, 'What the select’s value becomes when this row is chosen.'],
            [<code>children</code>, <code>string</code>, 'The label. Figma: Edit Label.'],
            [<code>size</code>, <code>"small" | "large"</code>, 'Small (36) or Large (56). Figma: Size. Default "small".'],
            [<code>type</code>, <code>"basic" | "country" | "avatar" | "provider" | "brand" | "company"</code>, 'What sits at the start. Figma: Type. Default "basic".'],
            [<code>media</code>, <code>ReactNode</code>, 'The icon (in currentColor), flag or logo at the start. Figma: Pick Left, Pick Country, Pick Provider, Pick Brand, Pick Company.'],
            [<code>avatar</code>, <code>{'{ name, src? }'}</code>, 'The person, for type "avatar": the Avatar at 20 or 40 px.'],
            [<code>sublabel</code>, <code>string</code>, 'Grey text after the label. Figma: Sublabel.'],
            [<code>description</code>, <code>string</code>, 'A second line, Large only. Figma: Edit Description.'],
            [<code>badge</code>, <code>string</code>, 'A Lighter Blue Badge after the text. Figma: Badge.'],
            [<code>shortcut</code>, <code>string</code>, 'A key hint, like "⌘1". Figma: Shortcut.'],
            [<code>mark</code>, <code>"checkbox" | "switch"</code>, 'A Checkbox before the picture, or a Switch at the end, shown on while the row is chosen. Figma: Checkbox, Toggle.'],
            [<code>check</code>, <code>boolean</code>, 'A check at the end of the chosen row. Figma: Right Icon, check-line.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'Any other icon at the end. Figma: Right Icon.'],
            [<code>disabled</code>, <code>boolean</code>, 'Grey; the pointer and the keys pass it by. Figma: State Disabled.'],
            [<code>label</code>, <code>string</code>, 'The text the trigger shows and typing finds, when it isn’t the label. In an Inline Select it is the short value (FRA); typing and agents use the row’s name.'],
            [<code>className</code>, <code>string</code>, 'A class for the row.'],
            [<code>ref</code>, <code>Ref&lt;HTMLDivElement&gt;</code>, 'The row, the option in the list.'],
          ]}
        />
        <SpecTable
          caption="DropdownContent, DropdownSearch, DropdownEmpty and DropdownFooter"
          columns={['Part', 'Props', 'Does']}
          rows={[
            [<code>DropdownContent</code>, <>UI SDK’s <code>SelectContent</code> props; <code>sideOffset</code> default 10</>, 'The list frame, 300 px wide, 10 px under its trigger. Holds a SelectList of rows.'],
            [<code>DropdownSearch</code>, <><code>query</code>, <code>onClear</code>, <code>placeholder</code> (default "Search..."), <code>clearLabel</code> (default "Clear search"), <code>aria-label</code>, and UI SDK’s <code>SelectInput</code> props, but for <code>className</code></>, 'The search row. Pass the Select’s query, and empty it in onClear.'],
            [<code>DropdownEmpty</code>, <>UI SDK’s <code>SelectEmpty</code> props; <code>children</code> default "No results"</>, 'What a search says when no row matches. Put it before the SelectList.'],
            [<code>DropdownFooter</code>, <><code>children</code>: the text, and a <code>div</code>’s props</>, 'A line of small print under the list. Figma’s button row has no part here: use the Dropdown menu.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
