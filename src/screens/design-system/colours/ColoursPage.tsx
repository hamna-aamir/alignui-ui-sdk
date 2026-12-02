import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import './colours-page.css'
import { aliasOf, byStep, COLOUR_TOKENS, figmaHex, grouped, type ColourToken } from './colour-tokens'
import { FIGMA_SLIPS, slipFor } from './figma-slips'

const NEUTRALS = ['gray', 'slate'] as const
const THEMES = ['blue', 'purple', 'orange', 'green'] as const
type Neutral = (typeof NEUTRALS)[number]
type Theme = (typeof THEMES)[number]
type Mode = 'light' | 'dark'

const capital = (s: string) => s[0].toUpperCase() + s.slice(1)

/*
 * Mode, neutral and theme are site-wide: the docs shell's controls (T-005) set data-mode, data-neutral and
 * data-theme on <html>, and the page follows them. Defaults are Light, Gray and Blue.
 */
function subscribeSite(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-mode', 'data-neutral', 'data-theme'] })
  return () => observer.disconnect()
}
const pick = <T extends string>(options: readonly T[], value: string | undefined): T =>
  options.includes(value as T) ? (value as T) : options[0]
const siteKey = () => {
  const { mode, neutral, theme } = document.documentElement.dataset
  return [pick(['light', 'dark'] as const, mode), pick(NEUTRALS, neutral), pick(THEMES, theme)].join(' ')
}
function useSite() {
  const key = useSyncExternalStore(subscribeSite, siteKey, () => 'light gray blue')
  const [mode, neutral, theme] = key.split(' ') as [Mode, Neutral, Theme]
  return { mode, neutral, theme }
}

/** The colour a token resolves to where it is drawn, read from the browser, so the page shows what the CSS really gives. */
function LiveHex({ token, deps }: { token: string; deps: unknown[] }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [hex, setHex] = useState('')
  useLayoutEffect(() => {
    if (ref.current) setHex(figmaHex(getComputedStyle(ref.current).backgroundColor))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, ...deps])
  return (
    <>
      <span ref={ref} className="cp-probe" style={{ background: `var(--${token})` }} aria-hidden />
      <span className="cp-hex">{hex}</span>
    </>
  )
}

/*
 * Copied: a status line that leaves on its own. Couldn't copy: the var() waits, selected, in a field in the
 * status line, so ⌘C / Ctrl+C copies it; it stays until Close or Esc, which put focus back on the token.
 */
function useCopy() {
  const [copied, setCopied] = useState<{ text: string; ok: boolean } | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!copied?.ok) return
    const t = setTimeout(() => setCopied(null), 1600)
    return () => clearTimeout(t)
  }, [copied])
  const copy = useCallback((text: string, from: HTMLElement) => {
    trigger.current = from
    const fail = () => setCopied({ text, ok: false })
    if (!navigator.clipboard) return fail()
    navigator.clipboard.writeText(text).then(() => setCopied({ text, ok: true }), fail)
  }, [])
  const dismiss = useCallback(() => {
    setCopied(null)
    trigger.current?.focus()
  }, [])
  return { copied, copy, dismiss }
}

type Copy = ReturnType<typeof useCopy>

