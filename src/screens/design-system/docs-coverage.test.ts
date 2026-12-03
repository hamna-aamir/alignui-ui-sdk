import { expect, test } from 'vitest'
import { componentsWithoutPage, slugForComponent } from './docs-coverage.ts'
import { DOCS_PAGES, type DocsPage } from './docs-pages.ts'

// Every file under src/components/ui, read at test time, so a new component is seen without editing this test.
const UI_FILES = Object.keys(import.meta.glob('/src/components/ui/**/*', { query: '?url' }))

test('every component in src/components/ui has a written docs page', () => {
  expect(componentsWithoutPage(UI_FILES, DOCS_PAGES), 'add a page to docs-pages.ts (group components, written: true)').toEqual([])
})

const page = (slug: string, written = true): DocsPage => ({ slug, label: slug, group: 'components', written, summary: '', outline: [] })

test('a component with no page, or only a Soon page, is reported', () => {
  const paths = [
    '/src/components/ui/Button.tsx',
    '/src/components/ui/Button.test.tsx',
    '/src/components/ui/date-picker/DatePicker.tsx',
    '/src/components/ui/date-picker/index.ts',
    '/src/components/ui/TextField.tsx',
    '/src/components/ui/.gitkeep',
  ]
  expect(componentsWithoutPage(paths, [page('button'), page('date-picker', false)])).toEqual(['date-picker', 'TextField.tsx'])
  expect(componentsWithoutPage(paths, [page('button'), page('date-picker'), page('text-field')])).toEqual([])
})

test('a page outside the components group does not count', () => {
  expect(componentsWithoutPage(['/src/components/ui/Colours.tsx'], DOCS_PAGES)).toEqual(['Colours.tsx'])
})

test('shared files at the top of src/components/ui are not components', () => {
  const paths = ['index.ts', 'utils.ts', 'tokens.css', 'helpers.tsx', 'Button.test.tsx', 'Button.stories.tsx', 'README.md'].map((f) => `/src/components/ui/${f}`)
  expect(componentsWithoutPage(paths, [])).toEqual([])
  expect(componentsWithoutPage([...paths, '/src/components/ui/Button.tsx'], [])).toEqual(['Button.tsx'])
})

test('component names map to kebab-case slugs', () => {
  expect(['Button.tsx', 'DatePicker.tsx', 'date-picker', 'UISwitch.tsx'].map(slugForComponent)).toEqual(['button', 'date-picker', 'date-picker', 'uiswitch'])
})
