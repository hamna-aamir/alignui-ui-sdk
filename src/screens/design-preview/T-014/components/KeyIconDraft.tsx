/*
 * DRAFT (T-014) of the AlignUI Key Icon, Figma "Key Icons [1.1]" (263:1850). Build moves it to src/components/ui/KeyIcon.tsx.
 *
 * An icon in a coloured circle. Built from UI SDK core, which has no such part; it is shown only: no focus, keys or
 * presses. Without `label` it is hidden from screen readers, for when the text beside it already names the thing. With
 * `label` it is one image with that name (role="img"), and the icon inside stays hidden.
 */
import type { ReactNode } from 'react'
import './state-colours.css'
import './key-icon-draft.css'

/** Figma: Style. */
export type KeyIconVariant = 'stroke' | 'lighter'
/** Figma: Color. Its Teal is Figma's state/verified, the sky blue the Badge calls Sky. */
export type KeyIconColor = 'gray' | 'blue' | 'orange' | 'red' | 'green' | 'yellow' | 'purple' | 'pink' | 'teal'
/** Figma: Size, in px: 2X-Large (64), X-Large (56), Large (48), Medium (40), Small (32). */
export type KeyIconSize = 64 | 56 | 48 | 40 | 32

export type KeyIconProps = {
  /** The icon, drawn in currentColor so it takes the Key Icon's colour. Figma: Pick Icon (default user-6-line). */
  children: ReactNode
  /** Default "stroke", Figma's. */
  variant?: KeyIconVariant
  /** Default "gray", Figma's. */
  color?: KeyIconColor
  /** Default 64, Figma's. */
  size?: KeyIconSize
  /** Its name, when no text beside it says what it shows: it is then one image with this name. Leave it out when the text beside it names the thing. */
  label?: string
  className?: string
} & { [data: `data-${string}`]: string | undefined }

export function KeyIconDraft({ children, variant = 'stroke', color = 'gray', size = 64, label, className, ...data }: KeyIconProps) {
  return (
    <span
      {...data}
      className={className ? `al-key-icon ${className}` : 'al-key-icon'}
      data-variant={variant}
      data-color={color}
      data-size={size}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <span className="al-key-icon-glyph" aria-hidden="true">{children}</span>
    </span>
  )
}

/** Figma's default Pick Icon, user-6-line (Remix), in currentColor. */
export function UserLineIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M10 13.75C12.7465 13.75 15.1488 14.9312 16.4553 16.6937L15.0738 17.347C14.0103 16.087 12.1353 15.25 10 15.25C7.86475 15.25 5.98975 16.087 4.92625 17.347L3.5455 16.693C4.852 14.9305 7.2535 13.75 10 13.75ZM10 2.5C10.9946 2.5 11.9484 2.89509 12.6517 3.59835C13.3549 4.30161 13.75 5.25544 13.75 6.25V8.5C13.7499 9.46635 13.3768 10.3954 12.7085 11.0933C12.0402 11.7913 11.1282 12.2043 10.1628 12.2463L10 12.25C9.00544 12.25 8.05161 11.8549 7.34835 11.1517C6.64509 10.4484 6.25 9.49456 6.25 8.5V6.25C6.25006 5.28365 6.62316 4.35463 7.2915 3.65667C7.95984 2.95871 8.87181 2.54569 9.83725 2.50375L10 2.5ZM10 4C9.42609 3.99997 8.87387 4.21924 8.45631 4.61296C8.03875 5.00668 7.78742 5.54508 7.75375 6.118L7.75 6.25V8.5C7.74944 9.08568 7.97727 9.6485 8.38508 10.0689C8.79289 10.4892 9.34855 10.734 9.93397 10.7512C10.5194 10.7684 11.0885 10.5566 11.5202 10.1609C11.952 9.76519 12.2125 9.2167 12.2463 8.632L12.25 8.5V6.25C12.25 5.65326 12.0129 5.08097 11.591 4.65901C11.169 4.23705 10.5967 4 10 4Z"
        fill="currentColor"
      />
    </svg>
  )
}
