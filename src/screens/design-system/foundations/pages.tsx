import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { DocsPageHeader, DocsSection, SpecTable } from '../docs-parts.tsx'
import { GRADIENTS, GRIDS, RADIUS, SHADOWS, SPACING, type FloatToken, type Gradient, type Grid, type Paint, type Shadow, type ShadowLayer } from './figma-tokens.ts'
import { FLAGS } from './flags.ts'
import { SHADOW_GROUPS } from './outlines.ts'
import { CopyStatus, TokenName } from './token-name.tsx'
import { useCopy, type Copy } from './use-copy.ts'
import './foundations-page.css'

/*
 * The foundation pages: Spacing, Radius, Shadows, Gradients and Layout grids. Every value printed is read
 * from the running CSS and compared with the Figma read (figma-tokens.ts); a value that differs says so in its row.
 */

const round = (n: number, places = 2) => Math.round(n * 10 ** places) / 10 ** places
const minus = (n: number) => (n < 0 ? `−${-n}` : String(n))
const tok = (figma: string) => figma.replace(/[/ ]/g, '-').toLowerCase()

/** A length token as the browser resolves it, in Figma px at the default 16 px text, and as written in the CSS. */
function useLength(token: string) {
  // The token files load before the first render, so one read when the row mounts is enough.
  const [live] = useState(() => {
    const probe = document.createElement('div')
    probe.style.cssText = `position:absolute;visibility:hidden;inline-size:var(--${token})`
    document.body.append(probe)
    const root = parseFloat(getComputedStyle(document.documentElement).fontSize)
    // One decimal: a fresh tab can lay a 4 px box out at 3.99 px; Figma's values are whole or half px.
    const px = round((probe.getBoundingClientRect().width * 16) / root, 1)
    probe.remove()
    return { px, css: getComputedStyle(document.documentElement).getPropertyValue(`--${token}`).trim() }
  })
  return live
}

function LengthValue({ t }: { t: FloatToken }) {
  const live = useLength(t.figma)
  // radius-full is a 999 px cap; a box is never that wide, so the probe reads its px straight from the CSS.
  const px = live.css.endsWith('px') ? parseFloat(live.css) : live.px
  return (
    <span className="fp-value">
      {px} px <span>· {live.css}</span>
      {px !== t.px && <b className="fp-differs"> Differs from Figma ({t.px} px)</b>}
    </span>
  )
}

/** A flag for the token's row, when Figma's value breaks its group's pattern (flags.ts). */
const flagOf = (token: string) => (FLAGS[token] ? <>{FLAGS[token]} Kept as in Figma.</> : undefined)

/* ───────────── Spacing ───────────── */


export function SpacingPage() {
  const copy = useCopy()
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader
        title="Spacing"
        lede={`All ${SPACING.length} AlignUI spacing tokens, with the values the browser gives them. Select a token's name to copy it.`}
      />
      <DocsSection id="how-spacing-works" title="How spacing works">
        <p className="dp-note">
          A spacing token is named after its Figma value in pixels: <code>spacing-8</code> is 8 px. The code writes it in <code>rem</code>, so
          paddings, gaps and margins grow with the reader's text size. The scale steps by 2 up to 16, then by 8 up to 48.
        </p>
      </DocsSection>
      <DocsSection id="spacing-tokens" title="Spacing tokens" lede="Each bar is the token's length.">
        <SpecTable
          caption="Spacing tokens"
          columns={['Token', 'Value', 'Sample']}
          rows={SPACING.map((t) => [
            <TokenName token={t.figma} figma={t.figma} copy={copy} />,
            <LengthValue t={t} />,
            <span className="fp-bar" aria-hidden style={{ inlineSize: `var(--${t.figma})` }} data-zero={t.px === 0 || undefined} />,
          ])}
        />
      </DocsSection>
      <CopyStatus copy={copy} />
    </article>
  )
}

/* ───────────── Layout grids ───────────── */


