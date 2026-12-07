import type { AvatarSize } from './AvatarDraft.tsx'

/** Two letters (the first and last word's) from 40 up, one from 32 down, as Figma: "JB", "J". */
export function initialsOf(name: string | undefined, size: AvatarSize, initials?: string) {
  const letters = initials?.trim() || (name ?? '').trim().split(/\s+/).filter(Boolean).map((w) => [...w][0]).filter((_, i, all) => i === 0 || i === all.length - 1).join('')
  const chars = [...letters.toLocaleUpperCase()]
  return (size <= 32 ? chars.slice(0, 1) : chars.slice(0, 2)).join('')
}

