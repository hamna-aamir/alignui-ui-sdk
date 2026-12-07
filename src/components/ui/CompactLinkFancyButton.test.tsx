import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { CompactButton } from './CompactButton.tsx'
import { FancyButton } from './FancyButton.tsx'
import { LinkButton } from './LinkButton.tsx'

test('Compact Button: Figma defaults, named by aria-label, icon hidden', () => {
  render(<CompactButton icon={<svg />} aria-label="Close" />)
  const b = screen.getByRole('button', { name: 'Close' })
  expect([b.className, b.dataset.variant, b.dataset.size]).toEqual(['al-compact-button', 'stroke', 'large'])
  expect('fullRadius' in b.dataset).toBe(false)
  expect(b.querySelector('.al-compact-button-icon')?.getAttribute('aria-hidden')).toBe('true')
})

test('Compact Button: color applies to Modifiable only', () => {
  render(
    <>
      <CompactButton variant="modifiable" color="inherit" icon={<svg />} aria-label="A" />
      <CompactButton variant="ghost" color="red" icon={<svg />} aria-label="B" />
    </>,
  )
  expect(screen.getByRole('button', { name: 'A' }).style.color).toBe('inherit')
  expect(screen.getByRole('button', { name: 'B' }).style.color).toBe('')
})

test('Link Button: defaults, label and side icons, renders a link', () => {
  render(
    <>
      <LinkButton leadingIcon={<svg />} trailingIcon={<svg />}>Resend code</LinkButton>
      <LinkButton variant="primary" underline render={<a href="#pricing" />}>Pricing</LinkButton>
    </>,
  )
  const b = screen.getByRole('button', { name: 'Resend code' })
  expect([b.dataset.variant, b.dataset.size]).toEqual(['gray', 'medium'])
  expect(b.querySelectorAll('.al-link-button-icon[aria-hidden="true"]')).toHaveLength(2)
  const a = screen.getByRole('link', { name: 'Pricing' })
  expect([a.dataset.variant, 'underline' in a.dataset]).toEqual(['primary', true])
})

test('Fancy Button: defaults and kind/size reach the data attributes', () => {
  render(
    <>
      <FancyButton>Save</FancyButton>
      <FancyButton kind="destructive" size="x-small" className="extra">Delete</FancyButton>
    </>,
  )
  const s = screen.getByRole('button', { name: 'Save' })
  expect([s.dataset.kind, s.dataset.size, s.className]).toEqual(['neutral', 'medium', 'al-fancy-button'])
  const d = screen.getByRole('button', { name: 'Delete' })
  expect([d.dataset.kind, d.dataset.size, d.className]).toEqual(['destructive', 'x-small', 'al-fancy-button extra'])
})
