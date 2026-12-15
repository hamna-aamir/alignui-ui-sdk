import { render } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { CheckboxCardPage } from './CheckboxCardPage.tsx'

afterEach(() => vi.restoreAllMocks())

test('the page renders with no console error, and no picture on it can be pressed or focused', () => {
  const error = vi.spyOn(console, 'error')
  const { container } = render(<CheckboxCardPage />)
  expect(error).not.toHaveBeenCalled()
  const pictures = container.querySelectorAll('#content [role="img"], .cbc-picture')
  expect(pictures.length).toBeGreaterThan(24)
  // The picture itself as well as what it holds.
  for (const picture of pictures) expect([picture, ...picture.querySelectorAll('*')].filter((e) => e.matches('button, a, input, [tabindex]'))).toHaveLength(0)
  expect(container.querySelectorAll('.cbc-types li')).toHaveLength(24)
})
