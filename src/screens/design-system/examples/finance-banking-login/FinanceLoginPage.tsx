import { DocsPageHeader } from '../../docs-parts.tsx'
import { FinanceLogin } from './FinanceLogin.tsx'

/**
 * The Examples group's first page: the Finance & Banking login, live, in a frame the width of the content (the rail stays,
 * On this page goes: an example has no sections). The switch in its top bar sets the docs' own mode.
 */
export function FinanceLoginPage() {
  return (
    <article className="dp-page fbl-page">
      <DocsPageHeader
        title="Finance & Banking login"
        lede="A login page for a bank, built only from the AlignUI components and tokens. It works as a person would use it, but signs in to nothing: the switch at the top right turns the whole site light or dark."
      />
      <section className="fbl-frame" aria-label="Example: Finance & Banking login">
        <FinanceLogin />
      </section>
    </article>
  )
}
