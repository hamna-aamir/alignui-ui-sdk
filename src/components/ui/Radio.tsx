import { Radio as UiRadio, RadioIndicator } from '@ui-sdk/react/radio'
import type { ComponentProps } from 'react'
import './radio.css'

export type RadioProps = Omit<ComponentProps<typeof UiRadio>, 'children' | 'className'> & {
  className?: string
}

/** Figma's ring, and, while unchecked, the white face inside it with its shadow. */
function Ring() {
  return (
    <span className="al-radio-ring" aria-hidden="true">
      <span className="al-radio-face" />
    </span>
  )
}

/**
 * The AlignUI Radio (Figma: Radio [1.1], 515:4242) on UI SDK's Radio: a button with the radio role and a hidden native
 * radio for forms. Put it in UI SDK's RadioGroup, which keeps one value, names the list and gives it one tab stop. Name
 * each Radio: the Radio Label does, or give it aria-label. value is what the group's value becomes when it is checked.
 */
export function Radio({ className, ...props }: RadioProps) {
  return (
    <UiRadio {...props} className={['al-radio', className].filter(Boolean).join(' ')}>
      <Ring />
      {/* Kept mounted, so the dot can fade out as well as in (Figma's 200 ms dissolve). */}
      <RadioIndicator keepMounted className="al-radio-dot" />
    </UiRadio>
  )
}

export type RadioPictureState = 'default' | 'hover' | 'focus' | 'disabled'

/**
 * A picture of the Radio in one state, for docs: the same markup and CSS, but spans, so it is no control, takes no focus
 * and stays out of the agent bridge. Not for product screens.
 */
export function RadioPicture({ state = 'default', checked = false }: { state?: RadioPictureState; checked?: boolean }) {
  const on = checked ? '' : undefined
  const off = checked ? undefined : ''
  const disabled = state === 'disabled' ? '' : undefined
  return (
    <span className="al-radio" data-preview={state === 'hover' || state === 'focus' ? state : undefined} data-disabled={disabled} data-checked={on} data-unchecked={off}>
      <Ring />
      <span className="al-radio-dot" data-checked={on} data-unchecked={off} data-disabled={disabled} />
    </span>
  )
}
