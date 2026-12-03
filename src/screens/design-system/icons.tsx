const PATHS = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  chevron: <path d="m7 10 5 5 5-5" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  cross: <path d="m6 6 12 12M18 6 6 18" />,
  page: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></>,
  section: <path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16" />,
}

export type IconName = keyof typeof PATHS

/**
 * Outline icons, 1.5 stroke for 400–500 text, coloured by the text around them. Sized in em, so they grow with
 * the browser's text size like the text beside them: 1.25em is 16 px at the default text size, 1.5em about 20.
 */
export function Icon({ name, size = '1.25em' }: { name: IconName; size?: string }) {
  return (
    <svg className="ds-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}
