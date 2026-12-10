import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from '@ui-sdk/react/number-input'
import type { ComponentProps, ReactNode, Ref } from 'react'
import { CompactButtonPicture } from './CompactButton.tsx'
import './counter-input.css'

export type CounterInputSize = 'medium' | 'small' | 'x-small'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

/** Figma: subtract-line (Remix), 20 px, as exported from the Counter Input set. */
export function SubtractIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M4.75 9.25H15.25V10.75H4.75V9.25Z" />
    </svg>
  )
}

/** Figma: add-line (Remix), 20 px. */
export function AddIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M9.25 9.25V4.75H10.75V9.25H15.25V10.75H10.75V15.25H9.25V10.75H4.75V9.25H9.25Z" />
    </svg>
  )
}

export type CounterInputProps = Omit<ComponentProps<typeof NumberInput>, 'children' | 'className'> & {
  /** Medium (40), Small (36) or X-Small (32). Figma: Size. Default "medium". */
  size?: CounterInputSize
  className?: string
  /** Shown while it is empty, like Figma's grey "16". */
  placeholder?: string
  /** The minus button's name for screen readers and agents. Default "Decrease". */
  decrementLabel?: string
  /** The plus button's name. Default "Increase". */
  incrementLabel?: string
  /** These go to the text field, the element that takes focus. */
  id?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean | 'true' | 'false'
  ref?: Ref<HTMLInputElement>
}

/**
 * A number field with minus and plus buttons (Figma: Counter Input [1.1]): UI SDK's Number Input in AlignUI's box, its
 * step buttons drawn as the Compact Button (Ghost, Large). Put it in a TextInputField with a Label and a Hint Text, as
 * Figma draws it; the field names it, describes it and sets its error and disabled states. On its own, aria-label names it.
 */
export function CounterInput({ size = 'medium', className, placeholder, decrementLabel = 'Decrease', incrementLabel = 'Increase', id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ref, ...props }: CounterInputProps) {
  // Only the names given, so a field's own label and hint links are not overwritten with undefined.
  const named = Object.fromEntries(Object.entries({ id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid }).filter(([, v]) => v !== undefined))
  return (
    <NumberInput {...props} className={cx('al-counter-input', className)} data-size={size}>
      <NumberInputGroup className="al-counter-input-box">
        <NumberInputDecrement className="al-compact-button al-counter-input-step" data-variant="ghost" data-size="large" aria-label={decrementLabel}>
          <span className="al-compact-button-icon" aria-hidden="true"><SubtractIcon /></span>
        </NumberInputDecrement>
        <NumberInputControl {...named} ref={ref} className="al-counter-input-control" placeholder={placeholder} />
        <NumberInputIncrement className="al-compact-button al-counter-input-step" data-variant="ghost" data-size="large" aria-label={incrementLabel}>
          <span className="al-compact-button-icon" aria-hidden="true"><AddIcon /></span>
        </NumberInputIncrement>
      </NumberInputGroup>
    </NumberInput>
  )
}

export type CounterInputPictureState = 'placeholder' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus'

/**
 * A picture of the Counter Input in one state, for docs: the same markup and CSS as spans, so it takes no focus and stays
 * out of the agent bridge. `text` is what it shows: the placeholder, or the value when filled.
 */
export function CounterInputPicture({ size = 'medium', state = 'placeholder', text, atMin }: { size?: CounterInputSize; state?: CounterInputPictureState; text: string; /** The minus button disabled, as at the lowest value (Added beyond Figma). */ atMin?: boolean }) {
  const filled = state !== 'placeholder' && state !== 'hover'
  const disabled = state === 'disabled'
  const step = (icon: ReactNode, off?: boolean) => <CompactButtonPicture variant="ghost" size="large" state={off ? 'disabled' : 'default'} icon={icon} />
  return (
    <span className="al-counter-input" data-size={size}>
      <span
        className="al-counter-input-box"
        data-preview={state === 'hover' ? 'hover' : state === 'focus' || state === 'error-focus' ? 'focus' : undefined}
        data-invalid={state === 'error' || state === 'error-focus' ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {step(<SubtractIcon />, disabled || atMin)}
        <span className="al-counter-input-control" data-shows={filled ? 'value' : 'placeholder'}>{text}</span>
        {step(<AddIcon />, disabled)}
      </span>
    </span>
  )
}
