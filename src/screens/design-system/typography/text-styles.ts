import type { FontName } from './fonts.ts'

/*
 * Every AlignUI text style, as the AlignUI Figma file defines it (figwright get_styles, read 2026-12-03).
 * Values are Figma's: size and line height in px, letter spacing in % of the size, weight as the font's wght.
 * The CSS that renders them is src/theme/typography.css (each style a class built from the type tokens); the page reads
 * the live result back from the browser and compares it with these.
 *
 * Families: Figma's "Inter" is Inter's text cut and "Inter Variable" the variable font at optical size 26; in code
 * each is its own family on the one variable Inter file, with its optical size (opsz) pinned. "Inter Display", Inter's
 * display cut, is its own font in code too.
 * Subheading is set in capitals: get_styles doesn't return text case, but every one of its 175 uses in the file
 * is UPPER, and the file's guideline says "Subheadings are capitalized".
 */
export type FigmaFamily = 'Inter' | 'Inter Display' | 'Inter Variable' | 'DM Mono'

export type TextStyle = {
  figma: string
  family: FigmaFamily
  weight: number
  size: number
  lineHeight: number
  letterSpacing: number
  upper?: true
}

const FIGMA: TextStyle[] = [
  { figma: 'Landing Title/H1 Title', family: 'Inter Variable', weight: 550, size: 56, lineHeight: 64, letterSpacing: -1 },
  { figma: 'Landing Title/H2 Title', family: 'Inter Variable', weight: 550, size: 48, lineHeight: 56, letterSpacing: -1 },
  { figma: 'Landing Title/H3 Title', family: 'Inter Variable', weight: 550, size: 40, lineHeight: 48, letterSpacing: -1 },
  { figma: 'Landing Title/H4 Title', family: 'Inter Variable', weight: 550, size: 32, lineHeight: 40, letterSpacing: -0.5 },
  { figma: 'Landing Title/H5 Title', family: 'Inter Variable', weight: 550, size: 24, lineHeight: 32, letterSpacing: -0.5 },
  { figma: 'Landing Title/H6 Title', family: 'Inter Variable', weight: 550, size: 20, lineHeight: 28, letterSpacing: -0.6 },
  { figma: 'Title/H1 Title', family: 'Inter Display', weight: 500, size: 56, lineHeight: 64, letterSpacing: -1 },
  { figma: 'Title/H2 Title', family: 'Inter Display', weight: 500, size: 48, lineHeight: 56, letterSpacing: -1 },
  { figma: 'Title/H3 Title', family: 'Inter Display', weight: 500, size: 40, lineHeight: 48, letterSpacing: -1 },
  { figma: 'Title/H4 Title', family: 'Inter Display', weight: 500, size: 32, lineHeight: 40, letterSpacing: -0.5 },
  { figma: 'Title/H5 Title', family: 'Inter Display', weight: 500, size: 24, lineHeight: 32, letterSpacing: 0 },
  { figma: 'Title/H6 Title', family: 'Inter Display', weight: 500, size: 20, lineHeight: 28, letterSpacing: 0 },
  { figma: 'Label/X Large', family: 'Inter', weight: 500, size: 24, lineHeight: 32, letterSpacing: -1.5 },
  { figma: 'Label/Large', family: 'Inter', weight: 500, size: 18, lineHeight: 24, letterSpacing: -1.5 },
  { figma: 'Label/Medium', family: 'Inter', weight: 500, size: 16, lineHeight: 24, letterSpacing: -1.1 },
  { figma: 'Label/Small', family: 'Inter', weight: 500, size: 14, lineHeight: 20, letterSpacing: -0.6 },
  { figma: 'Label/Compact', family: 'Inter', weight: 500, size: 13, lineHeight: 20, letterSpacing: -0.6 },
  { figma: 'Label/X Small', family: 'Inter', weight: 500, size: 12, lineHeight: 16, letterSpacing: 0 },
  { figma: 'Paragraph/X Large', family: 'Inter', weight: 400, size: 24, lineHeight: 32, letterSpacing: -1.5 },
  { figma: 'Paragraph/Large', family: 'Inter', weight: 400, size: 18, lineHeight: 24, letterSpacing: -1.5 },
  { figma: 'Paragraph/Medium', family: 'Inter', weight: 400, size: 16, lineHeight: 24, letterSpacing: -1.1 },
  { figma: 'Paragraph/Small', family: 'Inter', weight: 400, size: 14, lineHeight: 20, letterSpacing: -0.6 },
  { figma: 'Paragraph/Compact', family: 'Inter', weight: 400, size: 13, lineHeight: 20, letterSpacing: -0.6 },
  { figma: 'Paragraph/X Small', family: 'Inter', weight: 400, size: 12, lineHeight: 16, letterSpacing: 0 },
  { figma: 'Subheading/Medium', family: 'Inter', weight: 500, size: 16, lineHeight: 24, letterSpacing: 6, upper: true },
  { figma: 'Subheading/Small', family: 'Inter', weight: 500, size: 14, lineHeight: 20, letterSpacing: 6, upper: true },
  { figma: 'Subheading/X Small', family: 'Inter', weight: 500, size: 12, lineHeight: 16, letterSpacing: 4, upper: true },
  { figma: 'Subheading/2X Small', family: 'Inter', weight: 500, size: 11, lineHeight: 12, letterSpacing: 2, upper: true },
  { figma: 'DM Mono/Medium', family: 'DM Mono', weight: 500, size: 16, lineHeight: 24, letterSpacing: 0 },
  { figma: 'DM Mono/Small', family: 'DM Mono', weight: 500, size: 14, lineHeight: 20, letterSpacing: 0 },
  { figma: 'DM Mono/X-Small', family: 'DM Mono', weight: 500, size: 12, lineHeight: 16, letterSpacing: 0 },
  { figma: 'DM Mono/2X-Small', family: 'DM Mono', weight: 500, size: 10, lineHeight: 16, letterSpacing: 0 },
  { figma: 'Docs/Label', family: 'Inter', weight: 500, size: 18, lineHeight: 32, letterSpacing: -1.5 },
  { figma: 'Docs/Paragraph', family: 'Inter', weight: 400, size: 18, lineHeight: 32, letterSpacing: -1.5 },
]

