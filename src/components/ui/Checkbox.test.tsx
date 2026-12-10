import { CheckboxGroup } from '@ui-sdk/react/checkbox'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Badge } from './Badge.tsx'
import { Checkbox } from './Checkbox.tsx'
import { CheckboxLabel } from './CheckboxLabel.tsx'
import checkboxLabelCss from './checkbox-label.css?raw'
import { LinkButton } from './LinkButton.tsx'

const describedBy = (el: HTMLElement) => (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent)

// ── Checkbox ──

test('Checkbox: the ref and aria-label reach the box, a button with the checkbox role, Medium by default, its marks hidden', () => {
  const ref = { current: null as HTMLButtonElement | null }
  render(<Checkbox ref={ref} aria-label="Select all invoices" defaultChecked />)
  const box = screen.getByRole('checkbox', { name: 'Select all invoices' })
  expect(ref.current).toBe(box)
  expect(box.classList.contains('al-checkbox')).toBe(true)
  expect(box.getAttribute('data-size')).toBe('medium')
  expect(box.querySelector('.al-checkbox-mark')!.getAttribute('aria-hidden')).toBe('true')
})

test('Checkbox: Space toggles it, Enter never does', () => {
  render(<Checkbox aria-label="Agree" />)
  const box = screen.getByRole('checkbox', { name: 'Agree' })
  expect(box.getAttribute('aria-checked')).toBe('false')
  fireEvent.keyDown(box, { key: 'Enter' })
  fireEvent.keyUp(box, { key: 'Enter' })
  expect(box.getAttribute('aria-checked')).toBe('false')
  fireEvent.keyDown(box, { key: ' ' })
  fireEvent.keyUp(box, { key: ' ' })
  fireEvent.click(box)
  expect(box.getAttribute('aria-checked')).toBe('true')
})

test('Checkbox: defaultChecked="indeterminate" reads mixed with the dash, and a press checks it', () => {
  const { container } = render(<Checkbox aria-label="Select all" size="small" defaultChecked="indeterminate" />)
  const box = screen.getByRole('checkbox', { name: 'Select all' })
  expect(box.getAttribute('aria-checked')).toBe('mixed')
  expect(container.querySelector('.al-checkbox-mark path')!.getAttribute('d')).toBe('M4 8.75V7.25H12V8.75H4Z')
  fireEvent.click(box)
  expect(box.getAttribute('aria-checked')).toBe('true')
  expect(container.querySelector('.al-checkbox-mark path')!.getAttribute('transform')).toBe('translate(3.46967 4.96973)')
})

test('Checkbox: disabled marks the box and takes no press', () => {
  render(<Checkbox aria-label="Agree" disabled />)
  const box = screen.getByRole('checkbox', { name: 'Agree' })
  expect(box.hasAttribute('data-disabled')).toBe(true)
  fireEvent.click(box)
  expect(box.getAttribute('aria-checked')).toBe('false')
})

// ── Checkbox Label ──

test('Checkbox Label: the box is named by label, sublabel and badge text, and described by the description', () => {
  render(
    <CheckboxLabel sublabel="(Optional)" badge={<Badge variant="light" color="blue">New</Badge>} description="About once a month.">
      Email me product news
    </CheckboxLabel>,
  )
  // jsdom lays out no flex, so it joins the parts with no space; a browser reads "Email me product news (Optional) New".
  const box = screen.getByRole('checkbox', { name: /^Email me product news\s*\(Optional\)\s*New$/ })
  expect(describedBy(box)).toContain('About once a month.')
})

test('Checkbox Label: the ref goes to the box; a press on the label toggles it once, a press on the description never', () => {
  const ref = { current: null as HTMLButtonElement | null }
  const { container } = render(<CheckboxLabel ref={ref} description="About once a month.">Email me</CheckboxLabel>)
  const box = screen.getByRole('checkbox', { name: 'Email me' })
  expect(ref.current).toBe(box)
  fireEvent.click(container.querySelector('.al-checkbox-label-name')!)
  expect(box.getAttribute('aria-checked')).toBe('true')
  fireEvent.click(container.querySelector('.al-checkbox-label-description')!)
  expect(box.getAttribute('aria-checked')).toBe('true')
})

test('Checkbox Label: an action shows only with a description (as Figma draws it), and pressing it never toggles the box', () => {
  const link = <LinkButton variant="primary" size="small">Read the terms</LinkButton>
  const { container, unmount } = render(<CheckboxLabel action={link}>I agree</CheckboxLabel>)
  expect(container.querySelector('.al-checkbox-label-action')).toBeNull()
  unmount()
  render(<CheckboxLabel action={link} description="We never sell your data.">I agree</CheckboxLabel>)
  const box = screen.getByRole('checkbox', { name: 'I agree' })
  fireEvent.click(screen.getByRole('button', { name: 'Read the terms' }))
  expect(box.getAttribute('aria-checked')).toBe('false')
})

test('Checkbox Label: flip keeps the box first in the DOM; required reaches the box; disabled marks the row and the box', () => {
  const { container } = render(<CheckboxLabel flip required disabled>I agree</CheckboxLabel>)
  const row = container.querySelector('.al-checkbox-label')!
  expect(row.hasAttribute('data-flip')).toBe(true)
  expect(row.firstElementChild!.classList.contains('al-checkbox')).toBe(true)
  const box = screen.getByRole('checkbox', { name: 'I agree' })
  expect(box.getAttribute('aria-required') === 'true' || container.querySelector('input[type="checkbox"]')?.hasAttribute('required')).toBe(true)
  expect(row.hasAttribute('data-disabled')).toBe(true)
  expect(box.hasAttribute('data-disabled')).toBe(true)
})

test('Checkbox Label in a CheckboxGroup: a parent row is mixed with one of three checked, and checks all on a press', async () => {
  render(
    <CheckboxGroup aria-label="Invoices" allValues={['march', 'april', 'may']} defaultValue={['march']}>
      <CheckboxLabel parent>Select all</CheckboxLabel>
      <CheckboxLabel value="march">March invoice</CheckboxLabel>
      <CheckboxLabel value="april">April invoice</CheckboxLabel>
      <CheckboxLabel value="may">May invoice</CheckboxLabel>
    </CheckboxGroup>,
  )
  const all = screen.getByRole('checkbox', { name: 'Select all' })
  expect(all.getAttribute('aria-checked')).toBe('mixed')
  await act(async () => fireEvent.click(all))
  expect(screen.getByRole('checkbox', { name: 'May invoice' }).getAttribute('aria-checked')).toBe('true')
})

test('Checkbox Label: the label hugs its text, so a press on the space beside the text never toggles the box', () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(checkboxLabelCss)
  const { container } = render(<CheckboxLabel sublabel="(Optional)">Email me product news</CheckboxLabel>)
  const title = container.querySelector('.al-checkbox-label-title')!
  expect(title.tagName).toBe('LABEL')
  // jsdom lays nothing out, so read the rule that sizes the label: without align-self it stretches to the row's width.
  const rules = [...sheet.cssRules].filter((r): r is CSSStyleRule => r instanceof CSSStyleRule && title.matches(r.selectorText))
  expect(rules.map((r) => r.style.getPropertyValue('align-self')).filter(Boolean)).toEqual(['flex-start'])
})