export function LayoutGridsPage() {
  const copy = useCopy()
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader
        title="Layout grids"
        lede={`The AlignUI Figma file's ${GRIDS.length} layout grids, as tokens. Select a token's name to copy it.`}
      />
      <DocsSection id="how-grids-work" title="How layout grids work">
        <p className="dp-note">
          Every grid is drawn on a 1440 px frame in Figma: 12 columns with 24 px gutters. What changes is the space kept for the sidebar, or the
          margins. Each grid gives its column count, gutter, column width and that space as tokens, written in <code>rem</code> like spacing.
          The drawings are the 1440 px frame scaled to fit.
        </p>
      </DocsSection>
      {GRIDS.map((g) => <GridItem key={g.token} grid={g} copy={copy} />)}
      <CopyStatus copy={copy} />
    </article>
  )
}

function gridTokens(g: Grid) {
  const [cols, region] = g.layers
  // px: the Figma value in px, or null for the column count (a plain number).
  const rows: { token: string; px: number | null; count?: number; figma: string }[] = [
    { token: `${g.token}-columns`, px: null, count: cols.count!, figma: `${cols.count} columns` },
    { token: `${g.token}-gutter`, px: cols.gutter, figma: `Gutter ${cols.gutter} px` },
  ]
  if (cols.size != null) rows.push({ token: `${g.token}-column-width`, px: cols.size, figma: `Column ${cols.size} px` })
  if (cols.alignment === 'MIN') rows.push({ token: `${g.token}-offset`, px: cols.offset, figma: `Left, offset ${cols.offset} px` })
  if (region.count === 1) rows.push({ token: `${g.token}-sidebar-width`, px: region.size, figma: `1 column, ${region.size} px, from the left edge` })
  else rows.push({ token: `${g.token}-margin`, px: region.offset, figma: `${region.count} columns, stretch, margin ${region.offset} px` })
  return rows.map((r) => ({ ...r, px: r.px ?? -(r.count ?? 0) }))
}

/** A grid token's value from the running CSS: a length in Figma px (and its rem), or the column count. Negative figma = a count. */
function GridValue({ token, figma }: { token: string; figma: number }) {
  const live = useLength(token)
  if (figma < 0) {
    const n = Number(live.css)
    return <span className="fp-value">{n}{n !== -figma && <b className="fp-differs"> Differs from Figma ({-figma})</b>}</span>
  }
  return (
    <span className="fp-value">
      {live.px} px <span>· {live.css}</span>
      {live.px !== figma && <b className="fp-differs"> Differs from Figma ({figma} px)</b>}
    </span>
  )
}

/** The grid at 1440 scaled to the column: the sidebar or margins shaded, the 12 columns as bars. */
function GridDrawing({ grid }: { grid: Grid }) {
  const [cols, region] = grid.layers
  const W = 1440
  const width = cols.count! * cols.size! + (cols.count! - 1) * cols.gutter!
  const start = cols.alignment === 'CENTER' ? (W - width) / 2 : cols.offset
  const pct = (px: number) => `${round((px / W) * 100, 4)}%`
  return (
    <div className="fp-grid" aria-hidden>
      {region.count === 1 ? (
        <span className="fp-grid-region" style={{ insetInlineStart: 0, inlineSize: pct(region.size!) }} />
      ) : (
        <>
          <span className="fp-grid-region" style={{ insetInlineStart: 0, inlineSize: pct(region.offset) }} />
          <span className="fp-grid-region" style={{ insetInlineEnd: 0, inlineSize: pct(region.offset) }} />
        </>
      )}
      {Array.from({ length: cols.count! }, (_, i) => (
        <span key={i} className="fp-grid-col" style={{ insetInlineStart: pct(start + i * (cols.size! + cols.gutter!)), inlineSize: pct(cols.size!) }} />
      ))}
    </div>
  )
}

