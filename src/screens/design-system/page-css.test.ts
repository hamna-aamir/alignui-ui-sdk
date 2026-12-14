import { expect, test } from 'vitest'

const sheets = import.meta.glob<string>(['./*/*-page.css'], { query: '?raw', import: 'default', eager: true })

// Every page's CSS loads on every docs page (the shell imports them all), so two pages sharing a class prefix style each other.
test("each docs page's stylesheet uses a class prefix no other page's uses", () => {
  expect(Object.keys(sheets).length).toBeGreaterThanOrEqual(7)
  const owner = new Map<string, string>()
  for (const [file, css] of Object.entries(sheets)) {
    expect(css.length, file).toBeGreaterThan(0)
    for (const prefix of new Set([...css.matchAll(/\.([a-z]+)-page\b/g)].map((m) => m[1]))) {
      expect(owner.get(prefix), `${prefix}- is in ${owner.get(prefix)} and ${file}`).toBeUndefined()
      owner.set(prefix, file)
    }
  }
})

// docs-page.css loads after the page sheets in the shell, so a page rule that sets a stage's padding or alignment must
// outweigh its .dp-stage[data-size='small'] (two classes' worth), or it silently loses on the small stages.
test("the Content Divider page's stage rules outweigh docs-page.css's small stage", () => {
  const css = sheets['./content-divider/content-divider-page.css']
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
  const rules = [...sheet.cssRules].flatMap((r) => (r instanceof CSSMediaRule ? [...r.cssRules] : [r])).filter((r): r is CSSStyleRule => r instanceof CSSStyleRule)
  const weight = (selector: string) => (selector.match(/[.[]|:(?!:)/g) ?? []).length
  const stageRules = rules.filter((r) => r.selectorText.includes('.dp-stage') && /padding|justify-content/.test(r.style.cssText))
  expect(stageRules.length).toBeGreaterThanOrEqual(3)
  for (const r of stageRules) expect(Math.max(...r.selectorText.split(',').map(weight)), r.selectorText).toBeGreaterThan(2)
})

// At 320 and 390 with enlarged text a state's name had no room beside its picture: one letter a line, the picture past its card.
test("the Inline Select page's state cards put the picture under its name when the card is narrow", () => {
  const css = sheets['./inline-select/inline-select-page.css']
  expect(css).toMatch(/\.ils-card \{[^}]*container-type: inline-size/)
  expect(css).toMatch(/@container \(max-width: 13rem\) \{\s*\.ils-card dl \{\s*grid-template-columns: minmax\(0, 1fr\);/)
  expect(css).toMatch(/\.ils-matrix \{[^}]*padding: min\([^;]*10%\);/)
})
