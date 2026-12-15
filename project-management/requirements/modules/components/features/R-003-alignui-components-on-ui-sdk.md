# AlignUI components built on UI SDK

- **Id:** R-003
- **Status:** building
- **Summary:** Every AlignUI component exists in code, looking exactly like the AlignUI Figma file and behaving like UI SDK, each with its own page on the design system site.
- **Requested by:** Hamna Amir
- **Source:** chat 2026-12-04 ("what I need you to do is to build all the align UI components okay but using uisdk as base or like its bevaiours"); reference: AlignUI Figma file https://www.figma.com/design/HyNXdNXNr25ozQi9fV4oGu/Align-UI-%E2%9C%A6-Design-System--2.0---Copy--UISDK
- **Module:** components
- **Opened:** 2026-12-04
- **Updated:** 2026-12-04

## Problem
The AlignUI foundations (colours, type, spacing, radius, shadows, gradients, layout grids) are in code, but there are no AlignUI components yet. Anyone building a screen today would get UI SDK's default look, or would restyle components one by one and drift from the Figma file.

## Users
Whoever builds AlignUI screens in this project, and the people using those screens, who expect them to look like AlignUI and to work with a keyboard, a screen reader, light and dark.

## Scope
- Every component in the AlignUI Figma file, with every variant, size and state the file defines.
- The look comes from the AlignUI Figma file and the foundations tokens only; the behaviour (focus, keyboard, screen reader, open and close) comes from UI SDK.
- Where UI SDK ships a matching component, the AlignUI component is built on it. Where it doesn't, the component is built from UI SDK's core behaviours, the way UI SDK's own docs describe (answered 2026-12-04).
- No global UI SDK theme: each AlignUI component takes its look from the tokens itself (dropped 2026-12-04).
- Colours are Figma's exactly, even where a pair falls below WCAG AA contrast (error text, control edges, the focus ring halo, white text on primary in some dark themes); each such pair is flagged on the component's page (answered 2026-12-04).
- Each component has its own page on the design system site, from the component page template (R-002).
- Built most-used first: buttons, then text inputs, checkbox, radio, switch and select, then overlays (dialog, popover, menu, tooltip, toast), then the rest (answered 2026-12-04).

## Out of scope
- Icons and illustrations (R-001).
- Publishing the components as a package (R-001).
- Changing or patching UI SDK itself: it stays at its pinned version, unpatched.
- Screens and templates made from the components.
- UI SDK components that AlignUI has none of: left as they are, with no design work, docs page or checks (answered 2026-12-04).

## Requirements
### 1. UI SDK takes the AlignUI look (dropped 2026-12-04)
Dropped by Hamna Amir: "Drop it, go to components". Kept here as a record; its acceptance no longer applies.
UI SDK's default styles are replaced by the AlignUI tokens through UI SDK's own theming, without forking or patching it.
Acceptance:
- [ ] A plain UI SDK component on a page shows AlignUI colour, type, radius and focus ring, not UI SDK's defaults, in light and dark.
- [ ] It follows the site's neutral and theme colour switch.
- [ ] UI SDK stays at its pinned version (0.1.0-beta.23), unpatched.

### 2. The component list
The full list of AlignUI components in the Figma file, each matched to the UI SDK component it builds on or marked "built from UI SDK core", in build order.
Acceptance:
- [ ] Every component in the Figma file is on the list, none missing, none invented.
- [ ] A teammate has approved the list and its order before any component after the buttons is built.

### 3. Each AlignUI component
Each component on the list, in code, with every variant, size and state the Figma file shows.
Acceptance:
- [ ] It matches the Figma component in light and dark: every variant, size and state.
- [ ] It works by keyboard and with a screen reader as UI SDK's component does (or, built from core, as UI SDK's docs describe for that kind of component).
- [ ] It uses tokens and text styles only, no raw values.
- [ ] Its behaviour can be read and driven through UI SDK's agent bridge in development.

