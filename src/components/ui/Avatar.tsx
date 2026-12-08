/* The AlignUI Avatar, Figma "Avatar [1.1]" (245:18786), on UI SDK's Avatar. */
import { Avatar as UiAvatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar'
import type { ComponentProps, ReactNode } from 'react'
import { initialsOf } from './avatar-initials.ts'
import { BottomStatusMark, TopStatusMark, type AvatarBottomStatus, type AvatarTopStatus } from './avatar-status.tsx'
import { STATUS_NAMES } from './avatar-status-names.ts'
import './avatar.css'

export type { AvatarBottomStatus, AvatarTopStatus }

/** Figma: Size, in px. */
export type AvatarSize = 80 | 72 | 64 | 56 | 48 | 40 | 32 | 24 | 20
/**
 * The colour behind the picture and of the initials. Figma gives each persona one of six (Solid BG, Memoji, Illustration,
 * Text and Icon fills): gray (neutral/gray/200 and static/static-black), or yellow, blue, sky, purple or red (their 200 and 950).
 */
export type AvatarColor = 'gray' | 'yellow' | 'blue' | 'sky' | 'purple' | 'red'

type Look = {
  /** Default 80, Figma's. */
  size?: AvatarSize
  /** Default gray. */
  color?: AvatarColor
  /** The person's name: the Avatar's own name (what a screen reader and the agent bridge read, with a picture or without), and where the initials come from. */
  name?: string
  /** Letters to show instead of the name's own initials. From 32 down only the first shows, as Figma draws them. */
  initials?: string
  /** Figma: Top Status. */
  topStatus?: AvatarTopStatus
  /** Figma: Bottom Status. Company needs `company`. */
  bottomStatus?: AvatarBottomStatus
  /** The company for bottomStatus="company" (Figma: Pick Company): its logo, 24 px and round at 80, and its name. */
  company?: { name: string; logo: ReactNode }
}

export type AvatarProps = Omit<ComponentProps<typeof UiAvatar>, 'children' | 'className' | 'color'> &
  Look & {
    /** The picture: a photo, or a cut-out, memoji or illustration that shows the colour behind it. */
    src?: string
    /** UI SDK's fallback delay, in ms: wait this long before showing the initials or icon, so a quick image doesn't flash them. */
    fallbackDelay?: number
    className?: string
  }

/** Figma's Icon fill: a person's outline in white over the colour, the body at 72%, the head at 90%. */
function PersonIcon() {
  return (
    <svg className="al-avatar-icon" viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="78" rx="32" ry="24" fill="var(--static-static-white)" fillOpacity="0.72" />
      <circle cx="40" cy="32" r="16" fill="var(--static-static-white)" opacity="0.9" />
    </svg>
  )
}

function Placeholder({ text }: { text: string }) {
  return text ? (
    <span className="al-avatar-initials" aria-hidden="true">
      {text}
    </span>
  ) : (
    <PersonIcon />
  )
}

/** What the Avatar is called: the person's name, then each status in words (Company: the company's name), "Natalia Nowak, Verified, Away". */
function labelOf({ name, topStatus, bottomStatus, company }: Pick<Look, 'name' | 'topStatus' | 'bottomStatus' | 'company'>) {
  const bottom = bottomStatus === 'company' && company ? company.name : bottomStatus && STATUS_NAMES[bottomStatus]
  return [name?.trim(), topStatus && STATUS_NAMES[topStatus], bottom].filter(Boolean).join(', ')
}

/**
 * A person's picture, initials or a placeholder (Figma: Avatar [1.1]), on UI SDK's Avatar: the picture shows once it
 * loads; until then, and if it fails, the initials (or the person icon, with no name) show in its place.
 *
 * The root carries the name, so it reads the same whatever shows: an image (role "img") named by the person and their
 * statuses, with the picture, initials and marks inside it hidden. Rendered as a button (`render`), the button's own
 * aria-label names it instead, as UI SDK's Avatar docs say.
 */
export function Avatar({ size = 80, color = 'gray', name, initials, topStatus, bottomStatus, company, src, fallbackDelay, className, render, ...props }: AvatarProps) {
  const label = labelOf({ name, topStatus, bottomStatus, company })
  const named = !render && label ? { role: 'img', 'aria-label': label } : {}
  return (
    <UiAvatar {...named} {...props} render={render} className={['al-avatar', className].filter(Boolean).join(' ')} data-size={size} data-color={color}>
      {src && <AvatarImage className="al-avatar-image" src={src} alt="" />}
      <AvatarFallback className="al-avatar-fallback" delay={fallbackDelay} aria-hidden="true">
        <Placeholder text={initialsOf(name, size, initials)} />
      </AvatarFallback>
      {topStatus && (
        <span className="al-avatar-status" data-place="top" data-status={topStatus} aria-hidden="true">
          <TopStatusMark status={topStatus} />
        </span>
      )}
      {bottomStatus && (
        <span className="al-avatar-status" data-place="bottom" data-status={bottomStatus} aria-hidden="true">
          <BottomStatusMark status={bottomStatus} logo={company?.logo} />
        </span>
      )}
    </UiAvatar>
  )
}

/**
 * A picture of the Avatar, for docs: the same markup and CSS in a span, so it takes no focus, stays out of the agent
 * bridge, and shows the picture or the fallback without loading anything. Not for product screens.
 */
export function AvatarPicture({ size = 80, color = 'gray', name, initials, topStatus, bottomStatus, company, src, showing = src ? 'image' : 'fallback', preview }: Look & {
  src?: string
  /** focus: the focus ring of an Avatar that is a button (Added beyond Figma). */
  preview?: 'focus'
  /** What it shows: the loaded picture, or the fallback (as while the picture loads, or after it fails). */
  showing?: 'image' | 'fallback'
}) {
  return (
    <span className="al-avatar" data-size={size} data-color={color} data-loading-status={showing === 'image' ? 'loaded' : 'error'} data-preview={preview}>
      {showing === 'image' && src ? (
        <img className="al-avatar-image" src={src} alt="" />
      ) : (
        <span className="al-avatar-fallback">
          <Placeholder text={initialsOf(name, size, initials)} />
        </span>
      )}
      {topStatus && (
        <span className="al-avatar-status" data-place="top" data-status={topStatus}>
          <TopStatusMark status={topStatus} />
        </span>
      )}
      {bottomStatus && (
        <span className="al-avatar-status" data-place="bottom" data-status={bottomStatus}>
          <BottomStatusMark status={bottomStatus} logo={company?.logo} />
        </span>
      )}
    </span>
  )
}
