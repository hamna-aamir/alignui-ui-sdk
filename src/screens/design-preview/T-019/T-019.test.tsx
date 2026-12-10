/* DRAFT (T-019): the mock's own checks, for Build to move beside the built pages' tests. */
import { act, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { DropdownItemsPage } from './dropdown-items-page/DropdownItemsPage.tsx'
import { InlineSelectPage } from './inline-select-page/InlineSelectPage.tsx'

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

test('Back with a Dropdown Items list open closes the list and stays on the page', async () => {
  history.pushState(null, '', '/design-system/dropdown-items')
  history.pushState(null, '', '/design-system/dropdown-items#playground')
  render(<DropdownItemsPage />)
  const region = screen.getAllByRole('combobox', { name: 'Region' })[0]
  const list = await openList(region)
  expect(within(list).getAllByRole('option').map((o) => o.textContent)).toEqual(['Europe', 'Americas', 'Asia Pacific', 'Africa'])
  await back()
  expect(screen.queryByRole('listbox')).toBeNull()
  expect(screen.getByRole('heading', { level: 1, name: 'Dropdown Items' })).toBeTruthy()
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

test('A row is one option: its checkbox mark is hidden and nothing inside it is pressable', async () => {
  render(<DropdownItemsPage />)
  const several = screen.getByRole('combobox', { name: 'Region, several' })
  const list = await openList(several)
  expect(list.getAttribute('aria-multiselectable')).toBe('true')
  for (const option of within(list).getAllByRole('option')) {
    expect(option.querySelectorAll('button, a, input, [tabindex="0"]')).toHaveLength(0)
    expect(within(option).queryByRole('checkbox')).toBeNull()
  }
  expect(within(list).getByRole('option', { name: 'Europe' }).getAttribute('aria-selected')).toBe('true')
})

test('No picture on either page takes focus', () => {
  for (const Page of [DropdownItemsPage, InlineSelectPage]) {
    const { container, unmount } = render(<Page />)
    const pictures = container.querySelectorAll('[role="img"]')
    expect(pictures.length).toBeGreaterThan(10)
    for (const picture of pictures) {
      expect(picture.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).toHaveLength(0)
    }
    unmount()
  }
})

test('A live list has no button row: Figma’s button row is a picture only (the Dropdown menu gets it)', async () => {
  render(<DropdownItemsPage />)
  expect(screen.queryByText('Under the list')).toBeNull()
  const caption = screen.getByRole('switch', { name: 'Caption under the list' })
  await act(async () => caption.click())
  const region = screen.getAllByRole('combobox', { name: 'Region' })[0]
  const list = await openList(region)
  const frame = list.closest('.al-dropdown-content') as HTMLElement
  expect(frame.querySelector('.al-dropdown-footer')?.textContent).toBe('v.1.5.69 · Terms & Conditions')
  expect(frame.querySelectorAll('button, a[href]')).toHaveLength(0)
  expect(screen.getByRole('img', { name: 'Button row' })).toBeTruthy()
})
