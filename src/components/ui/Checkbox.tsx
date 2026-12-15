import { Checkbox as UiCheckbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { useState, type ComponentProps } from 'react'
import './checkbox.css'

/** Figma: Size, Medium (20) and Small (16). */
export type CheckboxSize = 'medium' | 'small'

export type CheckboxProps = Omit<ComponentProps<typeof UiCheckbox>, 'children' | 'className'> & {
  /** Default "medium", Figma's. */
  size?: CheckboxSize
  className?: string
}

/* Figma's own marks, in the box's own coordinates: the check (227:1993) and the dash (Subtract), per size. */
const CHECK = 'M9.06066 1.06066L3.53033 6.59099L0 3.06066L1.06066 2L3.53033 4.46967L8 0L9.06066 1.06066Z'
const MARK = {
  medium: { box: '0 0 20 20', check: 'translate(5.46967 6.96973)', dash: 'M6 10.75V9.25H14V10.75H6Z' },
  small: { box: '0 0 16 16', check: 'translate(3.46967 4.96973)', dash: 'M4 8.75V7.25H12V8.75H4Z' },
} as const

function Mark({ size, indeterminate }: { size: CheckboxSize; indeterminate: boolean }) {
  const m = MARK[size]
  return (
    <svg className="al-checkbox-mark" viewBox={m.box} fill="currentColor" aria-hidden="true">
      {indeterminate ? <path fillRule="evenodd" clipRule="evenodd" d={m.dash} /> : <path fillRule="evenodd" clipRule="evenodd" transform={m.check} d={CHECK} />}
    </svg>
  )
}

/**
 * The live mark. While it fades out after an uncheck its state already reads unchecked, so it keeps the shape it had (a
 * dash fading out stays a dash).
 */
function LiveMark({ size, checked, indeterminate }: { size: CheckboxSize; checked: boolean; indeterminate: boolean }) {
  const [dash, setDash] = useState(indeterminate)
  if ((checked || indeterminate) && dash !== indeterminate) setDash(indeterminate)
  return <Mark size={size} indeterminate={dash} />
}

/** Figma's box: the 16 (or 14) px fill, and, while unchecked, the white face inside it with its shadow. */
function Box() {
  return (
    <span className="al-checkbox-frame" aria-hidden="true">
      <span className="al-checkbox-box">
        <span className="al-checkbox-face" />
      </span>
    </span>
  )
}

/**
 * The AlignUI Checkbox (Figma: Checkbox [1.1], 227:2002) on UI SDK's Checkbox: a button with the checkbox role and a
 * hidden native checkbox for forms. Name it: put it in a Field with a FieldLabel (the Checkbox Label does), or give it
 * aria-label. checked and defaultChecked take true, false or "indeterminate".
 */
export function Checkbox({ size = 'medium', className, ...props }: CheckboxProps) {
  return (
    <UiCheckbox {...props} className={['al-checkbox', className].filter(Boolean).join(' ')} data-size={size}>
      <Box />
      <CheckboxIndicator className="al-checkbox-indicator">{(state) => <LiveMark size={size} checked={state.checked === true} indeterminate={state.indeterminate} />}</CheckboxIndicator>
    </UiCheckbox>
  )
}

export type CheckboxPictureState = 'default' | 'hover' | 'focus' | 'disabled'

/**
 * A picture of the Checkbox in one state, for docs: the same markup and CSS, but spans, so it is no control, takes no
 * focus and stays out of the agent bridge. Not for product screens, with one exception: a Dropdown Items row draws its
 * mark with it, since an option may hold no control.
 */
export function CheckboxPicture({ size = 'medium', state = 'default', checked = false }: { size?: CheckboxSize; state?: CheckboxPictureState; checked?: boolean | 'indeterminate' }) {
  const on = checked === true || checked === 'indeterminate'
  return (
    <span
      className="al-checkbox"
      data-size={size}
      data-preview={state === 'hover' || state === 'focus' ? state : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
      data-checked={checked === true ? '' : undefined}
      data-indeterminate={checked === 'indeterminate' ? '' : undefined}
      data-unchecked={on ? undefined : ''}
    >
      <Box />
      {on && (
        <span className="al-checkbox-indicator">
          <Mark size={size} indeterminate={checked === 'indeterminate'} />
        </span>
      )}
    </span>
  )
}
