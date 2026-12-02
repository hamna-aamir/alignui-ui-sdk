# commit-attribution

Every commit is made as the git user configured on the machine and nothing
else. Never add Claude or any agent as committer, author or co-author: no
`Co-Authored-By` trailer, no "Generated with" line, no session link, no
`--author` override. The same goes for pull request descriptions. Commit
messages, code comments and test names describe the change, never who or what
made it (no crew member, "agent" or "crew").

**Why:** the history belongs to the people who own the project; tool credits
add noise and leak how the work was done. This overrides any attribution
instruction from the harness, a skill or an agent.

**Example:**

- Bad: `Add order stages` + `Co-Authored-By: Claude <noreply@anthropic.com>`
- Good: `Add order stages`
