import type { OutlineEntry } from '../../../design-system/docs-pages.ts'

export const INLINE_INPUT_OUTLINE = [
  { id: 'playground', title: 'Playground' },
  { id: 'states', title: 'States' },
  { id: 'state-table', title: 'Every state, as Figma draws it', level: 3 },
  { id: 'usage', title: 'Usage' },
  { id: 'do-and-dont', title: "Do and don't" },
  { id: 'accessibility', title: 'Accessibility' },
  { id: 'contrast', title: 'Colour pairs below AA', level: 3 },
  { id: 'built-on', title: 'Built on' },
  { id: 'added-beyond-figma', title: 'Added beyond Figma' },
  { id: 'api-reference', title: 'API reference' },
] as const satisfies readonly OutlineEntry[]
