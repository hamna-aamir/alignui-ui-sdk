import { expect, test } from 'vitest'
import { hrefFor, sectionOf, slugOf } from './route.ts'

test('hrefFor writes /design-system for the Overview and /design-system/<slug>#<section> for the rest', () => {
  expect(hrefFor('overview')).toBe('/design-system')
  expect(hrefFor('overview', 'components')).toBe('/design-system#components')
  expect(hrefFor('colours')).toBe('/design-system/colours')
  expect(hrefFor('colours', 'semantic')).toBe('/design-system/colours#semantic')
})

test('slugOf reads the page from the path; empty is the Overview, a trailing slash the same page', () => {
  expect(slugOf('/design-system')).toBe('overview')
  expect(slugOf('/design-system/')).toBe('overview')
  expect(slugOf('/design-system/colours')).toBe('colours')
  expect(slugOf('/design-system/colours/')).toBe('colours')
  expect(slugOf('/design-system/colours/extra')).toBe('colours/extra')
})

test('sectionOf decodes the hash, and a malformed one is no section', () => {
  expect(sectionOf('')).toBe('')
  expect(sectionOf('#semantic')).toBe('semantic')
  expect(sectionOf('#do%20it')).toBe('do it')
  expect(sectionOf('#%E0%A4%A')).toBe('')
})
