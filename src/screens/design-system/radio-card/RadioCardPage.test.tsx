import { render } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { RadioCardPage } from './RadioCardPage.tsx'
import pageCss from './radio-card-page.css?raw'

afterEach(() => vi.restoreAllMocks())

test('the page renders with no console error, and no picture on it can be pressed or focused', () => {
  const error = vi.spyOn(console, 'error')
  const { container } = render(<RadioCardPage />)
  expect(error).not.toHaveBeenCalled()
  const pictures = container.querySelectorAll('#content [role="img"], .rdc-picture')
  expect(pictures.length).toBeGreaterThan(24)
  // The picture itself as well as what it holds.
  for (const picture of pictures) expect([picture, ...picture.querySelectorAll('*')].filter((e) => e.matches('button, a, input, [tabindex]'))).toHaveLength(0)
  expect(container.querySelectorAll('.rdc-types li')).toHaveLength(24)
})

test("one variant is flagged as differing from Figma: Company, Disabled", () => {
  const { container } = render(<RadioCardPage />)
  const flagged = [...container.querySelectorAll('.rdc-state-name')].filter((e) => e.textContent === 'Disabled, differs from Figma')
  expect(flagged).toHaveLength(1)
  expect(flagged[0].closest('section')?.getAttribute('aria-label')).toBe('Company, every state')
})

test('every sample group in Do and don\'t is named by the heading shown above it', () => {
  const { container } = render(<RadioCardPage />)
  const groups = [...container.querySelectorAll('#do-and-dont [role="radiogroup"]')]
  const names = groups.map((g) => {
    const by = g.getAttribute('aria-labelledby')
    expect(by).toBeTruthy()
    const heading = container.ownerDocument.getElementById(by!)
    expect(heading?.closest('.rdc-list')).toBe(g.closest('.rdc-list'))
    return heading?.textContent
  })
  expect(names.sort()).toEqual(['Assign to', 'Emails you get', 'Who can open this'])
})

test('a key name in the keys table may wrap at its space, so "Arrow keys" leaves the Does column room at 200% text', () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(pageCss)
  const rule = [...sheet.cssRules].find((r): r is CSSStyleRule => r instanceof CSSStyleRule && r.selectorText === '.rdc-page .dp-table kbd')
  expect(rule?.style.whiteSpace).toBe('normal')
  expect(rule?.style.overflowWrap).toBe('')
})