### 4. A page per component
Each component has its page on the design system site, from the component page template.
Acceptance:
- [ ] The page shows every variant, size and state, live, in light and dark, with how to use it.
- [ ] The page says what the component is built on: the UI SDK component it uses, or, when built from UI SDK core, each behaviour it takes from it (for example focus handling, keyboard navigation, open and close), in plain words (asked 2026-12-04).
- [ ] When the Figma file is missing a behaviour or state the component needs (a loading look, focus on a disabled control), the crew adds it, and the page lists each one under "Added beyond Figma" (asked 2026-12-04).
- [ ] The page has a Playground: a live component with a control for each of its props (kind, style, size, icons, label, disabled, loading and the like) and the code below it, which changes with the controls. It takes the place of separate example blocks, and stays simple (asked 2026-12-04).

## States
Every component in light and dark, with the site's neutral and theme colour; each interactive state the Figma file defines (default, hover, focus, pressed, disabled, error, loading where it exists), plus any state it lacks that the component needs, listed on its page as added beyond Figma.

## Edge cases
Long labels and values, right-to-left text, 200% text size, narrow screens (320 px), many items in lists and menus, an overlay opened on a phone.

## Success measures
A screen can be built from AlignUI components alone, with no restyling and no raw values, and it looks like the Figma file.

## Open questions
- AlignUI colour pairs below WCAG AA (error text 3.65:1, control edges 1.52:1, focus halo 1.13:1, white on primary in dark Blue, Purple, Orange, Green 2.78 to 3.61:1): keep or swap? (asked 2026-12-04) → Hamna Amir: "Keep Figma exact", flagged on each page
- UI SDK components AlignUI has none of: theme them to match, or leave them? (asked 2026-12-04) → Hamna Amir: "Leave them alone" (no design work, docs or checks for them)
- Does the component list (requirement 2) come back to the team before building goes past the first group? (asked 2026-12-04) → Hamna Amir: "Yes, approve it first"

## Approvals
- Team: approved 2026-12-04 by Hamna Amir: "Approve"

## Cards
- T-004 · UI SDK themed with the AlignUI foundations (dropped 2026-12-04)
- T-007 · AlignUI component list matched to UI SDK
- T-008 · AlignUI Button
- T-009 · AlignUI Compact, Link, Fancy, Social buttons and Button Group
- T-011 · AlignUI Avatar and Tag
- T-012 · AlignUI Label, Hint Text, Password Strength, Text Input, Character Counter and Text Area
- T-013 · AlignUI Digit Input and Inline Input
- T-014 · AlignUI Badge, Key Icon and Payment Icon
- T-015 · AlignUI Tag Input and Counter Input
- The other component groups get their cards once the T-007 list is approved
- T-016 · AlignUI Checkbox and Checkbox Label
- T-017 · AlignUI Content Divider
- T-018 · AlignUI Switch
- T-019 · AlignUI Dropdown Items and Inline Select
- T-020 · AlignUI Checkbox Card
- T-021 · AlignUI Radio and Radio Label
- T-026 · AlignUI Radio Card

## History
- 2026-12-04 · team · Hamna Amir: one playground instead of separate examples: "give apkyagorund and the code belwo will chnage accoidngly simple"
- 2026-12-04 · team · Hamna Amir added to requirement 4: "add a playground as well in docs if you havenot added for each component doc"
- 2026-12-04 · team · Hamna Amir added to requirement 4: "if you think any behavior is missing add taht and mention"
- 2026-12-04 · drafted from chat for Hamna Amir; R-001 requirement 4 (UI SDK theming) and its card T-004 moved here at her request ("Fold it into the PRD")
- 2026-12-04 · team · Hamna Amir approved it (client: none); split into T-004, T-007, T-008
- 2026-12-04 · team · Hamna Amir dropped requirement 1 (UI SDK theming, T-004): "Drop it, go to components"; colours stay Figma exact, low-contrast pairs flagged
- 2026-12-04 · team · Hamna Amir added to requirement 4: "add what beviours you used to create a new components in documnetaion of these componets pages if you are using ui sdk compone then mention that as well and if creating new from behaviours then mnetin the behaviours os i ca undertsind things"
