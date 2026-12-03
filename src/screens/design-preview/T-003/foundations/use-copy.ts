import { useCallback, useEffect, useState } from 'react'

/* Copied: a status that leaves on its own. Couldn't copy: the name is selected, and the note stays until the selection moves or Esc. */
type Status = { text: string; ok: boolean; selected?: string } | null

export function useCopy() {
  const [status, setStatus] = useState<Status>(null)
  useEffect(() => {
    if (!status) return
    if (status.ok) {
      const t = setTimeout(() => setStatus(null), 1600)
      return () => clearTimeout(t)
    }
    // Read the latest status: a second refused copy selects its name before this listener is replaced (fixed in T-002's Typography).
    const onSelection = () => setStatus((s) => (s && !s.ok && String(getSelection()) !== s.selected ? null : s))
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setStatus(null)
    document.addEventListener('selectionchange', onSelection)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('selectionchange', onSelection)
      document.removeEventListener('keydown', onKey)
    }
  }, [status])
  const copy = useCallback((text: string, select: HTMLElement | null) => {
    const fail = () => {
      if (select) getSelection()?.selectAllChildren(select)
      setStatus({ text, ok: false, selected: select?.textContent ?? '' })
    }
    if (!navigator.clipboard) return fail()
    navigator.clipboard.writeText(text).then(() => setStatus({ text, ok: true }), fail)
  }, [])
  return { status, copy }
}
export type Copy = ReturnType<typeof useCopy>
