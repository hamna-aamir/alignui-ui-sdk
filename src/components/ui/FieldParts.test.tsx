import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { useState } from 'react'
import { expect, test } from 'vitest'
import { CharacterCounter } from './CharacterCounter.tsx'
import counterCss from './character-counter.css?raw'
import { HintText, HintTextError } from './HintText.tsx'
import { Label } from './Label.tsx'
import { PasswordStrength, PasswordStrengthPicture, type PasswordStrength as Strength } from './PasswordStrength.tsx'
import { TextArea, TextAreaField } from './TextArea.tsx'
import { PasswordTextInput, TextInput, TextInputField } from './TextInput.tsx'

const later = () => act(async () => new Promise((r) => setTimeout(r, 20)))
const type = (el: HTMLElement, value: string) => act(() => fireEvent.input(el, { target: { value } }))
const describedBy = (el: HTMLElement) => (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id))

// ── Label ──

// jsdom doesn't move focus for a native <label for>; the browser does, and the live walk proves it. Here: the label points
// at the control, and a click on it reaches the control.
test('Label in a Field names its control with its sublabel; a click on it reaches the control', () => {
  render(
    <TextInputField name="email">
      <Label sublabel="(Optional)">Email address</Label>
      <TextInput type="email" />
    </TextInputField>,
  )
  // The parts are spans in a flex row: jsdom joins them with no space; a browser reads "Email address (Optional)".
  const input = screen.getByRole('textbox', { name: /^Email address\s?\(Optional\)$/ })
  expect(screen.getByText('Email address').closest('label')!.htmlFor).toBe(input.id)
  let clicked = 0
  input.addEventListener('click', () => clicked++)
  act(() => screen.getByText('Email address').click())
  expect(clicked).toBe(1)
})

test('Label: the mark shows by itself for a required control, hidden from screen readers; required shows it too', async () => {
  const { container, rerender } = render(
    <TextInputField name="email">
      <Label>Email address</Label>
      <TextInput required />
    </TextInputField>,
  )
  await later()
  const mark = container.querySelector('.al-label-required')!
  expect(mark.getAttribute('aria-hidden')).toBe('true')
  expect(container.querySelector('.al-label-text')!.hasAttribute('data-required')).toBe(true)
  expect(mark.hasAttribute('data-shown')).toBe(false)
  rerender(
    <TextInputField name="email">
      <Label required>Email address</Label>
      <TextInput />
    </TextInputField>,
  )
  expect(container.querySelector('.al-label-required')!.hasAttribute('data-shown')).toBe(true)
})

test('Label: a disabled field leaves it Normal; only its own disabled gives the Disabled look', () => {
  const field = (own?: boolean) => (
    <TextInputField name="email" disabled>
      <Label disabled={own}>Email address</Label>
      <TextInput />
    </TextInputField>
  )
  const { container, rerender } = render(field())
  expect(container.querySelector('.al-label')!.hasAttribute('data-disabled')).toBe(false)
  rerender(field(true))
  expect(container.querySelector('.al-label')!.hasAttribute('data-disabled')).toBe(true)
})

test('Label: the action sits outside the label, keeps its own name, and a press on it never focuses the field', () => {
  const { container } = render(
    <TextInputField name="email">
      <Label action={<button type="button">Help?</button>}>Email address</Label>
      <TextInput />
    </TextInputField>,
  )
  const help = screen.getByRole('button', { name: 'Help?' })
  expect(container.querySelector('label')!.contains(help)).toBe(false)
  expect(screen.getByRole('textbox', { name: 'Email address' })).toBeTruthy()
  act(() => help.click())
  expect(document.activeElement).not.toBe(screen.getByRole('textbox'))
})

test('Label with htmlFor names a control outside a Field', () => {
  render(
    <>
      <Label htmlFor="city" required>City</Label>
      <input id="city" />
    </>,
  )
  expect(screen.getByRole('textbox', { name: 'City' }).id).toBe('city')
})

// ── Hint Text ──

