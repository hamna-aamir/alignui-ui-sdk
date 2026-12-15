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

- **no-sideways-scroll** · at 320, 390 and the width just above each breakpoint, at 125, 150 and 200% text, light and dark, with a classic (always-shown) scrollbar: document scrollWidth equals clientWidth and no element ends past its container; grep the CSS for px media queries (rem or em only), and give every unbroken string (a path, a token name, a URL) `overflow-wrap: anywhere` (T-001, T-005, T-003)

## Lessons

- 2026-12-15 · T-021, T-026 · a keys table's nowrap kbd ("Arrow keys") widened its column so the table ran sideways at 320/390 with 200% text, twice, caught only at build → the page mock lets kbd in a dp-table wrap, and the 320 @200% walk reads the Accessibility tables too
- 2026-12-15 · T-020 · a keyboard test copied from Checkbox passed on the click alone, so Space was never proven → a key test sends only the key (no click) and is broken on purpose once to see it go red
- 2026-12-14 · T-019 · the approved mock logged two React nesting errors (an inline select's list is a div inside a p), lost names at 320 with 200% text and hid the placeholder; design QA passed it and build found all three → at design QA read the browser console on every page, and open each component with nothing chosen
- 2026-12-10 · T-019 · a one-line edit script opened the task file for writing before reading it and emptied it (rebuilt from the job's transcript) → read the file first, write it in a separate step, and commit task files at each station change
- 2026-12-09 · T-012 · TextArea dropped the caller's ref and PasswordTextInput named its wrapper div, not the input; 2 🔴 at build QA → a wrapped input forwards ref to the real element and puts aria-label/aria-labelledby on the element that takes focus; test both with the part used outside a field
- 2026-12-08 · T-013 · a draft's Built on promised agent save and read that the bridge didn't give (no commit, controls only after a click; Digit value hidden). Before a hand-in, act through window.__uiAgent on every claim in Built on and Accessibility: read it, change it, commit it.
- 2026-12-04 · T-008 · the Playground Select (a new layer) stayed open after browser Back, though the Back lesson from T-005 was on file → every new open-able part (Select, Menu, Popover, sheet) gets useOnBack and a popstate test when it is written, not only the ones in the shell
- 2026-12-04 · T-008 · Build deleted src/screens/design-preview/ as hand-off cleanup while T-009's Pixel job had just started its mock there. A job deletes only paths its own task made, never a shared parent folder; Nova names a parallel job's folders in each job line.
- 2026-12-04 · T-008 · A long-label ellipsis was added that neither Figma, UI SDK nor the team asked for, and the team had it removed. Add a behaviour beyond Figma only when the team asked for it or the component cannot work without it; otherwise keep UI SDK's behaviour, and ask.
- 2026-12-04 · T-008 · A docs caption rule (.dp-states span) repainted the live buttons' labels grey, because the component set no colour on its label. Each component sets every colour on its own parts, and a docs page's rules never reach inside a live component (check computed colours on the live samples, not only the pictures).
- 2026-12-04 · T-007 · design QA of a list found 3 wrong matches judged from pictures and unstated dependencies between components → when matching to a kit, read each component's parts (menu triggers, badges, inner pieces) and list what it depends on, not only its look

- 2026-12-04 · T-004 · a whole theming card was designed before anyone asked whether a global theme was needed once every AlignUI component would be built → at intake, ask whether a card is still needed when a broader PRD covers the same ground

- 2026-12-03 · T-002 · build hand-in had no proof for two hand-off states (On this page open, Copied) and no test for the success path → before the pre-check, tick every state the hand-off lists, one proof line each, and test both the success and the refused path

- 2026-12-03 · T-002 · Figma's Inter Display was served as Inter at opsz 32 and the team asked for the real family → use each font family Figma names under that name in code (own files, own fallback), never fold one into another

- 2026-12-03 · T-005 · browser Back with the Menu or search sheet open changed the page under the open layer → every overlay closes on popstate; walk Back (and the phone back gesture) with each overlay open

- 2026-12-02 · T-001 · copy buttons fell under 24 px between the 720 px breakpoint and ~900 px, unseen because only 1440 and 390 were walked → also walk the widths just above each breakpoint (and with a docs sidebar) before the pre-check
