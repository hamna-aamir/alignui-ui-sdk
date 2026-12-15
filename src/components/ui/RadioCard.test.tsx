import { RadioGroup } from '@ui-sdk/react/radio'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { Badge } from './Badge.tsx'
import { RadioCard } from './RadioCard.tsx'

afterEach(() => vi.restoreAllMocks())

const card = (radio: HTMLElement) => radio.closest('.al-choice-card') as HTMLElement

test('the card is one radio, named by its label, sublabel and badge and described by its description', () => {
  const ref = createRef<HTMLButtonElement>()
  render(
    <RadioGroup aria-label="Assign to">
      <RadioCard ref={ref} value="james" type="avatar" avatar={{ name: 'James Brown' }} sublabel="(Owner)" badge={<Badge>New</Badge>} description="@james">
        James Brown
      </RadioCard>
    </RadioGroup>,
  )
  const radio = screen.getByRole('radio', { name: /^James Brown ?\(Owner\) ?New$/, description: '@james' })
  expect(ref.current).toBe(radio)
  expect(screen.queryByRole('img')).toBeNull()
  expect(card(radio).querySelectorAll('button, a, [tabindex="0"]')).toHaveLength(1)
})

test('a press on the label checks it once and clears the other card; Disabled refuses it', () => {
  const change = vi.fn()
  const cards = (disabled?: boolean) => (
    <RadioGroup aria-label="Delivery" defaultValue="standard" onValueChange={change}>
      <RadioCard value="standard" description="3 to 5 days.">Standard</RadioCard>
      <RadioCard value="express" description="Tomorrow." disabled={disabled}>Express</RadioCard>
    </RadioGroup>
  )
  const { rerender } = render(cards(true))
  fireEvent.click(screen.getByText('Express'))
  expect(change).not.toHaveBeenCalled()
  expect(card(screen.getByRole('radio', { name: 'Express' })).hasAttribute('data-disabled')).toBe(true)
  rerender(cards())
  fireEvent.click(screen.getByText('Express'))
  expect(change).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('radio', { name: 'Express' }).getAttribute('aria-checked')).toBe('true')
  expect(screen.getByRole('radio', { name: 'Standard' }).getAttribute('aria-checked')).toBe('false')
})

test('in a form the group submits the checked card, a reset puts it back, and a disabled group disables its cards', async () => {
  const cards = (disabled?: boolean) => (
    <form aria-label="Workspace">
      <RadioGroup aria-label="Workspace" name="space" defaultValue="synergy" disabled={disabled}>
        <RadioCard value="synergy" description="24 members">Synergy</RadioCard>
        <RadioCard value="aurora" description="8 members">Aurora</RadioCard>
      </RadioGroup>
    </form>
  )
  const { rerender } = render(cards())
  const form = screen.getByRole<HTMLFormElement>('form')
  fireEvent.click(screen.getByText('Aurora'))
  expect(new FormData(form).get('space')).toBe('aurora')
  await act(async () => form.reset())
  expect(new FormData(form).get('space')).toBe('synergy')
  rerender(cards(true))
  // choice-card.css greys the card from either mark: its own, or its radio's.
  for (const radio of screen.getAllByRole('radio')) expect(radio.hasAttribute('data-disabled')).toBe(true)
})

// Keys only, no press first (lesson T-020). Space is a native button's own key: jsdom never turns it into a click, so
// Space alone checking a card is proven in the browser (T-026 build proof), as on the Radio.
test('keys alone, nothing checked: Enter changes nothing, ArrowDown moves to and checks the next enabled card', () => {
  const change = vi.fn()
  render(
    <RadioGroup aria-label="Delivery" onValueChange={change}>
      <RadioCard value="standard" description="3 to 5 days.">Standard</RadioCard>
      <RadioCard value="express" description="Tomorrow.">Express</RadioCard>
      <RadioCard value="pickup" description="Closed." disabled>Pickup</RadioCard>
      <RadioCard value="courier" description="Today.">Courier</RadioCard>
    </RadioGroup>,
  )
  const radio = (name: string) => screen.getByRole('radio', { name })
  const checked = () => screen.getAllByRole('radio').filter((r) => r.getAttribute('aria-checked') === 'true')
  act(() => radio('Express').focus())
  fireEvent.keyDown(radio('Express'), { key: 'Enter' })
  fireEvent.keyUp(radio('Express'), { key: 'Enter' })
  expect(checked()).toEqual([])
  fireEvent.keyDown(radio('Express'), { key: 'ArrowDown' })
  expect(document.activeElement).toBe(radio('Courier'))
  expect(checked()).toEqual([radio('Courier')])
  expect(change.mock.calls.map((c) => c[0])).toEqual(['courier'])
})
