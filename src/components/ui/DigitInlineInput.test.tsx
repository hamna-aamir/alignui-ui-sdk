import { act, fireEvent, render, screen } from '@testing-library/react'
import { createAgent } from '@ui-sdk/react/agent'
import { createInputController } from '@ui-sdk/react/input'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { DigitBoxPicture, DigitInput } from './DigitInput.tsx'
import { InlineInput } from './InlineInput.tsx'

const later = () => act(async () => new Promise((r) => setTimeout(r, 20)))
const type = (input: HTMLElement, value: string) => act(() => fireEvent.input(input, { target: { value } }))

// ── Digit Input ──

test('Digit Input: 4 boxes by default, maxLength boxes when set; one textbox with its name', () => {
  const { container, rerender } = render(<DigitInput aria-label="Verification code" />)
  expect(container.querySelectorAll('.al-digit-input-box')).toHaveLength(4)
  expect(screen.getAllByRole('textbox')).toHaveLength(1)
  expect(screen.getByRole('textbox', { name: 'Verification code' }).getAttribute('autocomplete')).toBe('one-time-code')
  rerender(<DigitInput aria-label="Verification code" maxLength={6} />)
  expect(container.querySelectorAll('.al-digit-input-box')).toHaveLength(6)
})

test('Digit Input: invalid sets aria-invalid; without it there is none', () => {
  const { rerender } = render(<DigitInput aria-label="Code" />)
  expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBeNull()
  rerender(<DigitInput aria-label="Code" invalid />)
  expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('true')
})

test('Digit Input: digits only ("4a7" gives "47"); onValueCommit runs once, with the whole code, when every box is filled', () => {
  const commit = vi.fn()
  render(<DigitInput aria-label="Code" onValueCommit={commit} />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  // Typed key by key: each keystroke's text lands, then UI SDK cleans the field.
  for (const key of ['4', 'a', '7']) type(input, input.value + key)
  expect(input.value).toBe('47')
  expect(commit).not.toHaveBeenCalled()
  type(input, '4709')
  expect(input.value).toBe('4709')
  expect(commit).toHaveBeenCalledTimes(1)
  expect(commit.mock.calls[0][0]).toBe('4709')
})

test('Digit Input: disabled leaves the tab order', () => {
  render(<DigitInput aria-label="Code" disabled />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  expect(input.disabled || input.tabIndex < 0).toBe(true)
})

test('Digit Input: hover marks the box under a mouse pointer only, never for touch, and clears on leave', () => {
  const { container } = render(<DigitInput aria-label="Code" />)
  const boxes = [...container.querySelectorAll<HTMLElement>('.al-digit-input-box')]
  boxes.forEach((box, i) => {
    box.getBoundingClientRect = () => ({ left: i * 100, right: i * 100 + 90, top: 0, bottom: 64, width: 90, height: 64, x: i * 100, y: 0, toJSON() {} })
  })
  const root = container.querySelector('.al-digit-input')!
  const hovered = () => boxes.map((b) => b.hasAttribute('data-hover'))
  act(() => fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 150, clientY: 30 }))
  expect(hovered()).toEqual([false, true, false, false])
  act(() => fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 95, clientY: 30 }))
  expect(hovered()).toEqual([false, false, false, false])
  act(() => fireEvent.pointerMove(root, { pointerType: 'mouse', clientX: 350, clientY: 30 }))
  expect(hovered()).toEqual([false, false, false, true])
  act(() => fireEvent.pointerLeave(root, { pointerType: 'mouse' }))
  expect(hovered()).toEqual([false, false, false, false])
  act(() => fireEvent.pointerMove(root, { pointerType: 'touch', clientX: 150, clientY: 30 }))
  expect(hovered()).toEqual([false, false, false, false])
})

test('Digit Box Picture: a span with no role, no focus, and its state in data attributes', () => {
  const { container } = render(<DigitBoxPicture state="focus" />)
  const box = container.firstElementChild as HTMLElement
  expect(box.tagName).toBe('SPAN')
  expect([box.getAttribute('role'), box.getAttribute('tabindex')]).toEqual([null, null])
  expect([box.dataset.preview, box.hasAttribute('data-active'), box.hasAttribute('data-fake-caret')]).toEqual(['focus', true, true])
})

