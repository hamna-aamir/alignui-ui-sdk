import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { FinanceLogin } from './FinanceLogin.tsx'

const later = () => act(async () => new Promise((r) => setTimeout(r, 20)))
const describedBy = (el: HTMLElement) => (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent ?? '')

beforeEach(() => {
  localStorage.clear()
  document.documentElement.dataset.mode = 'light'
})
afterEach(() => localStorage.clear())

test('the top bar holds the Apex logo, Register and the Dark mode switch; the card its title, two fields, the checkbox, Forgot password? and Login', () => {
  render(<FinanceLogin />)
  expect(screen.getByRole('img', { name: 'Apex Financial' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Register' })).toBeTruthy()
  expect(screen.getByRole('switch', { name: 'Dark mode' })).toBeTruthy()
  expect(screen.getByRole('heading', { level: 2, name: 'Login to your account' })).toBeTruthy()
  expect(screen.getByRole('form', { name: 'Login to your account' })).toBeTruthy()
  expect(screen.getByRole('textbox', { name: 'Email Address' }).getAttribute('type')).toBe('email')
  expect(screen.getByRole('textbox', { name: 'Email Address' }).getAttribute('autocomplete')).toBe('username')
  expect(screen.getByLabelText(/^Password/).getAttribute('autocomplete')).toBe('current-password')
  expect(screen.getByRole('checkbox', { name: 'Keep me logged in' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Forgot password?' }).getAttribute('type')).toBe('button')
  expect(screen.getByRole('button', { name: 'Login' }).getAttribute('type')).toBe('submit')
  expect(screen.getByRole('combobox', { name: 'Language' }).textContent).toContain('ENG')
})

test('the switch sets the docs mode and follows it: on is dark, remembered as the docs Mode control remembers it', async () => {
  render(<FinanceLogin />)
  const toggle = screen.getByRole('switch', { name: 'Dark mode' })
  expect(toggle.getAttribute('aria-checked')).toBe('false')
  await act(async () => toggle.click())
  expect(document.documentElement.dataset.mode).toBe('dark')
  expect(JSON.parse(localStorage.getItem('alignui-docs-appearance')!).mode).toBe('dark')
  expect(toggle.getAttribute('aria-checked')).toBe('true')
  await act(async () => toggle.click())
  expect(document.documentElement.dataset.mode).toBe('light')
})

test('Login with both fields empty shows each field its error, describes it, and signs in to nothing', async () => {
  render(<FinanceLogin />)
  expect(screen.queryByText('Enter your email address.')).toBeNull()
  await act(async () => screen.getByRole('button', { name: 'Login' }).click())
  await later()
  expect(await screen.findByText('Enter your email address.')).toBeTruthy()
  expect(await screen.findByText('Enter your password.')).toBeTruthy()
  expect(describedBy(screen.getByRole('textbox', { name: 'Email Address' }))).toContain('Enter your email address.')
  expect(screen.getByRole('textbox', { name: 'Email Address' }).getAttribute('aria-invalid')).toBe('true')
  // The first bad field takes focus.
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Email Address' }))
})

test('an email that is not one shows the type message; fixing both fields clears the errors', async () => {
  render(<FinanceLogin />)
  const email = screen.getByRole('textbox', { name: 'Email Address' })
  fireEvent.input(email, { target: { value: 'hello' } })
  await act(async () => screen.getByRole('button', { name: 'Login' }).click())
  await later()
  expect(await screen.findByText('Enter an email address like hello@alignui.com.')).toBeTruthy()
  fireEvent.input(email, { target: { value: 'hello@alignui.com' } })
  fireEvent.input(screen.getByLabelText(/^Password/), { target: { value: 'Secret123' } })
  await later()
  expect(screen.queryByText('Enter an email address like hello@alignui.com.')).toBeNull()
  expect(screen.queryByText('Enter your password.')).toBeNull()
})

test('Password Strength stays hidden, as Figma draws it: typing a password shows no meter', async () => {
  render(<FinanceLogin />)
  expect(screen.queryByRole('meter')).toBeNull()
  fireEvent.input(screen.getByLabelText(/^Password/), { target: { value: 'Abcdefg1' } })
  await later()
  expect(screen.queryByRole('meter')).toBeNull()
  expect(screen.queryByText('At least 8 characters')).toBeNull()
})

test('the Email Address and Password labels keep their required mark, and a valid Login stays silent', async () => {
  render(<FinanceLogin />)
  const email = screen.getByRole('textbox', { name: 'Email Address' })
  const password = screen.getByLabelText(/^Password/)
  expect(email.hasAttribute('required')).toBe(true)
  expect(password.hasAttribute('required')).toBe(true)
  for (const name of ['Email Address', 'Password']) expect(screen.getByText(name).closest('label')?.textContent).toContain('*')
  fireEvent.input(email, { target: { value: 'hello@alignui.com' } })
  fireEvent.input(password, { target: { value: 'Secret123' } })
  const before = screen.getByRole('form', { name: 'Login to your account' }).textContent
  await act(async () => screen.getByRole('button', { name: 'Login' }).click())
  await later()
  expect(screen.getByRole('form', { name: 'Login to your account' }).textContent).toBe(before)
  expect(screen.queryByRole('status')).toBeNull()
  expect(screen.queryByRole('alert')).toBeNull()
})

test('the top bar shows one icon for the mode, a sun in light and a moon in dark, and no "Dark mode" text; the switch keeps that name', async () => {
  const { container } = render(<FinanceLogin />)
  const icon = () => container.querySelector('.fbl-mode-icon')!
  const toggle = screen.getByRole('switch', { name: 'Dark mode' })
  expect(icon().getAttribute('data-icon')).toBe('sun')
  expect(icon().querySelectorAll('svg')).toHaveLength(1)
  expect(icon().querySelector('svg')!.getAttribute('aria-hidden')).toBe('true')
  expect(container.querySelector('.fbl-top')!.textContent).not.toContain('Dark mode')
  await act(async () => toggle.click())
  expect(icon().getAttribute('data-icon')).toBe('moon')
  expect(icon().querySelectorAll('svg')).toHaveLength(1)
  await act(async () => (icon() as HTMLElement).click())
  expect(document.documentElement.dataset.mode).toBe('light')
  expect(icon().getAttribute('data-icon')).toBe('sun')
})

test('Back closes the language list and keeps the page', async () => {
  history.pushState(null, '', '/design-system/finance-banking-login')
  history.pushState(null, '', '/design-system/finance-banking-login#top')
  render(<FinanceLogin />)
  const language = screen.getByRole('combobox', { name: 'Language' })
  await act(async () => language.click())
  expect(await screen.findByRole('listbox')).toBeTruthy()
  expect(language.getAttribute('aria-expanded')).toBe('true')
  await act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
    await new Promise((r) => setTimeout(r, 50))
  })
  expect(language.getAttribute('aria-expanded')).toBe('false')
  expect(location.pathname).toBe('/design-system/finance-banking-login')
  history.replaceState(null, '', '/')
})