function TokenName({ token, copy }: { token: ColourToken; copy: Copy }) {
  const value = `var(--${token.name})`
  const done = copy.copied?.text === value && copy.copied.ok
  const slip = slipFor(token.name)
  return (
    <div className="cp-name">
      <button type="button" className="cp-copy" onClick={(e) => copy.copy(value, e.currentTarget)} aria-label={`Copy ${value}`} data-copied={done || undefined}>
        <code>--{token.name}</code>
        <span className="cp-copy-hint" aria-hidden>{done ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="cp-figma" title="Figma variable">{token.figma}</span>
      {slip && (
        <p className="cp-flag">
          <b>Differs from the pattern</b>
          <span>
            {slip.mode}: Figma has <code>{slip.figmaHas}</code>. {slip.why} Kept as in Figma.
          </span>
        </p>
      )}
    </div>
  )
}

function Swatch({ token }: { token: string }) {
  return <span className="cp-swatch" aria-hidden><span style={{ background: `var(--${token})` }} /></span>
}

function ValueCell({ token, value, deps, differs }: { token: ColourToken; value: string | undefined; deps: unknown[]; differs: boolean }) {
  const alias = aliasOf(value)
  return (
    <div className="cp-value">
      <Swatch token={token.name} />
      <div className="cp-value-text">
        <span className="cp-alias">{alias ? <code>{alias}</code> : 'Raw value'}</span>
        <LiveHex token={token.name} deps={deps} />
        {differs && <span className="cp-differs">Differs from the pattern</span>}
      </div>
    </div>
  )
}

function Section({ id, title, lede, children }: { id: string; title: string; lede: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="cp-section" aria-labelledby={`${id}-heading`}>
      <header className="cp-section-head">
        <h2 id={`${id}-heading`}>{title}</h2>
        <p>{lede}</p>
      </header>
      {children}
    </section>
  )
}

function Ramp({ group, tokens, copy }: { group: string; tokens: ColourToken[]; copy: Copy }) {
  return (
    <div className="cp-ramp">
      <h3 className="cp-ramp-name">{group}</h3>
      <ul className="cp-ramp-steps" data-starts-at={byStep(tokens)[0].figma.split('/').at(-1)}>
        {byStep(tokens).map((token) => {
          const value = `var(--${token.name})`
          const done = copy.copied?.text === value && copy.copied.ok
          return (
            <li key={token.name}>
              <button type="button" className="cp-step" onClick={(e) => copy.copy(value, e.currentTarget)} aria-label={`Copy ${value}`} data-copied={done || undefined}>
                <Swatch token={token.name} />
                <span className="cp-step-label">{done ? 'Copied' : token.figma.split('/').at(-1)}</span>
                <LiveHex token={token.name} deps={[]} />
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function ModeTable({
  caption,
  columns,
  tokens,
  copy,
}: {
  caption: string
  columns: { label: string; valueKey: string; attrs: Record<string, string> }[]
  tokens: ColourToken[]
  copy: Copy
}) {
  return (
    <table className="cp-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Token</th>
          {columns.map((c) => (
            <th key={c.label} scope="col" {...c.attrs}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tokens.map((token) => (
          <tr key={token.name}>
            <th scope="row" id={`token-${token.name}`}><TokenName token={token} copy={copy} /></th>
            {columns.map((c) => (
              <td key={c.label} {...c.attrs} data-label={c.label}>
                <ValueCell
                  token={token}
                  value={token.values[c.valueKey]}
                  deps={Object.values(c.attrs)}
                  differs={slipFor(token.name)?.mode === c.valueKey}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function CopyStatus({ copy }: { copy: Copy }) {
  const field = useRef<HTMLInputElement>(null)
  const failed = copy.copied && !copy.copied.ok ? copy.copied : null
  useEffect(() => {
    if (!failed) return
    field.current?.focus()
    field.current?.select()
  }, [failed])
  return (
    <div className="cp-live" onKeyDown={(e) => e.key === 'Escape' && failed && copy.dismiss()}>
      <p role="status" aria-live="polite">
        {copy.copied ? (copy.copied.ok ? `Copied ${copy.copied.text}` : "Couldn't copy. It's selected below: press ⌘C or Ctrl+C.") : ''}
      </p>
      {failed && (
        <div className="cp-live-fix">
          <input ref={field} readOnly value={failed.text} aria-label="Token to copy" onFocus={(e) => e.currentTarget.select()} />
          <button type="button" onClick={copy.dismiss}>Close</button>
        </div>
      )}
    </div>
  )
}

export function ColoursPage() {
  const { mode, neutral, theme } = useSite()
  const copy = useCopy()

  const base = grouped('06-Foundations')
  const ramps = base.filter((g) => !g.group.startsWith('alpha'))
  const alphas = base.filter((g) => g.group.startsWith('alpha'))
  const neutralTokens = byStep(COLOUR_TOKENS.filter((t) => t.collection === '02-Neutral'))
  const semantic = grouped('01-Tokens')
  const primary = COLOUR_TOKENS.filter((t) => t.collection === '03-Theme')
  const total = COLOUR_TOKENS.length

  const scope = { 'data-neutral': neutral, 'data-theme': theme }
  const modeColumns = [
    { label: 'Light', valueKey: 'Light', attrs: { 'data-mode': 'light', ...scope } },
    { label: 'Dark', valueKey: 'Dark', attrs: { 'data-mode': 'dark', ...scope } },
  ]

  return (
    <article className="cp-page">
      <header className="cp-page-head">
        <h1>Colours</h1>
        <p>
          Every AlignUI colour, {total} tokens taken from the AlignUI Figma variables, live from the code. Components
          use the semantic tokens; the base palette is what they point at. Select a token to copy it.
        </p>
      </header>

      <Section
        id="how-colour-works"
        title="How colour works"
        lede="Four layers, each a Figma variable collection. Each layer points at the one before it, so a change to the base palette reaches every component."
      >
        <ol className="cp-layers">
          <li><b>Base palette</b><span>Fixed colours: ramps from 0 or 50 to 950, and their alpha versions. One mode.</span><code>06-Foundations</code></li>
          <li><b>Neutral</b><span>The grey every surface uses: Gray or Slate. Set with <code>data-neutral</code>, from the site's Neutral control.</span><code>02-Neutral</code></li>
          <li><b>Semantic tokens</b><span>What components use: background, text, stroke, icon, state and more. Light or dark, set with <code>data-mode</code>.</span><code>01-Tokens</code></li>
          <li><b>Primary</b><span>The brand colour: Blue, Purple, Orange or Green. Set with <code>data-theme</code>, from the site's Theme control.</span><code>03-Theme</code></li>
        </ol>
        <p className="cp-note">
          A code name is the Figma name with <code>/</code> turned into <code>-</code>: <code>bg/white-0</code> is{' '}
          <code>--bg-white-0</code>. The Neutral collection's steps take its name first: <code>950</code> is{' '}
          <code>--neutral-950</code>. Put <code>data-mode</code>, <code>data-neutral</code> and <code>data-theme</code> on{' '}
          <code>&lt;html&gt;</code>, or together on one element.
        </p>
      </Section>

      <Section id="base-palette" title="Base palette" lede="Each hue from lightest to darkest. Components never use these directly: they use a semantic token that points here.">
        {ramps.map((g) => <Ramp key={g.group} group={g.group} tokens={g.tokens} copy={copy} />)}
      </Section>

      <Section id="alpha" title="Alpha colours" lede="Hues at 10, 16 and 24% opacity for tints in dark mode, and the faint shadow colours. Shown over a checkerboard so the opacity reads.">
        <div className="cp-ramp-grid">
          {alphas.map((g) => <Ramp key={g.group} group={g.group} tokens={g.tokens} copy={copy} />)}
        </div>
      </Section>

      <Section id="neutral" title="Neutral" lede={`The semantic tokens use these steps, so switching Neutral re-tints every surface, text and stroke. The site is in ${capital(neutral)}; both are below.`}>
        <ModeTable
          caption="Neutral steps in Gray and Slate"
          tokens={neutralTokens}
          copy={copy}
          columns={NEUTRALS.map((n) => ({ label: capital(n), valueKey: capital(n), attrs: { 'data-mode': mode, 'data-neutral': n, 'data-theme': theme } }))}
        />
      </Section>

      <Section id="semantic" title="Semantic tokens" lede={`What components use, in light and dark side by side. Values follow the site's ${capital(neutral)} neutral and ${capital(theme)} theme.`}>
        <div className="cp-callout">
          <p>
            <b>{FIGMA_SLIPS.length} values differ from the pattern of their group.</b> They are kept exactly as Figma has
            them and flagged in their rows:
          </p>
          <ul>
            {FIGMA_SLIPS.map((slip) => (
              <li key={slip.token}>
                <a href={`#token-${slip.token}`}><code>--{slip.token}</code></a> in {slip.mode}
              </li>
            ))}
          </ul>
        </div>
        {semantic.map((g) => (
          <div key={g.group} className="cp-group">
            <h3 id={`semantic-${g.group.replace(/\//g, '-')}`}>{g.group}</h3>
            <ModeTable caption={`${g.group} tokens in light and dark`} tokens={g.tokens} copy={copy} columns={modeColumns} />
          </div>
        ))}
      </Section>

      <Section id="primary" title="Primary" lede={`The brand colour components use for primary actions and focus. The site is in the ${capital(theme)} theme; switch Theme in the site's controls to see the others.`}>
        <ModeTable caption={`Primary tokens in the ${capital(theme)} theme, light and dark`} tokens={primary} copy={copy} columns={modeColumns.map((c) => ({ ...c, valueKey: capital(theme) }))} />
      </Section>

      <CopyStatus copy={copy} />
    </article>
  )
}
