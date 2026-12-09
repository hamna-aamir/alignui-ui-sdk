/*
 * The AlignUI Key Icon, Figma "Key Icons [1.1]" (263:1850).
 *
 * An icon in a coloured circle. Built from UI SDK core, which has no such part; it is shown only: no focus, keys or
 * presses. Without `label` it is hidden from screen readers, for when the text beside it already names the thing. With
 * `label` it is one image with that name (role="img"), and the icon inside stays hidden.
 */
import type { ReactNode } from 'react'
import './state-colours.css'
import './key-icon.css'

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

export function KeyIcon({ children, variant = 'stroke', color = 'gray', size = 64, label, className, ...data }: KeyIconProps) {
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
