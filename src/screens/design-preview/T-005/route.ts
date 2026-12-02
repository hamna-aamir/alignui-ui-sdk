import { useSyncExternalStore } from 'react'

/*
 * Mock routing: ?page=<slug>#<section>. The real site serves /design-system/<slug>#<section>
 * (/design-system alone is the Overview); everything else here stays the same.
 */
export const hrefFor = (slug: string, section?: string) => `?page=${slug}${section ? `#${section}` : ''}`

const EVENT = 'docs:navigate'

export function navigate(href: string) {
  history.pushState(null, '', href)
  dispatchEvent(new Event(EVENT))
}

function subscribe(onChange: () => void) {
  addEventListener('popstate', onChange)
  addEventListener(EVENT, onChange)
  return () => {
    removeEventListener('popstate', onChange)
    removeEventListener(EVENT, onChange)
  }
}

const address = () => location.search + location.hash

/** The open page and section; changes on every in-site move, Back and Forward included. */
export function useRoute() {
  const at = useSyncExternalStore(subscribe, address, () => '')
  const url = new URL(at, 'http://x')
  return { at, slug: url.searchParams.get('page') ?? 'overview', section: decodeURIComponent(url.hash.slice(1)) }
}

/** A plain click on an in-site link stays in the page; a modified click (new tab) is left to the browser. */
export function onLinkClick(event: React.MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigate(event.currentTarget.getAttribute('href')!)
}

export const OPEN_SEARCH = 'docs:open-search'
export const openSearch = () => dispatchEvent(new Event(OPEN_SEARCH))
