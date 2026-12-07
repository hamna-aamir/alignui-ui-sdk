/* DRAFT (T-012) of the AlignUI Hint Text. Build moves it to src/components/ui/HintText.tsx (and hint-text-draft.css to hint-text.css), dropping "Draft". */
import { FieldDescription, FieldError } from '@ui-sdk/react/field'
import type { ComponentProps, ReactNode } from 'react'
import './hint-text-draft.css'

type Parts = {
  /** The hint. Figma: Edit Hint Text. */
  children?: ReactNode
  /** A 16 px icon before it, like Remix's information-fill. Figma: Left Icon and Pick Left. */
  icon?: ReactNode
}

function HintContent({ icon, children }: Parts) {
  return (
    <>
      {icon && <span className="al-hint-text-icon" aria-hidden="true">{icon}</span>}
      <span className="al-hint-text-label">{children}</span>
    </>
  )
}

/**
 * The line under a field that helps fill it (Figma: Hint Text [1.1]). It is the field's FieldDescription, so screen readers
 * read it after the control's name. It turns red while the field is invalid and grey while it is disabled, as Figma's
 * Error and Disabled states.
 */
export function HintTextDraft({ icon, children, className, ...props }: Parts & Omit<ComponentProps<typeof FieldDescription>, 'children'>) {
  return (
    <FieldDescription {...props} className={['al-hint-text', className].filter(Boolean).join(' ')}>
      <HintContent icon={icon}>{children}</HintContent>
    </FieldDescription>
  )
}

/**
 * An error message in the Hint Text's Error look. It is the field's FieldError: it shows only while the field is invalid
 * (after a submit, or with the field's invalid prop), for the problem its match names, and describes the control while it
 * shows. Leave children out to show the browser's own message.
 */
export function HintTextErrorDraft({ icon, children, className, ...props }: Parts & Omit<ComponentProps<typeof FieldError>, 'children'>) {
  return (
    <FieldError
      {...props}
      className={['al-hint-text', className].filter(Boolean).join(' ')}
      data-error=""
      render={(parts, state) => (
        <p {...parts}>
          <HintContent icon={icon}>{children ?? state.message}</HintContent>
        </p>
      )}
    />
  )
}

/** A picture of the Hint Text in one state, for docs: the same markup and CSS as spans, outside any field. */
export function HintTextPicture({ icon, children, state = 'default' }: Parts & { state?: 'default' | 'error' | 'disabled' }) {
  return (
    <span className="al-hint-text" data-error={state === 'error' ? '' : undefined} data-disabled={state === 'disabled' ? '' : undefined}>
      <HintContent icon={icon}>{children}</HintContent>
    </span>
  )
}
