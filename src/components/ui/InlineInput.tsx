import { Input, InputGroup } from '@ui-sdk/react/input'
import { useEffect, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import { CompactButton, CompactButtonPicture } from './CompactButton.tsx'
import './inline-input.css'

type Named = { 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string }

export type InlineInputProps = Omit<ComponentProps<typeof Input>, 'value' | 'defaultValue' | 'onValueChange' | 'className' | 'aria-label' | 'aria-labelledby'> &
  Named & {
    className?: string
    /** The text, for a controlled field. */
    value?: string
    /** The text it starts with, when uncontrolled; and the text a form reset puts back, controlled or not. */
    defaultValue?: string
    /** Runs on every change: typing, Cancel putting the old text back, a form reset, and an agent or controller setting it. */
    onValueChange?: (value: string) => void
    /** Runs when an edit ends with its text kept: Save (✓), Enter, or leaving the field; and when an agent or a controller sets the text while it isn't being edited. Not on Cancel or a form reset. */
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
 * only: out of the tab order and hidden from screen readers. An agent (UI SDK's bridge) or a controller that sets the
 * text while it isn't being edited saves it in one step, as typing then Save would. Read-only, it never starts an edit.
 */
export function InlineInput({ className, value, defaultValue, onValueChange, onValueCommit, icon, buttons = true, invalid, disabled, readOnly, onKeyDown, onFocus, onPointerDown, onBeforeInput, 'aria-invalid': ariaInvalid, ...props }: InlineInputProps) {
  const [own, setOwn] = useState(defaultValue ?? '')
  const text = value ?? own
  const [editing, setEditing] = useState(false)
  const before = useRef(text)
  const field = useRef<HTMLInputElement>(null)
  /* The error look follows invalid, or a caller's own aria-invalid (every other Input prop passes through). */
  const isInvalid = invalid || (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false')

  const change = (next: string) => {
    if (value === undefined) setOwn(next)
    onValueChange?.(next)
  }
  /*
   * Every change from UI SDK's Input. Typing edits (an edit has started on the press or the first keystroke). A change
   * set from outside, by the agent bridge or a controller ("imperative"), while no edit is open, is saved at once: it
   * has no Save to press, so otherwise the field would show text the app never saved. While a person is editing, it
   * only edits, and their Save or Cancel decides.
   */
  const changed = (next: string, reason: string) => {
    change(next)
    if (reason === 'imperative' && !editing && next !== text) onValueCommit?.(next)
  }
  /*
   * A form reset, as UI SDK's Input does it (the field is controlled here, so UI SDK can't): unless the reset is
   * cancelled (preventDefault, read after the event), it ends any edit and puts defaultValue back, or '' for an
   * uncontrolled field with none. A controlled field with no defaultValue keeps the app's text: its value is the app's.
   */
  useEffect(() => {
    const form = field.current?.form
    if (!form) return
    const reset = (event: Event) => {
      setTimeout(() => {
        if (event.defaultPrevented) return
        setEditing(false)
        const target = defaultValue ?? (value === undefined ? '' : text)
        if (text !== target) change(target)
      })
    }
    form.addEventListener('reset', reset)
    return () => form.removeEventListener('reset', reset)
  })
  const start = () => {
    if (editing || disabled || readOnly) return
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
      data-invalid={isInvalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      onBlur={leave}
    >
      {icon && <span className="al-inline-input-icon" aria-hidden="true">{icon}</span>}
      <Input
        {...props}
        ref={field}
        className="al-inline-input-field"
        value={text}
        onValueChange={(next, details) => changed(next, details.reason)}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={invalid ? true : ariaInvalid}
        autoComplete={props.autoComplete ?? 'off'}
        onFocus={(event) => {
          onFocus?.(event)
          // A focus from a pointer or Tab starts editing; focus put back by Save or Cancel doesn't.
          if (!event.currentTarget.dataset.settling) start()
          delete event.currentTarget.dataset.settling
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event)
          start()
        }}
        onBeforeInput={(event) => {
          onBeforeInput?.(event)
          start()
        }}
        onKeyDown={keys}
      />
      {buttons && !editing && !readOnly && (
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

export type InlineState = 'default' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus' | 'focus-after-edit'

/**
 * A picture of the field in one state, as Figma draws it, for docs: the same classes and CSS, but spans, so it is no
 * control, takes no focus and stays out of the agent bridge. Not for product screens.
 */
export function InlineInputPicture({ state, text, placeholder, icon, buttons = true }: { state: InlineState; text?: string; placeholder: string; icon?: ReactNode; buttons?: boolean }) {
  const editing = state === 'focus' || state === 'error' || state === 'error-focus'
  return (
    <span
      className="al-inline-input"
      data-preview={state}
      data-editing={editing ? '' : undefined}
      data-filled={text ? '' : undefined}
      data-invalid={state === 'error' || state === 'error-focus' ? '' : undefined}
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

/* Figma's pencil-line 41:1889, check-line 41:8365 and close-line 41:8373 (Remix Icon), at their 20 px frame. */
const PencilIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M12.796 8.26407L11.7355 7.20357L4.75 14.1891V15.2496H5.8105L12.796 8.26407ZM13.8565 7.20357L14.917 6.14307L13.8565 5.08257L12.796 6.14307L13.8565 7.20357ZM6.4315 16.7496H3.25V13.5673L13.3263 3.49107C13.4669 3.35047 13.6576 3.27148 13.8565 3.27148C14.0554 3.27148 14.2461 3.35047 14.3868 3.49107L16.5085 5.61282C16.6491 5.75347 16.7281 5.9442 16.7281 6.14307C16.7281 6.34195 16.6491 6.53268 16.5085 6.67332L6.43225 16.7496H6.4315Z" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M8.49999 12.3791L15.394 5.48438L16.4552 6.54488L8.49999 14.5001L3.72699 9.72712L4.78749 8.66663L8.49999 12.3791Z" />
  </svg>
)

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M9.99999 8.93906L13.7125 5.22656L14.773 6.28706L11.0605 9.99956L14.773 13.7121L13.7125 14.7726L9.99999 11.0601L6.28749 14.7726L5.22699 13.7121L8.93949 9.99956L5.22699 6.28706L6.28749 5.22656L9.99999 8.93906Z" />
  </svg>
)
