# Build lessons

- Vitest blanks every CSS import, ?raw too (returns '') → add the file to test.css.include in vite.config.ts (T-001)
- before deleting a design-preview/<id>/ folder → grep src for imports of it from other mocks first (T-001)
- testing enlarged text with html font-size → it drives rem container queries but never em/rem media queries (those use the browser default); say so in the proof (T-001)
- rendering the docs shell (or anything reading prefers-color-scheme) in Vitest → jsdom has no matchMedia; the stub is in src/test/setup.ts (T-005)
- reading a page in Orca's tab that isn't the visible one → it gets ~2 frames/s: fire a scroll event before reading scroll-driven state, wait for Drawer/spring motion to settle before reading positions (T-005)
- shell walks in Orca → write them as a zsh script file in the scratchpad and run `zsh <file>`; nested ${$(...)} in one command triggers a permission prompt (T-005)
- UI SDK slot styles (command-empty etc.) bring their own grey and 12 px → read computed colour and size of every text in an overlay state, not only layout faults (T-005)
- testing a UI SDK Dialog/Drawer/Select open in Vitest → src/test/setup.ts has the docs' jsdom stubs (showPopover, getAnimations, [popover] style, ResizeObserver); wait with findByRole (T-005)
- `orca back` in a script acts late or not at all → call history.back() through orca eval for Back tests (T-005)
