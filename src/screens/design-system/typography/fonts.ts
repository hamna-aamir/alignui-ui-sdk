import { useSyncExternalStore } from 'react'

/*
 * AlignUI's four font families, and whether each has arrived, read from the browser's
 * FontFaceSet. Text uses them through the --font-family-* tokens (src/theme/typography.css),
 * whose fallbacks show while a font loads (font-display: swap) and stay if it never does. The faces are
 * src/theme/fonts.css; `fontsFailFromUrl` (dev only, ?fonts=fail) stands in for a font that can't load.
 */
export type FontName = 'Inter' | 'Inter Variable' | 'Inter Display' | 'DM Mono'
export type FontState = 'loading' | 'loaded' | 'failed'

export const FONTS: { name: FontName; file: string; figma: string; fallback: string; fallbackName: string }[] = [
  {
    name: 'Inter',
    file: 'Variable: weight 100 to 900, optical size 14 to 32',
    figma: 'Inter',
    fallback: "'Inter Fallback', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fallbackName: 'the system font',
  },
  {
    name: 'Inter Variable',
    file: "Inter's variable file, the same download",
    figma: 'Inter Variable',
    fallback: "'Inter Variable Fallback', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fallbackName: 'the system font',
  },
  {
    name: 'Inter Display',
    file: 'Weight 500',
    figma: 'Inter Display',
    fallback: "'Inter Display Fallback', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fallbackName: 'the system font',
  },
  {
    name: 'DM Mono',
    file: 'Weight 500',
    figma: 'DM Mono',
    fallback: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
    fallbackName: 'the system monospace font',
  },
]

/**
 * Dev test aid, `?fonts=fail`: a font that can't load. Takes fonts.css's faces out and puts in faces of the same
 * names whose file isn't there, so the browser tries, fails and falls back exactly as it would for real. (Adding
 * the failing faces alone isn't enough: the real ones still load, and the page would report the font loaded.)
 */
export function fontsFailFromUrl() {
  if (new URLSearchParams(location.search).get('fonts') !== 'fail') return
  const ours = (r: CSSRule) => r instanceof CSSFontFaceRule && FONTS.some((f) => familyOf(r.style.getPropertyValue('font-family')) === f.name)
  for (const sheet of document.styleSheets) {
    const rules = [...sheet.cssRules]
    for (let i = rules.length - 1; i >= 0; i--) if (ours(rules[i])) sheet.deleteRule(i)
  }
  const style = document.createElement('style')
  style.textContent = FONTS.map(
    (f) => `@font-face{font-family:'${f.name}';src:url('/fonts-that-are-not-there/${f.name}.woff2') format('woff2');font-display:swap;font-weight:100 900}`,
  ).join('')
  document.head.append(style)
}

const familyOf = (family: string) => family.replace(/^["']|["']$/g, '')

/** Loaded once any face of it has arrived; failed when it was tried and none arrived; loading until then. */
function stateOf(name: FontName): FontState {
  const faces = [...document.fonts].filter((f) => familyOf(f.family) === name)
  if (faces.some((f) => f.status === 'loaded')) return 'loaded'
  if (faces.length === 0 || (faces.some((f) => f.status === 'error') && !faces.some((f) => f.status === 'loading'))) return 'failed'
  return 'loading'
}

function subscribe(onChange: () => void) {
  // Ask for each now, so a font no text on screen uses yet still reports.
  for (const f of FONTS) document.fonts.load(`500 1rem "${f.name}"`).then(onChange, onChange)
  document.fonts.addEventListener('loadingdone', onChange)
  document.fonts.addEventListener('loadingerror', onChange)
  return () => {
    document.fonts.removeEventListener('loadingdone', onChange)
    document.fonts.removeEventListener('loadingerror', onChange)
  }
}

const snapshot = () => FONTS.map((f) => stateOf(f.name)).join(' ')

export function useFontStates(): Record<FontName, FontState> {
  const key = useSyncExternalStore(subscribe, snapshot, () => FONTS.map(() => 'loading').join(' '))
  const states = key.split(' ') as FontState[]
  return Object.fromEntries(FONTS.map((f, i) => [f.name, states[i]])) as Record<FontName, FontState>
}
