/*
 * DRAFT (T-014) of the AlignUI Badge, Figma "Badge [1.1]" (118:2324). Build moves it to src/components/ui/Badge.tsx.
 *
 * Built from UI SDK core, which has no Badge; it is shown only: no focus, keys or presses, so nothing in core runs. Its
 * text (or number) is plain text, read as part of what it sits on (a Checkbox Label's or a Select item's name, for
 * example). The dot and the icons are hidden from screen readers. Disabled is only a look.
 */
import type { ReactNode } from 'react'
import './state-colours.css'
import './badge-draft.css'

/** Figma: Style. */
export type BadgeVariant = 'filled' | 'light' | 'lighter' | 'stroke'
/** Figma: Color. */
export type BadgeColor = 'gray' | 'blue' | 'orange' | 'red' | 'green' | 'yellow' | 'purple' | 'sky' | 'pink' | 'teal'
/** Figma: Size, Medium (20) and Small (16). */
export type BadgeSize = 'medium' | 'small'

export type BadgeProps = {
  /** The badge's text, or its number with `number`. Figma: Edit Text, Edit Number. Small shows it in capitals; it is read as typed. */
  children: ReactNode
  /** Default "filled", Figma's. */
  variant?: BadgeVariant
  /** Default "gray", Figma's. */
  color?: BadgeColor
  /** Default "small", Figma's. */
  size?: BadgeSize
  /** Figma: Type With Dot. A dot before the text, in the text's colour. */
  dot?: boolean
  /** Figma: Type Left Icon or Right Icon, Pick Icon. A 12 px (small) or 16 px (medium) icon in the text's colour: draw it in currentColor. */
  icon?: ReactNode
  /** Which side `icon` sits on. Default "start" (Figma: Left Icon); "end" is Right Icon. */
  iconSide?: 'start' | 'end'
  /** Figma: Number On. A round badge for a short count, like 2 or 12, with nothing else in it. */
  number?: boolean
  /** Figma: Disabled. A grey outline look for a badge on something disabled; it changes nothing else. */
  disabled?: boolean
  className?: string
} & { [data: `data-${string}`]: string | undefined }

export function BadgeDraft({ children, variant = 'filled', color = 'gray', size = 'small', dot, icon, iconSide = 'start', number, disabled, className, ...data }: BadgeProps) {
  const lead = !number && !dot && icon && iconSide === 'start'
  const trail = !number && !dot && icon && iconSide === 'end'
  return (
    <span
      {...data}
      className={className ? `al-badge ${className}` : 'al-badge'}
      data-variant={variant}
      data-color={color}
      data-size={size}
      data-type={number ? 'number' : dot ? 'dot' : lead ? 'left-icon' : trail ? 'right-icon' : 'basic'}
      data-disabled={disabled ? '' : undefined}
    >
      {dot && !number && (
        <span className="al-badge-dot" aria-hidden="true">
          <span />
        </span>
      )}
      {lead && <span className="al-badge-icon" aria-hidden="true">{icon}</span>}
      <span className="al-badge-text">{children}</span>
      {trail && <span className="al-badge-icon" aria-hidden="true">{icon}</span>}
    </span>
  )
}
