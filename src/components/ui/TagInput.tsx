import {
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type Token,
  type TokenInputController,
  type TokenInputValue,
  type TokenInputValueChangeDetails,
} from '@ui-sdk/react/token-input'
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { CloseIcon, TagPicture } from './Tag.tsx'
import './tag-input.css'

export type TagInputSize = 'medium' | 'small' | 'x-small'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

const TYPE = 'tag'
const tokenOf = (text: string): Token => ({ type: TYPE, value: text, label: text })
const isTag = (s: TokenInputValue[number]): s is Token => typeof s !== 'string' && s.type === TYPE
const tagsIn = (value: TokenInputValue) => value.filter(isTag).map((t) => t.label)
const same = (a: string[], b: string[]) => a.length === b.length && a.every((t, i) => t === b[i])

/**
 * Turns each piece of typed text into a tag where it stands: the text is split at new lines, trimmed, and empty pieces
 * dropped. Tags already there stay as they are.
 */
function withTextAsTags(value: TokenInputValue): TokenInputValue {
  return value.flatMap((s) => (typeof s === 'string' ? s.split('\n').map((t) => t.trim()).filter(Boolean).map(tokenOf) : [s]))
}

export type TagInputProps = {
  /** Medium (40), Small (36) or X-Small (32). Figma: Size. Default "medium". */
  size?: TagInputSize
  /** The tags, for a controlled field. */
  value?: string[]
  /** The tags it starts with, when uncontrolled. A form reset returns to them. */
  defaultValue?: string[]
  /** Runs when the tags change: Enter adds one, Backspace, Delete or a tag's cross removes one, undo or a controller. With the reason. */
  onValueChange?: (tags: string[], details: TokenInputValueChangeDetails) => void
  /** Shown while it holds nothing. Figma: Edit Text, "Add tags...". */
  placeholder?: string
  /** A 20 px icon after the text, hidden from screen readers. Figma: Right Icon and Pick Right. */
  trailingIcon?: ReactNode
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** The name it submits under, as Token Input's codec text. */
  name?: string
  form?: string
  /** Reads, edits and focuses it from elsewhere. Create one with createTokenInputController(). */
  controller?: TokenInputController
  className?: string
  /** These go to the editor, the element that takes focus. */
  id?: string
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-describedby'?: string
  'aria-invalid'?: boolean | 'true' | 'false'
  ref?: Ref<HTMLDivElement>
}

/**
 * A field that turns what you type into tags (Figma: Tag Input [1.1]): UI SDK's Token Input in AlignUI's box, each tag the
 * AlignUI Tag (Stroke, with its cross) drawn through Token Input's own token parts. Enter turns the typed text into a tag;
 * Backspace, Delete and the cross remove one; the arrows step over them. Put it in a TextInputField with a Label and a
 * Hint Text; the field names it, describes it and sets its error and disabled states. On its own, aria-label names it.
 */
export function TagInput({ size = 'medium', value, defaultValue, onValueChange, placeholder, trailingIcon, disabled, readOnly, required, name, form, controller, className, id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ref }: TagInputProps) {
  const [own] = useState(createTokenInputController)
  const tokens = controller ?? own
  const [start] = useState(() => (value ?? defaultValue ?? []).map(tokenOf))
  const last = useRef<string[]>(value ?? defaultValue ?? [])

  // Controlled: after every change, show the caller's list, keeping whatever is being typed. A change the caller took
  // is already shown; one it didn't take is put back.
  const [asked, setAsked] = useState(0)
  useEffect(() => {
    if (!value) return
    last.current = value
    if (same(tagsIn(tokens.getValue()), value)) return
    const typed = tokens.getValue().filter((s): s is string => typeof s === 'string').join('')
    tokens.setValue([...value.map(tokenOf), ...(typed ? [typed] : [])])
  }, [value, tokens, asked])

  const named = Object.fromEntries(Object.entries({ id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid }).filter(([, v]) => v !== undefined))

  return (
    <div className={cx('al-tag-input', className)} data-size={size} data-trailing={trailingIcon ? '' : undefined}>
      <TokenInput
        controller={tokens}
        defaultValue={start}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        name={name}
        form={form}
        onValueChange={(next, details) => {
          const tags = tagsIn(next)
          if (same(tags, last.current)) return
          if (!value) last.current = tags
          onValueChange?.(tags, details)
          // Controlled: the caller decides (the effect above).
          if (value) setAsked((n) => n + 1)
        }}
        onSubmit={(current) => {
          const next = withTextAsTags(current)
          if (next.length !== current.length || next.some((s, i) => s !== current[i])) tokens.setValue(next)
        }}
        renderToken={(token) => (
          <TokenInputToken className="al-tag al-tag-input-tag" data-variant="stroke" data-dismiss="">
            <span className="al-tag-text">
              <span className="al-tag-label">{token.label}</span>
              <TokenInputTokenRemove className="al-tag-remove"><CloseIcon /></TokenInputTokenRemove>
            </span>
          </TokenInputToken>
        )}
      >
        <TokenInputEditor {...named} ref={ref} className="al-tag-input-editor" placeholder={placeholder} />
      </TokenInput>
      {trailingIcon && <span className="al-tag-input-icon" aria-hidden="true">{trailingIcon}</span>}
    </div>
  )
}

export type TagInputPictureState = 'placeholder' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus'

/**
 * A picture of the Tag Input in one state, for docs: the same markup and CSS as spans, so it takes no focus and stays out
 * of the agent bridge. `tags` sit before the text, as the live field draws them; `text` is the placeholder, or what is
 * being typed when focused or filled.
 */
export function TagInputPicture({ size = 'medium', state = 'placeholder', tags = [], text, trailingIcon }: { size?: TagInputSize; state?: TagInputPictureState; tags?: string[]; text: string; trailingIcon?: ReactNode }) {
  const typed = state === 'focus' || state === 'filled' || state === 'error' || state === 'error-focus'
  const disabled = state === 'disabled'
  return (
    <span
      className="al-tag-input"
      data-size={size}
      data-trailing={trailingIcon ? '' : undefined}
      data-preview={state === 'hover' ? 'hover' : state === 'focus' || state === 'error-focus' ? 'focus' : undefined}
      data-invalid={state === 'error' || state === 'error-focus' ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
    >
      <span className="al-tag-input-editor" data-tags={tags.length ? '' : undefined}>
        {tags.map((t) => (
          <span key={t} className="al-tag-input-host">
            <TagPicture dismiss={!disabled} disabled={disabled}>{t}</TagPicture>
          </span>
        ))}
        <span className="al-tag-input-text" data-shows={typed && text ? 'value' : 'placeholder'}>{text}</span>
      </span>
      {trailingIcon && <span className="al-tag-input-icon">{trailingIcon}</span>}
    </span>
  )
}
