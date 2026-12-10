import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxPicture, type CheckboxPictureState, type CheckboxProps } from './Checkbox.tsx'
import './checkbox-label.css'

type Parts = {
  /** The label, and the checkbox's name. Figma: Edit Label. */
  children: ReactNode
  /** Text after the label, like "(Optional)". Part of the name. Figma: Sublabel and Edit Sublabel. */
  sublabel?: ReactNode
  /** A Badge after the label, Small (16) in Figma. Its text is part of the name. On a disabled row, give it disabled too. Figma: Badge. */
  badge?: ReactNode
  /** A line or more under the label. It describes the checkbox, and turns the label Medium, as Figma's Description On does. */
  description?: ReactNode
  /** Something to press under the description, like a Link Button "Read the terms" (Primary, Small). Shown only with a description, as Figma draws it. Outside the label, so it keeps its own name. Figma: Link Button. */
  action?: ReactNode
  /** The box after the text, at the far end of the row, instead of before it. Figma: Flip. */
  flip?: boolean
  className?: string
}

export type CheckboxLabelProps = Omit<CheckboxProps, 'size' | 'className' | 'aria-label' | 'aria-labelledby'> & Parts

/**
 * The AlignUI Checkbox Label (Figma: Checkbox Label [1.1], 231:4897): a Medium Checkbox with its label, in UI SDK's
 * Field. The label names the checkbox and a press on it toggles the box; the description describes it. disabled
 * disables the field, so the box and every text part take the disabled look.
 */
export function CheckboxLabel({ children, sublabel, badge, description, action, flip = false, className, disabled, ...checkbox }: CheckboxLabelProps) {
  return (
    <Field className={['al-checkbox-label', className].filter(Boolean).join(' ')} disabled={disabled} data-flip={flip ? '' : undefined}>
      <Checkbox {...checkbox} size="medium" />
      <div className="al-checkbox-label-content">
        <div className="al-checkbox-label-text">
          <FieldLabel className="al-checkbox-label-title" data-description={description ? '' : undefined}>
            <span className="al-checkbox-label-name">{children}</span>
            {sublabel && <span className="al-checkbox-label-sublabel">{sublabel}</span>}
            {badge}
          </FieldLabel>
          {description && <FieldDescription className="al-checkbox-label-description">{description}</FieldDescription>}
        </div>
        {description && action && <div className="al-checkbox-label-action">{action}</div>}
      </div>
    </Field>
  )
}

/** A picture of the Checkbox Label, for docs: the same markup and CSS as spans, so it is no control and stays out of the agent bridge. */
export function CheckboxLabelPicture({ children, sublabel, badge, description, action, flip = false, checked = false, state = 'default' }: Omit<Parts, 'className'> & { checked?: boolean | 'indeterminate'; state?: CheckboxPictureState }) {
  const disabled = state === 'disabled' ? '' : undefined
  return (
    <span className="al-checkbox-label" data-flip={flip ? '' : undefined} data-disabled={disabled}>
      <CheckboxPicture size="medium" state={state} checked={checked} />
      <span className="al-checkbox-label-content">
        <span className="al-checkbox-label-text">
          <span className="al-checkbox-label-title" data-description={description ? '' : undefined} data-disabled={disabled}>
            <span className="al-checkbox-label-name">{children}</span>
            {sublabel && <span className="al-checkbox-label-sublabel">{sublabel}</span>}
            {badge}
          </span>
          {description && <span className="al-checkbox-label-description" data-disabled={disabled}>{description}</span>}
        </span>
        {description && action && <span className="al-checkbox-label-action">{action}</span>}
      </span>
    </span>
  )
}
