# rules

Project-specific rules for Claude Code to follow in this repo, split one rule
per file so each can be added, edited, or removed independently.

## How this works

- Each file in this folder is one rule: a focused set of instructions on a
  single topic (a coding convention, a workflow, a constraint).
- File names are kebab-case, no capital letters, no numbers-as-sequence: name
  by topic (`api-error-handling.md`, not `rule-1.md`).
- `CLAUDE.md` at the repo root links to every active rule file under its
  "Project Rules" section. A rule that exists in this folder but isn't linked
  from `CLAUDE.md` is not in effect.
- To add a rule: create `rules/<topic>.md`, write the rule, then add a link to
  it under "Project Rules" in `CLAUDE.md` with a one-line summary.
- To retire a rule: remove its link from `CLAUDE.md`. Delete the file only if
  the rule is gone for good; otherwise leave it unlinked for reference.

## Format for a rule file

```md
# <topic>

<the rule itself - short, imperative, unambiguous>

**Why:** <the reasoning, so future edits don't silently regress it>

**Example:** <optional - a short before/after or good/bad snippet>
```
