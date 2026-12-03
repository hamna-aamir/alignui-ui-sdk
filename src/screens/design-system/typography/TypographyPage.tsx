import { Button } from '@ui-sdk/react/button'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DocsPageHeader, DocsSection, SpecTable } from '../docs-parts.tsx'
import { FONTS, useFontStates, type FontName, type FontState } from './fonts.ts'
import { classOf, FONT_OF, GROUPS, groupOf, OPSZ, TEXT_STYLES, type TextStyle } from './text-styles.ts'
import { TOKEN_KINDS } from './typography-outline.ts'
import './typography-page.css'

/* Sample content, in one place: the line every style is rendered with, the same as the Figma file's own overview. */
const SAMPLE = 'The quick brown fox jumps over the lazy dog.'

const minus = (n: number) => (n < 0 ? `−${-n}` : String(n))
const round = (n: number, places = 2) => Math.round(n * 10 ** places) / 10 ** places
const lsName = (p: number) => (p < 0 ? `minus-${String(-p).replace('.', '-')}` : String(p).replace('.', '-'))
const usedBy = (match: (s: TextStyle) => boolean) => TEXT_STYLES.filter(match).length

type Live = { size: number; lineHeight: number; weight: number; letterSpacing: number; opsz: number | null; upper: boolean; rem: number; lhRem: number }

/** What the browser renders a specimen with, in Figma's units (px at the default 16 px text, % of the size). */
function readLive(el: HTMLElement): Live {
  const cs = getComputedStyle(el)
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize)
  const px = parseFloat(cs.fontSize)
  const lh = parseFloat(cs.lineHeight)
  const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing)
  const opsz = /"opsz"\s+([\d.]+)/.exec(cs.fontVariationSettings)?.[1]
  return {
    size: round((px * 16) / root),
    lineHeight: round((lh * 16) / root),
    weight: Number(cs.fontWeight),
    letterSpacing: round((ls / px) * 100, 1),
    opsz: opsz ? Number(opsz) : null,
    upper: cs.textTransform === 'uppercase',
    rem: round(px / root, 4),
    lhRem: round(lh / root, 4),
  }
}

/** Each value the browser gives that isn't Figma's, as "size 18 (Figma 16)". */
function differences(style: TextStyle, live: Live) {
  const out: string[] = []
  if (live.size !== style.size) out.push(`size ${live.size} (Figma ${style.size})`)
  if (live.lineHeight !== style.lineHeight) out.push(`line height ${live.lineHeight} (Figma ${style.lineHeight})`)
  if (live.weight !== style.weight) out.push(`weight ${live.weight} (Figma ${style.weight})`)
  if (Math.abs(live.letterSpacing - style.letterSpacing) > 0.05) out.push(`letter spacing ${live.letterSpacing}% (Figma ${style.letterSpacing}%)`)
  if (live.opsz !== OPSZ[style.family]) out.push(`optical size ${live.opsz ?? 'none'} (Figma ${OPSZ[style.family] ?? 'none'})`)
  if (live.upper !== Boolean(style.upper)) out.push(live.upper ? 'capitals (Figma: as typed)' : 'as typed (Figma: capitals)')
  return out
}

/** Copied: a status line that leaves on its own. Couldn't copy: the name is selected, so ⌘C / Ctrl+C copies it. */
function useCopy() {
  const [status, setStatus] = useState<{ text: string; ok: boolean } | null>(null)
  useEffect(() => {
    if (!status) return
    if (status.ok) {
      const t = setTimeout(() => setStatus(null), 1600)
      return () => clearTimeout(t)
    }
    // Couldn't copy: the note stays while the name is still selected, and leaves once the selection moves or on Esc.
    // Read the latest status: a second refused copy selects its name before this listener is replaced.
    const onSelection = () => setStatus((s) => (s && String(getSelection()) !== s.text ? null : s))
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
      setStatus({ text, ok: false })
    }
    if (!navigator.clipboard) return fail()
    navigator.clipboard.writeText(text).then(() => setStatus({ text, ok: true }), fail)
  }, [])
  return { status, copy }
}
type Copy = ReturnType<typeof useCopy>

