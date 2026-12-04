import { expect, test } from 'vitest'
import gradientsCss from '../../../theme/gradients.css?raw'
import gridsCss from '../../../theme/layout-grids.css?raw'
import radiusCss from '../../../theme/radius.css?raw'
import shadowsCss from '../../../theme/shadows.css?raw'
import spacingCss from '../../../theme/spacing.css?raw'
import { GRADIENTS, GRIDS, RADIUS, SHADOWS, SPACING } from './figma-tokens'

/** Every `--name: value;` in a token file, comments dropped. */
function tokensIn(css: string) {
  const body = css.replace(/\/\*[\s\S]*?\*\//g, '')
  return new Map([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].replace(/\s+/g, ' ').trim()]))
}
const tok = (figma: string) => figma.replace(/[/ ]/g, '-').toLowerCase()
/** DESIGN.md's naming rule for style names: brackets dropped, & becomes and, " (1440)" dropped. */
const styleName = (figma: string) => tok(figma.replace(' (1440)', '').replace(/[()]/g, '').replace(/&/g, 'and')).replace(/-+/g, '-')
const rem = (px: number) => (px === 0 ? '0' : `${px / 16}rem`)
// gen.mjs writes a fully opaque raw colour as Figma's hex.
const rgb = (hex: string, alpha: number) => alpha === 1 ? hex : `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ')} / ${alpha})`
/** Splits a list at its top-level commas. */
const list = (v: string) => v.split(/,(?![^(]*\))/).map((s) => s.trim())

test('spacing: all 13 Figma variables, in rem at Figma px / 16, and nothing else', () => {
  const css = tokensIn(spacingCss)
  expect([...css.keys()]).toEqual(SPACING.map((t) => t.figma))
  for (const t of SPACING) expect(css.get(t.figma), t.figma).toBe(rem(t.px))
})

test('radius: all 12 Figma variables, in rem, radius-full a 999 px cap', () => {
  const css = tokensIn(radiusCss)
  expect([...css.keys()]).toEqual(RADIUS.map((t) => t.figma))
  for (const t of RADIUS) expect(css.get(t.figma), t.figma).toBe(t.figma === 'radius-full' ? '999px' : rem(t.px))
})

test('shadows: all 27 effect styles, layer for layer, top first, hidden layers out, bound colours as their token', () => {
  const css = tokensIn(shadowsCss)
  expect(SHADOWS).toHaveLength(27)
  expect([...css.keys()]).toEqual(SHADOWS.map((s) => s.token))
  for (const s of SHADOWS) {
    expect(s.token).toBe(`box-shadow-${styleName(s.figma)}`)
    const want = s.layers
      .filter((l) => l.visible)
      .reverse()
      .map((l) => `${l.type === 'inner' ? 'inset ' : ''}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${l.variable ? `var(--${tok(l.variable)})` : rgb(l.hex, l.alpha)}`)
    expect(list(css.get(s.token)!), s.figma).toEqual(want)
  }
})

test('the two flagged shadows stay as Figma has them', () => {
  const css = tokensIn(shadowsCss)
  const blue = list(css.get('box-shadow-colored-shadows-blue')!)
  expect(blue.filter((l) => l.includes('primary-shadow'))).toHaveLength(2)
  const gray = SHADOWS.find((s) => s.token === 'box-shadow-colored-shadows-gray')!
  expect(gray.layers.filter((l) => !l.visible)).toHaveLength(1)
  expect(list(css.get(gray.token)!)).toHaveLength(6)
})

test('gradients: all 17 paint styles, top layer first, opacity multiplied into the stops', () => {
  const css = tokensIn(gradientsCss)
  expect(GRADIENTS).toHaveLength(17)
  expect([...css.keys()]).toEqual(GRADIENTS.map((g) => g.token))
  for (const g of GRADIENTS) {
    expect(g.token).toBe(`gradient-${styleName(g.figma)}`)
    const want = [...g.layers].reverse().map((p) => {
      if (p.type === 'solid') {
        const c = p.variable ? `var(--${tok(p.variable)})` : rgb(p.hex, p.opacity)
        return `linear-gradient(${c}, ${c})`
      }
      const stops = p.stops.map((s) => `${rgb(s.hex, Math.round(s.alpha * p.opacity * 1e4) / 1e4)} ${s.at}%`)
      return `linear-gradient(${p.angle}deg, ${stops.join(', ')})`
    })
    expect(list(css.get(g.token)!).join(', '), g.figma).toBe(want.join(', '))
  }
})

test('layout grids: the 4 grid styles as 19 tokens, sizes in rem', () => {
  const css = tokensIn(gridsCss)
  expect(GRIDS).toHaveLength(4)
  expect(css.size).toBe(19)
  for (const g of GRIDS) {
    const [cols, region] = g.layers
    expect(g.token).toBe(`grid-${styleName(g.figma)}`)
    const p = `${g.token}-`
    expect(css.get(`${p}columns`), g.figma).toBe(String(cols.count))
    expect(css.get(`${p}gutter`)).toBe(rem(cols.gutter!))
    expect(css.get(`${p}column-width`)).toBe(rem(cols.size!))
    if (region.count === 1) {
      expect(css.get(`${p}offset`)).toBe(rem(cols.offset))
      expect(css.get(`${p}sidebar-width`)).toBe(rem(region.size!))
    } else expect(css.get(`${p}margin`)).toBe(rem(region.offset))
  }
})
