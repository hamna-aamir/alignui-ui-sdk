import { useEffect, useSyncExternalStore } from 'react'

/* The docs site's routes: /design-system is the Overview, every other page /design-system/<slug>, a section #<id>. */
export const BASE = '/design-system'

export const hrefFor = (slug: string, section?: string) =>
  `${slug === 'overview' ? BASE : `${BASE}/${slug}`}${section ? `#${section}` : ''}`

/** The page slug of a docs path: '' (the Overview) → 'overview'; a trailing slash opens the same page. */
export const slugOf = (pathname: string) => pathname.slice(BASE.length).replace(/^\/+|\/+$/g, '') || 'overview'

/** The section id of a hash; a malformed escape (#%E0) is no section rather than an error. */
export function sectionOf(hash: string) {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return ''
  }
}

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

const address = () => location.pathname + location.hash

/** The open page and section; changes on every in-site move, Back and Forward included. */
export function useRoute() {
  const at = useSyncExternalStore(subscribe, address, () => '')
  return { at, slug: slugOf(location.pathname), section: sectionOf(location.hash) }
}

/** A plain click on an in-site link stays in the page; a modified click (new tab) is left to the browser. */
export function onLinkClick(event: React.MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  navigate(event.currentTarget.getAttribute('href')!)
}

export const OPEN_SEARCH = 'docs:open-search'
export const openSearch = () => dispatchEvent(new Event(OPEN_SEARCH))

/**
 * Back or Forward (on a phone, the back gesture) closes an open layer with the page it was over. Focus then goes where
 * the shell's move puts it (the page's heading), which is outside the closed layer, so it is not sent back to the opener.
 */
export function useOnBack(close: () => void) {
  useEffect(() => {
    addEventListener('popstate', close)
    return () => removeEventListener('popstate', close)
  }, [close])
}

/** The heading a jump to a section lands on (made focusable), or a token row's copy button, or null. */
export function headingOf(id: string): HTMLElement | null {
  const section = id ? document.getElementById(id) : null
  const target = section?.matches('h1, h2, h3, th') ? section : (section?.querySelector<HTMLElement>('h2, h3, .fp-copy') ?? null)
  if (target && !target.hasAttribute('tabindex')) target.tabIndex = -1
  return target
}
