import type { AvatarBottomStatus, AvatarTopStatus } from './avatar-status.tsx'

/** Figma's name for each status (its Type, without the emoji): what a screen reader hears after the person's name (Company: the company's own name). */
export const STATUS_NAMES: Record<AvatarTopStatus | AvatarBottomStatus, string> = {
  verified: 'Verified',
  pin: 'Pin',
  favorite: 'Favorite',
  add: 'Add',
  remove: 'Remove',
  notification: 'Notification',
  online: 'Online',
  offline: 'Offline',
  busy: 'Busy',
  away: 'Away',
  company: 'Company',
}

