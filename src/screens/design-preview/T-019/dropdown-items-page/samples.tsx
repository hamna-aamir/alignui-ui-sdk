/*
 * The Dropdown Items and Inline Select pages' sample data, in one place: Figma's own sample lists on the Select page
 * (270:1084), one per type, and its default text ("Label", "(Sublabel)", "Descriptions", "Badge", "⌘1"). Build replaces
 * only this file's content when the pages move to src/screens/design-system.
 */
import type { ReactNode } from 'react'
import type { DropdownItemType } from '../components/DropdownItemDraft.tsx'
import { ApexLogo, MondayLogo, UnitedStatesFlag } from '../../../design-system/tag/sample-pictures.tsx'
import { Mastercard } from '../../../design-system/text-input/sample-pictures.tsx'
import { AmexLogo, AppleMusicLogo, ApplePayLogo, AuroraLogo, AustriaFlag, BitcoinLogo, DeezerLogo, FranceFlag, GermanyFlag, GlobeIcon, PulseLogo, SynergyLogo, TidalLogo } from './sample-pictures.tsx'

const AVATARS = import.meta.glob<string>('../../../design-system/avatar/samples/*-photo.webp', { eager: true, query: '?url', import: 'default' })
export const photo = (person: string) => AVATARS[`../../../design-system/avatar/samples/${person}-photo.webp`]

export type SampleRow = { value: string; label: string; media?: ReactNode; avatar?: { name: string; src?: string }; description: string }

/** One list per Figma type, as the Select page draws them (four rows each). */
export const LISTS: Record<DropdownItemType, { name: string; rows: SampleRow[] }> = {
  basic: {
    name: 'Region',
    rows: [
      { value: 'europe', label: 'Europe', media: <GlobeIcon />, description: 'EUR, GBP and CHF' },
      { value: 'americas', label: 'Americas', media: <GlobeIcon />, description: 'USD, CAD and BRL' },
      { value: 'asia-pacific', label: 'Asia Pacific', media: <GlobeIcon />, description: 'JPY, SGD and AUD' },
      { value: 'africa', label: 'Africa', media: <GlobeIcon />, description: 'ZAR, NGN and KES' },
    ],
  },
  country: {
    name: 'Country',
    rows: [
      { value: 'at', label: 'Austria', media: <AustriaFlag />, description: 'German · EUR' },
      { value: 'fr', label: 'France', media: <FranceFlag />, description: 'French · EUR' },
      { value: 'de', label: 'Germany', media: <GermanyFlag />, description: 'German · EUR' },
      { value: 'us', label: 'United States', media: <UnitedStatesFlag />, description: 'English · USD' },
    ],
  },
  avatar: {
    name: 'Assignee',
    rows: [
      { value: 'james', label: 'James Brown', avatar: { name: 'James Brown', src: photo('james-brown') }, description: 'james@alignui.com' },
      { value: 'emma', label: 'Emma Wright', avatar: { name: 'Emma Wright', src: photo('emma-wright') }, description: 'emma@alignui.com' },
      { value: 'arthur', label: 'Arthur Taylor', avatar: { name: 'Arthur Taylor', src: photo('arthur-taylor') }, description: 'arthur@alignui.com' },
      { value: 'sophia', label: 'Sophia Williams', avatar: { name: 'Sophia Williams' }, description: 'sophia@alignui.com' },
    ],
  },
  provider: {
    name: 'Payment method',
    rows: [
      { value: 'mastercard', label: 'Mastercard', media: <Mastercard />, description: 'Ending in 4242' },
      { value: 'amex', label: 'Amex', media: <AmexLogo />, description: 'Ending in 1005' },
      { value: 'apple-pay', label: 'Apple Pay', media: <ApplePayLogo />, description: 'This device' },
      { value: 'bitcoin', label: 'Bitcoin', media: <BitcoinLogo />, description: 'Wallet bc1q…7xk' },
    ],
  },
  brand: {
    name: 'Connected app',
    rows: [
      { value: 'monday', label: 'Monday.com', media: <MondayLogo />, description: 'Boards and tasks' },
      { value: 'apple-music', label: 'Apple Music', media: <AppleMusicLogo />, description: 'Playlists' },
      { value: 'deezer', label: 'Deezer', media: <DeezerLogo />, description: 'Playlists' },
      { value: 'tidal', label: 'Tidal', media: <TidalLogo />, description: 'Playlists' },
    ],
  },
  company: {
    name: 'Workspace',
    rows: [
      { value: 'apex', label: 'Apex', media: <ApexLogo />, description: '12 members' },
      { value: 'aurora', label: 'Aurora', media: <AuroraLogo />, description: '8 members' },
      { value: 'pulse', label: 'Pulse', media: <PulseLogo />, description: '23 members' },
      { value: 'synergy', label: 'Synergy', media: <SynergyLogo />, description: '5 members' },
    ],
  },
}

/** The names the code shows for each type's sample media. */
export const MEDIA_CODE: Record<DropdownItemType, (i: number) => string> = {
  basic: () => 'media={<GlobeIcon />}',
  country: (i) => `media={<${['AustriaFlag', 'FranceFlag', 'GermanyFlag', 'UnitedStatesFlag'][i]} />}`,
  avatar: (i) => `avatar={{ name: '${LISTS.avatar.rows[i].label}'${i < 3 ? `, src: ${['james', 'emma', 'arthur'][i]}Photo` : ''} }}`,
  provider: (i) => `media={<${['Mastercard', 'AmexLogo', 'ApplePayLogo', 'BitcoinLogo'][i]} />}`,
  brand: (i) => `media={<${['MondayLogo', 'AppleMusicLogo', 'DeezerLogo', 'TidalLogo'][i]} />}`,
  company: (i) => `media={<${['ApexLogo', 'AuroraLogo', 'PulseLogo', 'SynergyLogo'][i]} />}`,
}

/** Figma's defaults for the parts' text. */
export const FIGMA_TEXT = { label: 'Label', sublabel: '(Sublabel)', description: 'Descriptions', badge: 'Badge', shortcut: '⌘1', caption: 'v.1.5.69 · Terms & Conditions', button: 'Add Workspace' }

/** The Inline Select page's samples: a currency (Icon type) and a language by its country (Country type). */
export const CURRENCIES = [
  { value: 'USD', label: 'USD', description: 'US dollar' },
  { value: 'EUR', label: 'EUR', description: 'Euro' },
  { value: 'GBP', label: 'GBP', description: 'Pound sterling' },
  { value: 'JPY', label: 'JPY', description: 'Japanese yen' },
]

export const LANGUAGES = [
  { value: 'en', label: 'ENG', name: 'English', media: <UnitedStatesFlag /> },
  { value: 'fr', label: 'FRA', name: 'French', media: <FranceFlag /> },
  { value: 'de', label: 'DEU', name: 'German', media: <GermanyFlag /> },
  { value: 'at', label: 'AUT', name: 'Austrian German', media: <AustriaFlag /> },
]
