/*
 * The Checkbox Card page's sample data, in one place: Figma's own text on "Checkbox Card [1.1]" (261:3896), and one list
 * of real-looking cards per type. Pictures are the other pages' docs samples, plus Figma's default Pick Brand, Spotify.
 * Docs samples only, never part of the component; icons and logos arrive with R-001.
 */
import type { ReactNode } from 'react'
import type { CheckboxCardType } from '../components/CheckboxCardDraft.tsx'
import { GlobeIcon, SynergyLogo, AuroraLogo, PulseLogo, AmexLogo } from '../../../design-system/dropdown-items/sample-pictures.tsx'
import { UserLineIcon } from '../../../design-system/key-icon/sample-icons.tsx'
import { MondayLogo } from '../../../design-system/tag/sample-pictures.tsx'
import { Mastercard } from '../../../design-system/text-input/sample-pictures.tsx'
import { photo } from '../../../design-system/dropdown-items/samples.tsx'
import { SpotifyLogo } from './sample-pictures.tsx'

export const FIGMA = { label: 'Label', sublabel: '(Sublabel)', badge: 'New', description: 'Insert the checkbox description here.' }

export type SampleCard = { value: string; label: string; sublabel: string; description: string; media?: ReactNode; mediaCode?: string; avatar?: { name: string; src?: string } }

/** Per type: Figma's name for it, what its list of cards is called, and the cards. The first one is the Playground's. */
export const TYPES: { value: CheckboxCardType; label: string; list: string; cards: SampleCard[] }[] = [
  {
    value: 'basic',
    label: 'Basic',
    list: 'Emails you get',
    cards: [
      { value: 'summary', label: 'Weekly summary', sublabel: '(Optional)', description: 'What your team finished last week, every Monday.' },
      { value: 'news', label: 'Product news', sublabel: '(Optional)', description: 'A short email when we ship something.' },
    ],
  },
  {
    value: 'left-icon',
    label: 'Left Icon',
    list: 'Who can see this',
    cards: [
      { value: 'team', label: 'Your team', sublabel: '(12 people)', description: 'Everyone in Design can comment.', media: <UserLineIcon />, mediaCode: '<UserLineIcon />' },
      { value: 'public', label: 'Anyone with the link', sublabel: '(View only)', description: 'No account needed to open it.', media: <GlobeIcon />, mediaCode: '<GlobeIcon />' },
    ],
  },
  {
    value: 'avatar',
    label: 'Avatar',
    list: 'Reviewers',
    cards: [
      { value: 'james', label: 'James Brown', sublabel: '(Owner)', description: 'james@alignui.com', avatar: { name: 'James Brown', src: photo('james-brown') } },
      { value: 'sophia', label: 'Sophia Williams', sublabel: '(Editor)', description: 'sophia@alignui.com', avatar: { name: 'Sophia Williams' } },
    ],
  },
  {
    value: 'provider',
    label: 'Card Provider',
    list: 'Cards to keep on file',
    cards: [
      { value: 'mastercard', label: 'Mastercard', sublabel: '(Business)', description: 'Ending in 4242, expires 08/29.', media: <Mastercard />, mediaCode: '<MastercardLogo />' },
      { value: 'amex', label: 'Amex', sublabel: '(Personal)', description: 'Ending in 1005, expires 02/28.', media: <AmexLogo />, mediaCode: '<AmexLogo />' },
    ],
  },
  {
    value: 'brand',
    label: 'Brand',
    list: 'Apps to connect',
    cards: [
      { value: 'spotify', label: 'Spotify', sublabel: '(Music)', description: 'Show what you are playing on your profile.', media: <SpotifyLogo />, mediaCode: '<SpotifyLogo />' },
      { value: 'monday', label: 'Monday.com', sublabel: '(Tasks)', description: 'Turn comments into tasks on your boards.', media: <MondayLogo />, mediaCode: '<MondayLogo />' },
    ],
  },
  {
    value: 'company',
    label: 'Company',
    list: 'Workspaces to include',
    cards: [
      { value: 'synergy', label: 'Synergy', sublabel: '(24 members)', description: 'synergy.alignui.com', media: <SynergyLogo />, mediaCode: '<SynergyLogo />' },
      { value: 'aurora', label: 'Aurora', sublabel: '(8 members)', description: 'aurora.alignui.com', media: <AuroraLogo />, mediaCode: '<AuroraLogo />' },
      { value: 'pulse', label: 'Pulse', sublabel: '(3 members)', description: 'pulse.alignui.com', media: <PulseLogo />, mediaCode: '<PulseLogo />' },
    ],
  },
]

export const typeOf = (type: CheckboxCardType) => TYPES.find((t) => t.value === type)!
