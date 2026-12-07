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
import { SOCIAL_BUTTON_OUTLINE } from './social-page/social-outline.ts'
import { BUTTON_GROUP_OUTLINE } from './group-page/group-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-009, dev only: the real docs shell (with Button and the template as T-008 landed them), plus the
 * Compact Button and its page. Open /src/screens/design-preview/T-009/index.html?page=compact-button (with &mode=
 * &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/<page> so the
 * shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * Compact, Link and Fancy Button are built (T-009 hand-off 1): their registry entries and pages are the real ones.
 *
 * What Build changes in the real site: the Compact Button, Link Button, Fancy Button, Social Button and Button Group entries
 * below in the registry (docs-pages.ts, Components, right after Button, in that order), CompactButtonPage, LinkButtonPage,
 * FancyButtonPage, SocialButtonPage and ButtonGroupPage in DocsShell's CONTENT, and CompactButtonDraft, LinkButtonDraft,
 * FancyButtonDraft, SocialButtonDraft (with social-logos.tsx) and ButtonGroupDraft and their CSS into src/components/ui as
 * CompactButton, LinkButton, FancyButton, SocialButton and ButtonGroup. Open ?page=link-button, ?page=fancy-button,
 * ?page=social-button or ?page=button-group for those pages.
 */
if (!pageBySlug('social-button')) {
  DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === 'fancy-button') + 1, 0, {
    slug: 'social-button',
    label: 'Social Button',
    group: 'components',
    written: true,
    summary: 'The Button for signing in with another service: the brand’s logo and a label, or the logo alone.',
    outline: SOCIAL_BUTTON_OUTLINE,
    keywords: ['social', 'sign in', 'login', 'oauth', 'brand', 'apple', 'x', 'twitter', 'google', 'facebook', 'linkedin', 'github', 'dropbox', 'filled', 'stroke', 'icon only'],
  })
}

if (!pageBySlug('button-group')) {
  DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === 'social-button') + 1, 0, {
    slug: 'button-group',
    label: 'Button Group',
    group: 'components',
    written: true,
    summary: 'Buttons joined in one row, for a few related actions or options, like a toolbar or previous and next.',
    outline: BUTTON_GROUP_OUTLINE,
    keywords: ['button group', 'toolbar', 'joined buttons', 'toggle', 'pressed', 'active', 'menu', 'bold', 'italic', 'previous', 'next', 'pagination'],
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
