/* DRAFT (T-009) of src/components/ui/FancyButton.tsx: the AlignUI Fancy Button on UI SDK's Button. Build moves it and its CSS into src/components/ui. */
import { Button } from '@ui-sdk/react/button'
import type { ComponentProps, ReactNode } from 'react'
import './fancy-button-draft.css'

/** Figma: Type (Neutral, Primary, Destructive, Basic). */
export type FancyButtonKind = 'neutral' | 'primary' | 'destructive' | 'basic'
/** Figma: Size (Medium (40), Small (36), X-Small (32)). */
export type FancyButtonSize = 'medium' | 'small' | 'x-small'

type Look = { kind?: FancyButtonKind; size?: FancyButtonSize }

/**
 * The Button with AlignUI's fancy look (Figma: Fancy Buttons [1.1]): a label, with an optional icon before and after it.
 * Figma's guideline: it shares the Button's properties; it has no icon-only and no 2X-Small.
 */
export type FancyButtonDraftProps = Omit<ComponentProps<typeof Button>, 'children' | 'className'> &
  Look & {
    /** The label, and its name. Figma: Edit Text. */
    children: ReactNode
    /** Figma: Left Icon and Pick Left. */
    leadingIcon?: ReactNode
    /** Figma: Right Icon and Pick Right. */
    trailingIcon?: ReactNode
    className?: string
  }

/** Shown while pending (Added beyond Figma, as the Button: "Spinner + label"): before the label, in the leading icon's place. */
function Spinner() {
  return (
    <span className="al-fancy-button-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function FancyButtonContent({ leadingIcon, trailingIcon, children }: { leadingIcon?: ReactNode; trailingIcon?: ReactNode; children: ReactNode }) {
  return (
    <>
      {leadingIcon && <span className="al-fancy-button-icon" data-side="leading" aria-hidden="true">{leadingIcon}</span>}
      <span className="al-fancy-button-label">{children}</span>
      {trailingIcon && <span className="al-fancy-button-icon" data-side="trailing" aria-hidden="true">{trailingIcon}</span>}
    </>
  )
}

export function FancyButtonDraft({ kind = 'neutral', size = 'medium', leadingIcon, trailingIcon, className, children, ...props }: FancyButtonDraftProps) {
  return (
    <Button {...props} className={['al-fancy-button', className].filter(Boolean).join(' ')} data-kind={kind} data-size={size}>
      <Spinner />
      <FancyButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</FancyButtonContent>
    </Button>
  )
}

/**
 * A picture of the Fancy Button in one state, for docs: the same markup and CSS, but a span, so it is no control, takes
 * no focus and stays out of the agent bridge. Not for product screens.
 */
export function FancyButtonPicture({ kind = 'neutral', size = 'medium', state = 'default', leadingIcon, trailingIcon, children }: Look & {
  /** focus and disabled-focus are looks Figma doesn't draw (Added beyond Figma). */
  state?: 'default' | 'hover' | 'focus' | 'disabled' | 'disabled-focus'
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  children: ReactNode
}) {
  return (
    <span
      className="al-fancy-button"
      data-kind={kind}
      data-size={size}
      data-preview={state === 'hover' || state === 'focus' ? state : state === 'disabled-focus' ? 'focus' : undefined}
      data-disabled={state === 'disabled' || state === 'disabled-focus' ? '' : undefined}
    >
      <FancyButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</FancyButtonContent>
    </span>
  )
}
