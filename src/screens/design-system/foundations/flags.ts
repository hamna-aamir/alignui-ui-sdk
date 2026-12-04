/**
 * Figma values that break the pattern of their group. Kept exactly as Figma has them and flagged in their rows
 * (answered 2026-12-02: "do as we have in figma and like flag there"). Keyed by code token name, without "--".
 */
export const FLAGS: Record<string, string> = {
  'box-shadow-colored-shadows-blue':
    'Its two largest layers (Y 10 and Y 20) take shadow/primary-shadow-4 and shadow/primary-shadow-6, where every other layer takes shadow/blue/shadow-4. So with the Purple, Orange or Green theme those two layers take the theme’s colour, and the largest is 6% where the rest are 4%.',
  'box-shadow-colored-shadows-gray':
    'Its inner shadow is hidden in Figma (and takes shadow/gray/shadow-6), where every other coloured shadow draws its inner shadow at shadow-4. Hidden layers are not drawn, so this one has six layers, not seven.',
}
