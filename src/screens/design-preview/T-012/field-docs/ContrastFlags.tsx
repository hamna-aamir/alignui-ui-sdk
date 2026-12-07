/*
 * The "Colour pairs below AA" reader shared by the Label, Hint Text and Text Input pages. Build moves this folder to
 * src/screens/design-system/field-docs/. Each probe is a picture marked with what to read:
 *   data-check="text"  its colour against what is behind it, 4.5:1 (WCAG 1.4.3)
 *   data-check="icon"  its colour against what is behind it, 3:1 (1.4.11)
 *   data-check="edge"  its ::after line against what is around the box, 3:1 (1.4.11)
 *   data-check="ring"  the stronger layer of its focus ring against what is around the box, 3:1 (1.4.11)
 * plus data-what (the part, as people read it), data-token (the Figma name of its colour) and data-on (what it sits on).
 * Probes that share part, token and backdrop share a row. Read live in the mode, neutral and theme picked in the header.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useAppearance } from '../../../design-system/appearance.ts'
import { coloursIn, over, ratio, type Rgba } from '../../../design-system/button/contrast.ts'
import { SpecTable } from '../../../design-system/docs-parts.tsx'
import './field-contrast.css'

type Check = 'text' | 'icon' | 'edge' | 'ring'
const NEEDS: Record<Check, number> = { text: 4.5, icon: 3, edge: 3, ring: 3 }
const WHAT: Record<Check, string> = { text: 'Text', icon: 'Icon', edge: 'Edge', ring: 'Focus ring' }

type Flag = { id: string; what: string; check: Check; token: string; on: string; value: number; specimen: string }

/** The opaque colour behind an element: its own fill (when `self`) and its ancestors', painted over each other. */
function behind(el: Element, self: boolean): Rgba {
  const layers: Rgba[] = []
  for (let node: Element | null = self ? el : el.parentElement; node; node = node.parentElement) {
    const fill = coloursIn(getComputedStyle(node).backgroundColor)[0]
    if (!fill || fill[3] === 0) continue
    layers.push(fill)
    if (fill[3] === 1) break
  }
  return layers.reduceRight<Rgba>((under, top) => over(top, under), [255, 255, 255, 1])
}

function read(el: HTMLElement): number | null {
  const check = el.dataset.check as Check
  if (check === 'text' || check === 'icon') {
    const back = behind(el, true)
    const fore = coloursIn(getComputedStyle(el).color)[0]
    return fore ? ratio(over(fore, back), back) : null
  }
  const back = behind(el, false)
  if (check === 'edge') {
    const line = coloursIn(getComputedStyle(el, '::after').borderTopColor)[0]
    return line ? ratio(over(line, back), back) : null
  }
  const layers = coloursIn(getComputedStyle(el).boxShadow).map((c) => ratio(over(c, back), back))
  return layers.length ? Math.max(...layers) : null
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export function ContrastFlags({ probes, label }: { probes: ReactNode; label: string }) {
  const root = useRef<HTMLDivElement>(null)
  const { mode, neutral, theme } = useAppearance()
  const [result, setResult] = useState<{ checked: number; flags: Flag[] } | null>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!root.current) return
      const flags: Flag[] = []
      let checked = 0
      for (const el of root.current.querySelectorAll<HTMLElement>('[data-check]')) {
        const value = read(el)
        if (value === null) continue
        checked++
        const check = el.dataset.check as Check
        if (value >= NEEDS[check]) continue
        const id = `${el.dataset.what}|${el.dataset.token}|${el.dataset.on}`
        const same = flags.find((f) => f.id === id)
        if (same) same.value = Math.min(same.value, value)
        else flags.push({ id, what: el.dataset.what ?? WHAT[check], check, token: el.dataset.token ?? '', on: el.dataset.on ?? '', value, specimen: el.dataset.specimen ?? '' })
      }
      setResult({ checked, flags })
    })
    return () => cancelAnimationFrame(frame)
  }, [mode, neutral, theme])
  return (
    <div className="fc-contrast">
      <div ref={root} className="fc-probes" aria-hidden="true">{probes}</div>
      <p className="fc-summary" role="status">
        {result
          ? `${cap(mode)}, ${cap(neutral)}, ${cap(theme)}: ${result.flags.length === 0 ? `all ${result.checked} pairs pass AA.` : `${result.flags.length} of ${result.checked} pairs are below AA.`}`
          : 'Reading the colours…'}
      </p>
      {result && result.flags.length > 0 && (
        <SpecTable
          caption={`${label} colour pairs below WCAG AA`}
          columns={[label, 'Colour', 'On', 'Contrast']}
          rows={result.flags.map((f) => [
            <span>{f.what}</span>,
            <span className="fc-colour">{WHAT[f.check]}<code>{f.token}</code></span>,
            <code>{f.on}</code>,
            <span className="fc-ratio"><b>{f.value.toFixed(2)}:1</b> · AA needs {NEEDS[f.check]}:1</span>,
          ])}
        />
      )}
    </div>
  )
}
