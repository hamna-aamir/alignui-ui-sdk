---
name: token-design-gate-waived
description: For now, Hamna waived the design gate for the foundation token cards of R-001 (T-003, T-004); Nova approves after design QA
metadata:
  type: feedback
---

Token cards don't wait for Hamna's design approval. Nova approves the design itself after design QA and its own check, then goes on to the hand-off and the build.

**Why:** On 2026-12-03 Hamna said "you can build tokens directly without me approving it", then "the foundation tokens", "for now". Token values come straight from Figma, so she doesn't need to look at them.

**How to apply:** Treat this as `- Design: not gated, checked <date>` for token cards (the R-001 foundation token cards, T-003 and T-004, for now; ask again for anything after them). Design QA still runs, and so do team review at station 8 and the profile's `approval gates: design` for component and screen work. The profile itself is only changed by re-running init.
