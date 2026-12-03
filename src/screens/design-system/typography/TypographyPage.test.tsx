import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { TEXT_STYLES } from './text-styles'
import { TypographyPage } from './TypographyPage'

// jsdom has no FontFaceSet: one face per font, in the state a test gives it. Inter Variable is Inter's own file, so it
// follows Inter unless a test says otherwise.
function fontsAre(inter: FontFaceLoadStatus, dmMono: FontFaceLoadStatus, interDisplay: FontFaceLoadStatus = inter, interVariable: FontFaceLoadStatus = inter) {
  const faces = [
    { family: '"Inter"', status: inter },
    { family: '"Inter Variable"', status: interVariable },
    { family: '"Inter Display"', status: interDisplay },
    { family: 'DM Mono', status: dmMono },
  ]
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { [Symbol.iterator]: () => faces[Symbol.iterator](), load: () => Promise.resolve([]), addEventListener() {}, removeEventListener() {} },
  })
}
afterEach(() => {
  cleanup() // unmount first: the page unsubscribes from document.fonts
  Reflect.deleteProperty(document, 'fonts')
})

test('renders every text style with its copy button, and the outline sections', () => {
  fontsAre('loaded', 'loaded')
  const { container } = render(<TypographyPage />)
  expect(screen.getByRole('heading', { level: 1, name: 'Typography' })).toBeTruthy()
  expect(container.querySelectorAll('.tp-style')).toHaveLength(34)
  expect(screen.getByRole('button', { name: 'Copy text-label-x-large' })).toBeTruthy()
  for (const id of ['how-type-works', 'text-styles', 'styles-dm-mono', 'fonts', 'type-tokens', 'tokens-letter-spacing']) expect(container.querySelector(`#${id}`)).toBeTruthy()
  expect(container.querySelector('.tp-notice')).toBeNull()
  expect(container.querySelectorAll('.tp-font-state[data-state="loaded"]')).toHaveLength(4)
})

test("a font that failed is named in the notice, the Family cells and the Fonts table; Inter's file failing takes Inter Variable with it", () => {
  fontsAre('error', 'loaded', 'loaded')
  const { container } = render(<TypographyPage />)
  expect(container.querySelector('.tp-notice')!.textContent).toContain("Inter and Inter Variable didn't load, so this page shows the system font in their place.")
  expect(screen.getByRole('button', { name: 'Reload the page' })).toBeTruthy()
  expect(screen.getAllByText("System font (Inter didn't load)")).toHaveLength(TEXT_STYLES.filter((s) => s.family === 'Inter').length)
  expect(screen.getAllByText("System font (Inter Variable didn't load)")).toHaveLength(6)
  expect(screen.queryByText("System font (DM Mono didn't load)")).toBeNull()
  expect([...container.querySelectorAll('.tp-font-state')].map((e) => e.textContent)).toEqual(["Didn't load", "Didn't load", 'Loaded', 'Loaded'])
})

test('while a font is loading, the table says so and nothing is called failed', () => {
  fontsAre('loading', 'unloaded')
  const { container } = render(<TypographyPage />)
  expect(container.querySelectorAll('.tp-font-state[data-state="loading"]')).toHaveLength(4)
  expect(container.querySelector('.tp-font-state[data-state="loaded"]')).toBeNull()
  expect(container.querySelector('.tp-notice')).toBeNull()
})

test('Inter Display has its own status: when only it fails, only the six titles fall back, and one fallback is named once', () => {
  fontsAre('loaded', 'loaded', 'error')
  const { container } = render(<TypographyPage />)
  expect(container.querySelector('.tp-notice')!.textContent).toContain("Inter Display didn't load, so this page shows the system font in its place.")
  expect(screen.getAllByText("System font (Inter Display didn't load)")).toHaveLength(6)
  expect(screen.queryByText("System font (Inter didn't load)")).toBeNull()
  expect([...container.querySelectorAll('.tp-font-state')].map((e) => e.textContent)).toEqual(['Loaded', 'Loaded', "Didn't load", 'Loaded'])
})

test('every font failing names all four once, and the system font once', () => {
  fontsAre('error', 'error', 'error')
  const { container } = render(<TypographyPage />)
  expect(container.querySelector('.tp-notice')!.textContent).toContain(
    "Inter, Inter Variable, Inter Display, and DM Mono didn't load, so this page shows the system font and the system monospace font in their place.",
  )
})

test('a second refused copy keeps its note while its own name is selected', async () => {
  fontsAre('loaded', 'loaded')
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('refused')) } })
  render(<TypographyPage />)
  const note = "Couldn't copy. The name is selected: press ⌘C or Ctrl+C."
  screen.getByRole('button', { name: 'Copy text-label-large' }).click()
  await screen.findByText(note)
  screen.getByRole('button', { name: 'Copy text-label-small' }).click()
  await new Promise((r) => setTimeout(r, 50))
  expect(String(getSelection())).toBe('text-label-small')
  expect(screen.getByText(note)).toBeTruthy()
  Reflect.deleteProperty(navigator, 'clipboard')
})

test('a copy that succeeds shows Copied on its button and in the status line, and both leave after 1.6 s', async () => {
  fontsAre('loaded', 'loaded')
  vi.useFakeTimers()
  const writeText = vi.fn(() => Promise.resolve())
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
  const { container } = render(<TypographyPage />)
  const button = screen.getByRole('button', { name: 'Copy text-label-large' })
  await act(async () => button.click())
  expect(writeText).toHaveBeenCalledWith('text-label-large')
  expect(button.querySelector('.tp-copy-hint')!.textContent).toBe('Copied')
  expect(button.dataset.copied).toBe('true')
  expect(container.querySelector('.tp-copy-status')!.textContent).toBe('Copied text-label-large')
  expect(screen.getByRole('button', { name: 'Copy text-label-small' }).querySelector('.tp-copy-hint')!.textContent).toBe('Copy')
  act(() => vi.advanceTimersByTime(1599))
  expect(button.querySelector('.tp-copy-hint')!.textContent).toBe('Copied')
  act(() => vi.advanceTimersByTime(1))
  expect(button.querySelector('.tp-copy-hint')!.textContent).toBe('Copy')
  expect(button.dataset.copied).toBeUndefined()
  expect(container.querySelector('.tp-copy-status')!.textContent).toBe('')
  vi.useRealTimers()
  Reflect.deleteProperty(navigator, 'clipboard')
})
