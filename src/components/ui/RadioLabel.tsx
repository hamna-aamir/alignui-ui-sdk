import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import type { ReactNode } from 'react'
import { Radio, RadioPicture, type RadioPictureState, type RadioProps } from './Radio.tsx'
import './radio-label.css'

type Parts = {
  /** The label, and the radio's name. Figma: Edit Label. */
  children: ReactNode
  /** Text after the label, like "(Gluten-free)". Part of the name. Figma: Sublabel and Edit Sublabel. */
  sublabel?: ReactNode
  /** A Badge after the label, Small (16) in Figma. Its text is part of the name. On a disabled row, give it disabled too. Figma: Badge. */
  badge?: ReactNode
  /** A line or more under the label. It describes the radio, and turns the label Medium, as Figma's Description On does. */
  description?: ReactNode
  /** Something to press under the description, like a Link Button "See the menu" (Primary, Small). Shown only with a description, as Figma draws it. Outside the label, so it keeps its own name. Figma: Link Button. */
  action?: ReactNode
  /** The radio after the text, at the far end of the row, instead of before it. Figma: Flip. */
  flip?: boolean
  className?: string
}

export type RadioLabelProps = Omit<RadioProps, 'className' | 'aria-label' | 'aria-labelledby'> & Parts

/**
 * The AlignUI Radio Label (Figma: Radio Label [1.1], 515:4282): the Radio with its label, in UI SDK's Field. Put it in
 * UI SDK's RadioGroup with a value. The label names the radio and a press on it checks the radio; the description
 * describes it. disabled disables the field, so the radio and every text part take the disabled look.
 */
export function RadioLabel({ children, sublabel, badge, description, action, flip = false, className, disabled, ...radio }: RadioLabelProps) {
  return (
    <Field className={['al-radio-label', className].filter(Boolean).join(' ')} disabled={disabled} data-flip={flip ? '' : undefined}>
      <Radio {...radio} />
      <div className="al-radio-label-content">
        <div className="al-radio-label-text">
          <FieldLabel className="al-radio-label-title" data-description={description ? '' : undefined}>
            <span className="al-radio-label-name">{children}</span>
            {sublabel && <span className="al-radio-label-sublabel">{sublabel}</span>}
            {badge}
          </FieldLabel>
          {description && <FieldDescription className="al-radio-label-description">{description}</FieldDescription>}
        </div>
        {description && action && <div className="al-radio-label-action">{action}</div>}
      </div>
    </Field>
  )
}

/** A picture of the Radio Label, for docs: the same markup and CSS as spans, so it is no control and stays out of the agent bridge. */
export function RadioLabelPicture({ children, sublabel, badge, description, action, flip = false, checked = false, state = 'default' }: Omit<Parts, 'className'> & { checked?: boolean; state?: RadioPictureState }) {
  const disabled = state === 'disabled' ? '' : undefined
  return (
    <span className="al-radio-label" data-flip={flip ? '' : undefined} data-disabled={disabled}>
      <RadioPicture state={state} checked={checked} />
      <span className="al-radio-label-content">
        <span className="al-radio-label-text">
          <span className="al-radio-label-title" data-description={description ? '' : undefined} data-disabled={disabled}>
            <span className="al-radio-label-name">{children}</span>
            {sublabel && <span className="al-radio-label-sublabel">{sublabel}</span>}
            {badge}
          </span>
          {description && <span className="al-radio-label-description" data-disabled={disabled}>{description}</span>}
        </span>
        {description && action && <span className="al-radio-label-action">{action}</span>}
      </span>
    </span>
  )
}