function GridItem({ grid, copy }: { grid: Grid; copy: Copy }) {
  const [cols, region] = grid.layers
  const hidden = grid.layers.filter((l) => !l.visible)
  const what =
    region.count === 1
      ? `${region.size} px kept for the ${grid.figma.startsWith('Sidebar & Submenu') ? 'sidebar and submenu' : 'sidebar'}, then 12 columns of ${cols.size} px from ${cols.offset} px, leaving 32 px on the right.`
      : `12 columns of ${cols.size} px, centred, and a ${region.offset} px margin on each side.`
  return (
    <DocsSection id={grid.token} title={grid.figma.replace(' (1440)', '')} lede={what}>
      <GridDrawing grid={grid} />
      <SpecTable
        caption={`${grid.figma} grid tokens`}
        columns={['Token', 'Value', 'Figma']}
        rows={gridTokens(grid).map((r) => [<TokenName token={r.token} figma={r.token} copy={copy} />, <GridValue token={r.token} figma={r.px} />, r.figma])}
      />
      {hidden.length > 0 && <p className="fp-small">Hidden in Figma, so not a token: a {hidden[0].size} px square grid.</p>}
    </DocsSection>
  )
}

/* ───────────── Radius ───────────── */


export function RadiusPage() {
  const copy = useCopy()
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader title="Radius" lede={`All ${RADIUS.length} AlignUI corner radius tokens, with the values the browser gives them. Select a token's name to copy it.`} />
      <DocsSection id="how-radius-works" title="How radius works">
        <p className="dp-note">
          A radius token is named after its Figma value in pixels: <code>radius-8</code> is 8 px. The code writes it in <code>rem</code>, like
          spacing, so a corner keeps its proportion when text grows. <code>radius-full</code> is 999 px in Figma and in the code, the same in
          every size: it rounds any end fully.
        </p>
      </DocsSection>
      <DocsSection id="radius-tokens" title="Radius tokens" lede="Each sample is a 64 px box with the token on all four corners.">
        <SpecTable
          caption="Radius tokens"
          columns={['Token', 'Value', 'Sample']}
          rows={RADIUS.map((t) => [
            <TokenName token={t.figma} figma={t.figma} copy={copy} />,
            <LengthValue t={t} />,
            <span className="fp-corner" aria-hidden style={{ borderRadius: `var(--${t.figma})` }} />,
          ])}
        />
      </DocsSection>
      <CopyStatus copy={copy} />
    </article>
  )
}

/* ───────────── Shadows ───────────── */



/** Splits a computed box-shadow into its layers: "rgba(0, 0, 0, 0.1) 0px 1px 2px 0px inset" each. */
const layersOf = (css: string) => (css === 'none' || !css ? [] : css.split(/,(?![^(]*\))/).map((s) => s.trim()))

/** Each visible Figma layer against the drawn one, top first: offsets, blur, spread, inner or not, and raw colours. */
function shadowDiffs(s: Shadow, computed: string) {
  const drawn = layersOf(computed)
  const want = s.layers.filter((l) => l.visible).reverse()
  if (drawn.length !== want.length) return [`${drawn.length} layers drawn (Figma ${want.length})`]
  const out: string[] = []
  want.forEach((l, i) => {
    const nums = (drawn[i].replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) ?? []).map(parseFloat)
    const [x, y, blur, spread] = [...nums, 0, 0, 0, 0]
    const inner = drawn[i].includes('inset')
    if (x !== l.x || y !== l.y || blur !== l.blur || spread !== l.spread || inner !== (l.type === 'inner')) out.push(`layer ${i + 1}: ${drawn[i]}`)
    if (!l.variable) {
      const [r = 0, g = 0, b = 0, a = 1] = (drawn[i].match(/rgba?\(([^)]*)\)/)?.[1] ?? '').split(/[ ,/]+/).map(Number)
      const hex = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase()
      if (hex !== l.hex || Math.abs(a - l.alpha) > 0.005) out.push(`layer ${i + 1} colour ${hex} ${round(a * 100)}% (Figma ${l.hex} ${round(l.alpha * 100)}%)`)
    }
  })
  return out
}

/** #RRGGBB plus the layer's alpha as #RRGGBBAA, so the chip shows the colour as Figma draws it. */
const hexAlpha = (hex: string, alpha: number) =>
  hex + Math.round(alpha * 255).toString(16).padStart(2, '0').toUpperCase()

