import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { ColoursPage } from './ColoursPage'

const setClipboard = (writeText: unknown) => Object.defineProperty(navigator, 'clipboard', { value: writeText && { writeText }, configurable: true })

afterEach(() => {
  delete document.documentElement.dataset.mode
  delete document.documentElement.dataset.neutral
  delete document.documentElement.dataset.theme
  vi.useRealTimers()
})

test('shows every token once with a copy button, and the six outline sections', () => {
  const { container } = render(<ColoursPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Colours' })).toBeTruthy()
  // 189 base steps as ramp buttons, 162 table rows (12 neutral + 137 semantic + 13 primary)
  expect(container.querySelectorAll('.cp-step')).toHaveLength(189)
  expect(container.querySelectorAll('.cp-copy')).toHaveLength(162)
  for (const id of ['how-colour-works', 'base-palette', 'alpha', 'neutral', 'semantic', 'primary']) expect(container.querySelector(`#${id}`)).toBeTruthy()
})

test('flags the five Figma slips three ways', () => {
  const { container } = render(<ColoursPage />)
  expect(container.querySelectorAll('.cp-callout a')).toHaveLength(5)
  expect(container.querySelectorAll('.cp-flag')).toHaveLength(5)
  expect(container.querySelectorAll('.cp-differs')).toHaveLength(5)
  const row = container.querySelector('#token-state-white-dark')!.closest('tr')!
  expect(row.querySelector('td[data-mode="dark"] .cp-differs')).toBeTruthy()
  expect(row.querySelector('td[data-mode="light"] .cp-differs')).toBeNull()
})

test('follows the site attributes on <html> live', () => {
  render(<ColoursPage />)
  expect(screen.getByRole('table', { name: 'Primary tokens in the Blue theme, light and dark' })).toBeTruthy()
  act(() => {
    document.documentElement.dataset.theme = 'purple'
    document.documentElement.dataset.neutral = 'slate'
  })
  return vi.waitFor(() => {
    expect(screen.getByRole('table', { name: 'Primary tokens in the Purple theme, light and dark' })).toBeTruthy()
    expect(screen.getByText(/Values follow the site's Slate neutral and Purple theme/)).toBeTruthy()
  })
})

test('unknown values on <html> fall back to Light, Gray and Blue', () => {
  document.documentElement.dataset.theme = 'pink'
  document.documentElement.dataset.neutral = 'beige'
  document.documentElement.dataset.mode = 'sepia'
  render(<ColoursPage />)
  expect(screen.getByRole('table', { name: 'Primary tokens in the Blue theme, light and dark' })).toBeTruthy()
  expect(screen.getByText(/Values follow the site's Gray neutral and Blue theme/)).toBeTruthy()
  const neutralCell = screen.getByRole('table', { name: 'Neutral steps in Gray and Slate' }).querySelector('td[data-neutral="gray"]')!
  expect(neutralCell.getAttribute('data-mode')).toBe('light')
})

test('copies var(--name) and says so, then the status empties', async () => {
  vi.useFakeTimers()
  const writeText = vi.fn().mockResolvedValue(undefined)
  setClipboard(writeText)
  render(<ColoursPage />)
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy var(--bg-white-0)' })))
  expect(writeText).toHaveBeenCalledWith('var(--bg-white-0)')
  expect(screen.getByRole('status').textContent).toBe('Copied var(--bg-white-0)')
  act(() => vi.advanceTimersByTime(1600))
  expect(screen.getByRole('status').textContent).toBe('')
})

test('a failed copy leaves the var() selected in a field until Esc, then focus goes back', async () => {
  setClipboard(vi.fn().mockRejectedValue(new Error('denied')))
  render(<ColoursPage />)
  const button = screen.getByRole('button', { name: 'Copy var(--text-strong-950)' })
  button.focus()
  await act(async () => fireEvent.click(button))
  expect(screen.getByRole('status').textContent).toBe("Couldn't copy. It's selected below: press ⌘C or Ctrl+C.")
  const field = screen.getByRole('textbox', { name: 'Token to copy' }) as HTMLInputElement
  expect(field.value).toBe('var(--text-strong-950)')
  expect(document.activeElement).toBe(field)
  fireEvent.keyDown(field, { key: 'Escape' })
  expect(screen.queryByRole('textbox', { name: 'Token to copy' })).toBeNull()
  expect(document.activeElement).toBe(button)
})

test('no clipboard API counts as a failed copy', async () => {
  setClipboard(undefined)
  render(<ColoursPage />)
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Copy var(--red-500)' })))
  expect(screen.getByRole('textbox', { name: 'Token to copy' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(screen.queryByRole('textbox', { name: 'Token to copy' })).toBeNull()
})
