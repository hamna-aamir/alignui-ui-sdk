/* DRAFT (T-009) of src/components/ui/CompactButton.tsx: the AlignUI Compact Button on UI SDK's Button. Build moves it and its CSS into src/components/ui. */
import { Button } from '@ui-sdk/react/button'
import type { ComponentProps, ReactNode } from 'react'
import './compact-button-draft.css'

export type CompactButtonVariant = 'stroke' | 'ghost' | 'white' | 'modifiable'
export type CompactButtonSize = 'large' | 'medium'

type Look = { variant?: CompactButtonVariant; size?: CompactButtonSize; fullRadius?: boolean }

/** Always an icon alone (Figma: Pick Icon), so aria-label is its name. */
export type CompactButtonDraftProps = Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'color'> &
  Look & {
    icon: ReactNode
    'aria-label': string
    className?: string
    /**
     * Modifiable only: its colour, any CSS colour, as Figma's guideline lets you "tailor the button's color". White
     * (neutral/slate/0) when unset; "inherit" takes the colour of the text around it. Ignored by the other styles.
     */
    color?: string
  }

/**
 * Shown while the button is pending (Added beyond Figma, as the Button's icon only): the spinner alone, over the icon,
 * which goes invisible but stays laid out, so the button keeps its size and its name.
 */
function Spinner() {
  return (
    <span className="al-compact-button-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function CompactButtonDraft({ variant = 'stroke', size = 'large', fullRadius = false, icon, className, color, style, ...props }: CompactButtonDraftProps) {
  return (
    <Button
      {...props}
      className={['al-compact-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-full-radius={fullRadius ? '' : undefined}
      style={variant === 'modifiable' && color ? (state) => ({ ...(typeof style === 'function' ? style(state) : style), color }) : style}
    >
      <Spinner />
      <span className="al-compact-button-icon" aria-hidden="true">{icon}</span>
    </Button>
  )
}

/**
 * A picture of the button in one state, for docs: the same markup and CSS, but a span, so it is no control, takes no
 * focus and stays out of the agent bridge. Not for product screens.
 */
export function CompactButtonPicture({ variant = 'stroke', size = 'large', fullRadius = false, state = 'default', icon, color }: Look & {
  /** Modifiable only, as on the button. */
  color?: string
  /** disabled-focus: a disabled button that keeps focus (focusableWhenDisabled), a look Figma doesn't draw. */
  state?: 'default' | 'hover' | 'active' | 'disabled' | 'disabled-focus'
  icon: ReactNode
}) {
  return (
    <span
      className="al-compact-button"
      data-variant={variant}
      data-size={size}
      data-full-radius={fullRadius ? '' : undefined}
      data-preview={state === 'hover' || state === 'active' ? state : state === 'disabled-focus' ? 'focus' : undefined}
      data-disabled={state === 'disabled' || state === 'disabled-focus' ? '' : undefined}
      style={variant === 'modifiable' && color ? { color } : undefined}
    >
      <span className="al-compact-button-icon">{icon}</span>
    </span>
  )
}
