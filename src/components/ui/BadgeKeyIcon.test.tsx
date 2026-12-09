import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Badge } from './Badge.tsx'
import { KeyIcon } from './KeyIcon.tsx'
import { PaymentIcon } from './PaymentIcon.tsx'
import { PAYMENT_ICONS, type PaymentIconType } from './payment-icons.ts'

const badge = (ui: React.ReactElement) => render(ui).container.querySelector<HTMLElement>('.al-badge')!

test('Badge: Figma defaults, and data-type follows number → dot → icon side → basic', () => {
  const b = badge(<Badge>New</Badge>)
  expect([b.dataset.variant, b.dataset.color, b.dataset.size, b.dataset.type]).toEqual(['filled', 'gray', 'small', 'basic'])
  const icon = <svg />
  expect(badge(<Badge number dot icon={icon}>2</Badge>).dataset.type).toBe('number')
  expect(badge(<Badge dot icon={icon}>A</Badge>).dataset.type).toBe('dot')
  expect(badge(<Badge icon={icon}>A</Badge>).dataset.type).toBe('left-icon')
  expect(badge(<Badge icon={icon} iconSide="end">A</Badge>).dataset.type).toBe('right-icon')
  // A number shows no dot or icon, and a dot shows no icon.
  expect(badge(<Badge number dot icon={icon}>2</Badge>).querySelector('.al-badge-dot, .al-badge-icon')).toBeNull()
  expect(badge(<Badge dot icon={icon}>A</Badge>).querySelector('.al-badge-icon')).toBeNull()
})

test('Badge: text as typed and read in place; dot and icons hidden; no role or label', () => {
  const b = badge(<Badge size="small">New</Badge>)
  expect(b.textContent).toBe('New')
  expect([b.getAttribute('role'), b.getAttribute('aria-label'), b.getAttribute('aria-hidden')]).toEqual([null, null, null])
  expect(badge(<Badge dot>A</Badge>).querySelector('.al-badge-dot')!.getAttribute('aria-hidden')).toBe('true')
  const start = badge(<Badge icon={<svg />}>A</Badge>)
  expect(start.firstElementChild!.className).toBe('al-badge-icon')
  expect(start.firstElementChild!.getAttribute('aria-hidden')).toBe('true')
  const end = badge(<Badge icon={<svg />} iconSide="end">A</Badge>)
  expect(end.lastElementChild!.className).toBe('al-badge-icon')
  expect(end.lastElementChild!.getAttribute('aria-hidden')).toBe('true')
})

test('Badge: disabled sets data-disabled and changes nothing else; data-* and className pass through', () => {
  const on = badge(<Badge disabled variant="light" color="blue" data-check="text" className="x">A</Badge>)
  const off = badge(<Badge variant="light" color="blue" data-check="text" className="x">A</Badge>)
  expect(on.getAttribute('data-disabled')).toBe('')
  expect(off.hasAttribute('data-disabled')).toBe(false)
  on.removeAttribute('data-disabled')
  expect(on.outerHTML).toBe(off.outerHTML)
  expect([off.dataset.check, off.className]).toEqual(['text', 'al-badge x'])
})

test('Key Icon: hidden without a label, one named image with one; glyph always hidden; defaults stroke, gray, 64', () => {
  const { container, rerender } = render(<KeyIcon><svg /></KeyIcon>)
  const root = () => container.querySelector<HTMLElement>('.al-key-icon')!
  expect([root().getAttribute('aria-hidden'), root().getAttribute('role')]).toEqual(['true', null])
  expect([root().dataset.variant, root().dataset.color, root().dataset.size]).toEqual(['stroke', 'gray', '64'])
  rerender(<KeyIcon label=""><svg /></KeyIcon>)
  expect([root().getAttribute('aria-hidden'), root().getAttribute('role')]).toEqual(['true', null])
  rerender(<KeyIcon label="Electricity" variant="lighter" color="teal" size={32} data-check="icon"><svg /></KeyIcon>)
  expect([root().getAttribute('role'), root().getAttribute('aria-label'), root().getAttribute('aria-hidden')]).toEqual(['img', 'Electricity', null])
  expect([root().dataset.variant, root().dataset.color, root().dataset.size, root().dataset.check]).toEqual(['lighter', 'teal', '32', 'icon'])
  expect(root().querySelector('.al-key-icon-glyph')!.getAttribute('aria-hidden')).toBe('true')
})

test('Payment Icon: each type is a Lighter Key Icon at 40 in its colour; label names it', () => {
  const expected: Record<PaymentIconType, string> = { water: 'teal', gas: 'red', electricity: 'yellow', donate: 'pink', internet: 'blue', phone: 'orange', rent: 'green', tax: 'purple' }
  for (const type of Object.keys(PAYMENT_ICONS) as PaymentIconType[]) {
    const { container, unmount } = render(<PaymentIcon type={type} />)
    const root = container.querySelector<HTMLElement>('.al-key-icon')!
    expect(root.className).toBe('al-key-icon al-payment-icon')
    expect([root.dataset.type, root.dataset.variant, root.dataset.size, root.dataset.color]).toEqual([type, 'lighter', '40', expected[type]])
    expect(root.getAttribute('aria-hidden')).toBe('true')
    expect(root.querySelector('path')!.getAttribute('d')).toBe(PAYMENT_ICONS[type].path)
    unmount()
  }
  const { getByRole } = render(<PaymentIcon type="gas" label="Gas" />)
  expect(getByRole('img', { name: 'Gas' }).dataset.type).toBe('gas')
})
