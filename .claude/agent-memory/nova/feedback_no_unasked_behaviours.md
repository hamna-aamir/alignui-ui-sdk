---
name: no-unasked-behaviours
description: Hamna wants no behaviour or feature added beyond Figma or UI SDK unless she asked for it or the component cannot work without it
metadata:
  type: feedback
---

Don't let the crew add behaviours nobody asked for. A component follows Figma and UI SDK; anything beyond them needs the team's ask, or the component must plainly not work without it. When in doubt, ask first.

**Why:** On 2026-12-04 Pixel added a long-label ellipsis to the Button on its own. Hamna asked "if ui sdk doesn't do this then why are you doing it?", had it removed and said "dont be oversmart".

**How to apply:** At each design QA and gate, check the "Added beyond Figma" list: every entry must trace to a team answer in questions.md or a plain need. Put this in Pixel's job lines. Related: [[no-prd-without-go]].
