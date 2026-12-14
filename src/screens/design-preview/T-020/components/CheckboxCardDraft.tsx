/* DRAFT (T-020) of CheckboxCard, Figma "Checkbox Card [1.1]" (261:3896), Checkbox page, read 2026-12-14. */
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Checkbox, CheckboxPicture, type CheckboxPictureState, type CheckboxProps } from '../../../../components/ui/Checkbox.tsx'
import { ChoiceCardMedia, ChoiceCardTitle, type ChoiceCardLook } from './choice-card-draft.tsx'

export type { ChoiceCardType as CheckboxCardType } from './choice-card-draft.tsx'

export type CheckboxCardDraftProps = Omit<CheckboxProps, 'type' | 'size' | 'className' | 'aria-label' | 'aria-labelledby' | 'children'> & ChoiceCardLook & { className?: string }

/**
 * The AlignUI Checkbox Card: a Medium Checkbox in a card that is pressable all over, in UI SDK's Field. The card is one
 * control: the label names the checkbox and its press area covers the card (choice-card.css), and the description
 * describes it, so nothing else pressable goes inside. `ref` and the other props reach the checkbox.
 */
export function CheckboxCardDraft({ children, description, type, media, avatar, sublabel, badge, className, disabled, ...checkbox }: CheckboxCardDraftProps) {
  return (
    <Field className={['al-choice-card', className].filter(Boolean).join(' ')} disabled={disabled}>
      <ChoiceCardMedia type={type} media={media} avatar={avatar} />
      <div className="al-choice-card-body">
        <div className="al-choice-card-text">
          <FieldLabel className="al-choice-card-title">
            <ChoiceCardTitle sublabel={sublabel} badge={badge}>{children}</ChoiceCardTitle>
          </FieldLabel>
          <FieldDescription className="al-choice-card-description">{description}</FieldDescription>
        </div>
        <Checkbox {...checkbox} size="medium" />
      </div>
    </Field>
  )
}

/** A picture of the Checkbox Card, for docs: the same markup and CSS as spans, so it is no control and stays out of the agent bridge. */
export function CheckboxCardDraftPicture({ children, description, type, media, avatar, sublabel, badge, checked = false, state = 'default' }: ChoiceCardLook & { checked?: boolean | 'indeterminate'; state?: CheckboxPictureState }) {
  return (
    <span className="al-choice-card" data-preview={state === 'hover' || state === 'focus' ? state : undefined} data-disabled={state === 'disabled' ? '' : undefined}>
      <ChoiceCardMedia type={type} media={media} avatar={avatar} picture />
      <span className="al-choice-card-body">
        <span className="al-choice-card-text">
          <span className="al-choice-card-title">
            <ChoiceCardTitle sublabel={sublabel} badge={badge}>{children}</ChoiceCardTitle>
          </span>
          <span className="al-choice-card-description">{description}</span>
        </span>
        <CheckboxPicture size="medium" state={state} checked={checked} />
      </span>
    </span>
  )
}
