# Lessons

What the crew learned the hard way. Every member reads this at the start of a job.
Newest first, one line each:

`- <YYYY-MM-DD> · <id> · <what went wrong> → <what to do instead>`

When three lessons from at least two tasks are the same kind of miss, however each is
worded, Nova replaces them with one Standing rule, a check someone can run:

`- **<short-name>** · <the check that would have caught them all> (<task ids>)`

Pixel and Build tick every Standing rule by name in their pre-check, and Check holds the
work to them.

## Standing rules

## Lessons

- 2026-12-03 · T-002 · build hand-in had no proof for two hand-off states (On this page open, Copied) and no test for the success path → before the pre-check, tick every state the hand-off lists, one proof line each, and test both the success and the refused path

- 2026-12-03 · T-002 · Figma's Inter Display was served as Inter at opsz 32 and the team asked for the real family → use each font family Figma names under that name in code (own files, own fallback), never fold one into another

- 2026-12-03 · T-005 · browser Back with the Menu or search sheet open changed the page under the open layer → every overlay closes on popstate; walk Back (and the phone back gesture) with each overlay open

- 2026-12-02 · T-005 · the docs shell repeated T-001's miss: px breakpoints around rem sizes, so 125–200% text scrolled sideways from 1024 up → before the pre-check, grep the CSS for px media queries and walk every breakpoint at 125, 150 and 200% text

- 2026-12-02 · T-001 · at 390 with text at 200% the page scrolled sideways: a rem minimum met px breakpoints → write breakpoints in rem (or em) when sizes inside are rem, and walk 390 at 200% text

- 2026-12-02 · T-001 · copy buttons fell under 24 px between the 720 px breakpoint and ~900 px, unseen because only 1440 and 390 were walked → also walk the widths just above each breakpoint (and with a docs sidebar) before the pre-check
