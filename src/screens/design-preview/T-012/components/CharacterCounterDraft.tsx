/* DRAFT (T-012) of the AlignUI Character Counter. Build moves it to src/components/ui/CharacterCounter.tsx (and character-counter-draft.css to character-counter.css), dropping "Draft". */
import { FieldDescription } from '@ui-sdk/react/field'
import './character-counter-draft.css'

type Parts = {
  /** How many characters are in the field now. */
  count: number
  /** The most it takes. Past it the counter turns red (Figma: State Error). */
  max: number
  /** Shows "count/max". Figma: Number. Default on. */
  number?: boolean
  /** Shows the resize grip, a picture of the box's own resize corner. Figma: Resize. Default on. */
  resize?: boolean
}

/** Figma's Resize: two strokes in a 12 px frame, 1 px, in the counter's icon colour. */
function Grip() {
  return (
    <span className="al-character-counter-grip" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none">
        <path d="M9.11111 2L2 9.11111M10 6.44444L6.44444 10" stroke="currentColor" />
      </svg>
    </span>
  )
}

function CounterContent({ count, max, number = true, resize = true }: Parts) {
  return (
    <>
      {number && (
        <span className="al-character-counter-number">
          <span aria-hidden="true">{count}/{max}</span>
          <span className="al-character-counter-status">{count} of {max} characters</span>
        </span>
      )}
      {resize && <Grip />}
    </>
  )
}

/**
 * How many characters a field holds against its limit (Figma: Character Counter [1.1]). It is the field's FieldDescription,
 * as UI SDK shows a character count, so a screen reader reads "12 of 200 characters" with the field. It turns red past
 * the limit and grey while its field is disabled. The Text Area holds one in its box; use it there.
 */
export function CharacterCounterDraft({ count, max, number, resize, className }: Parts & { className?: string }) {
  return (
    <FieldDescription
      className={['al-character-counter', className].filter(Boolean).join(' ')}
      data-over={count > max ? '' : undefined}
      render={(parts) => (
        <span {...parts}>
          <CounterContent count={count} max={max} number={number} resize={resize} />
        </span>
      )}
    />
  )
}

/** A picture of the Character Counter in one state, for docs: the same markup and CSS as spans, outside any field. */
export function CharacterCounterPicture({ count, max, number, resize, state = 'default' }: Parts & { state?: 'default' | 'error' | 'disabled' }) {
  return (
    <span className="al-character-counter" data-over={state === 'error' ? '' : undefined} data-disabled={state === 'disabled' ? '' : undefined}>
      <CounterContent count={count} max={max} number={number} resize={resize} />
    </span>
  )
}