function LayerColour({ l }: { l: ShadowLayer }) {
  return l.variable ? (
    <span className="fp-layer-colour">
      <span className="fp-chip" style={{ '--chip': `var(--${tok(l.variable)})` } as CSSProperties} aria-hidden />
      <code>{l.variable}</code>
    </span>
  ) : (
    <span className="fp-layer-colour">
      <span className="fp-chip" style={{ '--chip': hexAlpha(l.hex, l.alpha) } as CSSProperties} aria-hidden />
      {l.hex} {round(l.alpha * 100)}%
    </span>
  )
}

function ShadowItem({ s, copy }: { s: Shadow; copy: Copy }) {
  const light = useRef<HTMLSpanElement>(null)
  const dark = useRef<HTMLSpanElement>(null)
  const [diffs, setDiffs] = useState<string[]>([])
  useLayoutEffect(() => {
    setDiffs([...new Set([light, dark].flatMap((r) => shadowDiffs(s, getComputedStyle(r.current!).boxShadow)))])
  }, [s])
  const top = s.layers.map((l, i) => ({ l, figmaIndex: i + 1 })).reverse()
  const follows = s.layers.some((l) => l.visible && l.variable)
  return (
    <li className="fp-item">
      <TokenName token={s.token} figma={s.figma} copy={copy} flag={flagOf(s.token)} />
      <div className="fp-pair">
        {(['light', 'dark'] as const).map((mode) => (
          <div key={mode} className="fp-surface" data-mode={mode}>
            <span ref={mode === 'light' ? light : dark} className="fp-card" style={{ boxShadow: `var(--${s.token})` }} />
            <span className="fp-surface-label">{mode === 'light' ? 'Light' : 'Dark'}</span>
          </div>
        ))}
      </div>
      <p className="fp-small">{follows ? 'Layers with a colour token change in dark; the rest keep Figma’s colour.' : 'Plain colours only: the same values in light and dark, so on a dark surface they barely show.'}</p>
      <div className="dp-table-wrap">
        <table className="dp-table fp-layers" data-stack>
          <caption className="ds-visually-hidden">{s.figma} layers, top first</caption>
          <thead>
            <tr>
              {['Layer', 'Type', 'X', 'Y', 'Blur', 'Spread', 'Colour'].map((c) => <th key={c} scope="col">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {top.map(({ l, figmaIndex }, i) => (
              <tr key={figmaIndex} data-hidden={!l.visible || undefined}>
                <th scope="row">{i + 1}</th>
                <td data-label="Type">{l.type === 'inner' ? 'Inner' : 'Drop'}{!l.visible && <span className="fp-hidden"> · hidden in Figma, not drawn</span>}</td>
                <td data-label="X">{minus(l.x)}</td>
                <td data-label="Y">{minus(l.y)}</td>
                <td data-label="Blur">{l.blur}</td>
                <td data-label="Spread">{minus(l.spread)}</td>
                <td data-label="Colour"><LayerColour l={l} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {diffs.length > 0 && <p className="fp-differs"><b>Differs from Figma:</b> {diffs.join('; ')}.</p>}
    </li>
  )
}

function FlaggedList({ tokens }: { tokens: string[] }) {
  return (
    <ul className="fp-flagged">
      {tokens.map((t) => (
        <li key={t}>
          <a href={`#token-${t}`}><code>--{t}</code></a>: {FLAGS[t]}
        </li>
      ))}
    </ul>
  )
}

export function ShadowsPage() {
  const copy = useCopy()
  const flagged = SHADOWS.map((s) => s.token).filter((t) => FLAGS[t])
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader
        title="Shadows"
        lede={`All ${SHADOWS.length} AlignUI shadows, one token per Figma effect style, layer for layer, drawn in light and dark. Select a token's name to copy it.`}
      />
      <DocsSection id="how-shadows-work" title="How shadows work">
        <p className="dp-note">
          Each token is a <code>box-shadow</code> with every visible layer of its Figma effect style, in pixels as Figma draws them. Layers are
          listed top first, the order CSS draws them; Figma's effect list runs the other way. A layer whose colour is a Figma colour variable
          takes that colour token, so it changes in dark and with the theme; a layer with a plain colour keeps it in both modes. Inner shadows
          are <code>inset</code>.
        </p>
      </DocsSection>
      {SHADOW_GROUPS.map((g) => (
        <DocsSection key={g.id} id={`shadows-${g.id}`} title={g.title} lede={g.lede}>
          <ul className="fp-items">
            {SHADOWS.filter((s) => s.figma.startsWith(g.match)).map((s) => <ShadowItem key={s.token} s={s} copy={copy} />)}
          </ul>
        </DocsSection>
      ))}
      <DocsSection id="shadows-flagged" title="Flagged values" lede="Figma values that break the pattern of their group. Each is kept exactly as Figma has it and flagged in its row.">
        <FlaggedList tokens={flagged} />
      </DocsSection>
      <CopyStatus copy={copy} />
    </article>
  )
}

/* ───────────── Gradients ───────────── */


const describe = (p: Paint) =>
  p.type === 'solid'
    ? <><code>{p.variable ?? p.hex}</code></>
    : <>White {round(p.stops[0].alpha * p.opacity * 100)}% → {round(p.stops[1].alpha * p.opacity * 100)}%, top to bottom</>

function GradientItem({ g, copy }: { g: Gradient; copy: Copy }) {
  const fancy = g.figma.startsWith('fancy/')
  const top = [...g.layers].reverse()
  return (
    <li className="fp-item">
      <TokenName token={g.token} figma={g.figma} copy={copy} flag={flagOf(g.token)} />
      <div className="fp-pair">
        {fancy ? (
          (['light', 'dark'] as const).map((mode) => (
            <div key={mode} className="fp-surface" data-mode={mode}>
              <span className="fp-swatch" style={{ backgroundImage: `var(--${g.token})` }} />
              <span className="fp-surface-label">{mode === 'light' ? 'Light' : 'Dark'}</span>
            </div>
          ))
        ) : (
          <div className="fp-surface">
            <span className="fp-swatch" style={{ backgroundImage: `var(--${g.token}), linear-gradient(var(--primary-base), var(--primary-base))` }} />
            <span className="fp-surface-label">Over primary-base, the same in light and dark</span>
          </div>
        )}
      </div>
      <dl className="fp-paints">
        {top.map((p, i) => (
          <div key={i}>
            <dt>{top.length > 1 ? (i === 0 ? 'Top' : 'Bottom') : 'Layer'}</dt>
            <dd>{describe(p)}</dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

export function GradientsPage() {
  const copy = useCopy()
  const group = (prefix: string) => GRADIENTS.filter((g) => g.figma.startsWith(prefix))
  return (
    <article className="dp-page fp-page">
      <DocsPageHeader
        title="Gradients"
        lede={`All ${GRADIENTS.length} AlignUI gradient paint styles, as background images, in light and dark. Select a token's name to copy it.`}
      />
      <DocsSection id="how-gradients-work" title="How gradients work">
        <p className="dp-note">
          Each token is a <code>background-image</code> with the Figma paint style's layers, top first. A Figma solid colour layer becomes a flat
          gradient so the whole value works as one background image, and a layer's opacity is multiplied into its stops. Use it as{' '}
          <code>background-image: var(--gradient-…)</code>.
        </p>
      </DocsSection>
      <DocsSection id="gradients-fancy" title="Fancy" lede="A colour token with a white sheen over it: stronger on hover, and running bottom to top on focus.">
        <ul className="fp-items" data-cols="3">{group('fancy/').map((g) => <GradientItem key={g.token} g={g} copy={copy} />)}</ul>
      </DocsSection>
      <DocsSection id="gradients-linear" title="Linear" lede="White fading to clear, top to bottom, named by its starting strength. Laid over a colour; shown here over primary-base.">
        <ul className="fp-items" data-cols="4">{group('linear/').map((g) => <GradientItem key={g.token} g={g} copy={copy} />)}</ul>
      </DocsSection>
      <CopyStatus copy={copy} />
    </article>
  )
}

