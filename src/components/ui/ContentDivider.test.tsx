import { render } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, expect, test } from 'vitest'
import { Button } from './Button.tsx'
import { ButtonGroup, ButtonGroupItem } from './ButtonGroup.tsx'
import { ContentDivider, ContentDividerPicture } from './ContentDivider.tsx'

const root = (ui: React.ReactElement) => render(ui).container.firstElementChild as HTMLElement

test('ContentDivider: Line by default and Line Spacing are a horizontal separator that takes no focus; decorative gives role none', () => {
  const line = root(<ContentDivider />)
  expect([line.className, line.dataset.type, line.getAttribute('role'), line.getAttribute('aria-orientation')]).toEqual(['al-content-divider', 'line', 'separator', 'horizontal'])
  expect(line.tabIndex).toBe(-1)
  expect(root(<ContentDivider type="line-spacing" />).getAttribute('role')).toBe('separator')
  expect(root(<ContentDivider decorative />).getAttribute('role')).toBe('none')
  expect(root(<ContentDivider type="line-spacing" decorative />).getAttribute('role')).toBe('none')
})

test('ContentDivider: Text & Line reads its words between two decorative lines; Text and Solid Text are the words alone', () => {
  const tl = root(<ContentDivider type="text-line">Or</ContentDivider>)
  expect([...tl.children].map((c) => c.className)).toEqual(['al-content-divider-line', 'al-content-divider-text', 'al-content-divider-line'])
  expect([...tl.querySelectorAll('.al-content-divider-line')].map((l) => l.getAttribute('role'))).toEqual(['none', 'none'])
  expect(tl.getAttribute('role')).toBeNull()
  expect(tl.textContent).toBe('Or')
  for (const type of ['text', 'solid-text'] as const) {
    const t = root(<ContentDivider type={type}>Saved recipients</ContentDivider>)
    expect([t.dataset.type, t.children.length, t.firstElementChild!.className, t.textContent]).toEqual([type, 1, 'al-content-divider-text', 'Saved recipients'])
    expect(t.querySelector('[role]')).toBeNull()
  }
})

test('ContentDivider: a button type holds the caller’s Button between two decorative lines; id, className and ref reach the outer element', () => {
  const ref = createRef<HTMLDivElement>()
  const d = root(
    <ContentDivider type="text-button" id="more" className="x" ref={ref}>
      <Button kind="neutral" variant="stroke" size="x-small">Add</Button>
    </ContentDivider>,
  )
  expect([d.id, d.className, ref.current]).toEqual(['more', 'al-content-divider x', d])
  expect([...d.children].map((c) => c.getAttribute('role') ?? c.tagName)).toEqual(['none', 'BUTTON', 'none'])
  const lineRef = createRef<HTMLDivElement>()
  const line = root(<ContentDivider ref={lineRef} />)
  expect(lineRef.current).toBe(line)
})

test('ContentDividerPicture: the same classes with no roles, for docs pictures only', () => {
  const p = root(<ContentDividerPicture type="text-line" data-check="text">Or</ContentDividerPicture>)
  expect(p.className).toBe('al-content-divider')
  expect(p.querySelector('[role]')).toBeNull()
  expect(p.querySelector('.al-content-divider-text')!.getAttribute('data-check')).toBe('text')
})

/* jsdom lays nothing out, so each button's row is given by data-row through offsetTop. */
const offsetTop = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetTop')!
afterEach(() => Object.defineProperty(HTMLElement.prototype, 'offsetTop', offsetTop))

const group = (rows: number[], type: 'text-button-group' | 'text-button' = 'text-button-group') => {
  Object.defineProperty(HTMLElement.prototype, 'offsetTop', { configurable: true, get(this: HTMLElement) { return Number(this.dataset.row ?? 0) * 32 } })
  const d = root(
    <ContentDivider type={type}>
      <ButtonGroup size="x-small" aria-label="Actions">
        {rows.map((r, i) => <ButtonGroupItem key={i} data-row={r}>Button</ButtonGroupItem>)}
      </ButtonGroup>
    </ContentDivider>,
  )
  const g = d.querySelector<HTMLElement>('.al-button-group')!
  const marks = [...g.querySelectorAll<HTMLElement>('.al-button-group-item')].map((b) => ['top', 'bottom', 'start', 'end'].filter((m) => b.hasAttribute(`data-wrap-${m}`)).join(' '))
  return { wrapped: g.hasAttribute('data-wrapped'), marks }
}

test('ContentDivider: a Button Group on one row is left as built: no marks', () => {
  expect(group([0, 0, 0])).toEqual({ wrapped: false, marks: ['', '', ''] })
})

test('ContentDivider: a wrapped Button Group marks the box’s corners and rows (2 + 1, then three rows)', () => {
  expect(group([0, 0, 1])).toEqual({ wrapped: true, marks: ['top start', 'top end', 'bottom start end'] })
  expect(group([0, 1, 2])).toEqual({ wrapped: true, marks: ['top start end', 'start end', 'bottom start end'] })
})

test('ContentDivider: only the two group types mark a wrapped group', () => {
  expect(group([0, 0, 1], 'text-button')).toEqual({ wrapped: false, marks: ['', '', ''] })
})
