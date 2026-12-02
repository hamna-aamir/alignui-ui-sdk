# Build lessons

- Vitest blanks every CSS import, ?raw too (returns '') → add the file to test.css.include in vite.config.ts (T-001)
- before deleting a design-preview/<id>/ folder → grep src for imports of it from other mocks first (T-001)
- testing enlarged text with html font-size → it drives rem container queries but never em/rem media queries (those use the browser default); say so in the proof (T-001)
