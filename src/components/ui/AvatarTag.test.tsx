import { act, fireEvent, render, screen } from '@testing-library/react'
import { useRef, useState } from 'react'
import { expect, test, vi } from 'vitest'
import { Avatar } from './Avatar.tsx'
import { initialsOf } from './avatar-initials.ts'
import { Tag, type TagRemoveDetails } from './Tag.tsx'

test('Avatar initials: two letters from 40 up, one from 32 down; initials override the name', () => {
  expect(initialsOf('James Brown', 40)).toBe('JB')
  expect(initialsOf('james van der Brown', 80)).toBe('JB')
  expect(initialsOf('James Brown', 32)).toBe('J')
  expect(initialsOf('Cher', 56)).toBe('C')
  expect(initialsOf('James Brown', 56, 'xy')).toBe('XY')
  expect(initialsOf('James Brown', 20, 'xy')).toBe('X')
  expect(initialsOf(undefined, 80)).toBe('')
})

test('Avatar: named by the person and their statuses in words; picture, fallback and badges hidden', () => {
  const { container } = render(<Avatar name="Natalia Nowak" src="/n.webp" topStatus="verified" bottomStatus="away" />)
  const root = screen.getByRole('img', { name: 'Natalia Nowak, Verified, Away' })
  expect([root.dataset.size, root.dataset.color]).toEqual(['80', 'gray'])
  expect(container.querySelector('img')?.getAttribute('alt')).toBe('')
  expect(root.querySelector('.al-avatar-fallback')?.getAttribute('aria-hidden')).toBe('true')
  expect([...root.querySelectorAll('.al-avatar-status')].map((s) => s.getAttribute('aria-hidden'))).toEqual(['true', 'true'])
  // Said once: no visually hidden copy of the name.
  expect(root.textContent).not.toContain('Natalia')
})

test('Avatar: Company says the company’s name; no picture shows the initials, still named', () => {
  render(<Avatar name="Emma Wright" size={40} color="sky" bottomStatus="company" company={{ name: 'Synergy', logo: <svg /> }} />)
  const root = screen.getByRole('img', { name: 'Emma Wright, Synergy' })
  expect(root.querySelector('.al-avatar-initials')?.textContent).toBe('EW')
})

test('Avatar: no name and no status has no role or label, and shows the person icon', () => {
  const { container } = render(<Avatar />)
  const root = container.querySelector<HTMLElement>('.al-avatar')!
  expect([root.getAttribute('role'), root.getAttribute('aria-label')]).toEqual([null, null])
  expect(root.querySelector('.al-avatar-icon')).not.toBeNull()
})

test('Avatar: a blank name (spaces, as a form can send) is no name: no label, the person icon', () => {
  const { container } = render(<Avatar name="   " />)
  const root = container.querySelector<HTMLElement>('.al-avatar')!
  expect([root.getAttribute('role'), root.getAttribute('aria-label')]).toEqual([null, null])
  expect(root.querySelector('.al-avatar-icon')).not.toBeNull()
})

test('Avatar rendered as a button: named by the button, not as an image', () => {
  render(<Avatar name="Emma Wright" render={<button type="button" aria-label="Emma Wright’s profile" />} />)
  const button = screen.getByRole('button', { name: 'Emma Wright’s profile' })
  expect(button.classList.contains('al-avatar')).toBe(true)
  expect(button.getAttribute('role')).toBeNull()
  expect(screen.queryByRole('img')).toBeNull()
})

test('Avatar: a picture that fails keeps the fallback and the name', async () => {
  const status = vi.fn()
  const { container } = render(<Avatar name="Emma Wright" src="/missing.webp" onLoadingStatusChange={status} />)
  const img = container.querySelector('img')!
  await act(async () => {
    fireEvent.error(img)
  })
  expect(status).toHaveBeenLastCalledWith('error', expect.anything())
  const root = screen.getByRole('img', { name: 'Emma Wright' })
  expect(root.querySelector('.al-avatar-initials')?.textContent).toBe('EW')
})

test('Tag: without onRemove there is no button; with it, Remove is named "Remove <text>"', () => {
  const { rerender } = render(<Tag>Design</Tag>)
  expect(screen.queryByRole('button')).toBeNull()
  rerender(<Tag onRemove={() => {}}>Design</Tag>)
  expect(screen.getByRole('button', { name: 'Remove Design' })).toBeTruthy()
})

test('Tag: disabled disables Remove, and a press reports nothing', () => {
  const onRemove = vi.fn()
  const { container } = render(<Tag disabled onRemove={onRemove}>Design</Tag>)
  const button = screen.getByRole('button', { name: 'Remove Design' })
  expect((button as HTMLButtonElement).disabled).toBe(true)
  expect('disabled' in (container.querySelector<HTMLElement>('.al-tag')!.dataset)).toBe(true)
  fireEvent.click(button)
  expect(onRemove).not.toHaveBeenCalled()
})

test('Tag: Remove reports the text and a change with reason, source and cancel', () => {
  const onRemove = vi.fn<(text: string, details: TagRemoveDetails) => void>()
  render(<Tag onRemove={onRemove}>Research</Tag>)
  fireEvent.click(screen.getByRole('button', { name: 'Remove Research' }))
  expect(onRemove).toHaveBeenCalledTimes(1)
  const [text, details] = onRemove.mock.calls[0]
  expect(text).toBe('Research')
  expect(details.reason).toBe('remove-press')
  expect(typeof details.source).toBe('string')
  expect(typeof details.cancel).toBe('function')
  expect(details.event).toBeInstanceOf(MouseEvent)
})

function Filters({ start }: { start: string[] }) {
  const [tags, setTags] = useState(start)
  const field = useRef<HTMLDivElement>(null)
  return (
    <div ref={field} tabIndex={-1} aria-label="Filters" role="group">
      <ul>
        {tags.map((t) => (
          <li key={t}>
            <Tag onRemove={(text) => setTags((all) => all.filter((x) => x !== text))} fieldRef={field}>
              {t}
            </Tag>
          </li>
        ))}
      </ul>
    </div>
  )
}

const removeByKeyboard = async (name: string) => {
  const button = screen.getByRole('button', { name: `Remove ${name}` })
  await act(async () => {
    button.focus()
    fireEvent.click(button)
  })
  // Recovery runs after the tag leaves the page.
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0))
  })
}

test('Tag focus recovery: the next Remove, then the one before, then the field', async () => {
  render(<Filters start={['Design', 'Research', 'Marketing', 'Sales']} />)
  await removeByKeyboard('Research')
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Remove Marketing' }))
  await removeByKeyboard('Sales')
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Remove Marketing' }))
  await removeByKeyboard('Marketing')
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Remove Design' }))
  await removeByKeyboard('Design')
  expect(document.activeElement).toBe(screen.getByRole('group', { name: 'Filters' }))
})
