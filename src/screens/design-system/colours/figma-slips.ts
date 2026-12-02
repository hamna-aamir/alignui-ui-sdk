/**
 * Figma values that break the pattern of their group. Kept exactly as Figma has them and flagged on the
 * page (answered 2026-12-02: "do as we have in figma and like flag there"). One entry per token and mode.
 */
export type FigmaSlip = {
  /** Code token name, without "--". */
  token: string
  mode: 'Light' | 'Dark'
  /** What the Figma variable points at in that mode. */
  figmaHas: string
  /** Why it looks off, in one sentence. */
  why: string
}

export const FIGMA_SLIPS: FigmaSlip[] = [
  {
    token: 'theme-orange-alpha-10',
    mode: 'Light',
    figmaHas: 'alpha/orange/alpha-16',
    why: 'Every other theme’s alpha-10 points at its own alpha-10, and so does Orange in Dark, so in Light Orange’s alpha-10 and alpha-16 are the same colour.',
  },
  {
    token: 'state-white-dark',
    mode: 'Dark',
    figmaHas: 'teal/400',
    why: 'A teal in the white group: Light points at alpha/white/alpha-24, and teal/400 is what state/stable/dark uses in Dark.',
  },
  {
    token: 'shadow-gray-shadow-8',
    mode: 'Dark',
    figmaHas: 'stroke/soft-200',
    why: 'Every other shadow step points at an alpha/shadow-gray colour. Likely deliberate: in Dark the largest shadow reads as a border, which is how dark surfaces usually separate.',
  },
  {
    token: 'state-success-light',
    mode: 'Dark',
    figmaHas: 'alpha/green/alpha-16',
    why: 'Every other coloured state’s light points at its alpha-24 in Dark.',
  },
  {
    token: 'state-success-lighter',
    mode: 'Dark',
    figmaHas: 'alpha/green/alpha-10',
    why: 'Every other coloured state’s lighter points at its alpha-16 in Dark.',
  },
]

export const slipFor = (token: string) => FIGMA_SLIPS.find((s) => s.token === token)
