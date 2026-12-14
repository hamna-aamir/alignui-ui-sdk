import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { Select, SelectLabel, SelectList, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { useState, type ReactNode } from 'react'
import { expect, test } from 'vitest'
import { ArrowRightIcon, DropdownContent, DropdownEmpty, DropdownItem, DropdownItemPicture, DropdownSearch, DropdownSearchPicture } from './DropdownItems.tsx'

const open = async (name = 'Region') => {
  await act(async () => screen.getByRole('combobox', { name }).click())
  return within(await screen.findByRole('listbox'))
}
const key = (k: string) => act(async () => void fireEvent.keyDown(document.activeElement!, { key: k }))
const highlighted = () => document.querySelector('[role="option"][data-highlighted]')?.textContent
const shown = (option: HTMLElement) => !option.querySelector<HTMLElement>('[data-check]')!.hidden

function List({ children, multiple }: { children: ReactNode; multiple?: boolean }) {
  const parts = (
    <>
      <SelectLabel>Region</SelectLabel>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <DropdownContent><SelectList>{children}</SelectList></DropdownContent>
    </>
  )
  return multiple ? <Select<string, true> multiple>{parts}</Select> : <Select<string>>{parts}</Select>
}

test('DropdownItem: an option named by its text; its picture, mark and check are hidden; the ref reaches the option', async () => {
  const ref = { current: null as HTMLDivElement | null }
  render(
    <List>
      <DropdownItem value="eu" ref={ref} media={<svg><title>Globe</title></svg>} mark="checkbox" check>Europe</DropdownItem>
      <DropdownItem value="james" type="avatar" avatar={{ name: 'JB photo' }} mark="switch" trailingIcon={<ArrowRightIcon />}>James Brown</DropdownItem>
    </List>,
  )
  const list = await open()
  const europe = list.getByRole('option', { name: 'Europe' })
  const james = list.getByRole('option', { name: 'James Brown' })
  expect(ref.current).toBe(europe)
  for (const part of [...europe.querySelectorAll('.al-dropdown-item-media, .al-dropdown-item-mark, .al-dropdown-item-icon'), ...james.querySelectorAll('.al-dropdown-item-media, .al-dropdown-item-mark, .al-dropdown-item-icon')])
    expect(part.getAttribute('aria-hidden'), part.className).toBe('true')
  expect(europe.querySelectorAll('.al-dropdown-item-media, .al-dropdown-item-mark, .al-dropdown-item-icon')).toHaveLength(3)
  expect(james.querySelectorAll('.al-dropdown-item-media, .al-dropdown-item-mark, .al-dropdown-item-icon')).toHaveLength(3)
})

test("DropdownItem: an avatar row holds the real Avatar, so the person's initials show until the photo loads; a docs picture shows the photo at once", async () => {
  const james = { name: 'James Brown', src: '/james.webp' }
  render(
    <>
      <List>
        <DropdownItem value="small" type="avatar" avatar={james}>Small</DropdownItem>
        <DropdownItem value="large" size="large" type="avatar" avatar={james}>Large</DropdownItem>
      </List>
      <DropdownItemPicture type="avatar" avatar={james}>Picture</DropdownItemPicture>
    </>,
  )
  const list = await open()
  const avatar = (row: Element) => row.querySelector<HTMLElement>('.al-avatar')!
  // jsdom loads no images, so a live photo never arrives.
  for (const [name, size] of [['Small', '20'], ['Large', '40']]) {
    const live = avatar(list.getByRole('option', { name }))
    expect(live.dataset.size).toBe(size)
    expect(live.querySelector('.al-avatar-fallback')?.textContent).toMatch(/^J/)
  }
  const picture = avatar(screen.getByText('Picture').closest('.al-dropdown-item')!)
  expect(picture.querySelector('.al-avatar-fallback')).toBeNull()
  expect(picture.querySelector('img')?.getAttribute('src')).toBe('/james.webp')
})

test('DropdownItem: choosing a row selects it, shows its check, closes the list and gives focus back to the trigger', async () => {
  render(<List><DropdownItem value="eu" check>Europe</DropdownItem><DropdownItem value="us" check>Americas</DropdownItem></List>)
  let list = await open()
  expect(shown(list.getByRole('option', { name: 'Americas' }))).toBe(false)
  await act(async () => list.getByRole('option', { name: 'Americas' }).click())
  expect(screen.queryByRole('listbox')).toBeNull()
  const trigger = screen.getByRole('combobox', { name: 'Region' })
  expect(trigger.textContent).toContain('Americas')
  expect(document.activeElement).toBe(trigger)
  list = await open()
  expect(list.getByRole('option', { name: 'Americas' }).getAttribute('aria-selected')).toBe('true')
  expect(shown(list.getByRole('option', { name: 'Americas' }))).toBe(true)
  expect(shown(list.getByRole('option', { name: 'Europe' }))).toBe(false)
})

test('DropdownItem: with multiple the list stays open, the mark follows the row, and a second press removes it', async () => {
  render(<List multiple><DropdownItem value="eu" mark="checkbox">Europe</DropdownItem><DropdownItem value="us" mark="switch">Americas</DropdownItem></List>)
  const list = await open()
  for (const [name, mark] of [['Europe', '.al-checkbox'], ['Americas', '.al-switch']]) {
    const row = list.getByRole('option', { name })
    const on = () => [row.getAttribute('aria-selected'), row.querySelector(mark)!.hasAttribute('data-checked')]
    expect(on()).toEqual(['false', false])
    await act(async () => row.click())
    expect(screen.getByRole('listbox')).toBeTruthy()
    expect(on()).toEqual(['true', true])
    await act(async () => row.click())
    expect(on()).toEqual(['false', false])
  }
})

test("DropdownItem: a disabled row is skipped by the arrows and can't be chosen", async () => {
  render(<List><DropdownItem value="eu">Europe</DropdownItem><DropdownItem value="us" disabled>Americas</DropdownItem><DropdownItem value="af">Africa</DropdownItem></List>)
  const list = await open()
  await key('Home')
  expect(highlighted()).toBe('Europe')
  await key('ArrowDown')
  expect(highlighted()).toBe('Africa')
  const off = list.getByRole('option', { name: 'Americas' })
  expect(off.getAttribute('aria-disabled')).toBe('true')
  await act(async () => off.click())
  expect(off.getAttribute('aria-selected')).toBe('false')
  expect(screen.getByRole('listbox')).toBeTruthy()
})

function Searchable() {
  const [query, setQuery] = useState('')
  return (
    <Select<string> query={query} onQueryChange={setQuery}>
      <SelectLabel>Region</SelectLabel>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <DropdownContent>
        <DropdownSearch aria-label="Search region" query={query} onClear={() => setQuery('')} />
        <DropdownEmpty />
        <SelectList>
          <DropdownItem value="eu">Europe</DropdownItem>
          <DropdownItem value="af">Africa</DropdownItem>
        </SelectList>
      </DropdownContent>
    </Select>
  )
}

test('DropdownSearch: filters the rows, says "No results" when none match, and Clear empties it with focus back in the field', async () => {
  render(<Searchable />)
  const list = await open()
  const field = screen.getByLabelText<HTMLInputElement>('Search region')
  const names = () => list.queryAllByRole('option').map((o) => o.textContent)
  const type = (value: string) => act(async () => void fireEvent.input(field, { target: { value } }))
  expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
  expect(screen.queryByText('No results')).toBeNull()
  await type('afr')
  expect(names()).toEqual(['Africa'])
  await type('zz')
  expect(names()).toEqual([])
  expect(screen.getByText('No results')).toBeTruthy()
  const clear = screen.getByRole('button', { name: 'Clear search' })
  // A prevented pointerdown is what keeps focus in the field while Clear is pressed.
  expect(fireEvent.pointerDown(clear)).toBe(false)
  field.blur()
  await act(async () => clear.click())
  expect(field.value).toBe('')
  expect(document.activeElement).toBe(field)
  expect(names()).toEqual(['Europe', 'Africa'])
  expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
})

test('DropdownItem: only a Large row shows its description', async () => {
  render(<List><DropdownItem value="eu" description="EUR">Europe</DropdownItem><DropdownItem value="af" size="large" description="ZAR">Africa</DropdownItem></List>)
  await open()
  expect(screen.queryByText('EUR')).toBeNull()
  expect(screen.getByText('ZAR')).toBeTruthy()
})

test('The row and search pictures hold no option, button or input', () => {
  const { container } = render(
    <>
      <DropdownItemPicture size="large" mark="checkbox" badge="New" shortcut="⌘1" check button state="selected">Europe</DropdownItemPicture>
      <DropdownItemPicture mark="switch" button state="focus">Africa</DropdownItemPicture>
      <DropdownSearchPicture state="active" text="Fra" />
    </>,
  )
  expect(container.querySelectorAll('.al-dropdown-item, .al-dropdown-search')).toHaveLength(3)
  expect(container.querySelectorAll('[role="option"], button, input, a, [tabindex]')).toHaveLength(0)
})
