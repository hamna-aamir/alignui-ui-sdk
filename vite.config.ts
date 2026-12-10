import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/* A fixed port so the crew always finds the dev server (sbm uses 3300).
 * `strictPort` fails instead of moving to another port when it is taken. */
const LOCAL = { port: 3400, strictPort: true }

export default defineConfig({
  plugins: [react()],
  // `@/` is src/, so a docs snippet's import works from any file (also in tsconfig.app.json).
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: LOCAL,
  preview: LOCAL,
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    // Pages and tests read src/theme CSS as text (?raw); Vitest blanks CSS unless it is included.
    css: { include: [/colors\.css/, /typography\.css/, /fonts\.css/, /spacing\.css/, /radius\.css/, /shadows\.css/, /gradients\.css/, /layout-grids\.css/, /ui\/button\.css/, /ui\/(compact|link|fancy|social)-button\.css/, /ui\/button-group\.css/, /design-system\/[a-z-]+\/[a-z-]+-page\.css\?raw/, /ui\/character-counter\.css\?raw/, /ui\/tag-input\.css\?raw/, /ui\/checkbox-label\.css\?raw/] },
  },
})