test("Hint Text describes its control, follows its field's invalid and disabled, and hides its icon", () => {
  const field = (props: { invalid?: boolean; disabled?: boolean }) => (
    <TextInputField name="email" {...props}>
      <Label>Email address</Label>
      <TextInput />
      <HintText icon={<svg />}>We’ll send the receipt here.</HintText>
    </TextInputField>
  )
  const { container, rerender } = render(field({}))
  const hint = container.querySelector('.al-hint-text')!
  expect(describedBy(screen.getByRole('textbox'))).toContain(hint)
  expect(hint.querySelector('.al-hint-text-icon')!.getAttribute('aria-hidden')).toBe('true')
  rerender(field({ invalid: true }))
  expect(container.querySelector('.al-hint-text')!.hasAttribute('data-invalid')).toBe(true)
  rerender(field({ disabled: true }))
  expect(container.querySelector('.al-hint-text')!.hasAttribute('data-disabled')).toBe(true)
})

test('Hint Text Error is absent until the field is invalid; valueMissing shows on submitting an empty required field and describes it', async () => {
  render(
    <form onSubmit={(e) => e.preventDefault()}>
      <TextInputField name="email">
        <Label>Email address</Label>
        <TextInput type="email" required />
        <HintTextError match="valueMissing">Enter your email address.</HintTextError>
      </TextInputField>
      <button type="submit">Subscribe</button>
    </form>,
  )
  expect(screen.queryByText('Enter your email address.')).toBeNull()
  await act(async () => screen.getByRole('button', { name: 'Subscribe' }).click())
  await later()
  const error = await screen.findByText('Enter your email address.')
  expect(error.closest('.al-hint-text')!.hasAttribute('data-error')).toBe(true)
  expect(describedBy(screen.getByRole('textbox'))).toContain(error.closest('.al-hint-text'))
})

// ── Password Strength ──

const RULES = [
  { label: 'At least 1 uppercase', met: true },
  { label: 'At least 1 number', met: false },
  { label: 'At least 8 characters', met: false },
]

test.each([
  ['empty', 0, 'Empty'],
  ['weak', 1, 'Weak'],
  ['moderate', 2, 'Moderate'],
  ['strong', 3, 'Strong'],
] as [Strength, number, string][])('Password Strength %s: a meter named "Password strength" at %i, read as %s, with that many bars on', (strength, value, words) => {
  const { container } = render(<PasswordStrength strength={strength} rules={RULES} />)
  const meter = screen.getByRole('meter', { name: 'Password strength' })
  expect(meter.getAttribute('aria-valuenow')).toBe(String(value))
  expect(meter.getAttribute('aria-valuetext')).toBe(words)
  expect(container.querySelectorAll('.al-password-strength-bar[data-on]')).toHaveLength(value)
})

test('Password Strength: one list item per rule, read as met or not met; while Empty every mark is a tick', () => {
  const { container, rerender } = render(<PasswordStrength strength="weak" rules={RULES} />)
  const items = within(screen.getByRole('list')).getAllByRole('listitem')
  expect(items.map((li) => li.textContent)).toEqual(['At least 1 uppercase, met', 'At least 1 number, not met', 'At least 8 characters, not met'])
  expect([...container.querySelectorAll('.al-password-strength-rule')].map((li) => li.getAttribute('data-look'))).toEqual(['met', 'unmet', 'unmet'])
  rerender(<PasswordStrength strength="empty" rules={RULES} />)
  expect([...container.querySelectorAll('.al-password-strength-rule')].map((li) => li.getAttribute('data-look'))).toEqual(['waiting', 'waiting', 'waiting'])
})

test('Password Strength picture has no meter and no list', () => {
  render(<PasswordStrengthPicture strength="strong" rules={RULES} />)
  expect(screen.queryByRole('meter')).toBeNull()
  expect(screen.queryByRole('list')).toBeNull()
})

// ── Text Input ──

