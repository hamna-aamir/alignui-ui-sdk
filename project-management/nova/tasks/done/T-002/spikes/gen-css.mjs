import { TEXT_STYLES, classOf, OPSZ } from '../../src/screens/design-preview/T-002/typography/text-styles.ts'
const uniq = (a) => [...new Set(a)].sort((x, y) => x - y)
const rem = (px) => `${px / 16}rem`
const lsName = (p) => (p < 0 ? `minus-${String(-p).replace('.', '-')}` : String(p).replace('.', '-'))
const sizes = uniq(TEXT_STYLES.map((s) => s.size))
const lhs = uniq(TEXT_STYLES.map((s) => s.lineHeight))
const weights = uniq(TEXT_STYLES.map((s) => s.weight))
const lss = uniq(TEXT_STYLES.map((s) => s.letterSpacing))
const famVar = (f) => (f === 'DM Mono' ? '--font-family-dm-mono' : '--font-family-inter')
const opszVar = (f) => `--font-opsz-${f.toLowerCase().replace(/\s+/g, '-')}`
let css = `/*
 * DRAFT of src/theme/typography.css (T-002). AlignUI's type tokens and its 34 text styles, from the AlignUI Figma
 * file's text styles (the file has no type variables, so the tokens are the values its styles use).
 *
 * Naming, one rule for all: a scale token is its kind plus its Figma value (--font-size-16 is 16 px, like the
 * file's own spacing-16); a minus sign is "minus-" and a decimal point "-" (--letter-spacing-minus-1-1 is -1.1%).
 * A text style is a class: "text-" plus the Figma name lower-cased, "/" and spaces turned into "-"
 * (Label/X Large is .text-label-x-large).
 *
 * Sizes and line heights are rem (16 px = 1rem), so text follows the browser's text size. Letter spacing is em,
 * the Figma percentage of the size. Figma's three Inter families are one variable Inter with its optical size
 * pinned: Inter is opsz 14 (text), Inter Variable opsz 26, Inter Display opsz 32. Fonts load in fonts.css.
 */
:root {
  /* Families, with the fallback each shows while its font loads or if it fails */
  --font-family-inter: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --font-family-dm-mono: 'DM Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;

  /* Optical size of the variable Inter, per Figma family */
${['Inter', 'Inter Variable', 'Inter Display'].map((f) => `  ${opszVar(f)}: ${OPSZ[f]};`).join('\n')}

  /* Sizes */
${sizes.map((p) => `  --font-size-${p}: ${rem(p)};`).join('\n')}

  /* Line heights */
${lhs.map((p) => `  --line-height-${p}: ${rem(p)};`).join('\n')}

  /* Weights (550 is the Landing titles' Medium on the variable font) */
${weights.map((w) => `  --font-weight-${w}: ${w};`).join('\n')}

  /* Letter spacing, Figma % of the size */
${lss.map((p) => `  --letter-spacing-${lsName(p)}: ${p === 0 ? '0' : `${Math.round(p * 10) / 1000}em`};`).join('\n')}
}

/* Text styles, in the docs page's order */
`
for (const s of TEXT_STYLES) {
  css += `.${classOf(s.figma)} {
  font-family: var(${famVar(s.family)});
  font-size: var(--font-size-${s.size});
  line-height: var(--line-height-${s.lineHeight});
  font-weight: var(--font-weight-${s.weight});
  letter-spacing: var(--letter-spacing-${lsName(s.letterSpacing)});
  font-variation-settings: ${OPSZ[s.family] ? `'opsz' var(${opszVar(s.family)})` : 'normal'};${s.upper ? '\n  text-transform: uppercase;' : ''}
}

`
}
process.stdout.write(css.trimEnd() + '\n')
