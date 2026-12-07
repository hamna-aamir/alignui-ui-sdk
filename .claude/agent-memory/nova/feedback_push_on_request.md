---
name: push-on-request
description: Hamna may ask Nova directly to "commit all and push"; do it then, despite git: commit (never push) in the profile
metadata:
  type: feedback
---

When Hamna asks in her own words to commit everything and push, commit the working tree by path (no secrets) and `git push` (never force). Otherwise the profile's `git: commit` stands, and nothing gets pushed.

**Why:** On 2026-12-03 she said "pause commit all and push" at the end of the day, and both commits went to origin/main.

**How to apply:** Push only on her explicit ask, in the same message as the commit. Commits still carry no attribution trailer (rules/commit-attribution.md).
