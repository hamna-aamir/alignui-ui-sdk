/*
 * DRAFT (T-019) of the AlignUI Dropdown Items, Figma "Dropdown Items [1.1]" (379:6629) and "Dropdown Misc Items [1.1]"
 * (414:8031), Dropdown page, read 2026-12-10. Build moves it to src/components/ui/DropdownItem.tsx (its CSS to
 * dropdown-item.css) when the design is approved.
 *
 * The rows of a select's list, on UI SDK's Select: each row is a SelectItem (an option in a listbox), the list frame is
 * SelectContent with the items in SelectList, the Search row is SelectInput. The row is the control: its Checkbox and
 * Toggle are the row's own selected mark, never controls of their own, since a listbox option may hold nothing pressable
 * (decided 2026-12-10). Figma's Button on a row, and its Button row under the list, are drawn only in the docs pictures:
 * Tab closes a select's list before it reaches a button, so the Dropdown menu (no. 42) gets both (decided 2026-12-10).
 */
import { SelectContent, SelectEmpty, SelectInput, SelectItem, SelectItemIcon, type SelectContentProps } from '@ui-sdk/react/select'
import { type ComponentProps, type ReactNode } from 'react'
import { Avatar, AvatarPicture } from '../../../../components/ui/Avatar.tsx'
import { Badge } from '../../../../components/ui/Badge.tsx'
import { ButtonPicture } from '../../../../components/ui/Button.tsx'
import { CheckboxPicture } from '../../../../components/ui/Checkbox.tsx'
import { LinkButtonPicture } from '../../../../components/ui/LinkButton.tsx'
import { SwitchPicture } from '../../../../components/ui/Switch.tsx'
import { ArrowRightIcon, CheckIcon, CloseIcon, SearchIcon } from './dropdown-icons.tsx'
import './dropdown-item-draft.css'

/** Figma: Size. Small is 36 px high, Large 56 with a description line. */
export type DropdownItemSize = 'small' | 'large'
/** Figma: Type: what sits at the row's start. */
export type DropdownItemType = 'basic' | 'country' | 'avatar' | 'provider' | 'brand' | 'company'
/** Figma's Checkbox or Toggle: a mark at the start or the end that shows whether the row is chosen. */
export type DropdownItemMark = 'checkbox' | 'switch'

type Look = {
  /** The row's text. Figma: Edit Label. */
  children: string
  /** Default "small". */
  size?: DropdownItemSize
  /** Default "basic". With "basic", `media` is an icon in currentColor; with "avatar", give `avatar`. */
  type?: DropdownItemType
  /**
   * What sits at the start (Figma's Pick Left, Pick Country, Pick Provider, Pick Brand or Pick Company): a 20 px icon
   * painted in currentColor for "basic", a round flag for "country", a logo in its own colours for the others.
   */
  media?: ReactNode
  /** The person, for type "avatar": the Avatar at 20 px (Small) or 40 px (Large). */
  avatar?: { name: string; src?: string }
  /** Grey text after the label, like "(Default)". Figma: Sublabel. */
  sublabel?: string
  /** A second line under the label, Large only. Figma: Edit Description. */
  description?: string
  /** A blue Badge after the text. Figma: Badge. */
  badge?: string
  /** A key hint after the text, like "⌘1". Figma: Shortcut. */
  shortcut?: string
  /** Figma's Checkbox (before the media) or Toggle (at the end): checked or on while the row is chosen. */
  mark?: DropdownItemMark
  /** Figma's Right Icon picked as check-line, as on the Select page's lists: a check at the end while the row is chosen. */
  check?: boolean
  /** Figma's Right Icon with any other pick, like an arrow to a sub-list: a 20 px icon in currentColor at the end. */
  trailingIcon?: ReactNode
  /** Figma: State Disabled: grey, can't be chosen, the keyboard skips it. */
  disabled?: boolean
}

export type DropdownItemProps<T> = Look & {
  /** What the select's value becomes when this row is chosen. */
  value: T
  /**
   * The text the trigger shows and typing finds, when it differs from the label. Default: the label. When the Select has
   * `items` (as the Inline Select does), typing and the agent bridge use the names there, and an Inline Select's value
   * still shows this.
   */
  label?: string
  className?: string
}

type RowState = { highlighted: boolean; selected: boolean; disabled: boolean; preview?: 'hover' | 'focus' }

