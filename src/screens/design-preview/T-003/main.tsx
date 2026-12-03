import '../../../agent.ts'
import '../../../theme/colors.css'
import '../../../theme/fonts.css'
import '../../../theme/typography.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-sdk/core/web.css'
import './spacing.css'
import './radius.css'
import './shadows.css'
import './gradients.css'
import './layout-grids.css'
import { startFromUrl } from '../../design-system/appearance.ts'
import { DOCS_PAGES, pageBySlug } from '../../design-system/docs-pages.ts'
import { BASE } from '../../design-system/route.ts'
import { textSizeFromUrl } from '../../design-system/text-size.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'
import { GRIDS_OUTLINE, GRADIENTS_OUTLINE, RADIUS_OUTLINE, SHADOWS_OUTLINE, SPACING_OUTLINE } from './foundations/outlines.ts'

/*
 * Design preview for T-003, dev only: the real docs shell with the Spacing, Radius, Shadows, Gradients and Layout grids
 * pages written in. Open /src/screens/design-preview/T-003/index.html?page=spacing (or radius, shadows, gradients,
 * layout-grids; with &mode= &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to
 * /design-system/<page> so the shell's routing works; a reload there shows the real site, so open the preview's own
 * address again instead.
 *
 * What Build changes in the real site: the registry entries below (written, outline, keywords; two new pages), the pages
 * in the shell's CONTENT map (DocsShellDraft), and the five token files into src/theme, imported in main.tsx.
 */
Object.assign(pageBySlug('spacing')!, { written: true, outline: SPACING_OUTLINE, keywords: ['space', 'padding', 'gap', 'margin', 'tokens'] })
Object.assign(pageBySlug('radius')!, { written: true, outline: RADIUS_OUTLINE, keywords: ['corner', 'rounded', 'border radius', 'tokens'] })
Object.assign(pageBySlug('shadows')!, { written: true, outline: SHADOWS_OUTLINE, keywords: ['elevation', 'effects', 'box-shadow', 'focus ring', 'tokens'] })
const after = DOCS_PAGES.indexOf(pageBySlug('shadows')!) + 1
if (!pageBySlug('gradients'))
  DOCS_PAGES.splice(
    after,
    0,
    { slug: 'gradients', label: 'Gradients', group: 'foundations', written: true, summary: 'Every gradient paint style, fancy and linear, in light and dark.', outline: GRADIENTS_OUTLINE, keywords: ['fancy', 'linear', 'background', 'tokens'] },
    { slug: 'layout-grids', label: 'Layout grids', group: 'foundations', written: true, summary: 'The four 1440 layout grids: columns, gutters and the space for a sidebar.', outline: GRIDS_OUTLINE, keywords: ['grid', 'columns', 'gutter', 'layout', 'tokens'] },
  )

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'spacing'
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