test('Digit Input: the agent bridge finds it by name, fills it, reads the code as redacted, and clears it', async () => {
  const agent = createAgent()
  render(<DigitInput aria-label="Verification code" />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  const entry = () => agent.snapshot().find((c: { label?: string }) => c.label === 'Verification code') as { actions: string[]; state?: unknown } | undefined
  expect(entry()?.actions).toEqual(expect.arrayContaining(['setValue', 'clear']))
  await act(() => agent.act({ steps: [{ ref: 'Verification code', action: 'setValue', args: ['12-34'] }] }))
  expect(input.value).toBe('1234')
  expect(JSON.stringify(entry())).toContain('[redacted]')
  expect(JSON.stringify(entry())).not.toContain('1234')
  await act(() => agent.act({ steps: [{ ref: 'Verification code', action: 'clear' }] }))
  expect(input.value).toBe('')
})

// ── Inline Input ──

test('Inline Input: focus starts editing, with Cancel and Save; the pencil is hidden and not focusable', () => {
  const { container } = render(<InlineInput aria-label="Full name" defaultValue="James Brown" />)
  const root = container.querySelector<HTMLElement>('.al-inline-input')!
  const pencil = root.querySelector('.al-inline-input-edit')!
  expect(pencil.getAttribute('aria-hidden')).toBe('true')
  expect(pencil.querySelector('button, [tabindex]')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()
  act(() => screen.getByRole('textbox', { name: 'Full name' }).focus())
  expect(root.hasAttribute('data-editing')).toBe(true)
  expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual(['Cancel', 'Save'])
  expect(root.querySelector('.al-inline-input-edit')).toBeNull()
})

test('Inline Input: Enter saves once, keeps focus, and does not submit the form around it', () => {
  const commit = vi.fn()
  const submit = vi.fn((e: React.FormEvent) => e.preventDefault())
  const { container } = render(<form onSubmit={submit}><InlineInput aria-label="Name" defaultValue="Ann" onValueCommit={commit} /></form>)
  const input = screen.getByRole('textbox')
  act(() => input.focus())
  type(input, 'Ann Lee')
  // jsdom never submits on Enter; a browser does unless the Enter's default is prevented, so check that.
  let notPrevented = true
  act(() => { notPrevented = fireEvent.keyDown(input, { key: 'Enter' }) })
  expect(notPrevented).toBe(false)
  expect(commit).toHaveBeenCalledTimes(1)
  expect(commit).toHaveBeenCalledWith('Ann Lee')
  expect(document.activeElement).toBe(input)
  expect(container.querySelector('.al-inline-input')!.hasAttribute('data-editing')).toBe(false)
  expect(submit).not.toHaveBeenCalled()
})

test('Inline Input: Esc puts the old text back through onValueChange, never commits, and a parent never hears that Esc', () => {
  const commit = vi.fn()
  const change = vi.fn()
  const parentKey = vi.fn()
  render(<div onKeyDown={parentKey}><InlineInput aria-label="Name" defaultValue="Ann" onValueChange={change} onValueCommit={commit} /></div>)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  act(() => input.focus())
  type(input, 'Zed')
  act(() => fireEvent.keyDown(input, { key: 'Escape' }))
  expect(input.value).toBe('Ann')
  expect(change).toHaveBeenLastCalledWith('Ann')
  expect(commit).not.toHaveBeenCalled()
  expect(parentKey).not.toHaveBeenCalled()
  expect(document.activeElement).toBe(input)
})

test("Inline Input: a caller's onKeyDown runs first; its preventDefault stops Enter saving", () => {
  const commit = vi.fn()
  render(<InlineInput aria-label="Name" defaultValue="Ann" onValueCommit={commit} onKeyDown={(e) => e.preventDefault()} />)
  const input = screen.getByRole('textbox')
  act(() => input.focus())
  type(input, 'Bo')
  act(() => fireEvent.keyDown(input, { key: 'Enter' }))
  expect(commit).not.toHaveBeenCalled()
})

test('Inline Input: Save and Cancel clicks end the edit and keep focus; Save with the text unchanged commits nothing', () => {
  const commit = vi.fn()
  const { container } = render(<InlineInput aria-label="Name" defaultValue="Ann" onValueCommit={commit} />)
  const root = container.querySelector('.al-inline-input')!
  const input = screen.getByRole<HTMLInputElement>('textbox')
  act(() => input.focus())
  act(() => screen.getByRole('button', { name: 'Save' }).click())
  expect(commit).not.toHaveBeenCalled()
  expect(root.hasAttribute('data-editing')).toBe(false)
  expect(document.activeElement).toBe(input)
  // A new edit by pointer press, then Save with changed text.
  act(() => fireEvent.pointerDown(input))
  type(input, 'Ann Lee')
  act(() => screen.getByRole('button', { name: 'Save' }).click())
  expect(commit).toHaveBeenCalledExactlyOnceWith('Ann Lee')
  expect(document.activeElement).toBe(input)
  // Cancel: the old text back, no commit, focus kept.
  act(() => fireEvent.pointerDown(input))
  type(input, 'Nope')
  act(() => screen.getByRole('button', { name: 'Cancel' }).click())
  expect(input.value).toBe('Ann Lee')
  expect(commit).toHaveBeenCalledTimes(1)
  expect(document.activeElement).toBe(input)
  expect(root.hasAttribute('data-editing')).toBe(false)
  // A mouse press on Save or Cancel never takes focus from the field (its default is prevented).
  act(() => fireEvent.pointerDown(input))
  for (const name of ['Save', 'Cancel']) expect(fireEvent.pointerDown(screen.getByRole('button', { name }))).toBe(false)
  // Keyboard: Tab to Cancel and press it; focus comes back to the field.
  type(input, 'Tabbed')
  act(() => screen.getByRole('button', { name: 'Cancel' }).focus())
  act(() => screen.getByRole('button', { name: 'Cancel' }).click())
  expect(input.value).toBe('Ann Lee')
  expect(document.activeElement).toBe(input)
})

test('Inline Input: leaving the field commits changed text; moving focus to Cancel or Save does not', () => {
  const commit = vi.fn()
  render(<><InlineInput aria-label="Name" defaultValue="Ann" onValueCommit={commit} /><button>Elsewhere</button></>)
  const input = screen.getByRole('textbox')
  act(() => input.focus())
  type(input, 'Ann Lee')
  act(() => screen.getByRole('button', { name: 'Save' }).focus())
  expect(commit).not.toHaveBeenCalled()
  act(() => screen.getByRole('button', { name: 'Cancel' }).focus())
  expect(commit).not.toHaveBeenCalled()
  act(() => screen.getByRole('button', { name: 'Elsewhere' }).focus())
  expect(commit).toHaveBeenCalledExactlyOnceWith('Ann Lee')
})

test('Inline Input: a controller change while nobody edits is saved at once; during an edit only Save saves it', () => {
  const commit = vi.fn()
  const controller = createInputController()
  const { container } = render(<InlineInput aria-label="Name" defaultValue="Ann" controller={controller} onValueCommit={commit} />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  act(() => { controller.setValue('Ann Lee') })
  expect(input.value).toBe('Ann Lee')
  expect(commit).toHaveBeenCalledExactlyOnceWith('Ann Lee')
  act(() => fireEvent.pointerDown(input))
  expect(container.querySelector('.al-inline-input')!.hasAttribute('data-editing')).toBe(true)
  act(() => { controller.setValue('Ann Lee Two') })
  expect(commit).toHaveBeenCalledTimes(1)
  act(() => screen.getByRole('button', { name: 'Save' }).click())
  expect(commit).toHaveBeenLastCalledWith('Ann Lee Two')
  expect(commit).toHaveBeenCalledTimes(2)
})

test('Inline Input: the agent bridge sets the text while idle and it is saved; mid-edit it waits for Save', async () => {
  const agent = createAgent()
  const commit = vi.fn()
  render(<InlineInput aria-label="Full name" defaultValue="James Brown" onValueCommit={commit} />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  await act(() => agent.act({ steps: [{ ref: 'Full name', action: 'setValue', args: ['Ann Lee'] }] }))
  expect(input.value).toBe('Ann Lee')
  expect(commit).toHaveBeenCalledExactlyOnceWith('Ann Lee')
  act(() => fireEvent.pointerDown(input))
  await act(() => agent.act({ steps: [{ ref: 'Full name', action: 'setValue', args: ['Zed'] }] }))
  expect(commit).toHaveBeenCalledTimes(1)
  act(() => screen.getByRole('button', { name: 'Cancel' }).click())
  expect(input.value).toBe('Ann Lee')
  expect(commit).toHaveBeenCalledTimes(1)
})

/* The five reset cases (spikes/T-013/r4/reset-out.json): a form reset ends the edit, never commits, and follows UI SDK's Input. */
function Controlled({ start, defaultValue, onChange, onCommit }: { start: string; defaultValue?: string; onChange: (v: string) => void; onCommit: (v: string) => void }) {
  const [value, setValue] = useState(start)
  return <InlineInput aria-label="Name" value={value} defaultValue={defaultValue} onValueChange={(v) => { setValue(v); onChange(v) }} onValueCommit={onCommit} />
}

const resetCases = [
  { name: 'uncontrolled with a defaultValue → the defaultValue', ui: (c: (v: string) => void, k: (v: string) => void) => <InlineInput aria-label="Name" defaultValue="James Brown" onValueChange={c} onValueCommit={k} />, after: 'James Brown', changed: true },
  { name: "uncontrolled with none → ''", ui: (c: (v: string) => void, k: (v: string) => void) => <InlineInput aria-label="Name" onValueChange={c} onValueCommit={k} />, after: '', changed: true },
  { name: 'controlled with none → its text kept, no onValueChange', ui: (c: (v: string) => void, k: (v: string) => void) => <Controlled start="" onChange={c} onCommit={k} />, after: 'Typed', changed: false },
  { name: 'controlled with a defaultValue → the defaultValue through onValueChange', ui: (c: (v: string) => void, k: (v: string) => void) => <Controlled start="" defaultValue="Start" onChange={c} onCommit={k} />, after: 'Start', changed: true },
]

test.each(resetCases)('Inline Input form reset: $name; the edit ends, nothing is committed, not even on leaving', async ({ ui, after, changed }) => {
  const change = vi.fn()
  const commit = vi.fn()
  const { container } = render(<form onSubmit={(e) => e.preventDefault()}>{ui(change, commit)}<button type="button">Elsewhere</button></form>)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  act(() => input.focus())
  type(input, 'Typed')
  change.mockClear()
  act(() => { container.querySelector('form')!.reset() })
  await later()
  expect(input.value).toBe(after)
  expect(container.querySelector('.al-inline-input')!.hasAttribute('data-editing')).toBe(false)
  if (changed) expect(change).toHaveBeenLastCalledWith(after)
  else expect(change).not.toHaveBeenCalled()
  expect(commit).not.toHaveBeenCalled()
  // Leaving after the reset commits nothing either: the reset ended the edit.
  act(() => screen.getByRole('button', { name: 'Elsewhere' }).focus())
  await later()
  expect(commit).not.toHaveBeenCalled()
})

test("Inline Input: a caller's onPointerDown, onBeforeInput and aria-invalid pass through, and the edit still starts", () => {
  const pointerDown = vi.fn()
  const beforeInput = vi.fn()
  const { container, rerender } = render(<InlineInput aria-label="Name" defaultValue="Ann" onPointerDown={pointerDown} onBeforeInput={beforeInput} aria-invalid />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  const group = container.querySelector('.al-inline-input')!
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(group.hasAttribute('data-invalid')).toBe(true)
  act(() => { fireEvent.pointerDown(input) })
  expect(pointerDown).toHaveBeenCalledTimes(1)
  expect(group.hasAttribute('data-editing')).toBe(true)
  act(() => { fireEvent.keyDown(input, { key: 'Escape' }) })
  expect(group.hasAttribute('data-editing')).toBe(false)
  // React builds onBeforeInput from keypress where the browser has no TextEvent (jsdom).
  act(() => { fireEvent.keyPress(input, { key: 'b', charCode: 98, which: 98 }) })
  expect(beforeInput).toHaveBeenCalledTimes(1)
  expect(group.hasAttribute('data-editing')).toBe(true)
  rerender(<InlineInput aria-label="Name" defaultValue="Ann" aria-invalid={false} />)
  expect(input.getAttribute('aria-invalid')).not.toBe('true')
  expect(group.hasAttribute('data-invalid')).toBe(false)
})

test('Inline Input form reset: a cancelled reset changes nothing, and an open edit stays open', async () => {
  const change = vi.fn()
  const commit = vi.fn()
  const { container } = render(<form onReset={(e) => e.preventDefault()}><InlineInput aria-label="Name" defaultValue="Start" onValueChange={change} onValueCommit={commit} /></form>)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  act(() => input.focus())
  type(input, 'Typed')
  change.mockClear()
  act(() => { container.querySelector('form')!.reset() })
  await later()
  expect(input.value).toBe('Typed')
  expect(change).not.toHaveBeenCalled()
  expect(commit).not.toHaveBeenCalled()
  expect(container.querySelector('.al-inline-input')!.hasAttribute('data-editing')).toBe(true)
})

test('Inline Input: read-only never edits and has no pencil, but stays focusable', () => {
  const commit = vi.fn()
  const { container } = render(<InlineInput aria-label="Name" defaultValue="Fixed" readOnly onValueCommit={commit} />)
  const root = container.querySelector('.al-inline-input')!
  const input = screen.getByRole<HTMLInputElement>('textbox')
  expect(root.querySelector('.al-inline-input-edit')).toBeNull()
  expect(root.hasAttribute('data-readonly')).toBe(true)
  act(() => input.focus())
  expect(root.hasAttribute('data-editing')).toBe(false)
  act(() => fireEvent.pointerDown(input))
  expect(root.hasAttribute('data-editing')).toBe(false)
  expect(screen.queryByRole('button')).toBeNull()
  act(() => fireEvent.keyDown(input, { key: 'Enter' }))
  expect(document.activeElement).toBe(input)
  expect(input.value).toBe('Fixed')
  expect(commit).not.toHaveBeenCalled()
})

test('Inline Input with buttons off: no pencil, Cancel or Save, but Enter saves and Esc cancels', () => {
  const commit = vi.fn()
  const { container } = render(<InlineInput aria-label="Name" defaultValue="Ann" buttons={false} onValueCommit={commit} />)
  const input = screen.getByRole<HTMLInputElement>('textbox')
  expect(container.querySelector('.al-inline-input-edit')).toBeNull()
  act(() => input.focus())
  expect(screen.queryByRole('button')).toBeNull()
  type(input, 'Bo')
  act(() => fireEvent.keyDown(input, { key: 'Enter' }))
  expect(commit).toHaveBeenCalledExactlyOnceWith('Bo')
  act(() => fireEvent.pointerDown(input))
  type(input, 'Cy')
  act(() => fireEvent.keyDown(input, { key: 'Escape' }))
  expect(input.value).toBe('Bo')
  expect(commit).toHaveBeenCalledTimes(1)
})

test('Inline Input disabled: no edit, out of the tab order, pencil in the disabled look', () => {
  const { container } = render(<InlineInput aria-label="Name" defaultValue="Ann" disabled />)
  const root = container.querySelector('.al-inline-input')!
  const input = screen.getByRole<HTMLInputElement>('textbox')
  expect(input.disabled).toBe(true)
  act(() => fireEvent.pointerDown(input))
  act(() => fireEvent.pointerDown(root.querySelector('.al-inline-input-edit')!))
  expect(root.hasAttribute('data-editing')).toBe(false)
  expect(root.querySelector('.al-inline-input-edit [data-disabled]')).not.toBeNull()
})

test('Inline Input: the type asks for a name', () => {
  // @ts-expect-error aria-label or aria-labelledby is required
  render(<InlineInput defaultValue="Ann" />)
  render(<InlineInput aria-labelledby="x" />)
})
