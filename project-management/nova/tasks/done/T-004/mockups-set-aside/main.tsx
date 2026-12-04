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
import './ui-sdk.css'
import { startFromUrl } from '../../design-system/appearance.ts'
import { pageBySlug } from '../../design-system/docs-pages.ts'
import { BASE } from '../../design-system/route.ts'
import { textSizeFromUrl } from '../../design-system/text-size.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'
import { THEMING_OUTLINE } from './theming/outline.ts'

/*
 * Design preview for T-004, dev only: the real docs shell with UI SDK in the AlignUI look (ui-sdk.css, loaded after
 * web.css as main.tsx will load it) and the UI SDK theming page written in. Open
 * /src/screens/design-preview/T-004/index.html?page=ui-sdk-theming (with &mode= &neutral= &theme= &text=125|150|200 and a
 * #section as needed; any other page slug shows that page under the theme). It moves the address to /design-system/<page>
 * so the shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: ui-sdk.css into src/theme, imported in main.tsx right after web.css; the registry
 * entry below; the page in the shell's CONTENT map (DocsShellDraft); theming/ under src/screens/design-system/.
 */
Object.assign(pageBySlug('ui-sdk-theming')!, {
  written: true,
  outline: THEMING_OUTLINE,
  keywords: ['theme', 'ui sdk', 'ui-sdk', '--ui', 'focus ring', 'contrast', 'button', 'input', 'checkbox', 'switch', 'select', 'tabs', 'dialog', 'toast'],
})

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'ui-sdk-theming'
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
