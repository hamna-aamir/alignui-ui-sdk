import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { DropdownItem } from './DropdownItems.tsx'
import { InlineSelect, InlineSelectPicture, type InlineSelectProps } from './InlineSelect.tsx'

const LANGUAGES = [['en', 'ENG', 'English'], ['fr', 'FRA', 'French'], ['de', 'DEU', 'German']]

// UI SDK puts the closed list in the page a tick after the first render, and applies a form reset a tick later.
const tick = () => act(async () => new Promise((r) => setTimeout(r, 20)))

const language = (props: Partial<InlineSelectProps> = {}) => (
  <InlineSelect type="country" aria-label="Language" defaultValue="en" {...props}>
    {LANGUAGES.map(([value, label, name]) => (
      <DropdownItem key={value} value={value} label={label} type="country" media={<svg data-flag={value} />} check>{name}</DropdownItem>
    ))}
  </InlineSelect>
)
const trigger = () => screen.getByRole('combobox', { name: 'Language' })
const flag = () => trigger().querySelector('.al-inline-select-flag [data-flag]')?.getAttribute('data-flag')
const choose = async (name: string) => {
  await act(async () => trigger().click())
  await act(async () => within(await screen.findByRole('listbox')).getByRole('option', { name }).click())
}

test('InlineSelect: the ref and aria-label reach the combobox button; it shows the short label while its row has the full name', async () => {
  const ref = { current: null as HTMLButtonElement | null }
  render(language({ ref }))
  expect(ref.current).toBe(trigger())
  expect(trigger().tagName).toBe('BUTTON')
  expect(trigger().textContent).toBe('ENG')
  await choose('French')
  expect(trigger().textContent).toBe('FRA')
  expect(document.activeElement).toBe(trigger())
})

test('InlineSelect: aria-labelledby names the combobox', () => {
  render(<><span id="pick">Site language</span>{language({ 'aria-label': undefined, 'aria-labelledby': 'pick' })}</>)
  expect(screen.getByRole('combobox', { name: 'Site language' })).toBeTruthy()
})

test('InlineSelect: with nothing chosen it shows its placeholder, then the chosen row', async () => {
  render(language({ defaultValue: null, placeholder: 'Pick a language' }))
  expect(trigger().textContent).toBe('Pick a language')
  await choose('French')
  expect(trigger().textContent).toBe('FRA')
})

test("InlineSelect: Country shows the chosen row's flag while closed, and after another is chosen", async () => {
  render(language())
  await tick()
  expect(screen.queryByRole('listbox')).toBeNull()
  expect(flag()).toBe('en')
  await choose('German')
  await tick()
  expect(flag()).toBe('de')
})

test('InlineSelect: a letter typed while closed picks the row by its full name', async () => {
  render(language())
  await tick()
  act(() => trigger().focus())
  // "g" starts German, not its short label DEU.
  await act(async () => void fireEvent.keyDown(trigger(), { key: 'g' }))
  expect(trigger().textContent).toBe('DEU')
  expect(screen.queryByRole('listbox')).toBeNull()
})

test("InlineSelect: disabled doesn't open", async () => {
  render(language({ disabled: true }))
  await act(async () => trigger().click())
  await tick()
  expect(screen.queryByRole('listbox')).toBeNull()
  expect(trigger().hasAttribute('data-disabled')).toBe(true)
})

test('InlineSelect: in a form it submits its value, and a reset returns to defaultValue', async () => {
  const { container } = render(<form>{language({ name: 'lang' })}</form>)
  const form = container.querySelector('form')!
  expect(new FormData(form).get('lang')).toBe('en')
  await choose('French')
  expect(new FormData(form).get('lang')).toBe('fr')
  await act(async () => form.reset())
  await tick()
  expect(trigger().textContent).toBe('ENG')
  expect(new FormData(form).get('lang')).toBe('en')
})

test('InlineSelectPicture: spans only, no button and no combobox', () => {
  const { container } = render(<InlineSelectPicture text="USD" state="focus" />)
  expect(container.querySelector('.al-inline-select')!.getAttribute('data-preview')).toBe('focus')
  expect(container.querySelectorAll('button, input, [role], [tabindex]')).toHaveLength(0)
})
