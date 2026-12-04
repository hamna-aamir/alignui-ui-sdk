import { Button as UiButton } from '@ui-sdk/react/button'
import type { ComponentProps, ReactNode } from 'react'
import './button.css'

export type ButtonKind = 'primary' | 'neutral' | 'error'
export type ButtonVariant = 'filled' | 'stroke' | 'lighter' | 'ghost'
export type ButtonSize = 'medium' | 'small' | 'x-small' | '2x-small'

type Look = { kind?: ButtonKind; variant?: ButtonVariant; size?: ButtonSize }
type Base = Omit<ComponentProps<typeof UiButton>, 'children' | 'className'> & Look & { className?: string }

/** A label, with an optional icon before and after it (Figma: Left Icon, Right Icon). */
type Labelled = Base & { children: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode; icon?: never }
/** Icon only (Figma: Only Icon = On): the icon, named by aria-label. */
type IconOnly = Base & { icon: ReactNode; 'aria-label': string; children?: never; leadingIcon?: never; trailingIcon?: never }

export type ButtonProps = Labelled | IconOnly

/** What sits inside the button: the icon alone, or the label with its icons. */
function ButtonContent({ icon, leadingIcon, trailingIcon, children }: { icon?: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode; children?: ReactNode }) {
  if (icon) return <span className="al-button-icon" aria-hidden="true">{icon}</span>
  return (
    <>
      {leadingIcon && <span className="al-button-icon" data-side="leading" aria-hidden="true">{leadingIcon}</span>}
      <span className="al-button-label">{children}</span>
      {trailingIcon && <span className="al-button-icon" data-side="trailing" aria-hidden="true">{trailingIcon}</span>}
    </>
  )
}

/**
 * Shown while the button is pending (Added beyond Figma: Figma has no loading look): before the label, in the leading
 * icon's place; alone, over the content, on icon only and 2X-Small. The label always stays the button's name.
 */
function Spinner() {
  return (
    <span className="al-button-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function Button({ kind = 'primary', variant = 'filled', size = 'medium', className, children, leadingIcon, trailingIcon, icon, ...props }: ButtonProps) {
  return (
    <UiButton
      {...props}
      className={['al-button', className].filter(Boolean).join(' ')}
      data-kind={kind}
      data-variant={variant}
      data-size={size}
      data-icon-only={icon ? '' : undefined}
    >
      <Spinner />
      <ButtonContent icon={icon} leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</ButtonContent>
    </UiButton>
  )
}

/**
 * A picture of the button in one state, for docs: the same markup and CSS, but a span, so it is no control, takes no
 * focus and stays out of the agent bridge. Not for product screens.
 */
export function ButtonPicture({ kind = 'primary', variant = 'filled', size = 'medium', state = 'default', icon, leadingIcon, trailingIcon, children }: Look & {
  /** disabled-focus: a disabled button that keeps focus (focusableWhenDisabled), a look Figma doesn't draw. */
  state?: 'default' | 'hover' | 'focus' | 'disabled' | 'disabled-focus'
  icon?: ReactNode
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  children?: ReactNode
}) {
  return (
    <span
      className="al-button"
      data-kind={kind}
      data-variant={variant}
      data-size={size}
      data-icon-only={icon ? '' : undefined}
      data-preview={state === 'hover' || state === 'focus' ? state : state === 'disabled-focus' ? 'focus' : undefined}
      data-disabled={state === 'disabled' || state === 'disabled-focus' ? '' : undefined}
    >
      <ButtonContent icon={icon} leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</ButtonContent>
    </span>
  )
}
