/*
 * What the theme sets: each UI SDK token and the AlignUI token it takes (ui-sdk.css). The page reads both from
 * the running CSS and prints "Differs from the map" in a row whose values don't match, so a slip shows.
 */
/** `instead`: AlignUI's own value, replaced because it is below WCAG 2.2 AA (shown on the Contrast section). */
export type MapRow = { ui: string; alignui: string; drives: string; kind: 'colour' | 'length' | 'font' | 'shadow'; instead?: string }

export const THEME_MAP: MapRow[] = [
  { ui: 'ui-background', alignui: 'bg-white-0', drives: 'Page, field and popup surfaces', kind: 'colour' },
  { ui: 'ui-foreground', alignui: 'text-strong-950', drives: 'Text on those surfaces', kind: 'colour' },
  { ui: 'ui-muted', alignui: 'bg-weak-50', drives: 'Hover and selected fills, the switch track when off', kind: 'colour' },
  { ui: 'ui-muted-foreground', alignui: 'text-sub-600', drives: 'Descriptions, placeholders, unselected tabs', kind: 'colour' },
  { ui: 'ui-border', alignui: 'stroke-soft-200', drives: 'Dividers, the tab line, popup and dialog edges', kind: 'colour' },
  { ui: 'ui-input', alignui: 'state-faded-base', drives: 'Edges of buttons, fields, checkboxes and switches', kind: 'colour', instead: 'stroke-sub-300' },
  { ui: 'ui-primary', alignui: 'primary-base', drives: 'Solid buttons, checked boxes, switches that are on', kind: 'colour' },
  { ui: 'ui-primary-foreground', alignui: 'static-static-white', drives: 'Text and ticks on primary', kind: 'colour' },
  { ui: 'ui-destructive', alignui: 'state-error-base', drives: 'Invalid edges and the error focus ring; error text is state-error-dark', kind: 'colour' },
  { ui: 'ui-ring', alignui: 'stroke-strong-950', drives: 'The focus ring', kind: 'colour', instead: 'alpha-primary-alpha-10' },
  { ui: 'ui-ring-border', alignui: 'primary-base', drives: "A field's edge while it has focus or is open", kind: 'colour' },
  { ui: 'ui-overlay', alignui: 'overlay-overlay-gray', drives: "A dialog's backdrop (overlay-overlay-slate with the Slate neutral)", kind: 'colour' },
  { ui: 'ui-shadow', alignui: 'box-shadow-regular-shadow-medium', drives: 'Popup, dialog and toast shadows', kind: 'shadow' },
  { ui: 'ui-radius', alignui: 'radius-8', drives: 'Control corners; popups take 1.5 times it, checkboxes half', kind: 'length' },
  { ui: 'ui-spacing', alignui: 'spacing-4', drives: 'The unit of every height, padding and gap', kind: 'length' },
  { ui: 'ui-font-size', alignui: 'font-size-14', drives: 'Control text, as Label and Paragraph Small', kind: 'length' },
  { ui: 'ui-font-sans', alignui: 'font-family-inter', drives: 'Every UI SDK part', kind: 'font' },
  { ui: 'ui-font-mono', alignui: 'font-family-dm-mono', drives: 'Code inside UI SDK parts', kind: 'font' },
]

/** The neutral swaps the overlay, as AlignUI has one per neutral. */
export const SLATE_OVERLAY = 'overlay-overlay-slate'

/** Where AlignUI's own token is below WCAG 2.2 AA on bg-white-0, and the AlignUI token used instead. */
export const SWAPS = [
  { what: 'Control edges', alignui: 'stroke-sub-300', now: 'state-faded-base', min: 3 },
  { what: 'Error text', alignui: 'state-error-base', now: 'state-error-dark', min: 4.5 },
  { what: 'Focus ring', alignui: 'alpha-primary-alpha-10', now: 'stroke-strong-950', min: 3 },
] as const
