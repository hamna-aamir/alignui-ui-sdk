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
import { LINK_BUTTON_OUTLINE } from './link-page/link-outline.ts'
import { FANCY_BUTTON_OUTLINE } from './fancy-page/fancy-outline.ts'
import { SOCIAL_BUTTON_OUTLINE } from './social-page/social-outline.ts'
import { BUTTON_GROUP_OUTLINE } from './group-page/group-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-009, dev only: the real docs shell (with Button and the template as T-008 landed them), plus the
 * Compact Button and its page. Open /src/screens/design-preview/T-009/index.html?page=compact-button (with &mode=
 * &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/<page> so the
 * shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the Compact Button, Link Button, Fancy Button, Social Button and Button Group entries
 * below in the registry (docs-pages.ts, Components, right after Button, in that order), CompactButtonPage, LinkButtonPage,
 * FancyButtonPage, SocialButtonPage and ButtonGroupPage in DocsShell's CONTENT, and CompactButtonDraft, LinkButtonDraft,
 * FancyButtonDraft, SocialButtonDraft (with social-logos.tsx) and ButtonGroupDraft and their CSS into src/components/ui as
 * CompactButton, LinkButton, FancyButton, SocialButton and ButtonGroup. Open ?page=link-button, ?page=fancy-button,
 * ?page=social-button or ?page=button-group for those pages.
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
if (!pageBySlug('link-button')) {
  DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === 'compact-button') + 1, 0, {
    slug: 'link-button',
    label: 'Link Button',
    group: 'components',
    written: true,
    summary: 'A button that looks like a link, for going to a page or a small action beside text, as a real link when it goes to a page.',
    outline: LINK_BUTTON_OUTLINE,
    keywords: ['link', 'text button', 'hyperlink', 'anchor', 'underline', 'gray', 'black', 'primary', 'error', 'modifiable', 'view all', 'learn more'],
  })
}

if (!pageBySlug('fancy-button')) {
  DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === 'link-button') + 1, 0, {
    slug: 'fancy-button',
    label: 'Fancy Button',
    group: 'components',
    written: true,
    summary: 'The Button with a fancy look, a soft sheen, an edge and a shadow, for the one action a page or dialog leads to.',
    outline: FANCY_BUTTON_OUTLINE,
    keywords: ['fancy', 'gradient', 'sheen', 'call to action', 'cta', 'main action', 'neutral', 'primary', 'destructive', 'basic'],
  })
}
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
