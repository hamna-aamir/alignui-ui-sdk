import { Switch as UiSwitch, SwitchThumb } from '@ui-sdk/react/switch'
import type { ComponentProps } from 'react'
import './switch.css'

export type SwitchProps = Omit<ComponentProps<typeof UiSwitch>, 'children' | 'className'> & { className?: string }

/** Figma's thumb: the white knob with its shadow, and the small dot in the track's colour at its centre. */
function Knob() {
  return (
    <>
      <span className="al-switch-knob" />
      <span className="al-switch-dot" />
    </>
  )
}

/**
 * The AlignUI Switch (Figma: Switch [1.1], 385:4086) on UI SDK's Switch: a button with the switch role and a hidden
 * native checkbox for forms. Name it: wrap it and its text in a label, or give it aria-label.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <UiSwitch {...props} className={['al-switch', className].filter(Boolean).join(' ')}>
      <span className="al-switch-track" aria-hidden="true" />
      <SwitchThumb className="al-switch-thumb">
        <Knob />
      </SwitchThumb>
    </UiSwitch>
  )
}

/** Figma's four states, plus Focused, which Figma doesn't draw (Added beyond Figma). */
export type SwitchPictureState = 'default' | 'hover' | 'pressed' | 'focus' | 'disabled'

/**
 * A picture of the Switch in one state, for docs: the same markup and CSS, but spans, so it is no control, takes no
 * focus and stays out of the agent bridge. Not for product screens, with one exception: a Dropdown Items row draws its
 * mark with it, since an option may hold no control.
 */
export function SwitchPicture({ state = 'default', checked = false }: { state?: SwitchPictureState; checked?: boolean }) {
  return (
    <span
      className="al-switch"
      data-preview={state === 'hover' || state === 'pressed' || state === 'focus' ? state : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
      data-checked={checked ? '' : undefined}
      data-unchecked={checked ? undefined : ''}
    >
      <span className="al-switch-track" />
      <span className="al-switch-thumb" data-checked={checked ? '' : undefined}>
        <Knob />
      </span>
    </span>
  )
}
