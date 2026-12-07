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
import { DOCS_PAGES, pageBySlug, type DocsPage } from '../../design-system/docs-pages.ts'
import { BASE } from '../../design-system/route.ts'
import { textSizeFromUrl } from '../../design-system/text-size.ts'
import { LABEL_OUTLINE } from './label-page/label-outline.ts'
import { HINT_TEXT_OUTLINE } from './hint-text-page/hint-text-outline.ts'
import { TEXT_INPUT_OUTLINE } from './text-input-page/text-input-outline.ts'
import { DocsShellDraft } from './DocsShellDraft.tsx'

/*
 * Design preview for T-012, dev only: the real docs shell, plus the Label, Hint Text and Text Input and their pages
 * (?page=label, hint-text or text-input). Open /src/screens/design-preview/T-012/index.html?page=text-input (with &mode=
 * &neutral= &theme= &text=125|150|200 and a #section as needed). It moves the address to /design-system/<page> so the
 * shell's routing works; a reload there shows the real site, so open the preview's own address again instead.
 *
 * What Build changes in the real site: the three entries below in the registry (docs-pages.ts, Components, in the
 * component list's order: after Tag when T-011 has landed, else after Button Group), the three pages in DocsShell's
 * CONTENT, LabelDraft, HintTextDraft and TextInputDraft (with their CSS) into src/components/ui as Label, HintText and
 * TextInput, field-docs/ into src/screens/design-system/field-docs/, and each page folder into
 * src/screens/design-system/<slug>/.
 */
const ENTRIES: DocsPage[] = [
  {
    slug: 'label',
    label: 'Label',
    group: 'components',
    written: true,
    summary: 'The name above a field, with a required mark, a sublabel, an information mark and an action.',
    outline: LABEL_OUTLINE,
    keywords: ['label', 'field label', 'form', 'name', 'required', 'optional', 'sublabel', 'asterisk', 'help'],
  },
  {
    slug: 'hint-text',
    label: 'Hint Text',
    group: 'components',
    written: true,
    summary: 'The line under a field that helps fill it, or says what went wrong.',
    outline: HINT_TEXT_OUTLINE,
    keywords: ['hint', 'help text', 'description', 'helper', 'error message', 'validation', 'field', 'form'],
  },
  {
    slug: 'text-input',
    label: 'Text Input',
    group: 'components',
    written: true,
    summary: 'A one-line text field in three sizes, with icons, a part before or after the text, and its label and hint.',
    outline: TEXT_INPUT_OUTLINE,
    keywords: ['text input', 'input', 'text field', 'field', 'form', 'email', 'password', 'search', 'website', 'url', 'card', 'emoji', 'placeholder'],
  },
]
for (const entry of ENTRIES.toReversed()) {
  if (pageBySlug(entry.slug)) continue
  const after = DOCS_PAGES.findIndex((p) => p.slug === (pageBySlug('tag') ? 'tag' : 'button-group'))
  DOCS_PAGES.splice(after + 1, 0, entry)
}

const params = new URLSearchParams(location.search)
const page = params.get('page') ?? 'text-input'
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
