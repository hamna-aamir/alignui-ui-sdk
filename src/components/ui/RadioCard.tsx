/* The AlignUI Radio Card, Figma "Radio Card [1.1]" (515:4347), Radio page, read 2026-12-15. */
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Radio, RadioPicture, type RadioPictureState, type RadioProps } from './Radio.tsx'
import { ChoiceCardMedia, ChoiceCardTitle, type ChoiceCardLook } from './choice-card.tsx'
import './radio-card.css'

export type { ChoiceCardType as RadioCardType } from './choice-card.tsx'

export type RadioCardProps = Omit<RadioProps, 'type' | 'className' | 'aria-label' | 'aria-labelledby' | 'children'> & ChoiceCardLook & { className?: string }

/**
 * The AlignUI Radio Card: the Radio in a card that is pressable all over, in UI SDK's Field, on the choice-card frame the
 * Checkbox Card made. Put it in UI SDK's RadioGroup with a value. The card is one control: the label names the radio and
 * its press area covers the card (choice-card.css), and the description describes it, so nothing else pressable goes
 * inside. `ref` and the other props reach the radio.
 */
export function RadioCard({ children, description, type, media, avatar, sublabel, badge, className, disabled, ...radio }: RadioCardProps) {
  return (
    <Field className={['al-choice-card al-radio-card', className].filter(Boolean).join(' ')} disabled={disabled}>
      <ChoiceCardMedia type={type} media={media} avatar={avatar} />
      <div className="al-choice-card-body">
        <div className="al-choice-card-text">
          <FieldLabel className="al-choice-card-title">
            <ChoiceCardTitle sublabel={sublabel} badge={badge}>{children}</ChoiceCardTitle>
          </FieldLabel>
          <FieldDescription className="al-choice-card-description">{description}</FieldDescription>
        </div>
        <Radio {...radio} />
      </div>
    </Field>
  )
}

/** A picture of the Radio Card, for docs: the same markup and CSS as spans, so it is no control and stays out of the agent bridge. */
export function RadioCardPicture({ children, description, type, media, avatar, sublabel, badge, checked = false, state = 'default' }: ChoiceCardLook & { checked?: boolean; state?: RadioPictureState }) {
  return (
    <span className="al-choice-card al-radio-card" data-preview={state === 'hover' || state === 'focus' ? state : undefined} data-disabled={state === 'disabled' ? '' : undefined}>
      <ChoiceCardMedia type={type} media={media} avatar={avatar} picture />
      <span className="al-choice-card-body">
        <span className="al-choice-card-text">
          <span className="al-choice-card-title">
            <ChoiceCardTitle sublabel={sublabel} badge={badge}>{children}</ChoiceCardTitle>
          </span>
          <span className="al-choice-card-description">{description}</span>
        </span>
        <RadioPicture state={state} checked={checked} />
      </span>
    </span>
  )
}