/** Group order on the page: the file's own overview order, then the two groups it doesn't show there. */
export const GROUPS = [
  { name: 'Title', id: 'title', lede: 'Headings, H1 to H6, each a level of importance. Inter Display, weight 500.' },
  { name: 'Label', id: 'label', lede: 'Names and identifies elements. Weight 500 sets labels apart from paragraphs.' },
  { name: 'Paragraph', id: 'paragraph', lede: 'Body text and explanations, at weight 400 for comfortable reading.' },
  { name: 'Subheading', id: 'subheading', lede: 'Breaks content into sections. Set in capitals, with wide letter spacing.' },
  { name: 'DM Mono', id: 'dm-mono', lede: 'Monospaced text in DM Mono, weight 500.' },
  { name: 'Landing Title', id: 'landing-title', lede: "Title's sizes in Inter Variable at optical size 26, weight 550." },
  { name: 'Docs', id: 'docs', lede: 'The styles the AlignUI Figma file sets its own guideline pages in.' },
] as const

/** Code name: "text-" plus the Figma name lower-cased, "/" and spaces turned into "-" (Label/X Large → text-label-x-large). */
export const classOf = (figma: string) => `text-${figma.toLowerCase().replace(/[/\s]+/g, '-')}`

export const groupOf = (style: TextStyle) => style.figma.split('/')[0]

export const TEXT_STYLES = GROUPS.flatMap((g) => FIGMA.filter((s) => groupOf(s) === g.name))

/** The optical size each Figma family pins on the one variable Inter. Inter Display and DM Mono have none. */
export const OPSZ: Record<FigmaFamily, number | null> = { Inter: 14, 'Inter Display': null, 'Inter Variable': 26, 'DM Mono': null }

/** The code family (FONTS, --font-family-*) each Figma family renders with: each under its own name. */
export const FONT_OF: Record<FigmaFamily, FontName> = { Inter: 'Inter', 'Inter Display': 'Inter Display', 'Inter Variable': 'Inter Variable', 'DM Mono': 'DM Mono' }
