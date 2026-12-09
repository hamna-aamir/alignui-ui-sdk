import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { CharacterCounterPage } from './CharacterCounterPage.tsx'

test('Every state: the table sits in the docs table scroller, so grown text scrolls it, not the page', () => {
  const { container } = render(<CharacterCounterPage />)
  const table = container.querySelector('.ccn-table')!
  expect(table.parentElement!.classList.contains('dp-table-wrap')).toBe(true)
})
