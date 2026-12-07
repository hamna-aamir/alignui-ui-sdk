/* DRAFT (T-013) of the AlignUI Inline Input. Build moves it to src/components/ui/InlineInput.tsx with inline-input.css. */
import { Input, InputGroup } from '@ui-sdk/react/input'
import { useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import { CompactButton, CompactButtonPicture } from '../../../../components/ui/CompactButton.tsx'
import { CheckIcon, CloseIcon, PencilIcon } from '../inline-page/sample-icons.tsx'
import './inline-input-draft.css'

type Named = { 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string }

export type InlineInputProps = Omit<ComponentProps<typeof Input>, 'value' | 'defaultValue' | 'onValueChange' | 'className' | 'aria-label' | 'aria-labelledby'> &
  Named & {
    className?: string
    /** The text, for a controlled field. */
    value?: string
    /** The text it starts with, when uncontrolled. */
    defaultValue?: string
    /** Runs on every change: typing, and Cancel putting the old text back. */
    onValueChange?: (value: string) => void
    /** Runs when an edit ends with its text kept: Save (✓), Enter, or leaving the field. Not on Cancel. */
    onValueCommit?: (value: string) => void
    /** The icon before the text. Figma: Left Icon and Pick Left. None when unset. */
    icon?: ReactNode
    /** The pencil, and Cancel and Save while editing. Figma: Button. Default true. */
    buttons?: boolean
    /** Its error look, Figma's Error: sets aria-invalid on the input. */
    invalid?: boolean
  }

/**
 * UI SDK's Input in an InputGroup, with AlignUI's look and its edit-in-place buttons (team, 2026-12-07): clicking or
 * tabbing to it starts editing; Save (✓) and Enter keep the new text, Cancel (×) and Esc put back the text from before,
 * and both end editing with focus still on the field; leaving it another way keeps the text. The pencil is for a pointer
 * only: out of the tab order and hidden from screen readers.
 */
export function InlineInput({ className, value, defaultValue = '', onValueChange, onValueCommit, icon, buttons = true, invalid, disabled, onKeyDown, onFocus, ...props }: InlineInputProps) {
  const [own, setOwn] = useState(defaultValue)
  const text = value ?? own
  const [editing, setEditing] = useState(false)
  const before = useRef(text)
  const field = useRef<HTMLInputElement>(null)

  const change = (next: string) => {
    if (value === undefined) setOwn(next)
    onValueChange?.(next)
  }
  const start = () => {
    if (editing || disabled) return
    before.current = text
    setEditing(true)
  }
  /** Ends the edit; focus stays on the field, so a keyboard user is never dropped. */
  const save = () => {
    setEditing(false)
    if (text !== before.current) onValueCommit?.(text)
    field.current?.focus()
  }
  const cancel = () => {
    setEditing(false)
    if (text !== before.current) change(before.current)
    field.current?.focus()
  }
  const leave = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
    if (editing && text !== before.current) onValueCommit?.(text)
    setEditing(false)
  }
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (!editing || event.defaultPrevented) return
    if (event.key === 'Enter') {
      event.preventDefault()
      save()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      cancel()
    }
  }
  /* Keep focus in the field while a button is pressed, so pressing Save or Cancel doesn't end the edit first. */
  const keepFocus = (event: React.PointerEvent) => event.preventDefault()

  return (
    <InputGroup
      className={['al-inline-input', className].filter(Boolean).join(' ')}
      data-editing={editing ? '' : undefined}
      data-filled={text ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      onBlur={leave}
    >
      {icon && <span className="al-inline-input-icon" aria-hidden="true">{icon}</span>}
      <Input
        {...props}
        ref={field}
        className="al-inline-input-field"
        value={text}
        onValueChange={(next) => change(next)}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        autoComplete={props.autoComplete ?? 'off'}
        onFocus={(event) => {
          onFocus?.(event)
          // A focus from a pointer or Tab starts editing; focus put back by Save or Cancel doesn't.
          if (!event.currentTarget.dataset.settling) start()
          delete event.currentTarget.dataset.settling
        }}
        onPointerDown={start}
        onBeforeInput={start}
        onKeyDown={keys}
      />
      {buttons && !editing && (
        <span className="al-inline-input-edit" aria-hidden="true" onPointerDown={(event) => {
          event.preventDefault()
          start()
          field.current?.focus()
        }}>
          <CompactButtonPicture variant="ghost" state={disabled ? 'disabled' : 'default'} icon={<PencilIcon />} />
        </span>
      )}
      {buttons && editing && (
        <span className="al-inline-input-actions">
          <CompactButton variant="ghost" className="al-inline-input-cancel" icon={<CloseIcon />} aria-label="Cancel" onPointerDown={keepFocus} onClick={() => { settle(field.current); cancel() }} />
          <CompactButton variant="ghost" className="al-inline-input-save" icon={<CheckIcon />} aria-label="Save" onPointerDown={keepFocus} onClick={() => { settle(field.current); save() }} />
        </span>
      )}
    </InputGroup>
  )
}

/** Marks the field so the focus Save or Cancel puts back on it doesn't start a new edit. */
function settle(input: HTMLInputElement | null) {
  if (input && document.activeElement !== input) input.dataset.settling = ''
}

export type InlineState = 'default' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'focus-after-edit'

/**
 * A picture of the field in one state, as Figma draws it, for docs: the same classes and CSS, but spans, so it is no
 * control, takes no focus and stays out of the agent bridge. Not for product screens.
 */
export function InlineInputPicture({ state, text, placeholder, icon, buttons = true }: { state: InlineState; text?: string; placeholder: string; icon?: ReactNode; buttons?: boolean }) {
  const editing = state === 'focus' || state === 'error'
  return (
    <span
      className="al-inline-input"
      data-preview={state}
      data-editing={editing ? '' : undefined}
      data-filled={text ? '' : undefined}
      data-invalid={state === 'error' ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      {icon && <span className="al-inline-input-icon">{icon}</span>}
      <span className="al-inline-input-field" data-placeholder={text ? undefined : ''}>{text || placeholder}</span>
      {buttons && !editing && (
        <span className="al-inline-input-edit">
          <CompactButtonPicture variant="ghost" state={state === 'disabled' ? 'disabled' : 'default'} icon={<PencilIcon />} />
        </span>
      )}
      {buttons && editing && (
        <span className="al-inline-input-actions">
          <span className="al-inline-input-cancel al-compact-button" data-variant="ghost" data-size="large"><span className="al-compact-button-icon"><CloseIcon /></span></span>
          <span className="al-inline-input-save al-compact-button" data-variant="ghost" data-size="large"><span className="al-compact-button-icon"><CheckIcon /></span></span>
        </span>
      )}
    </span>
  )
}
