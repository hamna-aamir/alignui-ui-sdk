/*
 * The AlignUI Tag, Figma "Tag [1.1]" (431:16147).
 *
 * Built from UI SDK core (no UI SDK Tag): the tag itself is shown only; its dismiss icon is UI SDK's Button, named "Remove"
 * and the tag's text; when that button had focus and the tag goes, core's focus recovery moves focus to the next tag's
 * Remove button, or the one before, or the field the tags belong to when none is left.
 */
import { createFocusRecovery, dispatch, type ChangeDetails } from '@ui-sdk/core'
import { Button } from '@ui-sdk/react/button'
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import { Avatar, AvatarPicture, type AvatarColor } from './Avatar.tsx'
import './tag.css'

/** Figma: Style. */
export type TagVariant = 'stroke' | 'gray'

/**
 * What a removal reports, as every UI SDK change does (core › Events That Aren't State): the reason "remove-press", the
 * click behind it, how it happened (mouse, touch, pen, keyboard, virtual for a screen reader, or agent for the agent
 * bridge) and cancel(). The Tag is controlled by your list, so, as core says of a controlled component, cancel() changes
 * nothing here: the tag stays as long as it is in your list.
 */
export type TagRemoveDetails = ChangeDetails<'remove-press'>

/** The person for Figma's Avatar type: the Avatar at 16 px (Figma's 20, scaled), beside their name. */
export type TagAvatar = { name: string; src?: string; color?: AvatarColor }

type Look = {
  /** The tag's text. Figma: Edit Text. */
  children: string
  /** Default "stroke". */
  variant?: TagVariant
  /** Grey text after the label, like a count "(4)". Figma: Sublabel. */
  sublabel?: string
  /** Figma's Left Icon: a 16 px icon, painted in the tag's icon colour (use currentColor). */
  icon?: ReactNode
  /** Figma's Avatar type. */
  avatar?: TagAvatar
  /** Figma's Country type: a 16 px round flag, in its own colours. */
  flag?: ReactNode
  /** Figma's Brand and Company types: a 16 px logo, in its own colours. */
  logo?: ReactNode
  /** Figma: State Disabled. The Remove button is disabled too. */
  disabled?: boolean
}

export type TagProps = Look & {
  /**
   * Shows the dismiss icon (Figma: Dismiss Icon On): a button named "Remove" and the tag's text. Reports its press as a
   * UI SDK change, with the tag's text and the change's details; remove the tag from your list there.
   */
  onRemove?: (text: string, details: TagRemoveDetails) => void
  /** Where focus goes when this tag's Remove button had focus and no other tag with one is left: the field the tags belong to. */
  fieldRef?: RefObject<HTMLElement | null>
  className?: string
}

/** Figma's close-fill (Remix), 16 px: an 8 px cross in the middle, in currentColor. */
export function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8.00004 7.15164L10.97 4.18164L11.8184 5.03004L8.84844 8.00004L11.8184 10.97L10.97 11.8184L8.00004 8.84844L5.03004 11.8184L4.18164 10.97L7.15164 8.00004L4.18164 5.03004L5.03004 4.18164L8.00004 7.15164Z" fill="currentColor" />
    </svg>
  )
}

/** The leading part: an icon in the tag's icon colour, or a picture (avatar, flag, logo) in its own colours. */
function Leading({ icon, avatar, flag, logo, picture }: Pick<Look, 'icon' | 'avatar' | 'flag' | 'logo'> & { picture?: boolean }) {
  if (icon) return <span className="al-tag-lead" data-kind="icon" aria-hidden="true">{icon}</span>
  const content = avatar ? (
    picture ? <AvatarPicture size={20} name={avatar.name} src={avatar.src} color={avatar.color} /> : <Avatar size={20} name={avatar.name} src={avatar.src} color={avatar.color} />
  ) : (flag ?? logo)
  if (!content) return null
  return <span className="al-tag-lead" data-kind={avatar ? 'avatar' : 'picture'} aria-hidden="true">{content}</span>
}

const kindOf = ({ icon, avatar, flag, logo }: Look) => (icon ? 'icon' : avatar || flag || logo ? 'picture' : undefined)