function StyleName({ style, copy }: { style: TextStyle; copy: Copy }) {
  const name = classOf(style.figma)
  const code = useRef<HTMLElement>(null)
  const done = copy.status?.ok && copy.status.text === name
  return (
    <div className="tp-style-name">
      <button type="button" className="tp-copy" onClick={() => copy.copy(name, code.current)} aria-label={`Copy ${name}`} data-copied={done || undefined}>
        <code ref={code}>{name}</code>
        <span className="tp-copy-hint" aria-hidden>{done ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="tp-figma" title="Figma text style">{style.figma}</span>
    </div>
  )
}

function StyleRow({ style, fonts, copy }: { style: TextStyle; fonts: Record<FontName, FontState>; copy: Copy }) {
  const specimen = useRef<HTMLParagraphElement>(null)
  const [live, setLive] = useState<Live | null>(null)
  // Computed sizes don't depend on whether the font has arrived, so one read is enough.
  useLayoutEffect(() => setLive(readLive(specimen.current!)), [])
  const font = FONT_OF[style.family]
  const failed = fonts[font] === 'failed'
  const diff = live ? differences(style, live) : []
  return (
    <li className="tp-style">
      <StyleName style={style} copy={copy} />
      <p ref={specimen} className={`${classOf(style.figma)} tp-specimen`}>{SAMPLE}</p>
      {live && (
        <dl className="tp-values">
          <div data-warn={failed || undefined}>
            <dt>Family</dt>
            <dd>{failed ? `System font (${font} didn't load)` : style.family}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{live.size} px <span>· {live.rem}rem</span></dd>
          </div>
          <div>
            <dt>Line height</dt>
            <dd>{live.lineHeight} px <span>· {live.lhRem}rem</span></dd>
          </div>
          <div>
            <dt>Weight</dt>
            <dd>{live.weight}</dd>
          </div>
          <div>
            <dt>Letter spacing</dt>
            <dd>{minus(live.letterSpacing)}% <span>· {minus(round(live.letterSpacing / 100, 4))}em</span></dd>
          </div>
          {live.upper && (
            <div>
              <dt>Case</dt>
              <dd>Capitals</dd>
            </div>
          )}
        </dl>
      )}
      {diff.length > 0 && <p className="tp-differs"><b>Differs from Figma:</b> {diff.join(', ')}.</p>}
    </li>
  )
}

const STATE_TEXT: Record<FontState, string> = { loading: 'Loading', loaded: 'Loaded', failed: "Didn't load" }

/** Shown only while a font has failed: what the reader sees instead, and what still holds. */
function FallbackNotice({ failed }: { failed: (typeof FONTS)[number][] }) {
  if (failed.length === 0) return null
  const list = new Intl.ListFormat('en', { type: 'conjunction' })
  const names = list.format(failed.map((f) => f.name))
  const instead = list.format([...new Set(failed.map((f) => f.fallbackName))])
  return (
    <div className="tp-notice" role="status">
      <p>
        <b>{names} didn't load,</b> so this page shows {instead} in {failed.length > 1 ? 'their' : 'its'} place.
      </p>
      <p>Sizes, weights, line heights and letter spacing still follow the tokens. Letter shapes and widths don't match Figma until the font loads.</p>
      <Button onClick={() => location.reload()}>Reload the page</Button>
    </div>
  )
}

const unique = (pick: (s: TextStyle) => number) => [...new Set(TEXT_STYLES.map(pick))].sort((a, b) => a - b)

export function TypographyPage() {
  const fonts = useFontStates()
  const copy = useCopy()
  const failed = FONTS.filter((f) => fonts[f.name] === 'failed')

  return (
    <article className="dp-page tp-page">
      <DocsPageHeader
        title="Typography"
        lede={`Every AlignUI text style, ${TEXT_STYLES.length} taken from the AlignUI Figma text styles, rendered from the code with the values the browser gives it. Select a style's code name to copy it.`}
      >
        <FallbackNotice failed={failed} />
      </DocsPageHeader>

      <DocsSection id="how-type-works" title="How type works" lede="Three layers, each made from the one before it, so a change to a token reaches every style that uses it.">
        <ol className="tp-layers">
          <li><b>Fonts</b><span>Figma's four families, each under its own name: Inter and Inter Variable, both on one variable Inter file; Inter Display, for the titles; and DM Mono. Each has its own system fallback.</span></li>
          <li><b>Type tokens</b><span>One token for each family, optical size, size, line height, weight and letter spacing the styles use.</span></li>
          <li><b>Text styles</b><span>{TEXT_STYLES.length} classes, each built from the tokens and named after its Figma style.</span></li>
        </ol>
        <p className="dp-note">
          A style's code name is <code>text-</code> plus its Figma name lower-cased, with <code>/</code> and spaces turned into <code>-</code>:{' '}
          <code>Label/X Large</code> is <code>.text-label-x-large</code>. Put the class on the element, and take its colour from a colour token:
          a text style sets only the type. Sizes below are Figma pixels at the browser's default text size, with the <code>rem</code> the code uses,
          so text grows with the reader's text size.
        </p>
      </DocsSection>

      <DocsSection id="text-styles" title="Text styles" lede="Grouped as in Figma. Each shows its code and Figma names, the style rendered, and the values the browser renders it with.">
        {GROUPS.map((g) => {
          const styles = TEXT_STYLES.filter((s) => groupOf(s) === g.name)
          return (
            <div key={g.id} className="tp-group">
              <div className="tp-group-head">
                <h3 id={`styles-${g.id}`}>{g.name}</h3>
                <p>{g.lede}</p>
              </div>
              <ul className="tp-styles">
                {styles.map((s) => <StyleRow key={s.figma} style={s} fonts={fonts} copy={copy} />)}
              </ul>
            </div>
          )
        })}
      </DocsSection>

      <DocsSection
        id="fonts"
        title="Fonts and fallback"
        lede="Each font shows as soon as it arrives. Until then, and if it never does, text shows in the fallback at the same size, weight, line height and letter spacing, so only the letter shapes change."
      >
        <SpecTable
          caption="AlignUI fonts, whether each has loaded, and their fallbacks"
          columns={['Font', 'Figma families', 'Loads', 'Status', 'Fallback']}
          rows={FONTS.map((f) => [
            f.name,
            f.figma,
            f.file,
            <span className="tp-font-state" data-state={fonts[f.name]}>{STATE_TEXT[fonts[f.name]]}</span>,
            <code>{f.fallback}</code>,
          ])}
        />
      </DocsSection>

      <DocsSection id="type-tokens" title="Type tokens" lede="Every value the text styles use, one token each, with the number of styles that use it. A token is its kind plus its Figma value.">
        <div className="tp-tokens">
          <TokenTable
            kind={TOKEN_KINDS[0]}
            columns={['Token', 'Value', 'Figma', 'Styles']}
            rows={[
              ...FONTS.map((f) => [
                <code>--font-family-{f.name.toLowerCase().replace(' ', '-')}</code>,
                <code>'{f.name}', {f.fallback}</code>,
                f.figma,
                usedBy((s) => FONT_OF[s.family] === f.name),
              ]),
              ...(['Inter', 'Inter Variable'] as const).map((f) => [
                <code>--font-opsz-{f.toLowerCase().replace(' ', '-')}</code>,
                <code>{OPSZ[f]}</code>,
                `${f}, optical size ${OPSZ[f]}`,
                usedBy((s) => s.family === f),
              ]),
            ]}
          />
          <TokenTable
            kind={TOKEN_KINDS[1]}
            columns={['Token', 'Value', 'Figma', 'Styles']}
            rows={unique((s) => s.size).map((p) => [<code>--font-size-{p}</code>, <code>{p / 16}rem</code>, `${p} px`, usedBy((s) => s.size === p)])}
          />
          <TokenTable
            kind={TOKEN_KINDS[2]}
            columns={['Token', 'Value', 'Figma', 'Styles']}
            rows={unique((s) => s.lineHeight).map((p) => [<code>--line-height-{p}</code>, <code>{p / 16}rem</code>, `${p} px`, usedBy((s) => s.lineHeight === p)])}
          />
          <TokenTable
            kind={TOKEN_KINDS[3]}
            columns={['Token', 'Value', 'Figma', 'Styles']}
            rows={unique((s) => s.weight).map((w) => [
              <code>--font-weight-{w}</code>,
              <code>{w}</code>,
              w === 400 ? 'Regular' : w === 550 ? 'Medium, Inter Variable' : 'Medium',
              usedBy((s) => s.weight === w),
            ])}
          />
          <TokenTable
            kind={TOKEN_KINDS[4]}
            columns={['Token', 'Value', 'Figma', 'Styles']}
            rows={unique((s) => s.letterSpacing).map((p) => [
              <code>--letter-spacing-{lsName(p)}</code>,
              <code>{p === 0 ? '0' : `${minus(round(p / 100, 4))}em`}</code>,
              `${minus(p)}%`,
              usedBy((s) => s.letterSpacing === p),
            ])}
          />
        </div>
      </DocsSection>

      <p className="tp-copy-status" role="status">
        {copy.status ? (copy.status.ok ? `Copied ${copy.status.text}` : "Couldn't copy. The name is selected: press ⌘C or Ctrl+C.") : ''}
      </p>
    </article>
  )
}

function TokenTable({ kind, columns, rows }: { kind: { id: string; title: string }; columns: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="tp-token-kind">
      <h3 id={kind.id}>{kind.title}</h3>
      <SpecTable caption={`${kind.title} tokens`} columns={columns} rows={rows} />
    </div>
  )
}
