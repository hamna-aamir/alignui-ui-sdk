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
import { BADGE_OUTLINE } from './badge-page/badge-outline.ts'
import { KEY_ICON_OUTLINE } from './key-icon-page/key-icon-outline.ts'
import { PAYMENT_ICON_OUTLINE } from './payment-icon-page/payment-icon-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-014, dev only: the real docs shell, plus the Badge, Key Icon and Payment Icon and their pages
 * (?page=badge, ?page=key-icon or ?page=payment-icon). Open /src/screens/design-preview/T-014/index.html?page=badge (with
 * &mode= &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/badge so the
 * shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the three entries below in the registry (docs-pages.ts, Components, after Inline
 * Input, in this order), the three pages in DocsShell's CONTENT, BadgeDraft, KeyIconDraft and PaymentIconDraft (with
 * state-colours.css and their CSS) into src/components/ui as Badge, KeyIcon and PaymentIcon, and badge-page/,
 * key-icon-page/ and payment-icon-page/ into src/screens/design-system/badge/, key-icon/ and payment-icon/.
 */
const ENTRIES = [
  {
    slug: 'badge',
    label: 'Badge',
    group: 'components' as const,
    written: true,
    summary: 'A short status word or count beside something, in ten colours, four styles and two sizes.',
    outline: BADGE_OUTLINE,
    keywords: ['badge', 'status', 'label', 'pill', 'count', 'number', 'new', 'beta', 'dot', 'indicator', 'chip'],
  },
  {
    slug: 'key-icon',
    label: 'Key Icon',
    group: 'components' as const,
    written: true,
    summary: 'An icon in a coloured circle, to mark what a card, row or option is about.',
    outline: KEY_ICON_OUTLINE,
    keywords: ['key icon', 'icon', 'circle', 'tile', 'avatar icon', 'feature icon', 'card icon', 'symbol'],
  },
  {
    slug: 'payment-icon',
    label: 'Payment Icon',
    group: 'components' as const,
    written: true,
    summary: 'Eight Key Icons for kinds of bill: water, gas, electricity, donation, internet, phone, rent and tax.',
    outline: PAYMENT_ICON_OUTLINE,
    keywords: ['payment icon', 'payment', 'bill', 'water', 'gas', 'electricity', 'donate', 'internet', 'phone', 'rent', 'tax', 'utility'],
  },
]
let after = 'inline-input'
for (const entry of ENTRIES) {
  if (!pageBySlug(entry.slug)) DOCS_PAGES.splice(DOCS_PAGES.findIndex((p) => p.slug === after) + 1, 0, entry)
  after = entry.slug
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'badge'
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
