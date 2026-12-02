# AlignUI UI SDK

The AlignUI design system (tokens, text styles and components) built in code on
UI SDK. The values come from the AlignUI Figma file, the single source of truth
for every token and text style. Figma is read as a reference only. Design work
in this project stays in code, as mock-ups built on the project's own components.

- AlignUI Figma file: https://www.figma.com/design/HyNXdNXNr25ozQi9fV4oGu/Align-UI-%E2%9C%A6-Design-System--2.0---Copy--UISDK

## Documentation

**Design system**

- `/design-system` - the docs site: every foundation and component, live in
  light and dark. It is being built under
  [R-002](project-management/requirements/modules/foundations/features/R-002-design-system-documentation-site.md).
- `DESIGN.md` - the written rules for using the system, kept in step with the
  docs. It comes with R-002 and does not exist yet.

**Product**

- [Requirements register](project-management/requirements/register.md) - every
  PRD, with its status. PRDs live under
  [project-management/requirements/modules/](project-management/requirements/modules/foundations/overview.md).
- [Answered questions](project-management/nova/questions.md) - product
  decisions that are not in a PRD.

**Working in this repo**

- [CLAUDE.md](CLAUDE.md) - instructions for Claude Code in this repo.
- [AGENTS.md](AGENTS.md) - how to use UI SDK here.
- [rules/](rules/readme.md) - project rules, one per file. A rule takes effect
  only once `CLAUDE.md` links it.

Work runs PRD, then design, then design review and approval, then build, then
review. A small, clear change to something that exists is done straight away.

## Stack

| Concern         | Choice                                        |
| --------------- | --------------------------------------------- |
| Build           | Vite 8                                        |
| UI              | React 19                                      |
| Language        | TypeScript 6                                  |
| UI kit          | UI SDK `0.1.0-beta.23` (beta, pinned exactly) |
| Tests           | Vitest 5 + Testing Library, jsdom             |
| Lint            | ESLint 10                                     |
| Package manager | pnpm                                          |

UI SDK runs with its default styles until the AlignUI tokens replace them.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3400
```

The dev server always uses port 3400 and fails rather than moving to another
port when it is taken.

## Scripts

| Command          | Does                              |
| ---------------- | --------------------------------- |
| `pnpm dev`       | Vite dev server on :3400          |
| `pnpm build`     | Typecheck, then production build  |
| `pnpm preview`   | Serve the production build, :3400 |
| `pnpm test`      | Run tests once (Vitest)           |
| `pnpm typecheck` | `tsc -b`                          |
| `pnpm lint`      | ESLint                            |

## Layout

- [src/theme/](src/theme/) - AlignUI tokens and text styles.
- [src/components/ui/](src/components/ui/) - AlignUI components on UI SDK.
- [src/screens/](src/screens/) - screens and design mock-ups.
- [project-management/](project-management/requirements/register.md) - PRDs,
  task cards, the board and time tracking.

Tokens, text styles and components come before screens: a screen uses no raw
values or one-off styles
([design-system-first](rules/design-system-first.md)).
