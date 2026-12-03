import { useRef, type ReactNode } from 'react'
import type { Copy } from './use-copy.ts'

/*
 * T-003 draft: the copyable token name every foundation page row starts with, as on Colours (shows --name, copies
 * var(--name)) and Typography (couldn't copy → the name is selected, a note until the selection moves or Esc).
 * Build: Colours, Typography and these pages each carry a copy of this; it could become one part in docs-parts.tsx.
 */


/** The token's code name (copies var(--name)), then its Figma name when it reads differently, then a flag when Figma's value breaks its pattern. */
export function TokenName({ token, figma, copy, flag }: { token: string; figma: string; copy: Copy; flag?: ReactNode }) {
  const value = `var(--${token})`
  const code = useRef<HTMLElement>(null)
  const done = copy.status?.ok && copy.status.text === value
  return (
    <div className="fp-name" id={`token-${token}`}>
      <button type="button" className="fp-copy" onClick={() => copy.copy(value, code.current)} aria-label={`Copy ${value}`} data-copied={done || undefined}>
        <code ref={code}>--{token}</code>
        <span className="fp-copy-hint" aria-hidden>{done ? 'Copied' : 'Copy'}</span>
      </button>
      {figma !== token && <span className="fp-figma">{figma}</span>}
      {flag && (
        <p className="fp-flag">
          <b>Differs from the pattern</b>
          <span>{flag}</span>
        </p>
      )}
    </div>
  )
}

export function CopyStatus({ copy }: { copy: Copy }) {
  return (
    <p className="fp-copy-status" role="status">
      {copy.status ? (copy.status.ok ? `Copied ${copy.status.text}` : "Couldn't copy. The name is selected: press ⌘C or Ctrl+C.") : ''}
    </p>
  )
}
