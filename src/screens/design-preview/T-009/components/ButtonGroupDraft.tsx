/* DRAFT (T-009) of src/components/ui/ButtonGroup.tsx: the AlignUI Button Group on UI SDK's Button, Toggle and MenuTrigger. Build moves it and its CSS into src/components/ui. */
import { Button } from '@ui-sdk/react/button'
import { MenuTrigger } from '@ui-sdk/react/menu'
import { Toggle } from '@ui-sdk/react/toggle'
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'
import './button-group-draft.css'

/** Figma: Size (Small (36), X-Small (32), 2X-Small (24)), set on the group, so every item in it is the same size (Figma's own tip). */
export type ButtonGroupSize = 'small' | 'x-small' | '2x-small'

const SizeContext = createContext<ButtonGroupSize>('small')

/** A group needs a name, for screen readers: what its buttons are about ("Text formatting", "View"). */
type Named = { 'aria-label': string; 'aria-labelledby'?: string } | { 'aria-label'?: string; 'aria-labelledby': string }

export type ButtonGroupDraftProps = Omit<ComponentProps<'div'>, 'role' | 'aria-label' | 'aria-labelledby'> & Named & { size?: ButtonGroupSize }

/**
 * Buttons joined in one row (Figma: Button Group [1.1]): 2 to 6 items, one size for all of them. It is a named group of
 * buttons for screen readers; each item keeps its own behaviour (a Button, a Toggle or a menu's trigger).
 */
export function ButtonGroupDraft({ size = 'small', className, children, ...props }: ButtonGroupDraftProps) {
  return (
    <SizeContext value={size}>
      <div {...props} role="group" className={['al-button-group', className].filter(Boolean).join(' ')} data-size={size}>
        {children}
      </div>
    </SizeContext>
  )
}

/** A label with an icon before and/or after it (Figma: Left Icon, Right Icon), or an icon alone, named by aria-label (Figma: Only Icon). */
type Labelled = { children: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode; icon?: never }
type IconOnly = { icon: ReactNode; 'aria-label': string; children?: never; leadingIcon?: never; trailingIcon?: never }
export type ButtonGroupItemContent = Labelled | IconOnly

type ContentProps = { icon?: ReactNode; leadingIcon?: ReactNode; trailingIcon?: ReactNode; children?: ReactNode }

function ItemContent({ icon, leadingIcon, trailingIcon, children }: ContentProps) {
  if (icon) return <span className="al-button-group-icon" aria-hidden="true">{icon}</span>
  return (
    <>
      {leadingIcon && <span className="al-button-group-icon" data-side="leading" aria-hidden="true">{leadingIcon}</span>}
      <span className="al-button-group-label">{children}</span>
      {trailingIcon && <span className="al-button-group-icon" data-side="trailing" aria-hidden="true">{trailingIcon}</span>}
    </>
  )
}

/** The look's data attributes, shared by every kind of item and the docs pictures. */
function look(size: ButtonGroupSize, { icon, leadingIcon, trailingIcon }: ContentProps) {
  return {
    'data-size': size,
    'data-icon-only': icon ? '' : undefined,
    'data-icons': icon ? undefined : leadingIcon && trailingIcon ? 'both' : leadingIcon || trailingIcon ? 'one' : undefined,
  }
}

const classes = (className?: string) => ['al-button-group-item', className].filter(Boolean).join(' ')

/** Shown while a Button item is pending (Added beyond Figma, as the Button: "Spinner + label"). */
function Spinner() {
  return (
    <span className="al-button-group-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

type Rest<T> = Omit<T, 'children' | 'className' | 'aria-label'> & { className?: string }

/** An item that does something when pressed: UI SDK's Button (Figma: Button Group Items, Default, Hover, Disabled). */
export function ButtonGroupItemDraft({ className, children, leadingIcon, trailingIcon, icon, ...props }: Rest<ComponentProps<typeof Button>> & ButtonGroupItemContent) {
  const size = useContext(SizeContext)
  const content = { icon, leadingIcon, trailingIcon, children }
  return (
    <Button {...props} className={classes(className)} {...look(size, content)}>
      <Spinner />
      <ItemContent {...content} />
    </Button>
  )
}

/** An item that stays pressed until pressed again, like Bold: UI SDK's Toggle. Pressed shows Figma's Active look. */
export function ButtonGroupToggleDraft({ className, children, leadingIcon, trailingIcon, icon, ...props }: Rest<ComponentProps<typeof Toggle>> & ButtonGroupItemContent) {
  const size = useContext(SizeContext)
  const content = { icon, leadingIcon, trailingIcon, children }
  return (
    <Toggle {...props} className={classes(className)} {...look(size, content)}>
      <ItemContent {...content} />
    </Toggle>
  )
}

/** An item that opens a list, like a font name with ▾: UI SDK's MenuTrigger, inside a Menu. */
export function ButtonGroupMenuTriggerDraft({ className, children, leadingIcon, trailingIcon, icon, ...props }: Rest<ComponentProps<typeof MenuTrigger>> & ButtonGroupItemContent) {
  const size = useContext(SizeContext)
  const content = { icon, leadingIcon, trailingIcon, children }
  return (
    <MenuTrigger {...props} className={classes(className)} {...look(size, content)}>
      <ItemContent {...content} />
    </MenuTrigger>
  )
}

export type ButtonGroupItemState = 'default' | 'hover' | 'active' | 'focus' | 'disabled'

/**
 * Pictures of a Button Group and its items in one state, for docs: the same markup and CSS, but spans, so they are no
 * controls, take no focus and stay out of the agent bridge. Not for product screens.
 */
export function ButtonGroupPicture({ size = 'small', children }: { size?: ButtonGroupSize; children: ReactNode }) {
  return (
    <SizeContext value={size}>
      <span className="al-button-group" data-size={size}>
        {children}
      </span>
    </SizeContext>
  )
}

export function ButtonGroupItemPicture({ state = 'default', ...content }: ContentProps & { state?: ButtonGroupItemState }) {
  const size = useContext(SizeContext)
  return (
    <span
      className="al-button-group-item"
      {...look(size, content)}
      data-preview={state === 'hover' || state === 'focus' ? state : undefined}
      data-pressed={state === 'active' ? '' : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      <ItemContent {...content} />
    </span>
  )
}
