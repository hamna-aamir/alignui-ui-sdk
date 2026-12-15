/*
 * The Radio Card page's sample data, in one place: Figma's own text on "Radio Card [1.1]" (515:4347), and one list of
 * real-looking cards per type, each a choice of one. Pictures are the other pages' docs samples, and the Checkbox Card's
 * Spotify (Figma's default Pick Brand). Handles and addresses are kept short (≤ 12 characters), so none breaks mid-string
 * in a description at 320 px with 200% text (164 px of room). Docs samples only, never part of the component; icons and logos arrive with R-001.
 */
import type { ReactNode } from 'react'
import type { RadioCardType } from '../../../components/ui/RadioCard.tsx'
import { SpotifyLogo } from '../checkbox-card/sample-pictures.tsx'
import { AmexLogo, AppleMusicLogo, AuroraLogo, GlobeIcon, PulseLogo, SynergyLogo } from '../dropdown-items/sample-pictures.tsx'
import { photo } from '../dropdown-items/samples.tsx'
import { UserLineIcon } from '../key-icon/sample-icons.tsx'
import { Mastercard } from '../text-input/sample-pictures.tsx'

/** Figma's own text. Its description says "checkbox" on the Radio Card too (copied from the Checkbox Card); kept as drawn. */
export const FIGMA = { label: 'Label', sublabel: '(Sublabel)', badge: 'New', description: 'Insert the checkbox description here.' }

export type SampleCard = { value: string; label: string; sublabel: string; description: string; media?: ReactNode; mediaCode?: string; avatar?: { name: string; src?: string } }

/** Per type: Figma's name for it, what its list of cards is called, the name its group submits under, and the cards. The first one is the Playground's. */
export const TYPES: { value: RadioCardType; label: string; list: string; name: string; cards: SampleCard[] }[] = [
  {
    value: 'basic',
    label: 'Basic',
    list: 'Delivery',
    name: 'delivery',
    cards: [
      { value: 'standard', label: 'Standard', sublabel: '(Free)', description: 'Arrives in 3 to 5 working days.' },
      { value: 'express', label: 'Express', sublabel: '($9)', description: 'Arrives tomorrow if you order by 2 pm.' },
    ],
  },
  {
    value: 'left-icon',
    label: 'Left Icon',
    list: 'Who can open this',
    name: 'access',
    cards: [
      { value: 'team', label: 'Your team', sublabel: '(12 people)', description: 'Everyone in Design can comment.', media: <UserLineIcon />, mediaCode: '<UserLineIcon />' },
      { value: 'public', label: 'Anyone with the link', sublabel: '(View only)', description: 'No account needed to open it.', media: <GlobeIcon />, mediaCode: '<GlobeIcon />' },
    ],
  },
  {
    value: 'avatar',
    label: 'Avatar',
    list: 'Assign to',
    name: 'assignee',
    cards: [
      { value: 'james', label: 'James Brown', sublabel: '(Owner)', description: '@james', avatar: { name: 'James Brown', src: photo('james-brown') } },
      { value: 'sophia', label: 'Sophia Williams', sublabel: '(Editor)', description: '@sophia', avatar: { name: 'Sophia Williams' } },
    ],
  },
  {
    value: 'provider',
    label: 'Card Provider',
    list: 'Pay with',
    name: 'card',
    cards: [
      { value: 'mastercard', label: 'Mastercard', sublabel: '(Business)', description: 'Ending in 4242, expires 08/29.', media: <Mastercard />, mediaCode: '<MastercardLogo />' },
      { value: 'amex', label: 'Amex', sublabel: '(Personal)', description: 'Ending in 1005, expires 02/28.', media: <AmexLogo />, mediaCode: '<AmexLogo />' },
    ],
  },
  {
    value: 'brand',
    label: 'Brand',
    list: 'Play music from',
    name: 'music',
    cards: [
      { value: 'spotify', label: 'Spotify', sublabel: '(Premium)', description: 'Your playlists and liked songs.', media: <SpotifyLogo />, mediaCode: '<SpotifyLogo />' },
      { value: 'apple-music', label: 'Apple Music', sublabel: '(Family)', description: 'Your library, on every device.', media: <AppleMusicLogo />, mediaCode: '<AppleMusicLogo />' },
    ],
  },
  {
    value: 'company',
    label: 'Company',
    list: 'Open a workspace',
    name: 'workspace',
    cards: [
      { value: 'synergy', label: 'Synergy', sublabel: '(24 members)', description: 'synergy.app', media: <SynergyLogo />, mediaCode: '<SynergyLogo />' },
      { value: 'aurora', label: 'Aurora', sublabel: '(8 members)', description: 'aurora.app', media: <AuroraLogo />, mediaCode: '<AuroraLogo />' },
      { value: 'pulse', label: 'Pulse', sublabel: '(3 members)', description: 'pulse.app', media: <PulseLogo />, mediaCode: '<PulseLogo />' },
    ],
  },
]

export const typeOf = (type: RadioCardType) => TYPES.find((t) => t.value === type)!
