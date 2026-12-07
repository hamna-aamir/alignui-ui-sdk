/*
 * DRAFT (T-011): the Avatar's status badges, Figma "Top Status [1.1]" (245:18697) and "Bottom Status [1.1]" (245:18721),
 * drawn in the 32 × 32 box of the Figma component, read 2026-12-07 and exported as SVG. Each badge scales with its Avatar,
 * as Figma's instances do (constraints Scale). Every fill is a token, as Figma binds it: the white edge bg/white-0, the
 * colour a state/* base, the mark icon/white-0. All aria-hidden: the Avatar says the status in words.
 */
import type { ReactNode } from 'react'

/** Figma: Top Status › Type. */
export type AvatarTopStatus = 'verified' | 'pin' | 'favorite' | 'add' | 'remove' | 'notification'
/** Figma: Bottom Status › Type. */
export type AvatarBottomStatus = 'online' | 'offline' | 'busy' | 'away' | 'company'

const EDGE = 'var(--bg-white-0)'
const MARK = 'var(--icon-white-0)'

/** A dot in a white edge: Online, Offline, Busy, Away (edge 20 at 6,6, dot 12 at 10,10) and Notification (edge 16 at 8,8). */
function Dot({ colour, edge = 10 }: { colour: string; edge?: number }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r={edge} fill={EDGE} />
      <circle cx="16" cy="16" r="6" fill={colour} />
    </svg>
  )
}

/** A mark on a colour in a white edge: Pin, Favorite, Add, Remove (edge 28 at 2,2, colour 24 at 4,4). */
function Disc({ colour, children }: { colour: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill={EDGE} />
      <circle cx="16" cy="16" r="12" fill={colour} />
      <g fill={MARK}>{children}</g>
    </svg>
  )
}

function Verified() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      {/* Figma's export sits 2 px right in a 36 px box (its shadow's room); moved back into the component's 32. */}
      <g transform="translate(-2 0)">
        <path
          fill={EDGE}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M21.9289 5.51457L19.7071 3.29274C18.5355 2.12117 16.636 2.12117 15.4645 3.29274L13.2426 5.51457H10.1005C8.44365 5.51457 7.10051 6.85771 7.10051 8.51457V11.6567L4.87868 13.8785C3.70711 15.0501 3.70711 16.9496 4.87868 18.1212L7.10051 20.343V23.4851C7.10051 25.142 8.44365 26.4851 10.1005 26.4851H13.2426L15.4645 28.707C16.636 29.8785 18.5355 29.8785 19.7071 28.707L21.9289 26.4851H25.0711C26.7279 26.4851 28.0711 25.142 28.0711 23.4851V20.343L30.2929 18.1212C31.4645 16.9496 31.4645 15.0501 30.2929 13.8785L28.0711 11.6567V8.51457C28.0711 6.85772 26.7279 5.51457 25.0711 5.51457H21.9289ZM20.8076 7.22167C20.9951 7.40921 21.2495 7.51457 21.5147 7.51457H25.0711C25.6234 7.51457 26.0711 7.96228 26.0711 8.51457V12.0709C26.0711 12.3361 26.1764 12.5905 26.364 12.778L28.8787 15.2927C29.2692 15.6833 29.2692 16.3164 28.8787 16.707L26.364 19.2217C26.1764 19.4092 26.0711 19.6636 26.0711 19.9288V23.4851C26.0711 24.0374 25.6234 24.4851 25.0711 24.4851H21.5147C21.2495 24.4851 20.9951 24.5905 20.8076 24.778L18.2929 27.2927C17.9024 27.6833 17.2692 27.6833 16.8787 27.2927L14.364 24.778C14.1764 24.5905 13.9221 24.4851 13.6569 24.4851H10.1005C9.54822 24.4851 9.10051 24.0374 9.10051 23.4851V19.9288C9.10051 19.6636 8.99515 19.4092 8.80761 19.2217L6.29289 16.707C5.90237 16.3164 5.90237 15.6833 6.29289 15.2927L8.80761 12.778C8.99515 12.5905 9.10051 12.3361 9.10051 12.0709V8.51457C9.10051 7.96228 9.54822 7.51457 10.1005 7.51457H13.6569C13.9221 7.51457 14.1764 7.40921 14.364 7.22167L16.8787 4.70696C17.2692 4.31643 17.9024 4.31643 18.2929 4.70696L20.8076 7.22167Z"
        />
        <path
          fill="var(--state-verified-base)"
          d="M21.5147 7.51457C21.2494 7.51457 20.9951 7.40921 20.8075 7.22167L18.2928 4.70696C17.9023 4.31643 17.2691 4.31643 16.8786 4.70696L14.3639 7.22167C14.1764 7.40921 13.922 7.51457 13.6568 7.51457H10.1004C9.54815 7.51457 9.10044 7.96228 9.10044 8.51457V12.0709C9.10044 12.3361 8.99508 12.5905 8.80754 12.778L6.29282 15.2927C5.9023 15.6833 5.9023 16.3164 6.29282 16.707L8.80754 19.2217C8.99508 19.4092 9.10044 19.6636 9.10044 19.9288V23.4851C9.10044 24.0374 9.54815 24.4851 10.1004 24.4851H13.6568C13.922 24.4851 14.1764 24.5905 14.3639 24.778L16.8786 27.2927C17.2691 27.6833 17.9023 27.6833 18.2928 27.2927L20.8075 24.778C20.9951 24.5905 21.2494 24.4851 21.5147 24.4851H25.071C25.6233 24.4851 26.071 24.0374 26.071 23.4851V19.9288C26.071 19.6636 26.1764 19.4092 26.3639 19.2217L28.8786 16.707C29.2691 16.3164 29.2691 15.6833 28.8786 15.2927L26.3639 12.778C26.1764 12.5905 26.071 12.3361 26.071 12.0709V8.51457C26.071 7.96228 25.6233 7.51457 25.071 7.51457H21.5147Z"
        />
        <path fill={MARK} fillRule="evenodd" clipRule="evenodd" d="M22.9596 13.3737L16.2525 20.0808L12.8787 16.707L14.2929 15.2928L16.2525 17.2524L21.5454 11.9595L22.9596 13.3737Z" />
      </g>
    </svg>
  )
}

