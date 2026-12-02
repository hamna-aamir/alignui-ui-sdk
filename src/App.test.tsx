import { render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(() => history.replaceState(null, '', '/'))

test('renders the home with a UI SDK button', () => {
  const { container } = render(<App />)
  expect(screen.getByRole('heading', { name: 'AlignUI' })).toBeTruthy()
  expect(container.querySelector('[data-slot="button"]')?.textContent).toBe('AlignUI')
})

test('/design-system/colours shows the Colours page, with or without a trailing slash', () => {
  for (const path of ['/design-system/colours', '/design-system/colours/']) {
    history.replaceState(null, '', path)
    const { unmount } = render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Colours' })).toBeTruthy()
    unmount()
  }
})
