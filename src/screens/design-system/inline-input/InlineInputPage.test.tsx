import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { InlineInputPage } from './InlineInputPage.tsx'

test('the Playground says what was saved, and an empty save in words, never as empty quotes', () => {
  const { container } = render(<InlineInputPage />)
  const status = container.querySelector<HTMLElement>('.ilp-saved')!
  const input = status.parentElement!.querySelector<HTMLInputElement>('input')!
  expect(status.textContent).toBe('Nothing saved yet.')
  const save = (text: string) => {
    act(() => input.focus())
    // The first keystroke starts an edit (React builds onBeforeInput from keypress in jsdom).
    act(() => { fireEvent.keyPress(input, { key: 'x', charCode: 120, which: 120 }) })
    act(() => { fireEvent.input(input, { target: { value: text } }) })
    act(() => { fireEvent.keyDown(input, { key: 'Enter' }) })
  }
  save('Ann Lee')
  expect(status.textContent).toBe('Saved “Ann Lee”.')
  save('')
  expect(status.textContent).toBe('Saved empty text.')
  void screen
})
