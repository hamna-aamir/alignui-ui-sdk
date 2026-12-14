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
import { CHECKBOX_CARD_OUTLINE } from './checkbox-card-page/checkbox-card-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-020, dev only: the real docs shell, plus the Checkbox Card and its page. Open
 * /src/screens/design-preview/T-020/index.html?page=checkbox-card (with &mode= &neutral= &theme= &text=125|150|200 and a
 * #section as needed). It moves the address to /design-system/checkbox-card so the shell's routing works; a reload there
 * shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the entry below in the registry (docs-pages.ts, Components, after Checkbox Label:
 * component-list no. 23 closes Group 3), the page in DocsShell's CONTENT, the drafts in components/ into
 * src/components/ui (CheckboxCardDraft as CheckboxCard, choice-card and its CSS, for the Radio and Switch Cards to share),
 * and checkbox-card-page/ into src/screens/design-system/checkbox-card/.
 */
if (!pageBySlug('checkbox-card')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'checkbox-label')
  DOCS_PAGES.splice(after + 1, 0, {
    slug: 'checkbox-card',
    label: 'Checkbox Card',
    group: 'components',
    written: true,
    summary: 'A card people check, pressable all over, with an icon, a person or a logo beside its label.',
    outline: CHECKBOX_CARD_OUTLINE,
    keywords: ['checkbox card', 'checkbox', 'card', 'choice card', 'option card', 'selectable card', 'multi-select', 'avatar', 'icon', 'payment', 'brand', 'company', 'logo', 'description', 'badge'],
  })
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'checkbox-card'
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
