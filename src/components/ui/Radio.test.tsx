import { RadioGroup } from '@ui-sdk/react/radio'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { Badge } from './Badge.tsx'
import { LinkButton } from './LinkButton.tsx'
import { Radio } from './Radio.tsx'
import { RadioLabel } from './RadioLabel.tsx'

afterEach(() => vi.restoreAllMocks())

const describedBy = (el: HTMLElement) => (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent)
const checked = (name: string | RegExp) => screen.getByRole('radio', { name }).getAttribute('aria-checked')

// ── Radio ──

test('Radio: the ref and aria-label reach the radio, a button with the radio role; ring and dot are hidden', () => {
  const ref = { current: null as HTMLButtonElement | null }
  render(
    <RadioGroup aria-label="Delivery speed">
      <Radio ref={ref} value="express" aria-label="Express delivery" />
    </RadioGroup>,
  )
  const radio = screen.getByRole('radio', { name: 'Express delivery' })
  expect(ref.current).toBe(radio)
  expect(radio.classList.contains('al-radio')).toBe(true)
  expect(radio.querySelector('.al-radio-ring')!.getAttribute('aria-hidden')).toBe('true')
  expect(radio.querySelector('.al-radio-dot')).not.toBeNull()
  expect(radio.getAttribute('aria-checked')).toBe('false')
})

test('Radio: a press checks it and unchecks the one before; a second press never unchecks; Enter never checks', () => {
  render(
    <RadioGroup aria-label="Plan" defaultValue="monthly">
      <Radio value="monthly" aria-label="Monthly" />
      <Radio value="yearly" aria-label="Yearly" />
    </RadioGroup>,
  )
  const yearly = screen.getByRole('radio', { name: 'Yearly' })
  fireEvent.keyDown(yearly, { key: 'Enter' })
  fireEvent.keyUp(yearly, { key: 'Enter' })
  expect(checked('Yearly')).toBe('false')
  fireEvent.click(yearly)
  expect(checked('Yearly')).toBe('true')
  expect(checked('Monthly')).toBe('false')
  fireEvent.click(yearly)
  expect(checked('Yearly')).toBe('true')
})

test('Radio: disabled marks it and takes no press', () => {
  render(
    <RadioGroup aria-label="Plan">
      <Radio value="monthly" aria-label="Monthly" disabled />
    </RadioGroup>,
  )
  const radio = screen.getByRole('radio', { name: 'Monthly' })
  expect(radio.hasAttribute('data-disabled')).toBe(true)
  fireEvent.click(radio)
  expect(radio.getAttribute('aria-checked')).toBe('false')
})

// ── Keys alone (no click after them) ──

const speeds = (props: { disabledMiddle?: boolean } = {}) =>
  render(
    <RadioGroup aria-label="Speed">
      <Radio value="standard" aria-label="Standard" />
      <Radio value="express" aria-label="Express" disabled={props.disabledMiddle} />
      <Radio value="same-day" aria-label="Same day" />
    </RadioGroup>,
  )

// Space is a native button's own key: jsdom never turns it into a click, so Space alone checking a radio is proven in the browser (T-021 proof).

test('Radio: ArrowDown moves the check to the next radio and its focus with it; ArrowUp moves it back', () => {
  speeds()
  const standard = screen.getByRole('radio', { name: 'Standard' })
  act(() => standard.focus())
  fireEvent.keyDown(standard, { key: 'ArrowDown' })
  expect(checked('Express')).toBe('true')
  expect(checked('Standard')).toBe('false')
  expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Express' }))
  fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' })
  expect(checked('Standard')).toBe('true')
  expect(checked('Express')).toBe('false')
})

test('Radio: the arrows skip a disabled radio', () => {
  speeds({ disabledMiddle: true })
  const standard = screen.getByRole('radio', { name: 'Standard' })
  act(() => standard.focus())
  fireEvent.keyDown(standard, { key: 'ArrowDown' })
  expect(checked('Express')).toBe('false')
  expect(checked('Same day')).toBe('true')
})

