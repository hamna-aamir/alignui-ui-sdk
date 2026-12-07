import { act, fireEvent, render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { expect, test, vi } from 'vitest'
import { CompactButton, CompactButtonPicture } from './CompactButton.tsx'
import compactCss from './compact-button.css?raw'
import { FancyButton, FancyButtonPicture } from './FancyButton.tsx'
import fancyCss from './fancy-button.css?raw'
import { LinkButton, LinkButtonPicture } from './LinkButton.tsx'
import linkCss from './link-button.css?raw'

test('Compact Button: Figma defaults, named by aria-label, icon hidden', () => {
  render(<CompactButton icon={<svg />} aria-label="Close" />)
  const b = screen.getByRole('button', { name: 'Close' })
  expect([b.className, b.dataset.variant, b.dataset.size]).toEqual(['al-compact-button', 'stroke', 'large'])
  expect('fullRadius' in b.dataset).toBe(false)
  expect(b.querySelector('.al-compact-button-icon')?.getAttribute('aria-hidden')).toBe('true')
})

test('Compact Button: color applies to Modifiable only', () => {
  render(
    <>
      <CompactButton variant="modifiable" color="inherit" icon={<svg />} aria-label="A" />
      <CompactButton variant="ghost" color="red" icon={<svg />} aria-label="B" />
    </>,
  )
  expect(screen.getByRole('button', { name: 'A' }).style.color).toBe('inherit')
  expect(screen.getByRole('button', { name: 'B' }).style.color).toBe('')
})

test('Link Button: defaults, label and side icons, renders a link', () => {
  render(
    <>
      <LinkButton leadingIcon={<svg />} trailingIcon={<svg />}>Resend code</LinkButton>
      <LinkButton variant="primary" underline render={<a href="#pricing" />}>Pricing</LinkButton>
    </>,
  )
  const b = screen.getByRole('button', { name: 'Resend code' })
  expect([b.dataset.variant, b.dataset.size]).toEqual(['gray', 'medium'])
  expect(b.querySelectorAll('.al-link-button-icon[aria-hidden="true"]')).toHaveLength(2)
  const a = screen.getByRole('link', { name: 'Pricing' })
  expect([a.dataset.variant, 'underline' in a.dataset]).toEqual(['primary', true])
})

test('Fancy Button: defaults and kind/size reach the data attributes', () => {
  render(
    <>
      <FancyButton>Save</FancyButton>
      <FancyButton kind="destructive" size="x-small" className="extra">Delete</FancyButton>
    </>,
  )
  const s = screen.getByRole('button', { name: 'Save' })
  expect([s.dataset.kind, s.dataset.size, s.className]).toEqual(['neutral', 'medium', 'al-fancy-button'])
  const d = screen.getByRole('button', { name: 'Delete' })
  expect([d.dataset.kind, d.dataset.size, d.className]).toEqual(['destructive', 'x-small', 'al-fancy-button extra'])
})

const pressable = (onClick: () => Promise<void>): [string, ReactElement][] => [
  ['Copy', <CompactButton icon={<svg />} aria-label="Copy" onClick={onClick} />],
  ['Resend code', <LinkButton variant="primary" leadingIcon={<svg />} onClick={onClick}>Resend code</LinkButton>],
  ['Upgrade plan', <FancyButton kind="primary" onClick={onClick}>Upgrade plan</FancyButton>],
]

// A DOM click, not an agent bridge press: the bridge's press does not start UI SDK's pending on Link or Fancy (hand-off).
test('each, pressed with a Promise onClick, goes pending with its spinner, keeps its name and ignores a second press', async () => {
  for (const [name] of pressable(async () => {})) {
    let finish = () => {}
    const onClick = vi.fn(() => new Promise<void>((r) => (finish = r)))
    const { unmount } = render(pressable(onClick).find(([n]) => n === name)![1])
    const b = screen.getByRole('button', { name })
    fireEvent.click(b)
    expect([b.hasAttribute('data-pending'), b.getAttribute('aria-busy')]).toEqual([true, 'true'])
    expect(b.querySelector('[class$="-spinner"][aria-hidden="true"] svg')).not.toBeNull()
    expect(screen.getByRole('button', { name })).toBe(b)
    fireEvent.click(b)
    expect(onClick).toHaveBeenCalledTimes(1)
    await act(async () => finish())
    expect(b.hasAttribute('data-pending')).toBe(false)
    unmount()
  }
})

test('pictures are no controls: spans with the state shown through data attributes, and no spinner', () => {
  const { container } = render(
    <>
      <CompactButtonPicture icon={<svg />} state="disabled-focus" />
      <LinkButtonPicture state="hover">Link</LinkButtonPicture>
      <FancyButtonPicture kind="basic" state="disabled">Button</FancyButtonPicture>
    </>,
  )
  expect(screen.queryByRole('button')).toBeNull()
  const pics = [...container.children] as HTMLElement[]
  expect(pics.map((p) => [p.tagName, p.dataset.preview, 'disabled' in p.dataset])).toEqual([
    ['SPAN', 'focus', true],
    ['SPAN', 'hover', false],
    ['SPAN', undefined, true],
  ])
  expect(container.querySelector('[class$="-spinner"]')).toBeNull()
})

const styleRules = (rules: CSSRuleList, media: string[] = []): { rule: CSSStyleRule; media: string[] }[] =>
  [...rules].flatMap((r) =>
    r instanceof CSSMediaRule ? styleRules(r.cssRules, [...media, r.conditionText]) : r instanceof CSSStyleRule ? [{ rule: r, media }] : [])
const sheetOf = (css: string) => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
  return styleRules(sheet.cssRules)
}

test.each([['compact', compactCss], ['link', linkCss], ['fancy', fancyCss]])('%s: hover only where there is a mouse, never while disabled or pending', (_, css) => {
  const hover = sheetOf(css).filter(({ rule }) => rule.selectorText.includes(':hover'))
  expect(hover.length).toBeGreaterThan(0)
  for (const { rule, media } of hover) {
    expect(media.some((m) => m.includes('(hover: hover)'))).toBe(true)
    expect(rule.selectorText).toMatch(/:not\(\[data-disabled\], \[data-pending\]\)/)
  }
})

test.each([['compact', compactCss], ['link', linkCss], ['fancy', fancyCss]])('%s: pending hides only by opacity, so the label and icon keep the name', (_, css) => {
  const pending = sheetOf(css).filter(({ rule }) => rule.selectorText.includes('[data-pending]'))
  expect(pending.length).toBeGreaterThan(0)
  for (const { rule } of pending) {
    expect(rule.style.visibility).toBe('')
    expect(rule.style.display).not.toBe('none')
  }
})
