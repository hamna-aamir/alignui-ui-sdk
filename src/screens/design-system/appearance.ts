import { useSyncExternalStore } from 'react'

/*
 * Site-wide appearance: mode, neutral and theme, as data-mode, data-neutral and data-theme on <html> (the
 * attributes colors.css reads). A choice is remembered in localStorage; until one is made, mode follows the
 * system and neutral and theme are Gray and Blue. index.html applies the same before first paint.
 */
export const MODES = ['light', 'dark'] as const
export const NEUTRALS = ['gray', 'slate'] as const
export const THEMES = ['blue', 'purple', 'orange', 'green'] as const
export type Mode = (typeof MODES)[number]
export type Neutral = (typeof NEUTRALS)[number]
export type Theme = (typeof THEMES)[number]
type Saved = { mode?: Mode; neutral?: Neutral; theme?: Theme }

const KEY = 'alignui-docs-appearance'
const pick = <T extends string>(options: readonly T[], value: unknown): T | undefined =>
  options.includes(value as T) ? (value as T) : undefined

function readSaved(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return { mode: pick(MODES, raw.mode), neutral: pick(NEUTRALS, raw.neutral), theme: pick(THEMES, raw.theme) }
  } catch {
    return {}
  }
}

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches

// Colour transitions would all run at once on a switch and smear it; they are off for that one frame.
function withoutTransitions(change: () => void) {
  const style = document.createElement('style')
  style.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(style)
  change()
  void getComputedStyle(document.body).opacity
  requestAnimationFrame(() => style.remove())
}

export function apply() {
  const saved = readSaved()
  const root = document.documentElement.dataset
  withoutTransitions(() => {
    root.mode = saved.mode ?? (systemDark() ? 'dark' : 'light')
    root.neutral = saved.neutral ?? 'gray'
    root.theme = saved.theme ?? 'blue'
  })
}

const listeners = new Set<() => void>()

export function choose(change: Saved) {
  localStorage.setItem(KEY, JSON.stringify({ ...readSaved(), ...change }))
  apply()
  listeners.forEach((l) => l())
}

/** Test aid, development only (main.tsx): ?mode=dark&neutral=slate&theme=purple picks those, as if chosen; &forget clears. */
export function startFromUrl() {
  const params = new URLSearchParams(location.search)
  const asked: Saved = { mode: pick(MODES, params.get('mode')), neutral: pick(NEUTRALS, params.get('neutral')), theme: pick(THEMES, params.get('theme')) }
  if (params.has('forget')) localStorage.removeItem(KEY)
  if (asked.mode || asked.neutral || asked.theme) choose(Object.fromEntries(Object.entries(asked).filter(([, v]) => v)))
  else apply()
}

function subscribe(onChange: () => void) {
  const media = matchMedia('(prefers-color-scheme: dark)')
  const onSystem = () => {
    apply()
    onChange()
  }
  listeners.add(onChange)
  media.addEventListener('change', onSystem)
  return () => {
    listeners.delete(onChange)
    media.removeEventListener('change', onSystem)
  }
}

function snapshot() {
  const { mode, neutral, theme } = document.documentElement.dataset
  return `${mode} ${neutral} ${theme}`
}

export function useAppearance() {
  const key = useSyncExternalStore(subscribe, snapshot, () => 'light gray blue')
  const [mode, neutral, theme] = key.split(' ') as [Mode, Neutral, Theme]
  return { mode, neutral, theme }
}
