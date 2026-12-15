import { render } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { RadioLabelPage } from '../radio-label/RadioLabelPage.tsx'
import { RadioPage } from './RadioPage.tsx'

afterEach(() => vi.restoreAllMocks())

test('the Radio and Radio Label pages render with no console error, open with nothing chosen, and no picture can be pressed or focused', () => {
  const error = vi.spyOn(console, 'error')
  for (const Page of [RadioPage, RadioLabelPage]) {
    const { container, unmount } = render(<Page />)
    expect(error).not.toHaveBeenCalled()
    const pictures = container.querySelectorAll('[role="img"]')
    expect(pictures.length).toBeGreaterThan(7)
    // The picture itself as well as what it holds.
    for (const picture of pictures) expect([picture, ...picture.querySelectorAll('*')].filter((e) => e.matches('button, a, input, [tabindex]'))).toHaveLength(0)
    // The Playground's radio, the first on the page, starts unchecked.
    expect(container.querySelector('.dp-playground [role="radio"]')!.getAttribute('aria-checked')).toBe('false')
    unmount()
  }
  const { container } = render(<RadioPage />)
  expect(container.querySelectorAll('.rdo-table [role="img"]')).toHaveLength(8)
})
