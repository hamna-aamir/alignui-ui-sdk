import '../../../agent.ts'
import '../../../theme/colors.css'
import '../../../theme/fonts.css'
import '../../../theme/typography.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-sdk/core/web.css'
import '../../../theme/spacing.css'
import '../../../theme/radius.css'
import '../../../theme/shadows.css'
import '../../../theme/gradients.css'
import '../../../theme/layout-grids.css'
import { startFromUrl } from '../../design-system/appearance.ts'
import { DOCS_PAGES, pageBySlug } from '../../design-system/docs-pages.ts'
import { BASE } from '../../design-system/route.ts'
import { textSizeFromUrl } from '../../design-system/text-size.ts'
import { DROPDOWN_ITEMS_OUTLINE } from './dropdown-items-page/dropdown-items-outline.ts'
import { INLINE_SELECT_OUTLINE } from './inline-select-page/inline-select-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-019, dev only: the real docs shell, plus Dropdown Items and Inline Select and their pages. Open
 * /src/screens/design-preview/T-019/index.html?page=dropdown-items (or page=inline-select; with &mode= &neutral= &theme=
 * &text=125|150|200 and a #section as needed). It moves the address to /design-system/<page> so the shell's routing
 * works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the two entries below in the registry (docs-pages.ts, Components, after Switch:
 * component-list no. 31 opens Group 6, and no. 35 closes it; Select, Compact Select and Compact Select for Input, nos.
 * 32 to 34, go between them when they are built, and Switch Label, Switch Card and Integration Switch, nos. 28 to 30,
 * before them), the pages in DocsShell's CONTENT, the drafts in components/ into src/components/ui (DropdownItemDraft
 * as DropdownItem, InlineSelectDraft as InlineSelect, dropdown-icons, and their CSS), and the page folders into
 * src/screens/design-system/dropdown-items/ and inline-select/.
 */
if (!pageBySlug('dropdown-items')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'switch')
  DOCS_PAGES.splice(
    after + 1,
    0,
    {
      slug: 'dropdown-items',
      label: 'Dropdown Items',
      group: 'components',
      written: true,
      summary: 'The rows of a select’s list, with a search row on top and a button or small print under it.',
      outline: DROPDOWN_ITEMS_OUTLINE,
      keywords: ['dropdown', 'dropdown items', 'option', 'options', 'list', 'select', 'listbox', 'menu item', 'row', 'search', 'multi-select', 'checkbox', 'country', 'avatar', 'logo'],
    },
    {
      slug: 'inline-select',
      label: 'Inline Select',
      group: 'components',
      written: true,
      summary: 'A select with no box that sits in a line of text, like a currency or a language.',
      outline: INLINE_SELECT_OUTLINE,
      keywords: ['inline select', 'select', 'dropdown', 'picker', 'currency', 'language', 'country', 'locale', 'chevron', 'inline'],
    },
  )
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'dropdown-items'
params.delete('page')
const query = params.size ? `?${params}` : ''
if (!location.pathname.startsWith(BASE)) history.replaceState(null, '', `${BASE}/${page}${query}${location.hash}`)

startFromUrl()
textSizeFromUrl()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DocsShellDraft />
  </StrictMode>,
)
