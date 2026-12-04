/*
 * Contrast as the browser paints it: each colour is read from the running CSS on a probe, a see-through colour
 * is laid over what is behind it, and the ratio is WCAG 2.2's.
 */
type Rgba = [number, number, number, number]

function parse(css: string): Rgba | null {
  const m = css.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean)
  return [Number(r), Number(g), Number(b), Number(a)]
}

/** The colour a CSS value resolves to inside `host` (which carries the mode, neutral and theme it inherits). */
export function colourOf(host: Element, value: string): Rgba | null {
  const probe = document.createElement('span')
  probe.style.color = value
  host.append(probe)
  const rgba = parse(getComputedStyle(probe).color)
  probe.remove()
  return rgba
}

const over = (top: Rgba, under: Rgba): Rgba => {
  const a = top[3]
  return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat(1) as Rgba
}

const luminance = ([r, g, b]: Rgba) => {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** The ratio of `fg` on `bg`, cut (never rounded up) to two places, or null when a colour can't be read. */
export function contrast(host: Element, fg: string, bg: string): number | null {
  const back = colourOf(host, bg)
  const front = colourOf(host, fg)
  if (!back || !front) return null
  const b = back[3] < 1 ? over(back, colourOf(host, 'var(--bg-white-0)') ?? [255, 255, 255, 1]) : back
  const f = over(front, b)
  const [hi, lo] = [luminance(f), luminance(b)].sort((x, y) => y - x)
  return Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100
}
