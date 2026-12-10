/*
 * DRAFT (T-019): the Remix icons (20 px) the Dropdown Items and the Inline Select draw themselves, exported as SVG from
 * the AlignUI Figma file on 2026-12-10 and painted in currentColor, so each part sets its own colour. Build moves this to
 * src/components/ui/dropdown-icons.tsx. The leading icon (Figma's Pick Left) is the caller's, never one of these.
 */
const svg = (d: string) => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
)

/** arrow-down-s-line (41:233): the Inline Select's chevron while closed. */
export const ArrowDownIcon = () => svg('M10 10.879L13.7125 7.1665L14.773 8.227L10 13L5.22701 8.227L6.28751 7.1665L10 10.879Z')

/** arrow-up-s-line (41:225): the Inline Select's chevron while open (Figma: Active). */
export const ArrowUpIcon = () => svg('M9.99999 9.121L6.28749 12.8335L5.22699 11.773L9.99999 7L14.773 11.773L13.7125 12.8335L9.99999 9.121Z')

/** arrow-right-s-line (41:229): Figma's Right Icon default on a Dropdown Item. */
export const ArrowRightIcon = () => svg('M10.7958 9.99932L7.08334 6.28682L8.14384 5.22632L12.9168 9.99932L8.14384 14.7723L7.08334 13.7118L10.7958 9.99932Z')

/** check-line (41:8365): the chosen row's Right Icon in the Select page's popups. */
export const CheckIcon = () => svg('M8.50005 12.379L15.3941 5.48425L16.4553 6.54475L8.50005 14.5L3.72705 9.727L4.78755 8.6665L8.50005 12.379Z')

/** search-2-line (41:8553): the Search row's icon. */
export const SearchIcon = () => svg('M9.25 2.5C12.976 2.5 16 5.524 16 9.25C16 12.976 12.976 16 9.25 16C5.524 16 2.5 12.976 2.5 9.25C2.5 5.524 5.524 2.5 9.25 2.5ZM9.25 14.5C12.1502 14.5 14.5 12.1502 14.5 9.25C14.5 6.349 12.1502 4 9.25 4C6.349 4 4 6.349 4 9.25C4 12.1502 6.349 14.5 9.25 14.5ZM15.6137 14.5532L17.7355 16.6742L16.6742 17.7355L14.5532 15.6137L15.6137 14.5532V14.5532Z')

/** close-line (41:8373): the Search row's clear button while it holds text (Figma: Active). */
export const CloseIcon = () => svg('M9.99999 8.93955L13.7125 5.22705L14.773 6.28755L11.0605 10.0001L14.773 13.7126L13.7125 14.7731L9.99999 11.0606L6.28749 14.7731L5.22699 13.7126L8.93949 10.0001L5.22699 6.28755L6.28749 5.22705L9.99999 8.93955Z')
