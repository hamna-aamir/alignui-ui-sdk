import type { OutlineEntry } from '../docs-pages.ts'
import { GROUPS } from './text-styles.ts'

/** The page's sections, for the docs shell's On this page list and search. Text style groups are level 3. */
export const TOKEN_KINDS = [
  { id: 'tokens-families', title: 'Families and optical size' },
  { id: 'tokens-sizes', title: 'Sizes' },
  { id: 'tokens-line-heights', title: 'Line heights' },
  { id: 'tokens-weights', title: 'Weights' },
  { id: 'tokens-letter-spacing', title: 'Letter spacing' },
] as const

export const TYPOGRAPHY_OUTLINE: readonly OutlineEntry[] = [
  { id: 'how-type-works', title: 'How type works' },
  { id: 'text-styles', title: 'Text styles' },
  ...GROUPS.map((g) => ({ id: `styles-${g.id}`, title: g.name, level: 3 as const })),
  { id: 'fonts', title: 'Fonts and fallback' },
  { id: 'type-tokens', title: 'Type tokens' },
  ...TOKEN_KINDS.map((k) => ({ ...k, level: 3 as const })),
]
