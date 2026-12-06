/* The docs' Playground (docs-parts): writing what someone typed into the code it shows, and the action its Pending samples press. */

/** A stand-in action for a Pending sample: a Promise that settles after `ms`. */
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/*
 * Text someone typed, written so the code stays valid JSX: plain text as is; text with a character JSX reads as code or
 * markup (quotes, braces, angle brackets, &, a backslash) as a JS string in braces, so Copy gives code that compiles.
 */
const NEEDS_STRING = /["'{}<>&\\]/
/** As an element's children: `Save`, or `{"Save <now>"}`. */
export const jsxText = (text: string) => (NEEDS_STRING.test(text) ? `{${JSON.stringify(text)}}` : text)
/** As a prop's value: `"Copy"`, or `{"Copy \"link\""}`. */
export const jsxAttr = (text: string) => (NEEDS_STRING.test(text) ? `{${JSON.stringify(text)}}` : `"${text}"`)
