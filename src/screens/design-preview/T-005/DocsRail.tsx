import { DOCS_PAGES, GROUPS } from './docs-pages.ts'
import { hrefFor, onLinkClick } from './route.ts'

/** Every docs page, grouped. The open page is marked by fill and weight, and aria-current. */
export function DocsRail({ current, label = 'Docs pages' }: { current: string; label?: string }) {
  return (
    <nav className="ds-rail" aria-label={label}>
      {GROUPS.map((group) => {
        const pages = DOCS_PAGES.filter((p) => p.group === group.id)
        const labelId = `rail-${group.id}`
        return (
          <div className="ds-rail-group" key={group.id}>
            {group.label && <p className="ds-rail-label" id={labelId}>{group.label}</p>}
            {pages.length === 0 ? (
              <p className="ds-rail-empty">{group.empty}</p>
            ) : (
              <ul aria-labelledby={group.label ? labelId : undefined}>
                {pages.map((page) => (
                  <li key={page.slug}>
                    <a href={hrefFor(page.slug)} onClick={onLinkClick} aria-current={page.slug === current ? 'page' : undefined}>
                      <span>{page.label}</span>
                      {!page.written && <span className="ds-soon">Soon</span>}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </nav>
  )
}
