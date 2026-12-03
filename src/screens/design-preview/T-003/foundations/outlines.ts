/** The foundation pages' sections, for the docs shell's On this page list and search (T-003 draft). */
import { GRIDS } from './figma-tokens.ts'

export const SPACING_OUTLINE = [
  { id: 'how-spacing-works', title: 'How spacing works' },
  { id: 'spacing-tokens', title: 'Spacing tokens' },
]

export const GRIDS_OUTLINE = [
  { id: 'how-grids-work', title: 'How layout grids work' },
  ...GRIDS.map((g) => ({ id: g.token, title: g.figma.replace(' (1440)', '') })),
]

export const RADIUS_OUTLINE = [
  { id: 'how-radius-works', title: 'How radius works' },
  { id: 'radius-tokens', title: 'Radius tokens' },
]

export const SHADOW_GROUPS = [
  { id: 'regular', title: 'Regular', match: 'regular-shadow/', lede: 'One soft layer each.' },
  { id: 'card', title: 'Card', match: 'card-shadow/', lede: 'A hairline ring, stacked soft layers and a faint inner shadow along the top.' },
  { id: 'custom', title: 'Custom', match: 'custom-shadows/', lede: 'Four sizes of layered shadow.' },
  { id: 'coloured', title: 'Coloured', match: 'colored-shadows/', lede: 'The card shadow tinted with a colour; primary follows the theme.' },
  { id: 'components', title: 'Components', match: 'components/', lede: 'The shadows and focus rings the Figma components use.' },
] as const

export const SHADOWS_OUTLINE = [
  { id: 'how-shadows-work', title: 'How shadows work' },
  ...SHADOW_GROUPS.map((g) => ({ id: `shadows-${g.id}`, title: g.title })),
  { id: 'shadows-flagged', title: 'Flagged values' },
]

export const GRADIENTS_OUTLINE = [
  { id: 'how-gradients-work', title: 'How gradients work' },
  { id: 'gradients-fancy', title: 'Fancy' },
  { id: 'gradients-linear', title: 'Linear' },
]
