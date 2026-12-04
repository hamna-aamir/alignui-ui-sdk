/* WCAG 2.2 contrast from computed colours, as the browser resolves them in the current mode, neutral and theme. */
export type Rgba = [number, number, number, number]

/** Every colour in a computed value (rgb(), rgba() or color(srgb …)), in order. */
export function coloursIn(value: string): Rgba[] {
  const found: Rgba[] = []
  for (const m of value.matchAll(/rgba?\(([^)]+)\)|color\(srgb ([^)]+)\)/g)) {
    if (m[1]) {
      const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean)
      found.push([+r, +g, +b, +a])
    } else {
      const [r, g, b, a = '1'] = m[2].split(/[\s/]+/).filter(Boolean)
      found.push([+r * 255, +g * 255, +b * 255, +a])
    }
  }
  return found
}

/** A colour with alpha painted over an opaque one. */
export const over = ([r, g, b, a]: Rgba, [R, G, B]: Rgba): Rgba => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1]

const channel = (c: number) => {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}
const luminance = ([r, g, b]: Rgba) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)

/** Contrast ratio, rounded to two places. */
export function ratio(a: Rgba, b: Rgba) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100
}