// ── Radio Label ──

test('Radio Label: the radio is named by label, sublabel and badge text, and described by the description', () => {
  render(
    <RadioGroup aria-label="Diet">
      <RadioLabel value="vegan" sublabel="(Gluten-free)" badge={<Badge variant="light" color="blue">New</Badge>} description="No meat, fish, eggs or dairy.">
        Vegan
      </RadioLabel>
    </RadioGroup>,
  )
  // jsdom lays out no flex, so it joins the parts with no space; a browser reads "Vegan (Gluten-free) New".
  const radio = screen.getByRole('radio', { name: /^Vegan\s*\(Gluten-free\)\s*New$/ })
  expect(describedBy(radio)).toContain('No meat, fish, eggs or dairy.')
})

test('Radio Label: the ref goes to the radio; a press on the label checks it, a press on the description never does', () => {
  const ref = { current: null as HTMLButtonElement | null }
  const { container } = render(
    <RadioGroup aria-label="Diet">
      <RadioLabel ref={ref} value="vegan" description="No meat or fish.">Vegan</RadioLabel>
      <RadioLabel value="vegetarian" description="No meat.">Vegetarian</RadioLabel>
    </RadioGroup>,
  )
  const radio = screen.getByRole('radio', { name: 'Vegan' })
  expect(ref.current).toBe(radio)
  fireEvent.click(container.querySelectorAll('.al-radio-label-description')[1]!)
  expect(checked('Vegetarian')).toBe('false')
  fireEvent.click(container.querySelector('.al-radio-label-name')!)
  expect(radio.getAttribute('aria-checked')).toBe('true')
})

test('Radio Label: an action shows only with a description (as Figma draws it), and pressing it never checks the radio', () => {
  const link = <LinkButton variant="primary" size="small">See the menu</LinkButton>
  const { container, unmount } = render(
    <RadioGroup aria-label="Diet">
      <RadioLabel value="vegan" action={link}>Vegan</RadioLabel>
    </RadioGroup>,
  )
  expect(container.querySelector('.al-radio-label-action')).toBeNull()
  unmount()
  render(
    <RadioGroup aria-label="Diet">
      <RadioLabel value="vegan" action={link} description="No meat or fish.">Vegan</RadioLabel>
    </RadioGroup>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'See the menu' }))
  expect(checked('Vegan')).toBe('false')
})

test('Radio Label: flip keeps the radio first in the DOM; disabled marks the row and the radio, which a press can’t check', () => {
  const { container } = render(
    <RadioGroup aria-label="Diet">
      <RadioLabel value="vegan" flip disabled>Vegan</RadioLabel>
    </RadioGroup>,
  )
  const row = container.querySelector('.al-radio-label')!
  expect(row.hasAttribute('data-flip')).toBe(true)
  expect(row.firstElementChild!.classList.contains('al-radio')).toBe(true)
  const radio = screen.getByRole('radio', { name: 'Vegan' })
  expect(row.hasAttribute('data-disabled')).toBe(true)
  expect(radio.hasAttribute('data-disabled')).toBe(true)
  fireEvent.click(container.querySelector('.al-radio-label-name')!)
  expect(radio.getAttribute('aria-checked')).toBe('false')
})

test('Radio Labels in a named group: the form gets the one checked value, and a reset puts back the default', async () => {
  render(
    <form aria-label="Order">
      <RadioGroup aria-label="Diet" name="diet" defaultValue="vegetarian">
        <RadioLabel value="vegetarian">Vegetarian</RadioLabel>
        <RadioLabel value="vegan">Vegan</RadioLabel>
      </RadioGroup>
    </form>,
  )
  const form = screen.getByRole<HTMLFormElement>('form')
  expect(new FormData(form).getAll('diet')).toEqual(['vegetarian'])
  fireEvent.click(screen.getByText('Vegan'))
  expect(new FormData(form).getAll('diet')).toEqual(['vegan'])
  await act(async () => form.reset())
  expect(new FormData(form).getAll('diet')).toEqual(['vegetarian'])
})
