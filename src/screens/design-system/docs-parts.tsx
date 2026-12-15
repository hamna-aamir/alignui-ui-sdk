import { Button } from '@ui-sdk/react/button'
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Label } from '../../components/ui/Label.tsx'
import { Switch } from '../../components/ui/Switch.tsx'
import { TextInput, TextInputField } from '../../components/ui/TextInput.tsx'
import { Icon } from './icons.tsx'
import { useOnBack } from './route.ts'

/*
 * The building blocks every docs page is made of. A component page uses all of them, in the order the
 * component page template sets; a foundation page uses the header and sections.
 */

export function DocsPageHeader({ title, lede, children }: { title: string; lede: ReactNode; children?: ReactNode }) {
  return (
    <header className="dp-head">
      <h1>{title}</h1>
      <p className="dp-lede">{lede}</p>
      {children}
    </header>
  )
}

export function DocsSection({ id, title, lede, children }: { id: string; title: string; lede?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="dp-section" aria-labelledby={`${id}-heading`}>
      <header className="dp-section-head">
        <h2 id={`${id}-heading`}>{title}</h2>
        {lede && <p>{lede}</p>}
      </header>
      {children}
    </section>
  )
}

/** Copy, then "Copied" for 1.6 s. If the browser refuses, the code is selected so ⌘C / Ctrl+C copies it. */
function CopyButton({ text, target }: { text: string; target: React.RefObject<HTMLElement | null> }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (state !== 'copied') return
    const t = setTimeout(() => setState('idle'), 1600)
    return () => clearTimeout(t)
  }, [state])
  const fail = () => {
    const range = document.createRange()
    if (target.current) range.selectNodeContents(target.current)
    getSelection()?.removeAllRanges()
    getSelection()?.addRange(range)
    setState('failed')
  }
  const copy = () => (navigator.clipboard ? navigator.clipboard.writeText(text).then(() => setState('copied'), fail) : fail())
  return (
    <>
      <Button className="dp-copy" onClick={copy}>{state === 'copied' ? 'Copied' : 'Copy'}</Button>
      <p className="dp-copy-status" role="status">
        {state === 'copied' ? 'Copied to the clipboard.' : state === 'failed' ? "Couldn't copy. The code is selected: press ⌘C or Ctrl+C." : ''}
      </p>
    </>
  )
}

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const pre = useRef<HTMLPreElement>(null)
  return (
    <div className="dp-code" role="group" aria-label={label}>
      <pre ref={pre}><code>{code}</code></pre>
      <CopyButton text={code} target={pre} />
    </div>
  )
}

/** A component page's Playground: one live component on a stage, a control per prop, and one code block that follows the controls, with Copy. The three read as one framed unit. */
export function Playground({ live, controls, code, label }: { live: ReactNode; controls: ReactNode; code: string; label: string }) {
  return (
    <div className="dp-playground">
      <div className="dp-stage dp-playground-stage">{live}</div>
      <div className="dp-playground-controls" role="group" aria-label={`${label} controls`}>{controls}</div>
      <CodeBlock code={code} label={`${label} code`} />
    </div>
  )
}

export type Option<T extends string> = { value: T; label: string }

/** A prop with a few values: UI SDK's Select, its label above it. Back closes its list with the page. */
export function PlaygroundSelect<T extends string>({ label, value, options, onChange, disabled }: { label: string; value: T; options: Option<T>[]; onChange: (v: T) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false)
  useOnBack(useCallback(() => setOpen(false), []))
  return (
    <Select open={open} onOpenChange={setOpen} items={options} value={value} onValueChange={(v) => v !== null && onChange(v as T)} disabled={disabled}>
      <div className="dp-control">
        <SelectLabel>{label}</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
      </div>
      <SelectContent className="ds-pick-list">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** A prop that is on or off: the AlignUI Switch, inside its label. */
export function PlaygroundSwitch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="dp-control dp-control-switch">
      {label}
      <Switch checked={checked} onCheckedChange={(next) => onChange(next)} />
    </label>
  )
}

/** Text the component shows: the AlignUI Text Input (Small, the Select's 36 px) under its Label, in a Text Input field. */
export function PlaygroundText({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (v: string) => void }) {
  return (
    <TextInputField>
      <Label>{label}</Label>
      <TextInput size="small" value={value} placeholder={placeholder} onValueChange={(v) => onChange(v)} autoComplete="off" />
    </TextInputField>
  )
}

export type StateCell = { name: string; how: string; specimen: ReactNode }

/** Every state, live. A state only a person can cause (hover, focus, press) says how to see it. */
export function StateGrid({ states }: { states: StateCell[] }) {
  return (
    <ul className="dp-states">
      {states.map((s) => (
        <li key={s.name}>
          <div className="dp-stage" data-size="small">{s.specimen}</div>
          <b>{s.name}</b>
          <span>{s.how}</span>
        </li>
      ))}
    </ul>
  )
}

export function UsageLists({ use, avoid }: { use: ReactNode[]; avoid: ReactNode[] }) {
  return (
    <div className="dp-usage">
      <div>
        <h3>Use it to</h3>
        <ul>{use.map((u, i) => <li key={i}>{u}</li>)}</ul>
      </div>
      <div>
        <h3>Use something else to</h3>
        <ul>{avoid.map((u, i) => <li key={i}>{u}</li>)}</ul>
      </div>
    </div>
  )
}

/** A do and a don't, side by side. The word and the icon carry the meaning; the colour only repeats it. */
export function Guidance({ items }: { items: { tone: 'do' | 'dont'; text: ReactNode; specimen: ReactNode }[] }) {
  return (
    <ul className="dp-guidance">
      {items.map((g, i) => (
        <li key={i} data-tone={g.tone}>
          <div className="dp-stage" data-size="small">{g.specimen}</div>
          <p className="dp-verdict"><Icon name={g.tone === 'do' ? 'check' : 'cross'} />{g.tone === 'do' ? 'Do' : "Don't"}</p>
          <p>{g.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** Any spec table: keys, props, tokens. The first cell of a row is its header. */
export function SpecTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: ReactNode[][] }) {
  return (
    <div className="dp-table-wrap">
      <table className="dp-table" data-stack={columns.length > 2 || undefined}>
        <caption className="ds-visually-hidden">{caption}</caption>
        <thead>
          <tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j} data-label={columns[j]}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
