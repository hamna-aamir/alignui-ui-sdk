import { afterEach, expect, test } from 'vitest'
import { apply, choose } from './appearance.ts'

const KEY = 'alignui-docs-appearance'
const root = () => document.documentElement.dataset

afterEach(() => localStorage.clear())

test('with nothing saved: the system mode (light here), Gray and Blue', () => {
  apply()
  expect([root().mode, root().neutral, root().theme]).toEqual(['light', 'gray', 'blue'])
})

test('a choice switches <html> at once and is remembered, merged with what was saved', () => {
  choose({ mode: 'dark' })
  choose({ neutral: 'slate', theme: 'purple' })
  expect([root().mode, root().neutral, root().theme]).toEqual(['dark', 'slate', 'purple'])
  expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual({ mode: 'dark', neutral: 'slate', theme: 'purple' })
  for (const key of ['mode', 'neutral', 'theme']) delete root()[key]
  apply()
  expect([root().mode, root().neutral, root().theme]).toEqual(['dark', 'slate', 'purple'])
})

test('a saved value that is not an option, or a broken save, is ignored', () => {
  localStorage.setItem(KEY, JSON.stringify({ mode: 'sepia', neutral: 'slate', theme: '<b>' }))
  apply()
  expect([root().mode, root().neutral, root().theme]).toEqual(['light', 'slate', 'blue'])
  localStorage.setItem(KEY, '{not json')
  apply()
  expect([root().mode, root().neutral, root().theme]).toEqual(['light', 'gray', 'blue'])
})
