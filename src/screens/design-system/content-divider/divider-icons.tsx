/* Sample icons for the Content Divider docs, exported as SVG from Figma's Icon Button Group type (414:4401; Remix Icon, 20 px), painted in currentColor. Docs samples only, never part of the Content Divider: icons arrive with R-001. */
const svg = (d: string) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d={d} fill="currentColor" />
  </svg>
)

/** add-line */
export const AddLineIcon = () => svg('M9.25 9.25V4.75H10.75V9.25H15.25V10.75H10.75V15.25H9.25V10.75H4.75V9.25H9.25Z')
/** arrow-left-s-line */
export const ArrowLeftSIcon = () => svg('M9.20434 9.99932L12.9168 13.7118L11.8563 14.7723L7.08334 9.99932L11.8563 5.22632L12.9168 6.28682L9.20434 9.99932Z')
/** arrow-right-s-line */
export const ArrowRightSIcon = () => svg('M10.7958 9.99932L7.08334 6.28682L8.14384 5.22632L12.9168 9.99932L8.14384 14.7723L7.08334 13.7118L10.7958 9.99932Z')