/* The marks, moved 2 px left out of Figma's 36 px export box, as Verified. */
const TOP: Record<AvatarTopStatus, () => ReactNode> = {
  verified: Verified,
  pin: () => (
    <Disc colour="var(--state-feature-base)">
      <path d="M23.7355 14.6291L22.6743 15.6896L22.144 15.1594L18.9625 18.3409L18.4323 20.9929L17.371 22.0534L14.1895 18.8711L10.477 22.5836L9.4165 21.5231L13.129 17.8106L9.9468 14.6291L11.0073 13.5679L13.66 13.0376L16.8415 9.85615L16.3113 9.3259L17.3718 8.26465L23.7355 14.6291Z" />
    </Disc>
  ),
  favorite: () => (
    <Disc colour="var(--state-success-base)">
      <path d="M15.9996 20.0232L11.0551 23L12.3993 17.4444L8 13.7297L13.7747 13.2736L15.9996 8L18.2245 13.2736L24 13.7297L19.5998 17.4444L20.944 23L15.9996 20.0232Z" />
    </Disc>
  ),
  add: () => (
    <Disc colour="var(--state-faded-base)">
      <path fillRule="evenodd" clipRule="evenodd" d="M16.9429 15.0571L22 15.0571L22 16.9428H16.9429V22H15.0572V16.9428H10L10 15.0571H15.0572V10L16.9429 10V15.0571Z" />
    </Disc>
  ),
  remove: () => (
    <Disc colour="var(--state-error-base)">
      <path fillRule="evenodd" clipRule="evenodd" d="M16 14.6419L19.6419 11L20.9999 12.358L17.358 16L21 19.642L19.642 21L16 17.358L12.358 21L11 19.642L14.642 16L11 12.358L12.3581 11L16 14.6419Z" />
    </Disc>
  ),
  notification: () => <Dot colour="var(--state-error-base)" edge={8} />,
}

const BOTTOM: Record<Exclude<AvatarBottomStatus, 'company'>, () => ReactNode> = {
  online: () => <Dot colour="var(--state-success-base)" />,
  offline: () => <Dot colour="var(--state-faded-base)" />,
  busy: () => <Dot colour="var(--state-error-base)" />,
  away: () => <Dot colour="var(--state-away-base)" />,
}

export function TopStatusMark({ status }: { status: AvatarTopStatus }) {
  const Mark = TOP[status]
  return <Mark />
}

/** Company: the company's logo, 24 at 4,4 and round, in a white edge 28 at 2,2 (Figma: Pick Company). */
export function BottomStatusMark({ status, logo }: { status: AvatarBottomStatus; logo?: ReactNode }) {
  if (status !== 'company') {
    const Mark = BOTTOM[status]
    return <Mark />
  }
  return (
    <>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill={EDGE} />
      </svg>
      <span className="al-avatar-company" aria-hidden="true">
        {logo}
      </span>
    </>
  )
}
