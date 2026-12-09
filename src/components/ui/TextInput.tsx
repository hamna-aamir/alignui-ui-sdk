import { Field } from '@ui-sdk/react/field'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { PasswordInput, PasswordInputControl, PasswordInputToggle } from '@ui-sdk/react/password-input'
import type { ComponentProps, ReactNode, Ref } from 'react'
import './text-input.css'

export type TextInputSize = 'medium' | 'small' | 'x-small'

type Box = {
  /** Medium (40), Small (36) or X-Small (32). Figma: Size. Default "medium". */
  size?: TextInputSize
  /** A 20 px icon before the text, like Remix's user-6-line. Figma: Left Icon and Pick Left. */
  leadingIcon?: ReactNode
  /** A 20 px icon after the text, hidden from screen readers. Figma: Right Icon and Pick Right. */
  trailingIcon?: ReactNode
  className?: string
}

type Extras = {
  /** A picture at the end of the box, like the card's brand on the Card type (32 × 24). Shown as given. */
  trailing?: ReactNode
  /** A keyboard shortcut shown at the end, like "⌘1" on the Search type. Display only: bind the key in your app, and set aria-keyshortcuts. */
  shortcut?: string
  /** A part before the text with a line between, like "https://" on the Website type. Pressing it focuses the text. Later: Compact Select for Input on the Phone type. */
  prefix?: ReactNode
  /** A part after the text with a line between, like a Compact Button or a Button on the Button type. Later: Compact Select for Input on the Amount type. */
  suffix?: ReactNode
}

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

function Icon({ side, children }: { side: 'leading' | 'trailing'; children: ReactNode }) {
  return <span className="al-text-input-icon" data-side={side} aria-hidden="true">{children}</span>
}

/**
 * A one-line text field (Figma: Text Input [1.1]): UI SDK's Input in an InputGroup, in AlignUI's box. Put it in a
 * TextInputField with a Label and a Hint Text, as Figma draws it; the field names it, describes it and sets its error and
 * disabled states. On its own, name it with aria-label.
 */
export function TextInput({ size = 'medium', leadingIcon, trailingIcon, trailing, shortcut, prefix, suffix, className, ...props }: Box & Extras & Omit<ComponentProps<typeof Input>, 'size' | 'prefix' | 'className'>) {
  return (
    <InputGroup className={cx('al-text-input', className)} data-size={size} data-prefix={prefix ? '' : undefined} data-suffix={suffix ? '' : undefined}>
      {prefix && <span className="al-text-input-addon" data-side="start">{prefix}</span>}
      <span className="al-text-input-part" data-trailing={trailing ? '' : undefined}>
        {leadingIcon && <Icon side="leading">{leadingIcon}</Icon>}
        <Input {...props} className="al-text-input-control" />
        {shortcut && <kbd className="al-text-input-shortcut" aria-hidden="true">{shortcut}</kbd>}
        {trailingIcon && <Icon side="trailing">{trailingIcon}</Icon>}
        {trailing && <span className="al-text-input-trailing" aria-hidden="true">{trailing}</span>}
      </span>
      {suffix && <span className="al-text-input-addon" data-side="end">{suffix}</span>}
    </InputGroup>
  )
}

/**
 * The Password type: UI SDK's Password Input in the same box, with its show-and-hide button where Figma draws the eye.
 * Put name, required, disabled and autoComplete on it; placeholder, id, aria-label, aria-labelledby, aria-describedby and
 * ref go to its input, the element that takes focus, so on its own aria-label names the field.
 */
export function PasswordTextInput({ size = 'medium', leadingIcon, className, placeholder, showLabel = 'Show password', hiddenIcon, shownIcon, ref, id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy, ...props }: Box & Omit<ComponentProps<typeof PasswordInput>, 'className' | 'children' | 'ref'> & {
  placeholder?: string
  /** The toggle's name for screen readers and agents. It stays the same; its pressed state says whether the password shows. */
  showLabel?: string
  /** The toggle's icon while the password is hidden. Figma: eye-line. */
  hiddenIcon: ReactNode
  /** Its icon while the password shows. */
  shownIcon: ReactNode
  ref?: Ref<HTMLInputElement>
}) {
  // Only the names given, so a TextInputField's own label and hint links are not overwritten with undefined.
  const named = Object.fromEntries(Object.entries({ id, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy }).filter(([, v]) => v !== undefined))
  return (
    <PasswordInput {...props} className={cx('al-text-input', className)} data-size={size}>
      <span className="al-text-input-part">
        {leadingIcon && <Icon side="leading">{leadingIcon}</Icon>}
        <PasswordInputControl {...named} ref={ref} className="al-text-input-control" placeholder={placeholder} />
        <PasswordInputToggle className="al-text-input-toggle" aria-label={showLabel}>
          {(state) => <span className="al-text-input-icon" data-side="trailing" aria-hidden="true">{state.visible ? shownIcon : hiddenIcon}</span>}
        </PasswordInputToggle>
      </span>
    </PasswordInput>
  )
}

/** UI SDK's Field with Figma's spacing: Label, Text Input and Hint Text 4 px apart. Takes Field's name, disabled and invalid. */
export function TextInputField({ className, ...props }: ComponentProps<typeof Field>) {
  return <Field {...props} className={(state) => cx('al-text-input-field', typeof className === 'function' ? className(state) : className)} />
}

export type TextInputPictureState = 'placeholder' | 'hover' | 'focus' | 'filled' | 'disabled' | 'error' | 'error-focus'

/**
 * A picture of the Text Input in one state, for docs: the same markup and CSS as spans, so it takes no focus, no typing
 * and stays out of the agent bridge. `text` is what it shows: the placeholder, or the value when filled.
 */
export function TextInputPicture({ size = 'medium', leadingIcon, trailingIcon, trailing, shortcut, prefix, suffix, state = 'placeholder', text }: Box & Extras & { state?: TextInputPictureState; text: string }) {
  const filled = state === 'filled' || state === 'error' || state === 'error-focus' || state === 'focus'
  return (
    <span
      className="al-text-input"
      data-size={size}
      data-prefix={prefix ? '' : undefined}
      data-suffix={suffix ? '' : undefined}
      data-preview={state === 'hover' ? 'hover' : state === 'focus' || state === 'error-focus' ? 'focus' : undefined}
      data-filled={filled ? '' : undefined}
      data-invalid={state === 'error' || state === 'error-focus' ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      {prefix && <span className="al-text-input-addon" data-side="start">{prefix}</span>}
      <span className="al-text-input-part" data-trailing={trailing ? '' : undefined}>
        {leadingIcon && <Icon side="leading">{leadingIcon}</Icon>}
        <span className="al-text-input-control" data-shows={filled ? 'value' : 'placeholder'}>{text}</span>
        {shortcut && <kbd className="al-text-input-shortcut">{shortcut}</kbd>}
        {trailingIcon && <Icon side="trailing">{trailingIcon}</Icon>}
        {trailing && <span className="al-text-input-trailing">{trailing}</span>}
      </span>
      {suffix && <span className="al-text-input-addon" data-side="end">{suffix}</span>}
    </span>
  )
}
