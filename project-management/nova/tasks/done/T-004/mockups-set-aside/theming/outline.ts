/** The UI SDK theming page's sections, for the docs shell's On this page list and search. */
export const CORE_SET = [
  { id: 'theming-button', title: 'Button' },
  { id: 'theming-input', title: 'Input' },
  { id: 'theming-checkbox', title: 'Checkbox' },
  { id: 'theming-switch', title: 'Switch' },
  { id: 'theming-select', title: 'Select' },
  { id: 'theming-tabs', title: 'Tabs' },
  { id: 'theming-dialog', title: 'Dialog' },
  { id: 'theming-toast', title: 'Toast' },
] as const

export const THEMING_OUTLINE = [
  { id: 'how-theming-works', title: 'How the theme works' },
  { id: 'core-set', title: 'Core set' },
  ...CORE_SET.map((c) => ({ ...c, level: 3 as const })),
  { id: 'light-and-dark', title: 'Light and dark together' },
  { id: 'token-map', title: 'Token map' },
  { id: 'contrast', title: 'Contrast' },
  { id: 'what-stays', title: "What stays UI SDK's" },
]
