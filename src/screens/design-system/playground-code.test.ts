import { expect, test } from 'vitest'
import { jsxAttr, jsxText } from './playground-code.ts'

test('jsxText keeps plain text as is, and puts text with a JSX character in a JS string', () => {
  expect(jsxText('Save')).toBe('Save')
  expect(jsxText('Save draft 2')).toBe('Save draft 2')
  expect(jsxText('Say "hi"')).toBe('{"Say \\"hi\\""}')
  expect(jsxText("It's")).toBe(`{"It's"}`)
  expect(jsxText('{x}')).toBe('{"{x}"}')
  expect(jsxText('<b>')).toBe('{"<b>"}')
  expect(jsxText('a < b')).toBe('{"a < b"}')
  expect(jsxText('a > b')).toBe('{"a > b"}')
  expect(jsxText('Tom & Jerry')).toBe('{"Tom & Jerry"}')
  expect(jsxText('C:\\path')).toBe('{"C:\\\\path"}')
})

test('jsxAttr quotes plain text, and puts text with a JSX character in a JS string in braces', () => {
  expect(jsxAttr('Copy')).toBe('"Copy"')
  expect(jsxAttr('Copy "link"')).toBe('{"Copy \\"link\\""}')
  expect(jsxAttr("It's")).toBe(`{"It's"}`)
  expect(jsxAttr('{x}')).toBe('{"{x}"}')
  expect(jsxAttr('<b>')).toBe('{"<b>"}')
  expect(jsxAttr('a < b')).toBe('{"a < b"}')
  expect(jsxAttr('Tom & Jerry')).toBe('{"Tom & Jerry"}')
  expect(jsxAttr('C:\\path')).toBe('{"C:\\\\path"}')
})
