import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandItemIcon, CommandItemText, CommandList } from '@ui-sdk/react/command'
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogShortcut, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DOCS_PAGES } from './docs-pages.ts'
import { Icon } from './icons.tsx'
import { hrefFor, navigate, OPEN_SEARCH, useOnBack } from './route.ts'

const SECTIONS = DOCS_PAGES.flatMap((page) =>
  page.outline.map((s) => ({ value: `${page.slug}#${s.id}`, title: s.title, page })),
)

/**
 * One control, one place: the header's field-shaped button opens a dialog that searches every page and
 * section by name (⌘K / Ctrl+K from anywhere). With nothing typed it lists the pages.
 */
export function DocsSearch({ landOn }: { landOn: () => HTMLElement | null }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const went = useRef(false)
  const typed = query.trim() !== ''

  useEffect(() => {
    const onAsk = () => {
      went.current = false
      setQuery('')
      setOpen(true)
    }
    addEventListener(OPEN_SEARCH, onAsk)
    return () => removeEventListener(OPEN_SEARCH, onAsk)
  }, [])

  useOnBack(useCallback(() => setOpen(false), []))

  const go = (value: string) => {
    const [slug, section] = value.split('#')
    went.current = true
    navigate(hrefFor(slug, section))
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          went.current = false
          setQuery('')
        }
        setOpen(next)
      }}
    >
      <DialogTrigger className="ds-search-trigger" shortcut="mod+k">
        <Icon name="search" />
        <span className="ds-search-label">Search docs</span>
        <DialogShortcut className="ds-kbd" />
      </DialogTrigger>
      <DialogBackdrop className="ds-backdrop" />
      <DialogContent className="ds-search" finalFocus={() => (went.current ? landOn() : undefined) ?? undefined}>
        <DialogTitle className="ds-visually-hidden">Search the docs</DialogTitle>
        <Command query={query} onQueryChange={setQuery} onAction={go} filter="contains" loop>
          <div className="ds-search-field">
            <Icon name="search" size="1.375em" />
            <CommandInput aria-label="Search pages and sections" placeholder="Search pages and sections" />
            {/* Under 64em (1024 px) only: a phone has no Esc key, so the sheet says how to leave it. */}
            <DialogClose className="ds-search-cancel">Cancel</DialogClose>
          </div>
          <CommandEmpty className="ds-search-empty">
            <p>No page or section is called “{query.trim()}”.</p>
            <p>Search matches page and section names, like Colours or Semantic tokens.</p>
          </CommandEmpty>
          <CommandList className="ds-search-list">
            <CommandGroup>
              <CommandGroupLabel>Pages</CommandGroupLabel>
              {DOCS_PAGES.map((page) => (
                <CommandItem key={page.slug} value={page.slug} label={page.label} keywords={page.keywords}>
                  <CommandItemIcon><Icon name="page" /></CommandItemIcon>
                  <CommandItemText />
                  {!page.written && <span className="ds-search-meta">Soon</span>}
                </CommandItem>
              ))}
            </CommandGroup>
            {typed && (
              <CommandGroup>
                <CommandGroupLabel>Sections</CommandGroupLabel>
                {SECTIONS.map((s) => (
                  <CommandItem key={s.value} value={s.value} label={s.title} keywords={[s.page.label]}>
                    <CommandItemIcon><Icon name="section" /></CommandItemIcon>
                    <CommandItemText />
                    <span className="ds-search-meta">{s.page.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
          {/* Esc first clears what was typed (Command), then closes: the hint says what the next Esc does. */}
          <div className="ds-search-keys" aria-hidden>
            <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
            <span><kbd>Enter</kbd> open</span>
            <span><kbd>Esc</kbd> {query === '' ? 'close' : 'clear'}</span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
