/* DRAFT (T-020): the mock's own checks, for Build to move beside the built component's and page's tests. */
import { CheckboxGroup } from '@ui-sdk/react/checkbox'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, expect, test, vi } from 'vitest'
import { Badge } from '../../../components/ui/Badge.tsx'
import { CheckboxCardDraft as CheckboxCard } from './components/CheckboxCardDraft.tsx'
import { CheckboxCardPage } from './checkbox-card-page/CheckboxCardPage.tsx'

afterEach(() => vi.restoreAllMocks())

const card = (box: HTMLElement) => box.closest('.al-choice-card') as HTMLElement

test('the card is one checkbox, named by its label, sublabel and badge and described by its description', () => {
  const ref = createRef<HTMLButtonElement>()
  render(
    <CheckboxCard ref={ref} type="avatar" avatar={{ name: 'James Brown' }} sublabel="(Owner)" badge={<Badge>New</Badge>} description="james@alignui.com">
      James Brown
    </CheckboxCard>,
  )
  const box = screen.getByRole('checkbox', { name: /^James Brown ?\(Owner\) ?New$/, description: 'james@alignui.com' })
  expect(ref.current).toBe(box)
  expect(screen.queryByRole('img')).toBeNull()
  expect(card(box).querySelectorAll('button, a, [tabindex="0"]')).toHaveLength(1)
})

test('a press on the label toggles it once; Disabled refuses it', () => {
  const change = vi.fn()
  const { rerender } = render(<CheckboxCard onCheckedChange={change} description="Every Monday.">Weekly summary</CheckboxCard>)
  const box = screen.getByRole('checkbox')
  fireEvent.click(screen.getByText('Weekly summary'))
  expect(change).toHaveBeenCalledTimes(1)
  expect(box.getAttribute('aria-checked')).toBe('true')
  rerender(<CheckboxCard disabled onCheckedChange={change} description="Every Monday.">Weekly summary</CheckboxCard>)
  fireEvent.click(screen.getByText('Weekly summary'))
  expect(change).toHaveBeenCalledTimes(1)
  expect(card(box).hasAttribute('data-disabled')).toBe(true)
})

test('in a group it adds its value to the form, a parent card is mixed, a reset puts it back, and a disabled group disables its cards', async () => {
  const cards = (disabled?: boolean) => (
    <form aria-label="Workspaces">
      <CheckboxGroup aria-label="Workspaces" name="space" defaultValue={['synergy']} allValues={['synergy', 'aurora']} disabled={disabled}>
        <CheckboxCard parent description="Both.">All workspaces</CheckboxCard>
        <CheckboxCard value="synergy" description="24 members">Synergy</CheckboxCard>
        <CheckboxCard value="aurora" description="8 members">Aurora</CheckboxCard>
      </CheckboxGroup>
    </form>
  )
  const { rerender } = render(cards())
  const form = screen.getByRole<HTMLFormElement>('form')
  const all = screen.getByRole('checkbox', { name: 'All workspaces' })
  expect(all.getAttribute('aria-checked')).toBe('mixed')
  fireEvent.click(screen.getByText('Aurora'))
  expect(new FormData(form).getAll('space')).toEqual(['synergy', 'aurora'])
  expect(all.getAttribute('aria-checked')).toBe('true')
  await act(async () => form.reset())
  expect(new FormData(form).getAll('space')).toEqual(['synergy'])
  rerender(cards(true))
  // choice-card.css greys the card from either mark: its own, or its box's.
  for (const box of screen.getAllByRole('checkbox')) expect(box.hasAttribute('data-disabled')).toBe(true)
})

test('the page renders with no console error, and no picture on it can be pressed or focused', () => {
  const error = vi.spyOn(console, 'error')
  const { container } = render(<CheckboxCardPage />)
  expect(error).not.toHaveBeenCalled()
  for (const picture of container.querySelectorAll('#content [role="img"], .cbc-picture')) expect(picture.querySelectorAll('button, a, input, [tabindex]')).toHaveLength(0)
  expect(container.querySelectorAll('.cbc-types li')).toHaveLength(24)
})
