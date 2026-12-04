import { act, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(() => history.replaceState(null, '', '/'))

const openAt = (path: string) => {
  history.replaceState(null, '', path)
  return render(<App />)
}
const title = () => screen.getByRole('heading', { level: 1 }).textContent

test('renders the home with a UI SDK button', () => {
  const { container } = openAt('/')
  expect(screen.getByRole('heading', { name: 'AlignUI' })).toBeTruthy()
  expect(container.querySelector('[data-slot="button"]')?.textContent).toBe('AlignUI')
})

test('/design-system opens the Overview in the docs shell, with its rail of every page', () => {
  openAt('/design-system')
  expect(title()).toBe('AlignUI design system')
  expect(document.title).toBe('Overview | AlignUI design system')
  const rail = screen.getByRole('navigation', { name: 'Docs pages' })
  expect([...rail.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
    '/design-system',
    '/design-system/colours',
    '/design-system/typography',
    '/design-system/spacing',
    '/design-system/radius',
    '/design-system/shadows',
    '/design-system/gradients',
    '/design-system/layout-grids',
    '/design-system/ui-sdk-theming',
    '/design-system/component-page-template',
  ])
  expect(rail.querySelector('[aria-current="page"]')?.textContent).toBe('Overview')
})

test('/design-system/colours shows the Colours page in the shell, with or without a trailing slash', () => {
  for (const path of ['/design-system/colours', '/design-system/colours/']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('Colours')
    expect(screen.getByRole('navigation', { name: 'Docs pages' }).querySelector('[aria-current="page"]')?.textContent).toBe('Colours')
    unmount()
  }
})

test('/design-system/overview and a trailing slash open the Overview too', () => {
  for (const path of ['/design-system/', '/design-system/overview']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('AlignUI design system')
    unmount()
  }
})

test('a page not written yet opens its empty state', () => {
  openAt('/design-system/ui-sdk-theming')
  expect(title()).toBe('UI SDK theming')
  expect(screen.getByRole('status').textContent).toContain('It arrives when UI SDK takes the AlignUI look.')
})

test('Spacing, Radius, Shadows, Gradients and Layout grids open in the shell, written', () => {
  for (const [slug, name] of [['spacing', 'Spacing'], ['radius', 'Radius'], ['shadows', 'Shadows'], ['gradients', 'Gradients'], ['layout-grids', 'Layout grids']]) {
    const { unmount } = openAt(`/design-system/${slug}`)
    expect(title()).toBe(name)
    expect(document.querySelectorAll('#content .fp-copy').length).toBeGreaterThan(0)
    unmount()
  }
})

test('/design-system/typography shows the Typography page in the shell', () => {
  const { container } = openAt('/design-system/typography')
  expect(title()).toBe('Typography')
  expect(container.querySelectorAll('.tp-style')).toHaveLength(34)
})

test('any other address under /design-system opens Not found in the shell, with no page marked', () => {
  for (const path of ['/design-system/nope', '/design-system/colours/extra', '/design-system/%E0%A4%A', '/design-system/colours.html']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('No page here')
    expect(document.title).toBe('No page here | AlignUI design system')
    expect(screen.getByRole('navigation', { name: 'Docs pages' }).querySelector('[aria-current]')).toBeNull()
    unmount()
  }
})

test('a malformed section in the address opens the page instead of failing', () => {
  openAt('/design-system/colours#%E0%A4%A')
  expect(title()).toBe('Colours')
})

test('an address that only starts like the docs is not the docs', () => {
  openAt('/design-systems')
  expect(screen.getByRole('heading', { name: 'AlignUI' })).toBeTruthy()
})

test('a rail link moves in the page: the address, title and marked page change, focus lands on the title, Back returns', async () => {
  openAt('/design-system')
  const rail = screen.getByRole('navigation', { name: 'Docs pages' })
  const colours = [...rail.querySelectorAll('a')].find((a) => a.textContent === 'Colours')!
  act(() => colours.click())
  expect(location.pathname).toBe('/design-system/colours')
  expect(title()).toBe('Colours')
  expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
  expect(rail.querySelector('[aria-current="page"]')?.textContent).toBe('Colours')
  await act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
  })
  expect(title()).toBe('AlignUI design system')
})

const back = () =>
  act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
    await new Promise((r) => setTimeout(r, 50))
  })

test('Back with the Menu or the search open closes it with the page, and focus lands on the page title', async () => {
  for (const opener of ['Menu', 'Search docs']) {
    const { unmount } = openAt('/design-system')
    const rail = screen.getByRole('navigation', { name: 'Docs pages' })
    act(() => [...rail.querySelectorAll('a')].find((a) => a.textContent === 'Colours')!.click())
    act(() => screen.getByRole('button', { name: new RegExp(opener) }).click())
    expect(await screen.findByRole('dialog')).toBeTruthy()
    await back()
    expect(title()).toBe('AlignUI design system')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
    unmount()
  }
})
