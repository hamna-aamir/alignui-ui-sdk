/* DRAFT (T-013) of the AlignUI Digit Input. Build moves it to src/components/ui/DigitInput.tsx with digit-input.css. */
import { OTPInput, OTPInputGroup, OTPInputSlot } from '@ui-sdk/react/otp-input'
import { useState, type ComponentProps, type PointerEvent } from 'react'
import './digit-input-draft.css'

/**
 * UI SDK's OTP Input with AlignUI's look: one box per character, but one native input underneath, so it is one field
 * to the keyboard, screen readers, forms and autofill. Every OTP Input prop passes through; `maxLength` sets how many
 * boxes it draws.
 */
export type DigitInputProps = Omit<ComponentProps<typeof OTPInput>, 'children' | 'className'> & {
  className?: string
  /** Its error look, Figma's Error state: sets aria-invalid on the input. Inside a Field, the Field's `invalid` does the same. */
  invalid?: boolean
}

/**
 * The box under a mouse pointer, for Figma's Hover. The field's one native input lies over every box, so no box can be
 * hovered by CSS alone: the pointer's position picks it, as UI SDK's own click does when it picks the box to edit.
 */
function boxUnder(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse') return null
  const boxes = event.currentTarget.querySelectorAll<HTMLElement>('.al-digit-input-box')
  const at = [...boxes].findIndex((box) => {
    const r = box.getBoundingClientRect()
    return event.clientX >= r.left && event.clientX < r.right && event.clientY >= r.top && event.clientY < r.bottom
  })
  return at < 0 ? null : at
}

export function DigitInput({ maxLength = 4, className, invalid, onPointerMove, onPointerLeave, ...props }: DigitInputProps) {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <OTPInput
      {...props}
      onPointerMove={(event) => {
        setHover(boxUnder(event))
        onPointerMove?.(event)
      }}
      onPointerLeave={(event) => {
        setHover(null)
        onPointerLeave?.(event)
      }}
      maxLength={maxLength}
      textAlign="center"
      aria-invalid={invalid || props['aria-invalid'] || undefined}
      className={['al-digit-input', className].filter(Boolean).join(' ')}
    >
      <OTPInputGroup className="al-digit-input-group">
        {Array.from({ length: maxLength }, (_, index) => (
          <OTPInputSlot key={index} index={index} className="al-digit-input-box" data-hover={hover === index ? '' : undefined} />
        ))}
      </OTPInputGroup>
    </OTPInput>
  )
}

export type DigitBoxState = 'default' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus'

/**
 * A picture of one box in one state, as Figma draws it, for docs: the same classes and CSS, but a span, so it is no
 * control, takes no focus and stays out of the agent bridge. Not for product screens.
 */
export function DigitBoxPicture({ state, char }: { state: DigitBoxState; char?: string }) {
  const caret = state === 'focus' || state === 'error-focus'
  return (
    <span
      className="al-digit-input-box"
      data-preview={state}
      data-filled={char ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
      data-active={caret ? '' : undefined}
      data-fake-caret={caret && !char ? '' : undefined}
    >
      {char}
    </span>
  )
}
