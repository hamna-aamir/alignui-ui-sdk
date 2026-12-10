import { createTokenInputController } from '@ui-sdk/react/token-input'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { CounterInput, CounterInputPicture } from './CounterInput.tsx'
import { HintText } from './HintText.tsx'
import { Label } from './Label.tsx'
import { TagInput, TagInputPicture } from './TagInput.tsx'
import tagInputCss from './tag-input.css?raw'
import { TextInputField } from './TextInput.tsx'

const later = () => act(async () => new Promise((r) => setTimeout(r, 20)))
const describedBy = (el: HTMLElement) => (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id))
const tagLabels = (root: ParentNode) => [...root.querySelectorAll('.al-tag-input-tag .al-tag-label')].map((t) => t.textContent)

// ── Tag Input ──

test('Tag Input on its own: the ref and aria-label go to the editor, the element that takes focus; its tags are the Tag, Stroke, with a cross', () => {
  const ref = { current: null as HTMLDivElement | null }
  const { container } = render(<TagInput ref={ref} aria-label="Cities" defaultValue={['Berlin', 'London']} />)
  const editor = screen.getByRole('textbox', { name: 'Cities' })
  expect(ref.current).toBe(editor)
  expect(editor.classList.contains('al-tag-input-editor')).toBe(true)
  expect(container.querySelector('.al-tag-input')!.hasAttribute('aria-label')).toBe(false)
  expect(tagLabels(container)).toEqual(['Berlin', 'London'])
  const tag = container.querySelector('.al-tag-input-tag')!
  expect(tag.classList.contains('al-tag')).toBe(true)
  expect(tag.getAttribute('data-variant')).toBe('stroke')
  expect(tag.querySelector('.al-tag-remove svg')).not.toBeNull()
})

test('Tag Input in a field: the Label names the editor, the Hint Text describes it, and the field sets its error and disabled', () => {
  const { unmount } = render(
    <TextInputField name="cities" invalid>
      <Label>Cities</Label>
      <TagInput />
      <HintText>Type a city and press Enter.</HintText>
    </TextInputField>,
  )
  const editor = screen.getByRole('textbox', { name: 'Cities' })
  expect(describedBy(editor).map((el) => el?.textContent)).toContain('Type a city and press Enter.')
  expect(editor.getAttribute('aria-invalid')).toBe('true')
  unmount()
  render(
    <TextInputField name="cities" disabled>
      <Label>Cities</Label>
      <TagInput defaultValue={['Berlin']} />
      <HintText>Type a city and press Enter.</HintText>
    </TextInputField>,
  )
  expect(screen.getByRole('textbox', { name: 'Cities' }).hasAttribute('data-disabled')).toBe(true)
  // UI SDK marks the remove part; tag-input.css hides it on that mark.
  expect(document.querySelector('.al-tag-remove')!.hasAttribute('data-disabled')).toBe(true)
})

test('Tag Input: Enter turns the typed text into a tag where it stands (a comma stays text), and is default-prevented so a form is not sent', async () => {
  const controller = createTokenInputController()
  const onValueChange = vi.fn()
  const { container } = render(<TagInput aria-label="Cities" controller={controller} defaultValue={['Berlin']} onValueChange={onValueChange} />)
  act(() => { controller.insert('Rome, Milan', { at: 'end' }) })
  expect(onValueChange).not.toHaveBeenCalled()
  const editor = screen.getByRole('textbox', { name: 'Cities' })
  expect(fireEvent.keyDown(editor, { key: 'Enter' })).toBe(false)
  await later()
  expect(tagLabels(container)).toEqual(['Berlin', 'Rome, Milan'])
  expect(onValueChange).toHaveBeenLastCalledWith(['Berlin', 'Rome, Milan'], expect.anything())
})

test('Tag Input: text with new lines makes one tag a line, trimmed, empty lines dropped', async () => {
  const controller = createTokenInputController()
  const { container } = render(<TagInput aria-label="Cities" controller={controller} />)
  act(() => { controller.insert(' Rome \n\nParis', { at: 'end' }) })
  fireEvent.keyDown(screen.getByRole('textbox', { name: 'Cities' }), { key: 'Enter' })
  await later()
  expect(tagLabels(container)).toEqual(['Rome', 'Paris'])
  expect(controller.getValue().some((s) => typeof s === 'string' && s.trim())).toBe(false)
})

test("Tag Input: a tag's cross removes it and onValueChange gets the tags left", async () => {
  const onValueChange = vi.fn()
  const { container } = render(<TagInput aria-label="Cities" defaultValue={['Berlin', 'London']} onValueChange={onValueChange} />)
  act(() => (container.querySelector('.al-tag-remove') as HTMLElement).click())
  await later()
  expect(tagLabels(container)).toEqual(['London'])
  expect(onValueChange).toHaveBeenLastCalledWith(['London'], expect.anything())
})

test("Tag Input controlled: a change the caller takes shows; one it doesn't take is put back", async () => {
  function Taken() {
    const [tags, setTags] = useState(['Berlin', 'London'])
    return <TagInput aria-label="Taken" value={tags} onValueChange={setTags} />
  }
  const { container } = render(
    <>
      <Taken />
      <TagInput aria-label="Fixed" value={['Paris', 'Rome']} />
    </>,
  )
  const [taken, fixed] = [...container.querySelectorAll('.al-tag-input')]
  act(() => (taken.querySelector('.al-tag-remove') as HTMLElement).click())
  act(() => (fixed.querySelector('.al-tag-remove') as HTMLElement).click())
  await later()
  expect(tagLabels(taken)).toEqual(['London'])
  expect(tagLabels(fixed)).toEqual(['Paris', 'Rome'])
})

