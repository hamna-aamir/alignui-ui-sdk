import { Field } from '@ui-sdk/react/field'
import { Textarea } from '@ui-sdk/react/textarea'
import { useRef, useState, type ComponentProps } from 'react'
import { CharacterCounter, CharacterCounterPicture } from './CharacterCounter.tsx'
import './text-area.css'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

type Box = {
  /** Shows the Character Counter in the box's corner, counting against maxLength. Figma: Counter. Needs maxLength. Default on. */
  counter?: boolean
  /** The box can be made taller by dragging its corner, and the counter shows the grip. Figma: the counter's Resize. Default on. */
  resizable?: boolean
  className?: string
}

/**
 * A multi-line text field (Figma: Text Area [1.1]): UI SDK's Textarea in AlignUI's box, with the Character Counter in its
 * corner. Put it in a TextAreaField with a Label and a Hint Text, as Figma draws it; the field names it, describes it and
 * sets its error and disabled states. On its own, name it with aria-label. Give maxLength for the counter: it caps the text
 * as UI SDK does.
 */
export function TextArea({ counter = true, resizable = true, className, value, defaultValue, onValueChange, maxLength, ref, ...props }: Box & Omit<ComponentProps<typeof Textarea>, 'className'>) {
  const [own, setOwn] = useState(String(defaultValue ?? ''))
  const text = value ?? own
  const control = useRef<HTMLTextAreaElement>(null)
  const counted = counter && maxLength !== undefined
  return (
    <div
      className={cx('al-text-area', className)}
      data-resizable={resizable ? '' : undefined}
      // A press on the box's padding or the counter puts the caret in the text, as on the Text Input.
      onClick={(e) => e.target !== control.current && !control.current?.disabled && control.current?.focus()}
    >
      <Textarea
        {...props}
        ref={(el: HTMLTextAreaElement | null) => {
          // Keep our own handle for the padding press, and hand the caller's ref the same textarea.
          control.current = el
          if (typeof ref === 'function') ref(el)
          else if (ref) ref.current = el
        }}
        className="al-text-area-control"
        maxLength={maxLength}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        onValueChange={(next, details) => {
          setOwn(next)
          onValueChange?.(next, details)
        }}
      />
      {counted && <CharacterCounter count={text.length} max={maxLength} resize={resizable} className="al-text-area-counter" />}
    </div>
  )
}

/** UI SDK's Field with Figma's spacing: Label, Text Area and Hint Text 4 px apart. Takes Field's name, disabled and invalid. */
export function TextAreaField({ className, ...props }: ComponentProps<typeof Field>) {
  return <Field {...props} className={(state) => cx('al-text-area-field', typeof className === 'function' ? className(state) : className)} />
}

export type TextAreaPictureState = 'default' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus'

/**
 * A picture of the Text Area in one state, for docs: the same markup and CSS as spans, so it takes no focus, no typing and
 * stays out of the agent bridge. `text` is what it shows: the placeholder, or the value when filled.
 */
export function TextAreaPicture({ state = 'default', text, count, max = 200, counter = true, resizable = true }: { state?: TextAreaPictureState; text: string; count: number; max?: number; counter?: boolean; resizable?: boolean }) {
  const filled = state === 'filled' || state === 'error' || state === 'error-focus' || state === 'focus'
  return (
    <span
      className="al-text-area"
      data-preview={state === 'hover' ? 'hover' : state === 'focus' || state === 'error-focus' ? 'focus' : undefined}
      data-invalid={state === 'error' || state === 'error-focus' ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      <span className="al-text-area-control" data-shows={filled ? 'value' : 'placeholder'}>{text}</span>
      {counter && <CharacterCounterPicture count={count} max={max} resize={resizable} state={state === 'disabled' ? 'disabled' : count > max ? 'error' : 'default'} />}
    </span>
  )
}