test('Text Input: medium by default; icons, shortcut and trailing picture hidden from screen readers', () => {
  const { container } = render(<TextInput aria-label="Search" leadingIcon={<svg />} trailingIcon={<svg />} shortcut="/" trailing={<img alt="" />} />)
  expect(container.querySelector('.al-text-input')!.getAttribute('data-size')).toBe('medium')
  for (const part of container.querySelectorAll('.al-text-input-icon, .al-text-input-shortcut, .al-text-input-trailing')) expect(part.getAttribute('aria-hidden')).toBe('true')
  expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(4)
})

test('Text Input: a press on the prefix focuses the text; an invalid field marks it aria-invalid', () => {
  render(
    <TextInputField name="website" invalid>
      <Label>Website</Label>
      <TextInput prefix="https://" />
    </TextInputField>,
  )
  const input = screen.getByRole('textbox', { name: 'Website' })
  fireEvent.pointerDown(screen.getByText('https://'))
  act(() => screen.getByText('https://').click())
  expect(document.activeElement).toBe(input)
  expect(input.getAttribute('aria-invalid')).toBe('true')
})

test('Password Text Input: the toggle "Show password" shows the text, reports pressed, and hides it again on submit', async () => {
  const { container } = render(
    <form onSubmit={(e) => e.preventDefault()}>
      <TextInputField name="password">
        <Label>Password</Label>
        <PasswordTextInput hiddenIcon={<svg />} shownIcon={<svg />} defaultValue="hunter-42" />
      </TextInputField>
    </form>,
  )
  const input = container.querySelector('input')!
  const toggle = screen.getByRole('button', { name: 'Show password' })
  expect(input.type).toBe('password')
  await act(async () => toggle.click())
  expect(toggle.getAttribute('aria-pressed')).toBe('true')
  expect(input.type).toBe('text')
  await act(async () => fireEvent.submit(container.querySelector('form')!))
  await later()
  expect(input.type).toBe('password')
  expect(toggle.getAttribute('aria-pressed')).toBe('false')
})

test('Password Text Input on its own: aria-label, aria-describedby, id and ref land on the input, not the wrapper', () => {
  const ref = { current: null as HTMLInputElement | null }
  render(
    <>
      <PasswordTextInput ref={ref} id="pw" aria-label="Password" aria-describedby="pw-hint" hiddenIcon={<svg />} shownIcon={<svg />} />
      <p id="pw-hint">At least 8 characters.</p>
    </>,
  )
  const input = screen.getByLabelText('Password')
  expect(input.tagName).toBe('INPUT')
  expect(input.id).toBe('pw')
  expect(describedBy(input).map((el) => el?.textContent)).toEqual(['At least 8 characters.'])
  expect(ref.current).toBe(input)
  expect(document.querySelectorAll('[aria-label="Password"]')).toHaveLength(1)
})

test('Password Text Input in a Field: the Label still names the input', () => {
  render(
    <TextInputField name="password">
      <Label>Password</Label>
      <PasswordTextInput hiddenIcon={<svg />} shownIcon={<svg />} />
    </TextInputField>,
  )
  expect(screen.getByLabelText(/^Password/).tagName).toBe('INPUT')
})

// ── Character Counter ──

test('Character Counter: read as "62 of 200 characters" in its own case; data-over past the limit; the grip hidden', () => {
  const { container, rerender } = render(<CharacterCounter count={62} max={200} />)
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('62 of 200 characters')
  expect(container.querySelector('.al-character-counter')!.hasAttribute('data-over')).toBe(false)
  expect(container.querySelector('.al-character-counter-grip')!.getAttribute('aria-hidden')).toBe('true')
  rerender(<CharacterCounter count={201} max={200} />)
  expect(container.querySelector('.al-character-counter')!.hasAttribute('data-over')).toBe(true)
})

test("Character Counter's spoken count drops the counter's uppercase (text-transform: none on the status)", () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(counterCss)
  const status = [...sheet.cssRules].filter((r): r is CSSStyleRule => r instanceof CSSStyleRule && /\.al-character-counter-status\b/.test(r.selectorText))
  expect(status.map((r) => r.style.textTransform)).toContain('none')
})

