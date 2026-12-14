/*
 * DRAFT (T-020) of choice-card.tsx: the frame the AlignUI choice cards share. Figma draws the Checkbox Card (261:3896),
 * the Radio Card and the Switch Card the same: a picture, a title row with a sublabel and a Badge, a description, and
 * the control at the far end. This file holds the picture and the title row; choice-card.css holds the look. The card
 * itself (CheckboxCard) brings its own control. Lower case on purpose: it is no component of its own, so it has no docs page.
 */
import type { ReactNode } from 'react'
import { Avatar, AvatarPicture } from '../../../../components/ui/Avatar.tsx'
import { KeyIcon } from '../../../../components/ui/KeyIcon.tsx'
import './choice-card-draft.css'

/** Figma: Type: what sits at the card's start. */
export type ChoiceCardType = 'basic' | 'left-icon' | 'avatar' | 'provider' | 'brand' | 'company'

export type ChoiceCardLook = {
  /** The card's label, and the control's name. Figma: Edit Label. */
  children: ReactNode
  /** A line or more under the label, read after the name. Figma: Edit Description. */
  description: ReactNode
  /** Default "basic", with nothing at the start. "left-icon", "provider", "brand" and "company" take `media`; "avatar" takes `avatar`. */
  type?: ChoiceCardType
  /**
   * What sits at the start: for "left-icon" a 20 px icon painted in currentColor, shown in a Key Icon; for "provider" a
   * 32 × 24 card; for "brand" and "company" a 40 px logo. Figma: Pick Provider, Pick Brand, Pick Company. Hidden from
   * screen readers: the label says what it shows.
   */
  media?: ReactNode
  /** The person, for "avatar": the Avatar at 40 px, their photo or their initials. */
  avatar?: { name: string; src?: string }
  /** A short aside after the label, like "(Optional)". Part of the name. Figma: Sublabel. */
  sublabel?: ReactNode
  /** A Badge after the label, Light, Blue, Small (16) in Figma. Its text is part of the name. On a disabled card, give it disabled too. Figma: Badge. */
  badge?: ReactNode
}

export function ChoiceCardMedia({ type = 'basic', media, avatar, picture }: Pick<ChoiceCardLook, 'type' | 'media' | 'avatar'> & { picture?: boolean }) {
  if (type === 'basic') return null
  const content =
    type === 'avatar'
      ? avatar && (picture ? <AvatarPicture size={40} name={avatar.name} src={avatar.src} /> : <Avatar size={40} name={avatar.name} src={avatar.src} />)
      : type === 'left-icon'
        ? media && <KeyIcon size={40}>{media}</KeyIcon>
        : media
  if (!content) return null
  return (
    <span className="al-choice-card-media" data-type={type} aria-hidden="true">
      {content}
    </span>
  )
}

/** The title row's parts, in Figma's order; the card puts them in its control's label. */
export function ChoiceCardTitle({ children, sublabel, badge }: Pick<ChoiceCardLook, 'children' | 'sublabel' | 'badge'>) {
  return (
    <>
      <span className="al-choice-card-name">{children}</span>
      {sublabel && <span className="al-choice-card-sublabel">{sublabel}</span>}
      {badge}
    </>
  )
}
