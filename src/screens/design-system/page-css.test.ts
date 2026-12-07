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