test('Tag Input in a form submits under its name as Token Input codec text', () => {
  const { container } = render(
    <form>
      <TagInput aria-label="Cities" name="cities" defaultValue={['Berlin']} />
    </form>,
  )
  expect(new FormData(container.querySelector('form')!).get('cities')).toBe('[@Berlin](tag:Berlin)')
})

test("Tag Input picture: spans only, no focus stop; a disabled picture's tags have no cross", () => {
  const { container } = render(
    <>
      <TagInputPicture state="filled" tags={['Berlin']} text="Add tags..." />
      <TagInputPicture state="disabled" tags={['Berlin']} text="Add tags..." />
    </>,
  )
  const [filled, disabled] = [...container.querySelectorAll('.al-tag-input')]
  expect(container.querySelector('[tabindex], [contenteditable], input, button')).toBeNull()
  expect(filled.querySelector('.al-tag-remove, [data-dismiss]')).not.toBeNull()
  expect(disabled.hasAttribute('data-disabled')).toBe(true)
  expect(disabled.querySelector('.al-tag-remove')).toBeNull()
})

// ── Counter Input ──

test('Counter Input on its own: the ref and aria-label go to the number field; the steps are Compact Buttons named Decrease and Increase, out of the tab order', () => {
  const ref = { current: null as HTMLInputElement | null }
  render(<CounterInput ref={ref} aria-label="Guests" defaultValue={2} />)
  const input = screen.getByRole('textbox', { name: 'Guests' }) as HTMLInputElement
  expect(ref.current).toBe(input)
  expect(input.value).toBe('2')
  for (const name of ['Decrease', 'Increase']) {
    const step = screen.getByRole('button', { name })
    expect(step.classList.contains('al-compact-button')).toBe(true)
    expect(step.getAttribute('data-variant')).toBe('ghost')
    expect(step.getAttribute('data-size')).toBe('large')
    expect(step.tabIndex).toBe(-1)
    expect(step.getAttribute('aria-controls')).toBe(input.id)
  }
})

test('Counter Input: the buttons and arrow keys step by 1, and the button at a limit turns off', async () => {
  const onValueChange = vi.fn()
  render(<CounterInput aria-label="Guests" defaultValue={7} min={1} max={8} onValueChange={onValueChange} />)
  const input = screen.getByRole('textbox', { name: 'Guests' }) as HTMLInputElement
  const increase = screen.getByRole('button', { name: 'Increase' })
  act(() => { fireEvent.pointerDown(increase, { button: 0, pointerType: 'mouse' }); fireEvent.pointerUp(increase); increase.click() })
  await later()
  expect(input.value).toBe('8')
  expect(onValueChange).toHaveBeenLastCalledWith(8, expect.anything())
  expect(increase.hasAttribute('data-disabled') || (increase as HTMLButtonElement).disabled).toBe(true)
  act(() => input.focus())
  fireEvent.keyDown(input, { key: 'ArrowDown' })
  await later()
  expect(input.value).toBe('7')
})

test('Counter Input in a field: the Label names the number field, the Hint Text describes it, and the field sets its error and disabled', () => {
  const { rerender } = render(
    <TextInputField name="guests" invalid>
      <Label>Guests</Label>
      <CounterInput defaultValue={2} decrementLabel="Fewer guests" />
      <HintText>Tables seat between 1 and 8 guests.</HintText>
    </TextInputField>,
  )
  const input = screen.getByRole('textbox', { name: 'Guests' })
  expect(describedBy(input).map((el) => el?.textContent)).toContain('Tables seat between 1 and 8 guests.')
  expect(input.getAttribute('aria-invalid')).toBe('true')
  expect(screen.getByRole('button', { name: 'Fewer guests' })).toBeTruthy()
  rerender(
    <TextInputField name="guests" disabled>
      <Label>Guests</Label>
      <CounterInput defaultValue={2} />
    </TextInputField>,
  )
  expect((screen.getByRole('textbox', { name: 'Guests' }) as HTMLInputElement).disabled).toBe(true)
})

test('Counter Input picture: spans only; atMin turns the minus off', () => {
  const { container } = render(<CounterInputPicture state="filled" text="1" atMin />)
  expect(container.querySelector('[tabindex], input, button')).toBeNull()
  const steps = container.querySelectorAll('.al-compact-button')
  expect(steps).toHaveLength(2)
  expect(steps[0].hasAttribute('data-disabled')).toBe(true)
  expect(steps[1].hasAttribute('data-disabled')).toBe(false)
})

test("Tag Input: a selected tag takes the Tag's Active look when UI SDK marks only its host", () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(tagInputCss)
  const active = [...sheet.cssRules].filter((r): r is CSSStyleRule => r instanceof CSSStyleRule && r.style.getPropertyValue('--_stroke').includes('--stroke-strong-950'))
  expect(active.length).toBe(1)
  const { container } = render(<TagInput aria-label="Cities" defaultValue={['Berlin', 'London']} />)
  const hosts = container.querySelectorAll('[data-slot="token-input-host"]')
  hosts[1].setAttribute('data-selected', '')
  const [berlin, london] = [...container.querySelectorAll('.al-tag')]
  expect(london.matches(active[0].selectorText)).toBe(true)
  expect(berlin.matches(active[0].selectorText)).toBe(false)
})

test("Tag Input holds UI SDK's touch target to each cross (position: relative), so a tap in the box doesn't remove the last tag", () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(tagInputCss)
  const remove = [...sheet.cssRules].find((r): r is CSSStyleRule => r instanceof CSSStyleRule && r.selectorText === '.al-tag-input .al-tag-remove')
  expect(remove?.style.position).toBe('relative')
})
