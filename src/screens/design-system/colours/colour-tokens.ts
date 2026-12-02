import css from '../../../theme/colors.css?raw'

export type Collection = '06-Foundations' | '02-Neutral' | '01-Tokens' | '03-Theme'

export type ColourToken = {
  name: string
  figma: string
  collection: Collection
  /** Declared value per mode label ("base", "Gray", "Light", "Blue"…), exactly as written in the CSS. */
  values: Record<string, string>
}

const BLOCK = /\/\* (\d\d-[A-Za-z]+): ([A-Za-z]+)[^*]*\*\/\s*[^{]+\{([^}]*)\}/g
const DECL = /--([a-z0-9-]+):\s*([^;]+);\s*\/\* (.+?) \*\//g

export function parseColourTokens(source: string): ColourToken[] {
  const tokens = new Map<string, ColourToken>()
  for (const [, collection, mode, body] of source.matchAll(BLOCK)) {
    for (const [, name, value, figma] of body.matchAll(DECL)) {
      const token = tokens.get(name) ?? { name, figma, collection: collection as Collection, values: {} }
      token.values[mode] = value.trim()
      tokens.set(name, token)
    }
  }
  return [...tokens.values()]
}

export const COLOUR_TOKENS = parseColourTokens(css)

/** The token an alias points at ("var(--red-500)" → "red-500"), or null for a raw value. */
export function aliasOf(value: string | undefined) {
  return value?.match(/^var\(--([a-z0-9-]+)\)$/)?.[1] ?? null
}

/** Figma group path: everything before the last segment ("state/error/base" → "state/error"). */
export function groupOf(token: ColourToken) {
  const parts = token.figma.split('/')
  return parts.length > 1 ? parts.slice(0, -1).join('/') : token.collection
}

/** Tokens of one collection in groups, in the order the groups first appear. */
export function grouped(collection: Collection) {
  const groups = new Map<string, ColourToken[]>()
  for (const token of COLOUR_TOKENS) {
    if (token.collection !== collection) continue
    const key = groupOf(token)
    groups.set(key, [...(groups.get(key) ?? []), token])
  }
  return [...groups.entries()].map(([group, tokens]) => ({ group, tokens }))
}

const step = (token: ColourToken) => Number(token.figma.match(/(\d+)$/)?.[1] ?? 0)

/** A ramp's steps from lightest to darkest, the way the Figma swatches read. */
export const byStep = (tokens: ColourToken[]) => [...tokens].sort((a, b) => step(a) - step(b))

/** A computed CSS colour as Figma writes it: "#FB3748", or "#FB3748 10%" with opacity. */
export function figmaHex(computed: string) {
  const m = computed.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/)
  if (!m) return computed
  const hex = `#${[m[1], m[2], m[3]].map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join('').toUpperCase()}`
  if (m[4] === undefined) return hex
  const alpha = m[4].endsWith('%') ? Number(m[4].slice(0, -1)) : Math.round(Number(m[4]) * 100)
  return alpha === 100 ? hex : `${hex} ${alpha}%`
}
