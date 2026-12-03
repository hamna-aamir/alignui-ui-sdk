import { expect, test } from 'vitest'
import fontsCss from '../../../theme/fonts.css?raw'
import css from '../../../theme/typography.css?raw'
import { FONTS } from './fonts'
import { classOf, FONT_OF, OPSZ, TEXT_STYLES } from './text-styles'

const rules = new Map([...css.matchAll(/\.(text-[a-z0-9-]+)\s*\{([^}]*)\}/g)].map((m) => [m[1], m[2]]))
const decl = (body: string, prop: string) => new RegExp(`(?:^|;|\\s)${prop}:\\s*([^;]+);`).exec(body)?.[1].trim()
const lsToken = (p: number) => `--letter-spacing-${p < 0 ? `minus-${String(-p).replace('.', '-')}` : String(p).replace('.', '-')}`

test('typography.css holds exactly the 34 Figma text styles, named by the one rule', () => {
  expect(TEXT_STYLES).toHaveLength(34)
  expect([...rules.keys()]).toEqual(TEXT_STYLES.map((s) => classOf(s.figma)))
  expect(classOf('Label/X Large')).toBe('text-label-x-large')
})

test("each class builds its Figma values from the tokens, and sets only the type", () => {
  for (const s of TEXT_STYLES) {
    const body = rules.get(classOf(s.figma))!
    const family = FONT_OF[s.family].toLowerCase().replace(' ', '-')
    expect(decl(body, 'font-family'), s.figma).toBe(`var(--font-family-${family})`)
    expect(decl(body, 'font-size'), s.figma).toBe(`var(--font-size-${s.size})`)
    expect(decl(body, 'line-height'), s.figma).toBe(`var(--line-height-${s.lineHeight})`)
    expect(decl(body, 'font-weight'), s.figma).toBe(`var(--font-weight-${s.weight})`)
    expect(decl(body, 'letter-spacing'), s.figma).toBe(`var(${lsToken(s.letterSpacing)})`)
    const opsz = OPSZ[s.family]
    expect(decl(body, 'font-variation-settings'), s.figma).toBe(opsz === null ? 'normal' : `'opsz' var(--font-opsz-${s.family.toLowerCase().replace(' ', '-')})`)
    expect(decl(body, 'text-transform'), s.figma).toBe(s.upper ? 'uppercase' : undefined)
    expect(body.match(/[a-z-]+:/g)!.length, s.figma).toBe(s.upper ? 7 : 6)
  }
})

test('every token a class uses is defined with its Figma value', () => {
  const tokens = new Map([...css.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
  for (const s of TEXT_STYLES) {
    expect(tokens.get(`--font-size-${s.size}`)).toBe(`${s.size / 16}rem`)
    expect(tokens.get(`--line-height-${s.lineHeight}`)).toBe(`${s.lineHeight / 16}rem`)
    expect(tokens.get(`--font-weight-${s.weight}`)).toBe(String(s.weight))
    expect(parseFloat(tokens.get(lsToken(s.letterSpacing))!)).toBeCloseTo(s.letterSpacing / 100, 6)
  }
  for (const [f, n] of Object.entries(OPSZ)) if (n !== null) expect(tokens.get(`--font-opsz-${f.toLowerCase().replace(' ', '-')}`)).toBe(String(n))
})

test('the family tokens name the self-hosted faces, then the fallback the page shows', () => {
  const tokens = new Map([...css.matchAll(/(--font-family-[a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
  for (const f of FONTS) expect(tokens.get(`--font-family-${f.name.toLowerCase().replace(' ', '-')}`), f.name).toBe(`'${f.name}', ${f.fallback}`)
  expect(tokens.size).toBe(FONTS.length)
  const faces = [...fontsCss.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1])
  const families = faces.map((f) => /font-family:\s*'([^']+)'/.exec(f)![1])
  expect(new Set(families)).toEqual(new Set(['Inter', 'Inter Variable', 'Inter Display', 'DM Mono', 'Inter Fallback', 'Inter Variable Fallback', 'Inter Display Fallback']))
  for (const f of faces) if (!f.includes('local(')) expect(f).toMatch(/font-display:\s*swap/)
  expect(fontsCss).not.toMatch(/googleapis|https?:/)
})

test("the Title styles use Figma's own Inter Display family, with its own sized fallback, not Inter at an optical size", () => {
  const titles = TEXT_STYLES.filter((s) => s.figma.startsWith('Title/'))
  expect(titles).toHaveLength(6)
  for (const s of titles) {
    expect(s.family).toBe('Inter Display')
    expect(decl(rules.get(classOf(s.figma))!, 'font-family')).toBe('var(--font-family-inter-display)')
  }
  expect(css).not.toMatch(/--font-opsz-inter-display/)
  const display = [...fontsCss.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]).filter((f) => /font-family:\s*'Inter Display'/.test(f))
  expect(display.map((f) => /url\('([^']+)'\)/.exec(f)![1])).toEqual(['inter-ui/display-latin/InterDisplay-Medium-subset.woff2', 'inter-ui/display/InterDisplay-Medium.woff2'])
  for (const f of display) expect(f).toMatch(/font-weight:\s*500;/)
  expect(fontsCss).toMatch(/font-family:\s*'Inter Display Fallback';[^}]*size-adjust:\s*99\.2%/)
})

test("the Landing Title styles use Figma's Inter Variable family: Inter's own file, no second download, and a fallback sized to opsz 26", () => {
  const landing = TEXT_STYLES.filter((s) => s.figma.startsWith('Landing Title/'))
  expect(landing).toHaveLength(6)
  for (const s of landing) {
    expect(s.family).toBe('Inter Variable')
    expect(decl(rules.get(classOf(s.figma))!, 'font-family')).toBe('var(--font-family-inter-variable)')
    expect(decl(rules.get(classOf(s.figma))!, 'font-variation-settings')).toBe("'opsz' var(--font-opsz-inter-variable)")
  }
  const faces = [...fontsCss.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1])
  const urls = (family: string) => faces.filter((f) => f.includes(`font-family: '${family}';`)).map((f) => /url\('([^']+)'\)/.exec(f)![1])
  expect(urls('Inter Variable')).toEqual(urls('Inter'))
  expect(urls('Inter Variable')).toHaveLength(2)
  expect(fontsCss).toMatch(/font-family:\s*'Inter Variable Fallback';[^}]*size-adjust:\s*103\.2%/)
})
