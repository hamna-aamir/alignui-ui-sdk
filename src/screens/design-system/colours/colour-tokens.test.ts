import { expect, test } from 'vitest'
import { aliasOf, COLOUR_TOKENS, figmaHex } from './colour-tokens'
import { FIGMA_SLIPS } from './figma-slips'

const inCollection = (c: string) => COLOUR_TOKENS.filter((t) => t.collection === c)
const token = (name: string) => COLOUR_TOKENS.find((t) => t.name === name)!

test('src/theme/colors.css holds all 351 Figma colour variables, every mode filled', () => {
  expect(COLOUR_TOKENS).toHaveLength(351)
  const modes = { '06-Foundations': ['base'], '02-Neutral': ['Gray', 'Slate'], '01-Tokens': ['Light', 'Dark'], '03-Theme': ['Blue', 'Purple', 'Orange', 'Green'] }
  const counts = { '06-Foundations': 189, '02-Neutral': 12, '01-Tokens': 137, '03-Theme': 13 }
  for (const [c, n] of Object.entries(counts)) {
    expect(inCollection(c)).toHaveLength(n)
    for (const t of inCollection(c)) expect(Object.keys(t.values).sort()).toEqual([...modes[c as keyof typeof modes]].sort())
  }
})

test('token names follow the one naming rule', () => {
  for (const t of COLOUR_TOKENS) {
    const expected = t.collection === '02-Neutral' ? `neutral-${t.figma}` : t.figma.toLowerCase().replace(/[/ ]/g, '-').replace(/[^a-z0-9-]/g, '')
    expect(t.name).toBe(expected)
  }
})

test('semantic and primary tokens alias tokens that exist, except the raw social and overlay groups', () => {
  const names = new Set(COLOUR_TOKENS.map((t) => t.name))
  for (const t of [...inCollection('01-Tokens'), ...inCollection('03-Theme')]) {
    for (const v of Object.values(t.values)) {
      const alias = aliasOf(v)
      if (/^(social|overlay)-/.test(t.name)) continue
      expect(alias, `${t.name}: ${v}`).not.toBeNull()
      expect(names.has(alias!), `${t.name} → ${alias}`).toBe(true)
    }
  }
})

test('the Figma slips stay exactly as Figma has them', () => {
  expect(FIGMA_SLIPS).toHaveLength(5)
  for (const slip of FIGMA_SLIPS) {
    const alias = slip.figmaHas.toLowerCase().replace(/\//g, '-')
    expect(token(slip.token).values[slip.mode]).toBe(`var(--${alias})`)
  }
})

test('figmaHex writes a computed colour the Figma way', () => {
  expect(figmaHex('rgb(251, 55, 72)')).toBe('#FB3748')
  expect(figmaHex('rgba(251, 55, 72, 0.1)')).toBe('#FB3748 10%')
  expect(figmaHex('rgb(251 55 72 / 24%)')).toBe('#FB3748 24%')
  expect(figmaHex('rgba(0, 0, 0, 1)')).toBe('#000000')
})