/** Figma's 40 px circle on Large rows, and the inner size of each type's picture. */
function Media({ look, size }: { look: Look & { preview?: boolean }; size: DropdownItemSize }) {
  const type = look.type ?? 'basic'
  if (type === 'avatar') {
    if (!look.avatar) return null
    const px = size === 'large' ? 40 : 20
    return (
      <span className="al-dropdown-item-media" data-type="avatar" aria-hidden="true">
        {look.preview ? <AvatarPicture size={px} name={look.avatar.name} src={look.avatar.src} /> : <Avatar size={px} name={look.avatar.name} src={look.avatar.src} />}
      </span>
    )
  }
  if (!look.media) return null
  const picture = <span className="al-dropdown-item-picture">{look.media}</span>
  // Live, the media is UI SDK's SelectItemIcon: out of the row's name, and shown in a trigger's SelectValueIcon (the Inline Select's flag).
  if (!look.preview) return <SelectItemIcon className="al-dropdown-item-media" data-type={type}>{picture}</SelectItemIcon>
  return (
    <span className="al-dropdown-item-media" data-type={type} aria-hidden="true">
      {picture}
    </span>
  )
}

/** The row's parts, in Figma's order, for a state: shared by the live row and its docs picture. */
function Parts({ look, state, button }: { look: Look & { preview?: boolean }; state: RowState; button?: boolean }) {
  const size = look.size ?? 'small'
  const markState = state.disabled ? 'disabled' : state.highlighted || state.preview === 'hover' ? 'hover' : 'default'
  const hasEnds = !!(look.badge || look.shortcut || look.mark === 'switch' || button || look.check || look.trailingIcon)
  return (
    <>
      {look.mark === 'checkbox' && (
        <span className="al-dropdown-item-mark" aria-hidden="true">
          <CheckboxPicture size="medium" state={markState} checked={state.selected} />
        </span>
      )}
      <Media look={look} size={size} />
      <span className="al-dropdown-item-text">
        <span className="al-dropdown-item-title">
          <span className="al-dropdown-item-label">{look.children}</span>
          {look.sublabel && <span className="al-dropdown-item-sublabel">{look.sublabel}</span>}
        </span>
        {size === 'large' && look.description && <span className="al-dropdown-item-description">{look.description}</span>}
      </span>
      {hasEnds && (
        <span className="al-dropdown-item-ends">
          {look.badge && (
            <span className="al-dropdown-item-end">
              <Badge variant="lighter" color={state.disabled ? 'gray' : 'blue'} size="medium" disabled={state.disabled}>{look.badge}</Badge>
            </span>
          )}
          {look.shortcut && <kbd className="al-dropdown-item-shortcut">{look.shortcut}</kbd>}
          {look.mark === 'switch' && (
            <span className="al-dropdown-item-mark" aria-hidden="true">
              <SwitchPicture state={markState} checked={state.selected} />
            </span>
          )}
          {button && (
            <span className="al-dropdown-item-end" aria-hidden="true">
              {size === 'small' ? (
                <LinkButtonPicture variant="primary" size="medium" state={state.disabled ? 'disabled' : 'default'}>Button</LinkButtonPicture>
              ) : (
                <ButtonPicture kind="primary" variant="lighter" size="x-small" state={state.disabled ? 'disabled' : 'default'}>Button</ButtonPicture>
              )}
            </span>
          )}
          {look.check && (
            <span className="al-dropdown-item-icon" data-check aria-hidden="true" hidden={!state.selected}>
              <CheckIcon />
            </span>
          )}
          {!look.check && look.trailingIcon && (
            <span className="al-dropdown-item-icon" aria-hidden="true">{look.trailingIcon}</span>
          )}
        </span>
      )}
    </>
  )
}

/**
 * One row of a select's list (Figma: Dropdown Items), on UI SDK's SelectItem: an option the pointer, arrow keys and
 * typing reach, chosen with a press, Enter or Space. Put rows in a DropdownContent, inside UI SDK's Select.
 */
export function DropdownItem<T = string>({ value, label, className, disabled, ...look }: DropdownItemProps<T>) {
  const size = look.size ?? 'small'
  return (
    <SelectItem<T>
      value={value}
      label={label ?? look.children}
      disabled={disabled}
      className={['al-dropdown-item', className].filter(Boolean).join(' ')}
      data-size={size}
      data-type={look.type ?? 'basic'}
    >
      {(state) => <Parts look={{ ...look, disabled }} state={state} />}
    </SelectItem>
  )
}

/** Figma's five states, plus Focused (the keyboard's highlight), which Figma doesn't draw (Added beyond Figma). */
export type DropdownItemPictureState = 'default' | 'hover' | 'selected' | 'selected-hover' | 'focus' | 'disabled'

