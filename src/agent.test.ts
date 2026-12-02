import { expect, test } from 'vitest'

test('the agent bridge is on window in development', async () => {
  expect(import.meta.env.DEV).toBe(true)
  await import('./agent.ts')
  expect(typeof (window as { __uiAgent?: { snapshot?: unknown } }).__uiAgent?.snapshot).toBe('function')
})
