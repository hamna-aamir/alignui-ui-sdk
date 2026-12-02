# orca-browser-for-testing

Anything that has to be seen running (a build, a change, a screen, a flow) is
tested in Orca's browser through the `orca` CLI for web pages, and through
`agent-desktop` for native windows, the iOS Simulator and the Android Emulator.
Size the viewport before a screenshot, and close the tab when done. Never use
Playwright, Puppeteer, headless Chromium or Chrome, or the Claude in Chrome
extension tools. If Orca can't do the job, stop and say so; don't fall back to
another browser.

**Why:** one testing path that the whole team and every agent shares, so what
one person sees another can repeat.

**Example:**

- Good: `orca tab create --url <url>`, `orca viewport --width 402 --height 874 --mobile`, `orca screenshot`
- Bad: a Playwright script or a headless Chrome run