test("Character Counter holds its hidden status (position: relative), so in a scroller it can't push the page sideways", () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(counterCss)
  const root = [...sheet.cssRules].find((r): r is CSSStyleRule => r instanceof CSSStyleRule && r.selectorText === '.al-character-counter')
  expect(root?.style.position).toBe('relative')
})

// ── Text Area ──

test('Text Area: the counter follows typing; the control is described by the counter and the hint; maxLength holds', () => {
  const { container } = render(
    <TextAreaField name="message">
      <Label>Message</Label>
      <TextArea maxLength={200} />
      <HintText>Tell us what you need.</HintText>
    </TextAreaField>,
  )
  const box = screen.getByRole('textbox', { name: 'Message' })
  expect(box.getAttribute('maxlength')).toBe('200')
  type(box, 'Hello there')
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('11 of 200 characters')
  const described = describedBy(box)
  expect(described).toContain(container.querySelector('.al-character-counter'))
  expect(described).toContain(container.querySelector('.al-hint-text'))
})

test('Text Area: resizable={false} drops data-resizable; a click on the counter focuses the text, unless disabled', () => {
  const field = (disabled?: boolean) => (
    <TextAreaField name="message" disabled={disabled}>
      <TextArea aria-label="Message" maxLength={200} resizable={!disabled} />
    </TextAreaField>
  )
  const { container, rerender } = render(field())
  expect(container.querySelector('.al-text-area')!.hasAttribute('data-resizable')).toBe(true)
  act(() => (container.querySelector('.al-character-counter') as HTMLElement).click())
  expect(document.activeElement).toBe(screen.getByRole('textbox'))
  act(() => (document.activeElement as HTMLElement).blur())
  rerender(field(true))
  expect(container.querySelector('.al-text-area')!.hasAttribute('data-resizable')).toBe(false)
  act(() => (container.querySelector('.al-character-counter') as HTMLElement).click())
  expect(document.activeElement).not.toBe(screen.getByRole('textbox'))
})

test('Text Area: a form reset brings back the defaultValue and its count', async () => {
  const { container } = render(
    <form>
      <TextAreaField name="message">
        <TextArea aria-label="Message" maxLength={200} defaultValue="Hello" />
      </TextAreaField>
    </form>,
  )
  const box = screen.getByRole('textbox') as HTMLTextAreaElement
  type(box, 'Hello world')
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('11 of 200 characters')
  await act(async () => container.querySelector('form')!.reset())
  await later()
  expect(box.value).toBe('Hello')
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('5 of 200 characters')
})

test('Text Area: a controlled value drives the count', () => {
  function Controlled() {
    const [text, setText] = useState('Invoices')
    return (
      <>
        <TextArea aria-label="Message" maxLength={200} value={text} onValueChange={setText} />
        <button type="button" onClick={() => setText('')}>Clear</button>
      </>
    )
  }
  const { container } = render(<Controlled />)
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('8 of 200 characters')
  act(() => screen.getByRole('button', { name: 'Clear' }).click())
  expect(container.querySelector('.al-character-counter-status')!.textContent).toBe('0 of 200 characters')
})

test("Text Area on its own: the caller's ref gets the textarea, object or function, and a press on the padding still focuses it", () => {
  const objectRef = { current: null as HTMLTextAreaElement | null }
  let fromFunction: HTMLTextAreaElement | null = null
  const { container } = render(
    <>
      <TextArea ref={objectRef} aria-label="Message" maxLength={200} />
      <TextArea ref={(el) => { fromFunction = el }} aria-label="Note" maxLength={200} />
    </>,
  )
  expect(objectRef.current).toBe(screen.getByRole('textbox', { name: 'Message' }))
  expect(fromFunction).toBe(screen.getByRole('textbox', { name: 'Note' }))
  act(() => (container.querySelector('.al-text-area') as HTMLElement).click())
  expect(document.activeElement).toBe(objectRef.current)
})
