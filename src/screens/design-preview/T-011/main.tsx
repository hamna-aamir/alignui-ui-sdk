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
import { AVATAR_OUTLINE } from './avatar-page/avatar-outline.ts'
import { TAG_OUTLINE } from './tag-page/tag-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-011, dev only: the real docs shell, plus the Avatar and the Tag and their pages (?page=avatar or ?page=tag). Open
 * /src/screens/design-preview/T-011/index.html?page=avatar (with &mode= &neutral= &theme= &text=125|150|200 and a #section
 * as needed). It moves the address to /design-system/avatar so the shell's routing works; a reload there shows the real
 * site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the Avatar entry below in the registry (docs-pages.ts, Components, after Button
 * Group), AvatarPage in DocsShell's CONTENT, AvatarDraft (with avatar-status.tsx) and its CSS into src/components/ui as
 * Avatar, and the page folder (with its samples/) into src/screens/design-system/avatar/. The same for the Tag: its entry
 * after Avatar, TagPage in CONTENT, TagDraft and its CSS into src/components/ui as Tag, and tag-page/ into
 * src/screens/design-system/tag/ (its James Brown photo from the Avatar page's samples).
 */
if (!pageBySlug('avatar')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'button-group')
  DOCS_PAGES.splice(after + 1, 0, {
    slug: 'avatar',
    label: 'Avatar',
    group: 'components',
    written: true,
    summary: 'A person’s picture, initials or a placeholder, in nine sizes, with a status in either corner.',
    outline: AVATAR_OUTLINE,
    keywords: ['avatar', 'profile', 'picture', 'photo', 'user', 'person', 'initials', 'memoji', 'illustration', 'status', 'online', 'offline', 'busy', 'away', 'verified', 'company'],
  })
}

if (!pageBySlug('tag')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'avatar')
  DOCS_PAGES.splice(after + 1, 0, {
    slug: 'tag',
    label: 'Tag',
    group: 'components',
    written: true,
    summary: 'A short label for a filter, a choice, a person or a place, with an optional picture before it and a dismiss icon after it.',
    outline: TAG_OUTLINE,
    keywords: ['tag', 'chip', 'pill', 'label', 'filter', 'token', 'dismiss', 'remove', 'country', 'flag', 'brand', 'company', 'logo', 'avatar'],
  })
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'avatar'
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
