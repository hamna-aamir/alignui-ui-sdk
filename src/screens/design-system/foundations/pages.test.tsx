import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { headingOf } from '../route'
import { GradientsPage, LayoutGridsPage, RadiusPage, ShadowsPage, SpacingPage } from './pages'

const setClipboard = (writeText: unknown) => Object.defineProperty(navigator, 'clipboard', { value: writeText && { writeText }, configurable: true })
const REFUSED = "Couldn't copy. The name is selected: press ⌘C or Ctrl+C."

afterEach(() => {
  Reflect.deleteProperty(navigator, 'clipboard')
  vi.useRealTimers()
  vi.restoreAllMocks()
})

test.each([
  ['Spacing', SpacingPage, 13, ['how-spacing-works', 'spacing-tokens']],
  ['Radius', RadiusPage, 12, ['how-radius-works', 'radius-tokens']],
  ['Shadows', ShadowsPage, 27, ['how-shadows-work', 'shadows-regular', 'shadows-card', 'shadows-custom', 'shadows-coloured', 'shadows-components', 'shadows-flagged']],
  ['Gradients', GradientsPage, 17, ['how-gradients-work', 'gradients-fancy', 'gradients-linear']],
  ['Layout grids', LayoutGridsPage, 19, ['how-grids-work', 'grid-sidebar-collapsed', 'grid-sidebar-expanded', 'grid-sidebar-and-submenu', 'grid-topbar']],
] as const)('%s shows every token with its copy button, and its outline sections', (title, Page, tokens, sections) => {
  const { container } = render(<Page />)
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeTruthy()
  expect(container.querySelector('.dp-page-header, header')!.textContent).toContain("Select a token's name to copy it.")
  expect(container.querySelectorAll('.fp-copy')).toHaveLength(tokens)
  for (const id of sections) expect(container.querySelector(`#${id}`), id).toBeTruthy()
  expect(screen.getByRole('status')).toBeTruthy()
})

test('Shadows flags its two Figma slips in their rows and links to them, and keeps the hidden layer in the table', () => {
  const { container } = render(<ShadowsPage />)
  expect([...container.querySelectorAll('.fp-flag')].map((f) => f.closest('.fp-name')!.id)).toEqual(['token-box-shadow-colored-shadows-gray', 'token-box-shadow-colored-shadows-blue'])
  expect([...container.querySelectorAll('.fp-flagged a')].map((a) => a.getAttribute('href'))).toEqual(['#token-box-shadow-colored-shadows-gray', '#token-box-shadow-colored-shadows-blue'])
  const hidden = container.querySelectorAll('tr[data-hidden]')
  expect(hidden).toHaveLength(1)
  expect(hidden[0].textContent).toContain('Inner · hidden in Figma, not drawn')
})

test('Layout grids names the hidden square grid where Figma has one', () => {
  render(<LayoutGridsPage />)
  expect(screen.getAllByText(/^Hidden in Figma, so not a token: a \d+ px square grid\.$/).length).toBeGreaterThan(0)
})

test('a link to a token row lands on its copy button; a link to a section on its heading', () => {
  render(<RadiusPage />)
  expect(headingOf('token-radius-8')).toBe(screen.getByRole('button', { name: 'Copy var(--radius-8)' }))
  expect(headingOf('radius-tokens')).toBe(screen.getByRole('heading', { level: 2, name: 'Radius tokens' }))
  expect(headingOf('nothing-here')).toBeNull()
})

test('a copy that succeeds copies var(--name), shows Copied on its button and in the status, and both leave after 1.6 s', async () => {
  vi.useFakeTimers()
  const writeText = vi.fn(() => Promise.resolve())
  setClipboard(writeText)
  render(<SpacingPage />)
  const button = screen.getByRole('button', { name: 'Copy var(--spacing-8)' })
  await act(async () => button.click())
  expect(writeText).toHaveBeenCalledWith('var(--spacing-8)')
  expect(button.querySelector('.fp-copy-hint')!.textContent).toBe('Copied')
  expect(screen.getByRole('status').textContent).toBe('Copied var(--spacing-8)')
  expect(screen.getByRole('button', { name: 'Copy var(--spacing-4)' }).querySelector('.fp-copy-hint')!.textContent).toBe('Copy')
  act(() => vi.advanceTimersByTime(1599))
  expect(button.dataset.copied).toBe('true')
  act(() => vi.advanceTimersByTime(1))
  expect(button.dataset.copied).toBeUndefined()
  expect(screen.getByRole('status').textContent).toBe('')
})

test('a refused copy selects the name and keeps its note; a second one on another row keeps it too; Esc clears it', async () => {
  setClipboard(() => Promise.reject(new Error('refused')))
  render(<ShadowsPage />)
  screen.getByRole('button', { name: 'Copy var(--box-shadow-regular-shadow-medium)' }).click()
  await screen.findByText(REFUSED)
  expect(String(getSelection())).toBe('--box-shadow-regular-shadow-medium')
  screen.getByRole('button', { name: 'Copy var(--box-shadow-card-shadow-large)' }).click()
  await new Promise((r) => setTimeout(r, 50))
  expect(String(getSelection())).toBe('--box-shadow-card-shadow-large')
  expect(screen.getByRole('status').textContent).toBe(REFUSED)
  act(() => void document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })))
  expect(screen.getByRole('status').textContent).toBe('')
})

test('with no clipboard at all, the copy is refused the same way', async () => {
  setClipboard(undefined)
  render(<GradientsPage />)
  act(() => screen.getByRole('button', { name: 'Copy var(--gradient-linear-12)' }).click())
  expect(screen.getByRole('status').textContent).toBe(REFUSED)
})

test.each([
  [3.99, false],
  [3.9, true],
])('a spacing box measured at %s px against Figma 4 px: differs %s (compared to 0.1 px)', (width, differs) => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ width } as DOMRect)
  vi.spyOn(window, 'getComputedStyle').mockImplementation(() => ({ fontSize: '16px', getPropertyValue: () => '0.25rem' }) as unknown as CSSStyleDeclaration)
  render(<SpacingPage />)
  const row = screen.getByRole('button', { name: 'Copy var(--spacing-4)' }).closest('tr')!
  expect(row.querySelector('.fp-differs') !== null).toBe(differs)
})
