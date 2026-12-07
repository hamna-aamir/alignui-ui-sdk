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
import { DIGIT_INPUT_OUTLINE } from './digit-page/digit-outline.ts'
import { INLINE_INPUT_OUTLINE } from './inline-page/inline-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-013, dev only: the real docs shell, plus the Digit Input and the Inline Input and their pages
 * (?page=digit-input or ?page=inline-input). Open /src/screens/design-preview/T-013/index.html?page=digit-input (with
 * &mode= &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/digit-input
 * so the shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the two entries below in the registry (docs-pages.ts, Components, after the last
 * component page then landed, Digit Input before Inline Input), the two pages in DocsShell's CONTENT, DigitInputDraft and
 * InlineInputDraft (with their CSS) into src/components/ui as DigitInput and InlineInput, and digit-page/ and inline-page/
 * into src/screens/design-system/digit-input/ and inline-input/.
 */
if (!pageBySlug('digit-input')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'button-group')
  DOCS_PAGES.splice(after + 1, 0, {
    slug: 'digit-input',
    label: 'Digit Input',
    group: 'components',
    written: true,
    summary: 'One box per digit, for a one-time code like a sign-in or verification code.',
    outline: DIGIT_INPUT_OUTLINE,
    keywords: ['digit', 'otp', 'one-time code', 'one-time password', 'verification', 'pin', 'code', 'two-factor', '2fa'],
  })
}

if (!pageBySlug('inline-input')) {
  const after = DOCS_PAGES.findIndex((p) => p.slug === 'digit-input')
  DOCS_PAGES.splice(after + 1, 0, {
    slug: 'inline-input',
    label: 'Inline Input',
    group: 'components',
    written: true,
    summary: 'A field with no box, edited in place, with Save and Cancel while you edit.',
    outline: INLINE_INPUT_OUTLINE,
    keywords: ['inline', 'edit in place', 'editable', 'text field', 'input', 'rename', 'pencil', 'save', 'cancel'],
  })
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'digit-input'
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
