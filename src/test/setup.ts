import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)

// jsdom has no matchMedia; the docs site reads prefers-color-scheme. Here nothing matches (a light system).
window.matchMedia ??= (query: string) =>
  ({ matches: false, media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false }) as MediaQueryList

// jsdom gaps UI SDK's popups need (its docs, "Testing in a Framework"); the Drawer sheet also observes its size.
HTMLElement.prototype.showPopover ??= function () {}
HTMLElement.prototype.hidePopover ??= function () {}
Element.prototype.getAnimations ??= () => []
// The Menu scrolls its highlighted item into view.
Element.prototype.scrollIntoView ??= function () {}
document.head.append(Object.assign(document.createElement('style'), { textContent: '[popover] { display: block !important }' }))
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// jsdom has no FontFaceSet; the Typography page reads font status from document.fonts. Here no face is known.
if (!('fonts' in document))
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { [Symbol.iterator]: () => [][Symbol.iterator](), load: () => Promise.resolve([]), addEventListener() {}, removeEventListener() {} },
  })
