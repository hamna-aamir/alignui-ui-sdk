import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import type { InlineSelectProps } from '../../../components/ui/InlineSelect.tsx'
import { InlineSelectPage } from './InlineSelectPage.tsx'

afterEach(() => history.replaceState(null, '', '/'))

const back = () =>
  act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
    await new Promise((r) => setTimeout(r, 50))
  })

const openList = async (trigger: HTMLElement) => {
  await act(async () => trigger.click())
  return screen.findByRole('listbox')
}

// First in the file: React logs a nesting error only once per run.
test('The console stays clean on load and with each list open: no live select sits in a paragraph', async () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  const { container } = render(<InlineSelectPage />)
  // A Country select's closed list is in the page a tick after the first render (its flags are read from it).
  await act(async () => new Promise((r) => setTimeout(r, 50)))
  const lists = () => container.querySelectorAll('.al-dropdown-content')
  expect(lists().length).toBeGreaterThan(0)
  expect(container.querySelectorAll('p div')).toHaveLength(0)
  // An Icon select's list comes only when it opens.
  const enabled = container.querySelectorAll<HTMLButtonElement>('.al-inline-select[role="combobox"]:not(:disabled)')
  expect(enabled).toHaveLength(5)
  for (const trigger of enabled) {
    await openList(trigger)
    expect(container.querySelectorAll('p div')).toHaveLength(0)
    await act(async () => trigger.click())
  }
  const logged = error.mock.calls.map(String)
  error.mockRestore()
  expect(logged).toEqual([])
})

// Typed by the props, so a prop added or dropped (by UI SDK too) fails the typecheck until the list follows.
const PROPS: Record<keyof InlineSelectProps, true> = {
  type: true, icon: true, children: true, 'aria-label': true, 'aria-labelledby': true, placeholder: true,
  value: true, defaultValue: true, onValueChange: true, open: true, defaultOpen: true, onOpenChange: true,
  onOpenChangeComplete: true, disabled: true, name: true, readOnly: true, required: true, form: true,
  autoComplete: true, controller: true, loop: true, virtualFocus: true, onHighlight: true, modal: true,
  presentation: true, container: true, dismissible: true, onDismissAttempt: true, status: true, onLoadMore: true,
  itemToValue: true, itemToLabel: true, isItemEqualToValue: true, query: true, defaultQuery: true, onQueryChange: true,
  filter: true, emptyItems: true, announcement: true, debug: true, className: true, ref: true,
}

test('The API table lists every public prop, once', () => {
  render(<InlineSelectPage />)
  const heads = screen.getByRole('table', { name: 'Inline Select props' }).querySelectorAll('tbody th code')
  expect([...heads].map((c) => c.textContent).sort()).toEqual(Object.keys(PROPS).sort())
})

test('Back with an Inline Select open closes its list', async () => {
  history.pushState(null, '', '/design-system/inline-select')
  history.pushState(null, '', '/design-system/inline-select#playground')
  render(<InlineSelectPage />)
  const currency = screen.getByRole('combobox', { name: 'Currency' })
  await openList(currency)
  expect(currency.getAttribute('aria-expanded')).toBe('true')
  await back()
  expect(screen.queryByRole('listbox')).toBeNull()
  expect(currency.getAttribute('aria-expanded')).toBe('false')
})

test('No picture on the page takes focus', () => {
  const { container } = render(<InlineSelectPage />)
  const pictures = container.querySelectorAll('[role="img"]')
  expect(pictures.length).toBeGreaterThan(10)
  for (const picture of pictures) {
    expect(picture.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).toHaveLength(0)
  }
})
