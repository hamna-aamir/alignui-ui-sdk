/* DRAFT (T-009) of src/components/ui/LinkButton.tsx: the AlignUI Link Button on UI SDK's Button. Build moves it and its CSS into src/components/ui. */
import { Button } from '@ui-sdk/react/button'
import type { ComponentProps, ReactNode } from 'react'
import './link-button-draft.css'

export type LinkButtonVariant = 'gray' | 'black' | 'primary' | 'error' | 'modifiable'
export type LinkButtonSize = 'medium' | 'small'

type Look = { variant?: LinkButtonVariant; size?: LinkButtonSize; underline?: boolean }

/**
 * A text button that looks like a link (Figma: Link Buttons [1.1]). It is UI SDK's Button: a native button for an
 * action, or a real link when it goes to a page, by passing an <a href> to `render` (UI SDK's own way).
 */
export type LinkButtonDraftProps = Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'color'> &
  Look & {
    children: ReactNode
    /** Figma: Left Icon and Pick Left. */
    leadingIcon?: ReactNode
    /** Figma: Right Icon and Pick Right. */
    trailingIcon?: ReactNode
    className?: string
    /**
     * Modifiable only: its colour, any CSS colour, for its label and icons ("Selection Colors" in Figma's guideline). White
     * (neutral/slate/0) when unset; "inherit" takes the colour of the text around it. Ignored by the other styles.
     */
    color?: string
  }

/** Shown while pending (Added beyond Figma, as the Button): before the label, in the leading icon's place. */
function Spinner() {
  return (
    <span className="al-link-button-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function LinkButtonContent({ leadingIcon, trailingIcon, children }: { leadingIcon?: ReactNode; trailingIcon?: ReactNode; children: ReactNode }) {
  return (
    <>
      {leadingIcon && <span className="al-link-button-icon" data-side="leading" aria-hidden="true">{leadingIcon}</span>}
      <span className="al-link-button-label">{children}</span>
      {trailingIcon && <span className="al-link-button-icon" data-side="trailing" aria-hidden="true">{trailingIcon}</span>}
    </>
  )
}

export function LinkButtonDraft({ variant = 'gray', size = 'medium', underline = false, leadingIcon, trailingIcon, className, color, style, children, ...props }: LinkButtonDraftProps) {
  return (
    <Button
      {...props}
      className={['al-link-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-underline={underline ? '' : undefined}
      style={variant === 'modifiable' && color ? (state) => ({ ...(typeof style === 'function' ? style(state) : style), color }) : style}
    >
      <Spinner />
      <LinkButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</LinkButtonContent>
    </Button>
  )
}

/**
 * A picture of the Link Button in one state, for docs: the same markup and CSS, but a span, so it is no control, takes
 * no focus and stays out of the agent bridge. Not for product screens.
 */
export function LinkButtonPicture({ variant = 'gray', size = 'medium', underline = false, state = 'default', leadingIcon, trailingIcon, color, children }: Look & {
  /** disabled-focus: a disabled one that keeps focus (focusableWhenDisabled), a look Figma doesn't draw. */
  state?: 'default' | 'hover' | 'focus' | 'disabled' | 'disabled-focus'
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  color?: string
  children: ReactNode
}) {
  return (
    <span
      className="al-link-button"
      data-variant={variant}
      data-size={size}
      data-underline={underline ? '' : undefined}
      data-preview={state === 'hover' || state === 'focus' ? state : state === 'disabled-focus' ? 'focus' : undefined}
      data-disabled={state === 'disabled' || state === 'disabled-focus' ? '' : undefined}
      style={variant === 'modifiable' && color ? { color } : undefined}
    >
      <LinkButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</LinkButtonContent>
    </span>
  )
}
