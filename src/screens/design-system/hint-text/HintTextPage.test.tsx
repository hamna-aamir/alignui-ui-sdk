import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { HintTextPage } from './HintTextPage.tsx'

test('the error sample is a real form: pressing Subscribe sends it, so an empty email shows its message, then a wrong one, then none', async () => {
  const { container } = render(<HintTextPage />)
  const form = container.querySelector<HTMLFormElement>('.hnt-form')!
  const sample = within(form)
  const email = sample.getByRole('textbox', { name: /Email address/ })
  const subscribe = sample.getByRole('button', { name: 'Subscribe' })
  expect(subscribe.getAttribute('type')).toBe('submit')
  expect(form.querySelector('[data-error]')).toBeNull()

  await act(async () => subscribe.click())
  expect((await sample.findByText('Enter your email address.')).closest('[data-error]')).not.toBeNull()

  fireEvent.change(email, { target: { value: 'hello' } })
  await act(async () => subscribe.click())
  expect(await sample.findByText(/like hello@alignui\.com/)).toBeTruthy()
  expect(sample.queryByText('Enter your email address.')).toBeNull()

  fireEvent.change(email, { target: { value: 'hello@alignui.com' } })
  await act(async () => subscribe.click())
  expect(form.querySelector('[data-error]')).toBeNull()
  void screen
})
