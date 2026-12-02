# Check lessons

- Orca Check job with Figma in scope but no figwright/official Figma tool loaded → ask Nova (ops) at the start, before the local checks, so access can be fixed while you work (T-001)
- Contrast pass in the browser → parse colours through a canvas, not a regex: UI SDK defaults are oklch() and a regex misreads them (T-001)
- Orca viewport emulation → set it after goto (goto drops it) and read innerWidth back before trusting a measurement (T-001)
- break-ui on a web page → also set html font-size 200% at 390: rem minimums against px breakpoints overflow only there (T-001)
- Lesson ticked for widths at 100% text → also walk 125/150/200% text at every width above each breakpoint, not just 390: px breakpoints with rem sizes broke 1025–1440 (T-005)
- Orca --mobile viewport → innerWidth grows to the content's width when something overflows, so compare against documentElement.clientWidth, not innerWidth (T-005)
- Orca tab has no window focus (document.hasFocus() false) → :focus-visible never matches; check rings from the CSS rule and say so under Unverified (T-005)
