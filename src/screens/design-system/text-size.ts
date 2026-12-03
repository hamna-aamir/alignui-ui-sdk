/*
 * Test aid, development only (main.tsx), never shipped: `?text=125`, `150` or `200` stands in for the browser's text-size
 * setting (Chrome: Settings › Appearance › Font size). That setting changes two things, and this does both:
 * - the root text size, so every rem grows: <html> font-size as a percentage;
 * - what an em or rem means inside a media query, which is the browser's text size and never the root's, so
 *   setting <html> font-size alone leaves every em breakpoint at 16 px. Each em or rem in a media query is
 *   rewritten to the px it means at that text size (80em at 200% = 2560px).
 * Container queries need nothing: their rem already reads the root.
 * `window.__docsTextSize(150)` switches it without a reload, so a walk keeps its window size.
 */
const original = new WeakMap<CSSMediaRule, string>()
let percent = 100

function rewrite(rules: CSSRuleList) {
  const px = (16 * percent) / 100
  for (const rule of rules) {
    if (rule instanceof CSSMediaRule) {
      if (!original.has(rule)) original.set(rule, rule.media.mediaText)
      const text = original.get(rule)!
      if (/\d(r?em)\b/.test(text)) rule.media.mediaText = text.replace(/(\d*\.?\d+)r?em\b/g, (_, n: string) => `${Number(n) * px}px`)
    }
    if ('cssRules' in rule) rewrite((rule as CSSGroupingRule).cssRules)
  }
}

function run() {
  for (const sheet of document.styleSheets) {
    try {
      rewrite(sheet.cssRules)
    } catch {
      // a sheet from another origin can't be read; the site has none
    }
  }
}

export function setTextSize(next: number) {
  percent = next || 100
  document.documentElement.style.fontSize = percent === 100 ? '' : `${percent}%`
  run()
}

export function textSizeFromUrl() {
  ;(window as unknown as { __docsTextSize: typeof setTextSize }).__docsTextSize = setTextSize
  setTextSize(Number(new URLSearchParams(location.search).get('text')))
  // Styles added later (hot reload, a lazy page) are rewritten as they arrive.
  new MutationObserver(run).observe(document.head, { childList: true, subtree: true, characterData: true })
}