type Lost = { targets: () => HTMLElement[]; index: () => number; field?: RefObject<HTMLElement | null> }

/**
 * One recovery for every Tag: when a tag leaves with focus on its Remove button, focus the Remove button that takes its
 * place, or the one before it, or the field. The list is taken when the button gets focus or is pressed, while the tag is
 * still on the page.
 */
const recovery = createFocusRecovery<Lost>({
  fallback: ({ props }) => {
    const all = props.targets()
    const at = props.index()
    const usable = (el: HTMLElement | undefined) => el?.isConnected && !(el as HTMLButtonElement).disabled
    for (let i = at + 1; i < all.length; i++) if (usable(all[i])) return all[i]
    for (let i = at - 1; i >= 0; i--) if (usable(all[i])) return all[i]
    return props.field?.current ?? null
  },
})

/** The tags around this one: its parent, or the list it sits in when each tag is in a list item. */
const scopeOf = (el: HTMLElement) => (el.parentElement?.tagName === 'LI' ? el.parentElement.parentElement : el.parentElement)

/**
 * A short label for a filter, a choice or a person (Figma: Tag [1.1]): text with an optional icon, avatar, flag or logo
 * before it, and an optional dismiss icon after it that removes it.
 */
export function Tag({ children, variant = 'stroke', sublabel, icon, avatar, flag, logo, disabled, onRemove, fieldRef, className }: TagProps) {
  const root = useRef<HTMLSpanElement>(null)
  const list = useRef<{ all: HTMLElement[]; at: number }>({ all: [], at: -1 })

  const remember = () => {
    const el = root.current
    const scope = el && scopeOf(el)
    if (!el || !scope) return
    const all = [...scope.querySelectorAll<HTMLElement>('.al-tag-remove')]
    list.current = { all, at: all.findIndex((b) => el.contains(b)) }
  }

  useLayoutEffect(() => {
    const el = root.current
    if (!el || !onRemove) return
    return recovery.bind(el, { key: children, props: { targets: () => list.current.all, index: () => list.current.at, field: fieldRef } })
  }, [children, onRemove, fieldRef])

  return (
    <span
      ref={root}
      className={['al-tag', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-lead={kindOf({ children, icon, avatar, flag, logo })}
      data-dismiss={onRemove ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
    >
      <Leading icon={icon} avatar={avatar} flag={flag} logo={logo} />
      <span className="al-tag-text">
        <span className="al-tag-label">{children}</span>
        {sublabel && <span className="al-tag-sublabel">{sublabel}</span>}
        {onRemove && (
          <Button
            className="al-tag-remove"
            aria-label={`Remove ${children}`}
            disabled={disabled}
            onFocus={remember}
            onClick={(event) => {
              remember()
              dispatch({ options: () => ({ onRemove }) }, 'onRemove', children, { reason: 'remove-press', event: event.nativeEvent })
            }}
          >
            <CloseIcon />
          </Button>
        )}
      </span>
    </span>
  )
}

/**
 * A picture of the Tag in one state, for docs: the same markup and CSS in spans, so it takes no focus, stays out of the
 * agent bridge and shows hover or active without a person causing it. Not for product screens.
 */
export function TagPicture({ children, variant = 'stroke', sublabel, icon, avatar, flag, logo, disabled, dismiss, state = 'default' }: Look & {
  /** Figma: Dismiss Icon On. */
  dismiss?: boolean
  state?: 'default' | 'hover' | 'active'
}) {
  return (
    <span
      className="al-tag"
      data-variant={variant}
      data-lead={kindOf({ children, icon, avatar, flag, logo })}
      data-dismiss={dismiss ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-preview={state === 'default' || disabled ? undefined : state}
    >
      <Leading icon={icon} avatar={avatar} flag={flag} logo={logo} picture />
      <span className="al-tag-text">
        <span className="al-tag-label">{children}</span>
        {sublabel && <span className="al-tag-sublabel">{sublabel}</span>}
        {dismiss && (
          <span className="al-tag-remove">
            <CloseIcon />
          </span>
        )}
      </span>
    </span>
  )
}
