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
import { COMPACT_BUTTON_OUTLINE } from './compact-page/compact-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-009, dev only: the real docs shell (with Button and the template as T-008 landed them), plus the
 * Compact Button and its page. Open /src/screens/design-preview/T-009/index.html?page=compact-button (with &mode=
 * &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/<page> so the
 * shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the Compact Button entry below in the registry (docs-pages.ts, Components, right
 * after Button), CompactButtonPage in DocsShell's CONTENT, and CompactButtonDraft with its CSS into src/components/ui as
 * CompactButton.
 */
if (!pageBySlug('compact-button')) {
  DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === 'button') + 1, 0, {
    slug: 'compact-button',
    label: 'Compact Button',
    group: 'components',
    written: true,
    summary: 'A small icon button, 24 or 20 px, for tight spots like closing a card or clearing a field.',
    outline: COMPACT_BUTTON_OUTLINE,
    keywords: ['compact', 'icon button', 'close', 'dismiss', 'small button', 'stroke', 'ghost', 'white', 'modifiable', 'full radius'],
  })
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'compact-button'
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
