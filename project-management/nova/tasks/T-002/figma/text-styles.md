# AlignUI Figma text styles (local styles, figwright get_styles)

Read: 2026-12-03T09:24Z · file "Align UI ✦ Design System [2.0] (Copy) UISDK" · Typography page 553:14957 (frames: Typography [Overview] 2697:307, Typography [Guidelines] 2708:673)

No typography variables in the file (its FLOAT variables are spacing-* and radius-* only). Text case is not in get_styles: Subheading/* is UPPER on all 175 uses on the Typography page and the guideline says "Subheadings are capitalized"; every other style is ORIGINAL.

| Style | Family | Style / axes | Size | Line height | Letter spacing |
|---|---|---|---|---|---|
| Landing Title/H1 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 56 | 64 px | -1% |
| Landing Title/H2 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 48 | 56 px | -1% |
| Landing Title/H3 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 40 | 48 px | -1% |
| Landing Title/H4 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 32 | 40 px | -0.5% |
| Landing Title/H5 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 24 | 32 px | -0.5% |
| Landing Title/H6 Title | Inter Variable | Medium {"wght": 550, "opsz": 26} | 20 | 28 px | -0.6% |
| Title/H1 Title | Inter Display | Medium | 56 | 64 px | -1% |
| Title/H2 Title | Inter Display | Medium | 48 | 56 px | -1% |
| Title/H3 Title | Inter Display | Medium | 40 | 48 px | -1% |
| Title/H4 Title | Inter Display | Medium | 32 | 40 px | -0.5% |
| Title/H5 Title | Inter Display | Medium | 24 | 32 px | 0% |
| Title/H6 Title | Inter Display | Medium | 20 | 28 px | 0% |
| Label/X Large | Inter | Medium {"slnt": 0, "wght": 500} | 24 | 32 px | -1.5% |
| Label/Large | Inter | Medium {"slnt": 0, "wght": 500} | 18 | 24 px | -1.5% |
| Label/Medium | Inter | Medium {"slnt": 0, "wght": 500} | 16 | 24 px | -1.1% |
| Label/Small | Inter | Medium {"slnt": 0, "wght": 500} | 14 | 20 px | -0.6% |
| Label/Compact | Inter | Medium {"slnt": 0, "wght": 500} | 13 | 20 px | -0.6% |
| Label/X Small | Inter | Medium {"slnt": 0, "wght": 500} | 12 | 16 px | 0% |
| Paragraph/X Large | Inter | Regular {"slnt": 0, "wght": 400} | 24 | 32 px | -1.5% |
| Paragraph/Large | Inter | Regular {"slnt": 0, "wght": 400} | 18 | 24 px | -1.5% |
| Paragraph/Medium | Inter | Regular {"slnt": 0, "wght": 400} | 16 | 24 px | -1.1% |
| Paragraph/Small | Inter | Regular {"slnt": 0, "wght": 400} | 14 | 20 px | -0.6% |
| Paragraph/Compact | Inter | Regular {"slnt": 0, "wght": 400} | 13 | 20 px | -0.6% |
| Paragraph/X Small | Inter | Regular {"slnt": 0, "wght": 400} | 12 | 16 px | 0% |
| Subheading/Medium | Inter | Medium {"slnt": 0, "wght": 500} | 16 | 24 px | 6% |
| Subheading/Small | Inter | Medium {"slnt": 0, "wght": 500} | 14 | 20 px | 6% |
| Subheading/X Small | Inter | Medium {"slnt": 0, "wght": 500} | 12 | 16 px | 4% |
| Subheading/2X Small | Inter | Medium {"slnt": 0, "wght": 500} | 11 | 12 px | 2% |
| DM Mono/Medium | DM Mono | Medium | 16 | 24 px | 0% |
| DM Mono/Small | DM Mono | Medium | 14 | 20 px | 0% |
| DM Mono/X-Small | DM Mono | Medium | 12 | 16 px | 0% |
| DM Mono/2X-Small | DM Mono | Medium | 10 | 16 px | 0% |
| Docs/Label | Inter | Medium {"slnt": 0, "wght": 500} | 18 | 32 px | -1.5% |
| Docs/Paragraph | Inter | Regular {"slnt": 0, "wght": 400} | 18 | 32 px | -1.5% |

## Re-read live by Check · 2026-12-03T10:03Z
figwright (plugin 0.8.0, runner `.claude/skills/nova/engine/figwright-run.mjs`), file and page as above: `get_styles` gives the same 34 text styles with the same family, style, variation axes, size, line height (px) and letter spacing (%) as the table above, 0 differ. Text case from `scan_text_nodes` on the page (279 text nodes): Subheading/* UPPER on all 175 uses (6 + 32 + 136 + 1); every other used style ORIGINAL; Landing Title/*, Label/Compact, Paragraph/Compact and DM Mono/* have no use on the page. OpenType features: figwright's `get_node` (full fidelity) returns no openTypeFeatures field on any text node, so whether the styles set ss/cv is not readable through figwright.
