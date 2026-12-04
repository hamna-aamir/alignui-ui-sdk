# AlignUI tokens and text styles in code

- **Id:** R-001
- **Status:** built
- **Summary:** Every AlignUI foundation (colours, type, spacing, radius, shadows) exists in code as tokens and text styles, and UI SDK components use them instead of their default look.
- **Requested by:** Hamna Amir
- **Source:** chat 2026-12-02 ("I want to code/build Align UI design system in this project but on top of or using ui sdk"); reference: AlignUI Figma file https://www.figma.com/design/HyNXdNXNr25ozQi9fV4oGu/Align-UI-%E2%9C%A6-Design-System--2.0---Copy--UISDK
- **Module:** foundations
- **Opened:** 2026-12-02
- **Updated:** 2026-12-04

## Problem
The project has UI SDK installed with its default styles and nothing of AlignUI yet. Before any AlignUI component can be built, its foundations must exist in code, taken exactly from the AlignUI Figma file, so components never carry raw values or one-off styles.

## Users
Whoever builds AlignUI components and screens in this project, and the people using them, who expect them to look exactly like AlignUI.

## Scope
- The AlignUI Figma file is the single source of truth for every value. It is read as a reference; design work in this project stays in code (mock-ups on the project's own components).
- Tokens: colours (base palette and the semantic layer the file defines), typography (families, sizes, weights, line heights, letter spacing), spacing, radius, shadows, and any other variable collection in the file (for example borders, blur, sizes).
- Text styles: every text style in the file, as a named style in code.
- Wiring: UI SDK's default styles are replaced by the AlignUI tokens, so a UI SDK component drops onto a page already in the AlignUI look.
- Each foundation shown on its own page of the design system docs site (R-002), so the team can compare it with Figma side by side.

## Out of scope
- AlignUI components (Button, Input and the rest): later PRDs, built on these foundations.
- Icons and illustrations.
- Publishing the system as a package.

## Requirements
### 1. Colour tokens
Every colour variable in the AlignUI file exists in code with the same name and value, base palette and semantic layer alike, and semantic tokens point at the base ones the way they do in Figma.
Acceptance:
- [ ] Each colour variable in the Figma file has a code token with the same name (in code naming form) and the same value.
- [ ] Semantic tokens reference base tokens, not raw values, as in Figma.
- [ ] No colour value appears in the code outside the token definitions.

### 2. Typography tokens and text styles
Font families, sizes, weights, line heights and letter spacing as tokens, and every Figma text style as a named style built from them.
Acceptance:
- [ ] Every text style in the Figma file exists in code under its name and renders with the same family, size, weight, line height and letter spacing.
- [ ] The fonts AlignUI uses load in the app, with a fallback.

### 3. Spacing, radius, shadow and other tokens
Every remaining variable collection or style in the file (spacing, radius, shadows/effects, borders, and any others) exists as tokens.
Acceptance:
- [ ] Each of these Figma variables or styles has a matching code token with the same value.
- [ ] Shadows match the Figma effect styles layer for layer.

### 4. UI SDK uses the AlignUI foundations
Moved to R-003 requirement 1 on 2026-12-04 at Hamna Amir's request ("Fold it into the PRD").
UI SDK's default styles are replaced by the AlignUI tokens through UI SDK's own theming, without forking or patching UI SDK.
Acceptance:
- [ ] A plain UI SDK component on a page shows AlignUI colour, type, radius and focus ring, not UI SDK's defaults.
- [ ] UI SDK stays at its pinned version, unpatched.

### 5. Foundations docs pages
Each foundation has its page on the docs site from R-002 (replaces the development-only page, decided 2026-12-02).
Acceptance:
- [ ] Every token and text style from requirements 1 to 3 is on its docs page, live, with name and value, in light and dark.

## States
- Light and dark mode: both, every token that differs has a value in each.

## Edge cases
- A Figma variable with no clear code name (spaces, emoji, slashes): converted by one written rule, the same for all.
- A Figma value that refers to a library the file hasn't imported: listed, not guessed.

## Success measures
- Side by side, the foundations page and the Figma file show the same values for every token and text style.
- The first component PRD needs no new raw values.

## Open questions
- Does the first version include dark mode (if the Figma file has a dark mode), or light only? (asked 2026-12-02) → Hamna Amir: "Light and dark"

## Approvals
- Team: approved 2026-12-02 by Hamna Amir: "Approve" (may approve her own until a second teammate joins; client: none)

## Cards
- T-001 · Colour tokens, light and dark
- T-002 · Typography tokens, text styles and fonts
- T-003 · Spacing, radius, shadow and other tokens
- T-004 · moved to R-003 (2026-12-04)

## History
- 2026-12-02 · drafted from chat for Hamna Amir
- 2026-12-02 · team · Hamna Amir asked for proper design system docs: requirement 5 now points to the R-002 docs site instead of a dev-only page; approved with R-002
- 2026-12-04 · team · Hamna Amir moved requirement 4 (UI SDK theming, card T-004) into R-003, the AlignUI components PRD: "Fold it into the PRD"
- 2026-12-04 · team · Hamna Amir approved the move with R-003: "Approve"; every remaining card is done, so R-001 is built