/**
 * A picture of a row in one state, for docs: the same markup and CSS, but spans, so it is no option, takes no focus and
 * stays out of the agent bridge. `button` draws Figma's Button on the row (docs pictures only). Not for product screens.
 */
export function DropdownItemPicture({ state = 'default', button, ...look }: Look & { state?: DropdownItemPictureState; button?: boolean }) {
  const size = look.size ?? 'small'
  const selected = state === 'selected' || state === 'selected-hover'
  const hover = state === 'hover' || state === 'selected-hover'
  const disabled = state === 'disabled'
  return (
    <span
      className="al-dropdown-item"
      data-size={size}
      data-type={look.type ?? 'basic'}
      data-preview={hover ? 'hover' : state === 'focus' ? 'focus' : undefined}
      data-selected={selected ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
    >
      <Parts look={{ ...look, disabled, preview: true } as Look & { preview: boolean }} state={{ highlighted: hover, selected, disabled }} button={button} />
    </span>
  )
}

/**
 * The list frame (Figma's Guidelines and the Select page's lists): 300 px wide, radius-16, a 1 px stroke/soft-200 edge,
 * regular-shadow/medium, 8 px in, rows 4 apart, 10 px under its trigger. UI SDK's SelectContent: put the rows in a
 * SelectList, and a DropdownSearch before it, a DropdownFooter after it.
 */
export function DropdownContent({ className, sideOffset = 10, align = 'start', ...props }: ComponentProps<typeof SelectContent> & SelectContentProps) {
  return <SelectContent {...props} sideOffset={sideOffset} align={align} className={['al-dropdown-content', className].filter(Boolean).join(' ')} />
}

/**
 * Figma's Search row: UI SDK's SelectInput (it filters the rows, and the list's arrow keys still work while typing),
 * with the search icon, and while it holds text a Clear button that empties it and keeps focus in the field.
 */
export function DropdownSearch({ placeholder = 'Search...', clearLabel = 'Clear search', query, onClear, ...props }: Omit<ComponentProps<typeof SelectInput>, 'className'> & {
  /** The field's text, so the clear button shows only while there is some (pass the Select's query). */
  query: string
  /** Empties the search: set the Select's query to "". */
  onClear: () => void
  clearLabel?: string
}) {
  return (
    <div className="al-dropdown-search" data-filled={query ? '' : undefined}>
      <span className="al-dropdown-search-icon" aria-hidden="true"><SearchIcon /></span>
      <SelectInput {...props} placeholder={placeholder} className="al-dropdown-search-input" />
      {query && (
        <button
          type="button"
          className="al-dropdown-search-clear"
          aria-label={clearLabel}
          onPointerDown={(e) => e.preventDefault()}
          onClick={(e) => {
            onClear()
            ;(e.currentTarget.parentElement?.querySelector('input') as HTMLInputElement | null)?.focus()
          }}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

/** Figma's Search row in one state, for docs (no field, no focus). Active is a search with text in it. */
export function DropdownSearchPicture({ state = 'default', text = 'Search...' }: { state?: 'default' | 'hover' | 'active' | 'active-hover'; text?: string }) {
  const filled = state === 'active' || state === 'active-hover'
  return (
    <span className="al-dropdown-search" data-filled={filled ? '' : undefined} data-preview={state === 'hover' || state === 'active-hover' ? 'hover' : undefined}>
      <span className="al-dropdown-search-icon"><SearchIcon /></span>
      <span className="al-dropdown-search-input" data-placeholder={filled ? undefined : ''}>{text}</span>
      {filled && <span className="al-dropdown-search-clear"><CloseIcon /></span>}
    </span>
  )
}

/**
 * What a search says when no row matches: UI SDK's SelectEmpty (it holds its text only then, and a screen reader hears
 * it). Put it before the SelectList. Figma draws no such line (Added beyond Figma).
 */
export function DropdownEmpty({ className, children = 'No results', ...props }: ComponentProps<typeof SelectEmpty>) {
  return (
    <SelectEmpty {...props} className={['al-dropdown-empty', className].filter(Boolean).join(' ')}>
      {children}
    </SelectEmpty>
  )
}

/**
 * Figma's Caption row: a line of grey small print under the list, 8 px in. It sits outside the SelectList, so it is no
 * option. Figma's Button row has no live part here (Tab closes the list before reaching it): the docs draw it as a
 * picture (.al-dropdown-footer[data-kind='button']), and the Dropdown menu (no. 42) gets it (decided 2026-12-10).
 */
export function DropdownFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={['al-dropdown-footer', className].filter(Boolean).join(' ')} data-kind="caption" />
}

export { ArrowRightIcon }
