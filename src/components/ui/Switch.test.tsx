import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Switch, SwitchPicture } from './Switch.tsx'

test('Switch: the ref and aria-label reach a button with the switch role, off until pressed', () => {
  const ref = { current: null as HTMLButtonElement | null }
  render(<Switch ref={ref} aria-label="Dark mode" />)
  const sw = screen.getByRole('switch', { name: 'Dark mode' })
  expect(ref.current).toBe(sw)
  expect(sw.classList.contains('al-switch')).toBe(true)
  expect(sw.getAttribute('aria-checked')).toBe('false')
  fireEvent.click(sw)
  expect(sw.getAttribute('aria-checked')).toBe('true')
})

test('Switch: Space flips it, Enter never does', () => {
  render(<Switch aria-label="Dark mode" />)
  const sw = screen.getByRole('switch', { name: 'Dark mode' })
  fireEvent.keyDown(sw, { key: 'Enter' })
  fireEvent.keyUp(sw, { key: 'Enter' })
  expect(sw.getAttribute('aria-checked')).toBe('false')
  fireEvent.keyDown(sw, { key: ' ' })
  fireEvent.keyUp(sw, { key: ' ' })
  fireEvent.click(sw)
  expect(sw.getAttribute('aria-checked')).toBe('true')
})

test('Switch: disabled marks it and takes no press', () => {
  render(<Switch aria-label="Dark mode" disabled />)
  const sw = screen.getByRole('switch', { name: 'Dark mode' })
  expect(sw.hasAttribute('data-disabled')).toBe(true)
  fireEvent.click(sw)
  expect(sw.getAttribute('aria-checked')).toBe('false')
})

test('Switch: in a label it is named by the text, and a press on the text flips it once', () => {
  render(
    <label>
      <span>Email notifications</span>
      <Switch />
    </label>,
  )
  const sw = screen.getByRole('switch', { name: 'Email notifications' })
  fireEvent.click(screen.getByText('Email notifications'))
  expect(sw.getAttribute('aria-checked')).toBe('true')
})

test('Switch: in a form, off sends nothing, on sends terms=on, and a reset returns to defaultChecked', async () => {
  const { container } = render(
    <form>
      <Switch name="terms" aria-label="I agree to the terms of service" />
    </form>,
  )
  const form = container.querySelector('form')!
  const sw = screen.getByRole('switch')
  expect(new FormData(form).get('terms')).toBeNull()
  fireEvent.click(sw)
  expect(new FormData(form).get('terms')).toBe('on')
  // UI SDK applies a reset a task later (setTimeout), as the browser does after the reset event.
  await act(async () => {
    form.reset()
    await new Promise((r) => setTimeout(r, 0))
  })
  expect(sw.getAttribute('aria-checked')).toBe('false')
  expect(new FormData(form).get('terms')).toBeNull()
})

test('Switch: the track is hidden and the thumb is empty, so only the label names it', () => {
  const { container } = render(<Switch aria-label="Dark mode" />)
  expect(container.querySelector('.al-switch-track')!.getAttribute('aria-hidden')).toBe('true')
  expect(container.querySelector('.al-switch-thumb')!.textContent).toBe('')
  expect(screen.getByRole('switch').textContent).toBe('')
})

test('SwitchPicture: spans only, no button and no switch role', () => {
  const { container } = render(<SwitchPicture state="focus" checked />)
  expect(container.querySelector('button')).toBeNull()
  expect(screen.queryByRole('switch')).toBeNull()
  expect(container.querySelector('.al-switch')!.getAttribute('data-preview')).toBe('focus')
  expect(container.querySelector('.al-switch-thumb')!.hasAttribute('data-checked')).toBe(true)
})
