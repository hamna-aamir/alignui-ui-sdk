# staging-and-committing

Stage the task's files by name, never `git add -A` or `git add .`. Commit on
the branch already checked out; never create a branch. Commits are allowed
(the Nova profile says `git: commit`), pushing is not: the team pushes.

**Why:** staging by name keeps other people's unfinished edits out of a
commit, and the team decides when work leaves this machine.

**Example:**

- Bad: `git add -A && git commit -m "..." && git push`
- Good: `git add src/components/ui/Button.tsx && git commit -m "..."`
