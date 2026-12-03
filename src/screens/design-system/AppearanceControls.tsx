import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectLabel, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { useCallback, useState } from 'react'
import { choose, NEUTRALS, THEMES, useAppearance, type Mode, type Neutral, type Theme } from './appearance.ts'
import { Icon } from './icons.tsx'
import { useOnBack } from './route.ts'

const capital = (s: string) => s[0].toUpperCase() + s.slice(1)

/* Each swatch is painted by the tokens of the option it stands for, so the control previews the choice. */
const NeutralSwatch = ({ value }: { value: Neutral }) => <span className="ds-swatch" data-kind="neutral" data-neutral={value} aria-hidden />
const ThemeSwatch = ({ value }: { value: Theme }) => <span className="ds-swatch" data-kind="theme" data-theme={value} aria-hidden />

/** Which of the two lists is open; Back closes it with the page. */
function useOpenList() {
  const [open, setOpen] = useState<'neutral' | 'theme' | null>(null)
  useOnBack(useCallback(() => setOpen(null), []))
  return (list: 'neutral' | 'theme') => ({ open: open === list, onOpenChange: (next: boolean) => setOpen(next ? list : null) })
}

export function AppearanceControls() {
  const { mode, neutral, theme } = useAppearance()
  const list = useOpenList()
  return (
    <div className="ds-appearance">
      <SegmentedControl className="ds-mode" aria-label="Mode" value={mode} onValueChange={(v) => choose({ mode: v as Mode })}>
        <SegmentedControlIndicator />
        <SegmentedControlItem value="light"><Icon name="sun" />Light</SegmentedControlItem>
        <SegmentedControlItem value="dark"><Icon name="moon" />Dark</SegmentedControlItem>
      </SegmentedControl>

      <Select {...list('neutral')} value={neutral} onValueChange={(v) => choose({ neutral: v as Neutral })}>
        <div className="ds-pick">
          <SelectLabel>Neutral</SelectLabel>
          <SelectTrigger>
            <NeutralSwatch value={neutral} />
            <SelectValue />
          </SelectTrigger>
        </div>
        <SelectContent className="ds-pick-list">
          {NEUTRALS.map((n) => (
            <SelectItem key={n} value={n}>
              <NeutralSwatch value={n} />
              {capital(n)}
              <SelectItemIndicator><Icon name="check" /></SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select {...list('theme')} value={theme} onValueChange={(v) => choose({ theme: v as Theme })}>
        <div className="ds-pick">
          <SelectLabel>Theme</SelectLabel>
          <SelectTrigger>
            <ThemeSwatch value={theme} />
            <SelectValue />
          </SelectTrigger>
        </div>
        <SelectContent className="ds-pick-list">
          {THEMES.map((t) => (
            <SelectItem key={t} value={t}>
              <ThemeSwatch value={t} />
              {capital(t)}
              <SelectItemIndicator><Icon name="check" /></SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
