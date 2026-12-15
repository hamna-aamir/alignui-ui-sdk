import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { PlaygroundSwitch, PlaygroundText } from './docs-parts.tsx'

function Bench() {
  const [on, setOn] = useState(false)
  const [text, setText] = useState('Save')
  return (
    <>
      <PlaygroundSwitch label="Disabled" checked={on} onChange={setOn} />
      <PlaygroundText label="Label" value={text} placeholder="Button text" onChange={setText} />
      <output>{`${on} ${text}`}</output>
    </>
  )
}

test("a Playground's on/off control is the AlignUI Switch, named by its label; a press on the label flips it", () => {
  render(<Bench />)
  const sw = screen.getByRole('switch', { name: 'Disabled' })
  expect(sw.classList.contains('al-switch')).toBe(true)
  fireEvent.click(screen.getByText('Disabled'))
  expect(sw.getAttribute('aria-checked')).toBe('true')
  expect(screen.getByRole('status', { hidden: true }).textContent).toBe('true Save')
})

// Space is a native button's own key: jsdom never turns it into a click, so it is proven in the browser (T-022 proof).
test("a Playground's text control is the AlignUI Text Input (Small) under the AlignUI Label, named by it, and typing reaches the page", () => {
  render(<Bench />)
  const input = screen.getByRole('textbox', { name: 'Label' })
  expect(input.closest('.al-text-input')?.getAttribute('data-size')).toBe('small')
  expect(input.closest('.al-text-input-field')?.querySelector('.al-label .al-label-name')?.textContent).toBe('Label')
  expect(input.getAttribute('placeholder')).toBe('Button text')
  expect(input.getAttribute('autocomplete')).toBe('off')
  fireEvent.input(input, { target: { value: 'Send' } })
  expect(screen.getByRole('status', { hidden: true }).textContent).toBe('false Send')
})
