# AlignUI design system documentation site

- **Id:** R-002
- **Status:** building
- **Summary:** A public documentation site at /design-system where anyone can browse every AlignUI foundation and component, see it live in light and dark, and read how to use it.
- **Requested by:** Hamna Amir
- **Source:** chat 2026-12-02 ("I want you to create proper design system documentation as well like we do in other projects"); model: the Girudo project's /design-system docs and its DESIGN.md
- **Module:** foundations
- **Opened:** 2026-12-02
- **Updated:** 2026-12-02

## Problem
Tokens and components in code are only useful if people can find them and know how to use them. Without docs, the next person rebuilds what already exists or uses it wrongly.

## Users
Designers and developers using AlignUI on UI SDK, and anyone the team sends the link to.

## Scope
- A docs site at `/design-system`, shipped in the production build, structured like Girudo's: a side rail of every page, search, an "On this page" list for each page, and a light/dark toggle.
- Docs pages for the foundations from R-001 (colours, typography, spacing, radius, shadows, UI SDK theming), each showing live tokens with names and values.
- A page template for components, so each later component PRD adds its page: live examples of every variant and state, usage notes, do and don't.
- `DESIGN.md` at the project root: the written rules for using the system, kept in step with the docs.
- A rule and a test that every component in `src/components/ui` has a docs page in the same change.

## Out of scope
- The component pages themselves (each comes with its component's PRD).
- Hosting and deployment.

## Requirements
### 1. Docs shell
Acceptance:
- [ ] `/design-system` opens in the production build with a side rail listing every docs page.
- [ ] Search finds a page or section by name.
- [ ] Each page has an "On this page" list of its sections that follows scrolling.
- [ ] A light/dark toggle switches the whole site and the live examples, and is remembered.
- [ ] Works at 1440 and 390, keyboard only included.

### 2. Foundations pages
Acceptance:
- [ ] One page per foundation (colours, typography, spacing, radius, shadows, UI SDK theming) showing every R-001 token or text style, live, with name and value, in light and dark.

### 3. Component page template
Acceptance:
- [ ] A documented template for component pages: live examples per variant and state, usage, do and don't.

### 4. DESIGN.md and the coverage rule
Acceptance:
- [ ] `DESIGN.md` exists and covers how tokens, text styles and components are used.
- [ ] A test fails when a component in `src/components/ui` has no docs page.

## States
Light and dark throughout; a search with no results says so.

## Edge cases
Long token names; many tokens in one group; a page reached by a direct link opens at its section.

## Open questions
- Model the docs on Girudo's /design-system? (asked 2026-12-02) → Hamna Amir: "Yes, like Girudo"
- Public or dev only? (asked 2026-12-02) → Hamna Amir: "Shipped, public route"
- Order with R-001? (asked 2026-12-02) → Hamna Amir: "New PRD R-002, shell first"

## Approvals
- Team: approved 2026-12-02 by Hamna Amir: "Approve" (may approve her own until a second teammate joins; client: none)

## Cards
- T-005 · Docs shell, component page template, DESIGN.md and coverage test
- Foundations pages: carried by R-001's cards T-001 to T-004, one page each
- T-022 · Playground controls on AlignUI components

## History
- 2026-12-02 · drafted from chat for Hamna Amir
