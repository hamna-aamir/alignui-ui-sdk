import type { OutlineEntry } from '../../../design-system/docs-pages.ts'

export const TEXT_INPUT_OUTLINE = [
  { id: 'playground', title: 'Playground' },
  { id: 'types', title: 'Types' },
  { id: 'later-types', title: 'Types that come later', level: 3 },
  { id: 'states', title: 'States' },
  { id: 'state-table', title: 'Every type in every state', level: 3 },
  { id: 'usage', title: 'Usage' },
  { id: 'do-and-dont', title: "Do and don't" },
  { id: 'accessibility', title: 'Accessibility' },
  { id: 'contrast', title: 'Colour pairs below AA', level: 3 },
  { id: 'built-on', title: 'Built on' },
  { id: 'added-beyond-figma', title: 'Added beyond Figma' },
  { id: 'api-reference', title: 'API reference' },
] as const satisfies readonly OutlineEntry[]
