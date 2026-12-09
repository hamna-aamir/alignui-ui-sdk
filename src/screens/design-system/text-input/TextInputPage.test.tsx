import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { TextInputPage } from './TextInputPage.tsx'

test('States: each of the six live samples is named by its state, not by its placeholder', () => {
  const { container } = render(<TextInputPage />)
  const states = within(container.querySelector<HTMLElement>('#states')!)
  for (const state of ['placeholder', 'hover', 'focus', 'filled', 'disabled', 'error']) {
    expect(states.getByRole('textbox', { name: `Full name, ${state}` }).tagName).toBe('INPUT')
  }
})

test('Added beyond Figma: the Password eye sample names its input "Password", apart from the eye "Show password"', () => {
  render(<TextInputPage />)
  const item = screen.getByRole('heading', { name: 'The Password eye, shown and focused' }).closest('li')!
  const input = within(item).getByLabelText('Password')
  expect(input.tagName).toBe('INPUT')
  expect(input.getAttribute('type')).toBe('password')
  expect(within(item).getByRole('button', { name: 'Show password' })).toBeTruthy()
})
