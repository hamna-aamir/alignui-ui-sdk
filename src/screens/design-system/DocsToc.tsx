import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { useEffect, useRef, useState } from 'react'
import type { OutlineEntry } from './docs-pages.ts'
import { Icon } from './icons.tsx'
import { navigate } from './route.ts'

/**
 * The section whose heading has passed 3rem (48 px at the default text size) under the pinned bars last; the last one once the page is scrolled
 * to its end; none while the page's own header is still being read. The pinned bars are the header, and under
 * 80em (1280 px) the On this page bar too.
 */
function useActiveSection(outline: readonly OutlineEntry[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const ids = outline.filter((e) => (e.level ?? 2) === 2).map((e) => e.id)
    const onScroll = () => {
      const pinned = ['.ds-header', '.ds-tocbar'].map((s) => document.querySelector(s)?.getBoundingClientRect().bottom ?? 0)
      // 3rem (48 px at the default text size): twice the 1.5rem a jump lands under the bars, so it grows with the text too.
      const line = Math.max(...pinned) + 3 * parseFloat(getComputedStyle(document.documentElement).fontSize)
      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = ids.at(-1) ?? current
      setActive(current)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [outline])
  return active
}

function TocList({ outline, active, onPick }: { outline: readonly OutlineEntry[]; active: string | null; onPick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <ul className="ds-toc-list">
      {outline.map((e) => (
        <li key={e.id} data-level={e.level ?? 2}>
          <a href={`#${e.id}`} aria-current={e.id === active ? 'location' : undefined} onClick={onPick}>{e.title}</a>
        </li>
      ))}
    </ul>
  )
}

/** The open page's sections, beside the content from 1280 px, following the scroll. */
export function DocsToc({ outline }: { outline: readonly OutlineEntry[] }) {
  const active = useActiveSection(outline)
  if (outline.length === 0) return <div className="ds-toc" />
  return (
    <nav className="ds-toc" aria-labelledby="toc-title">
      <p className="ds-toc-title" id="toc-title">On this page</p>
      <TocList outline={outline} active={active} />
    </nav>
  )
}

/**
 * Under 80em (1280 px) the same list sits in a bar pinned under the header. The bar names the section being read, so it
 * follows the scroll too; pressing it opens the list under the bar.
 */
export function DocsTocBar({ outline, headingOf }: { outline: readonly OutlineEntry[]; headingOf: (id: string) => HTMLElement | null }) {
  const active = useActiveSection(outline)
  const [open, setOpen] = useState(false)
  const [bar, setBar] = useState<HTMLDivElement | null>(null)
  // The section picked in the list: the page moves there once the list has closed, so closing can't undo the move.
  const picked = useRef<string | null>(null)
  if (outline.length === 0) return null
  const current = outline.find((e) => e.id === active)
  return (
    <div className="ds-tocbar" ref={setBar}>
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (next) picked.current = null
          setOpen(next)
        }}
        onOpenChangeComplete={(isOpen) => {
          if (isOpen || !picked.current) return
          navigate(picked.current)
          picked.current = null
        }}
      >
        <PopoverTrigger className="ds-tocbar-trigger">
          <span className="ds-tocbar-label">On this page</span>
          <span className="ds-tocbar-current">{current?.title}</span>
          <Icon name="chevron" />
        </PopoverTrigger>
        <PopoverContent
          className="ds-tocbar-list"
          anchor={bar}
          side="bottom"
          align="start"
          sideOffset={0}
          // On the bar exactly: as wide as it and on its edges, never nudged in from the window's edge.
          collisionPadding={0}
          finalFocus={() => (picked.current ? headingOf(picked.current.slice(1)) : undefined) ?? undefined}
        >
          <PopoverTitle className="ds-visually-hidden">On this page</PopoverTitle>
          <nav aria-label="On this page">
            <TocList
              outline={outline}
              active={active}
              onPick={(e) => {
                // Focus then lands on the section's heading (DocsShell), not back on this bar.
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                e.preventDefault()
                picked.current = e.currentTarget.getAttribute('href')
                setOpen(false)
              }}
            />
          </nav>
        </PopoverContent>
      </Popover>
    </div>
  )
}
