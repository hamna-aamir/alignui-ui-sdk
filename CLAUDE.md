# CLAUDE.md

Guidance for Claude Code in this repository.

## The product

**AlignUI UI SDK**: the AlignUI design system (tokens, text styles and components) built in code on UI SDK. Product decisions are written down in the PRDs (`project-management/requirements/`) and in `project-management/nova/questions.md` (Answered). Never invent a component, variant or rule. If something isn't written there, ask.

## Current state

- Stack (decided 2026-12-02): React 19 + Vite, TypeScript, pnpm. The UI kit is UI SDK (beta, pinned exactly, with its default styles until the AlignUI tokens replace them); see AGENTS.md. Commands: `pnpm dev` (port 3400), `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
- Design in code: no Figma file. Designs are code mock-ups on the project's own components, shown as screenshots.
- `src/agent.ts` puts the UI SDK agent bridge on `window.__uiAgent` in development only; the crew proves component behaviour through it.

## How work runs

The project is run by the Nova crew (`claude --agent nova`, or `/nova` commands). Its settings live in `project-management/nova/profile.md`, which is the source of truth for stack, gates, git and models.

- Work flows PRD → team review → task cards → design → design QA → design approval → build → build QA → team review → commit. A small, clear change to something that exists is a quick job.
- Approval gates: design. Client: none. Team: Hamna Amir, who may approve her own PRDs and work until a second teammate joins.
- Task files: `project-management/nova/tasks/`. Board: `project-management/nova/board.md` (generated, never edit by hand).
- Lessons: `project-management/nova/lessons.md`. Read it before starting work, and tick its Standing rules.

## Project Rules

Additional project-specific rules live one-per-file in `rules/` (see
`rules/readme.md` for the format and how to add or retire one). A rule only
applies once it's linked here:

- [commit-attribution](rules/commit-attribution.md) - commits and PRs carry the machine's git user only; never credit Claude or any agent, and never name who made a change in messages, comments or test names
- [staging-and-committing](rules/staging-and-committing.md) - stage files by name, commit on the current branch, never push, never create a branch
- [orca-browser-for-testing](rules/orca-browser-for-testing.md) - test in Orca's browser (web) or agent-desktop (native, simulators); never Playwright, Puppeteer, headless Chrome or the Chrome extension
- [design-system-first](rules/design-system-first.md) - tokens, text styles and components before screens; no raw values or one-offs on a screen

<!-- add new rule links above, one per line: - [<topic>](rules/<topic>.md) - <one-line summary> -->

@AGENTS.md
