import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Button, ButtonPicture } from './Button.tsx'
import css from './button.css?raw'

test('kind, variant and size reach the data attributes, with Figma defaults', () => {
  render(
    <>
      <Button>Save</Button>
      <Button kind="error" variant="ghost" size="2x-small" className="extra">Delete</Button>
    </>,
  )
  const save = screen.getByRole('button', { name: 'Save' })
  expect([save.dataset.kind, save.dataset.variant, save.dataset.size, save.className]).toEqual(['primary', 'filled', 'medium', 'al-button'])
  expect('iconOnly' in save.dataset).toBe(false)
  const del = screen.getByRole('button', { name: 'Delete' })
  expect([del.dataset.kind, del.dataset.variant, del.dataset.size]).toEqual(['error', 'ghost', '2x-small'])
  expect(del.className).toBe('al-button extra')
})

test('an icon-only button is named by its aria-label, and its icons are hidden', () => {
  render(<Button icon={<svg />} aria-label="Copy" />)
  const copy = screen.getByRole('button', { name: 'Copy' })
  expect('iconOnly' in copy.dataset).toBe(true)
  expect(copy.querySelectorAll('.al-button-icon[aria-hidden="true"]')).toHaveLength(1)
  expect(copy.querySelector('.al-button-label')).toBeNull()
})

test('side icons sit around the label, marked leading and trailing, out of the name', () => {
  render(<Button leadingIcon={<svg />} trailingIcon={<svg />}>Next</Button>)
  const next = screen.getByRole('button', { name: 'Next' })
  expect([...next.querySelectorAll('.al-button-icon')].map((s) => s.getAttribute('data-side'))).toEqual(['leading', 'trailing'])
  expect(next.firstElementChild?.className).toBe('al-button-spinner')
})

test('a pending button keeps its label as its name and ignores a second press', async () => {
  let finish = () => {}
  const onClick = vi.fn(() => new Promise<void>((r) => (finish = r)))
  render(<Button onClick={onClick}>Save</Button>)
  const save = screen.getByRole('button', { name: 'Save' })
  fireEvent.click(save)
  expect(save.hasAttribute('data-pending')).toBe(true)
  expect(save.getAttribute('aria-busy')).toBe('true')
  expect(screen.getByRole('button', { name: 'Save' })).toBe(save)
  fireEvent.click(save)
  expect(onClick).toHaveBeenCalledTimes(1)
  await act(async () => finish())
  expect(save.hasAttribute('data-pending')).toBe(false)
})

test('disabled passes through to UI SDK', () => {
  render(<Button disabled>Save</Button>)
  expect(screen.getByRole('button', { name: 'Save' }).hasAttribute('data-disabled')).toBe(true)
})

test('a picture is no control: a span with the state shown through data attributes', () => {
  const { container } = render(<ButtonPicture variant="stroke" state="disabled-focus">Save</ButtonPicture>)
  expect(screen.queryByRole('button')).toBeNull()
  const pic = container.firstElementChild as HTMLElement
  expect([pic.tagName, pic.dataset.preview, 'disabled' in pic.dataset, pic.querySelector('.al-button-spinner')]).toEqual(['SPAN', 'focus', true, null])
})

test('the hover look applies only where there is a mouse: every :hover rule sits inside @media (hover: hover)', () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
  const hoverRules = (rules: CSSRuleList, inHoverMedia: boolean): boolean[] =>
    [...rules].flatMap((r) =>
      r instanceof CSSMediaRule ? hoverRules(r.cssRules, inHoverMedia || r.conditionText.includes('(hover: hover)'))
      : r instanceof CSSStyleRule && r.selectorText.includes(':hover') ? [inHoverMedia] : [])
  const found = hoverRules(sheet.cssRules, false)
  expect(found.length).toBeGreaterThan(0)
  expect(found.every(Boolean)).toBe(true)
})
