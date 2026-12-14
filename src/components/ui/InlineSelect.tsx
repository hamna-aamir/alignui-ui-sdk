/*
 * The AlignUI Inline Select, Figma "Inline Select [1.1]" (332:4537), Select page, read 2026-12-10.
 *
 * A select that sits in a line of text, on UI SDK's Select: the trigger is SelectTrigger (a combobox button) holding the
 * Left Icon or the chosen row's flag, SelectValue and the chevron; the list is the Dropdown Items' DropdownContent.
 * The rows are also given to the Select as `items`, each named by its own text, so the agent bridge reads and chooses
 * them by that name ("French"); the trigger still shows the row's short `label` ("FRA").
 */
import { Select, SelectList, SelectTrigger, SelectValue, SelectValueIcon, type SelectOptions, type SelectValueChangeReason } from '@ui-sdk/react/select'
import type { ChangeDetails } from '@ui-sdk/core'
import { Children, isValidElement, type ReactNode, type Ref } from 'react'
import { ArrowDownIcon, ArrowUpIcon } from './dropdown-icons.tsx'
import { DropdownContent, DropdownItem, type DropdownItemProps } from './DropdownItems.tsx'
import './inline-select.css'

/** Figma: Type. Icon: a fixed icon before the value. Country: the chosen row's flag before the value. */
export type InlineSelectType = 'icon' | 'country'

type Look = {
  /** Default "icon". With "country", give each row its flag as `media` (type "country"): the chosen one shows here. */
  type?: InlineSelectType
  /** The Icon type's Left Icon: a 20 px icon in currentColor. Leave it out for none (Figma: Left Icon off). */
  icon?: ReactNode
}

export type InlineSelectProps = Omit<SelectOptions<string, false>, 'multiple' | 'value' | 'defaultValue' | 'onValueChange' | 'items'> &
  Look & {
    /** The chosen row's value, for a controlled select. */
    value?: string | null
    /** The value it starts with; a form reset returns to it. */
    defaultValue?: string | null
    /** Runs when a press, a key, a reset or a controller changes the value, with why. */
    onValueChange?: (value: string | null, details: ChangeDetails<SelectValueChangeReason>) => void
    /**
     * The rows: DropdownItems, Small, each with `check` so the chosen one shows its check (as the Select page's lists).
     * Give them directly (an array is fine), not inside a component of your own: their names are read from them.
     */
    children: ReactNode
    /** Its name: the text beside it doesn't name it, so say what it picks, like "Currency" or "Language". */
    'aria-label'?: string
    'aria-labelledby'?: string
    className?: string
    /** The trigger button, which takes focus. */
    ref?: Ref<HTMLButtonElement>
  }

function Chevron() {
  return (
    <span className="al-inline-select-chevron" aria-hidden="true">
      <span data-when="closed"><ArrowDownIcon /></span>
      <span data-when="open"><ArrowUpIcon /></span>
    </span>
  )
}

/** The rows' own props, or undefined when a child isn't a DropdownItem (then UI SDK reads the rendered rows). */
function rowsOf(children: ReactNode) {
  const all = Children.toArray(children)
  const rows = all.flatMap((child) => (isValidElement(child) && (child.type as unknown) === DropdownItem ? [child.props as DropdownItemProps<string>] : []))
  return rows.length === all.length ? rows : undefined
}

/**
 * The AlignUI Inline Select: a value in a sentence or a toolbar ("Show prices in USD"), pressed to pick another from a
 * Dropdown Items list. Name it with aria-label. Pass value and onValueChange, or defaultValue. Put the line it sits in
 * in a <div>, not a <p>: its list is a <div> rendered beside it, which a paragraph can't hold (React logs an error).
 */
export function InlineSelect({ type = 'icon', icon, children, className, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, onValueChange, ref, ...select }: InlineSelectProps) {
  const rows = rowsOf(children)
  const items = rows?.map((row) => ({ value: row.value, label: row.children, disabled: row.disabled }))
  const shown = new Map(rows?.map((row) => [row.value, row.label ?? row.children]))
  return (
    <Select<string> {...select} items={items} onValueChange={onValueChange}>
      <SelectTrigger ref={ref} className={['al-inline-select', className].filter(Boolean).join(' ')} data-type={type} aria-label={ariaLabel} aria-labelledby={ariaLabelledby}>
        {type === 'icon' && icon && <span className="al-inline-select-icon" aria-hidden="true">{icon}</span>}
        {type === 'country' && <SelectValueIcon className="al-inline-select-flag" />}
        <span className="al-inline-select-text">
          <SelectValue className="al-inline-select-value">{(state) => (state.placeholder ? select.placeholder : shown.get(state.value as string) ?? state.label)}</SelectValue>
          <Chevron />
        </span>
      </SelectTrigger>
      <DropdownContent>
        <SelectList>{children}</SelectList>
      </DropdownContent>
    </Select>
  )
}

/** Figma's four states, plus Focused, which Figma doesn't draw (Added beyond Figma). Active is open. */
export type InlineSelectPictureState = 'default' | 'hover' | 'active' | 'focus' | 'disabled'

/** A picture of the trigger in one state, for docs: spans, no control, no focus, out of the agent bridge. */
export function InlineSelectPicture({ type = 'icon', icon, flag, text, state = 'default' }: Look & { flag?: ReactNode; text: string; state?: InlineSelectPictureState }) {
  return (
    <span
      className="al-inline-select"
      data-type={type}
      data-preview={state === 'hover' || state === 'focus' ? state : undefined}
      data-open={state === 'active' ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      {type === 'icon' && icon && <span className="al-inline-select-icon">{icon}</span>}
      {type === 'country' && flag && <span className="al-inline-select-flag">{flag}</span>}
      <span className="al-inline-select-text">
        <span className="al-inline-select-value">{text}</span>
        <Chevron />
      </span>
    </span>
  )
}
