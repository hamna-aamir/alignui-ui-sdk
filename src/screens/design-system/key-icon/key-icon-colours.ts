import type { KeyIconColor } from '../../../components/ui/KeyIcon.tsx'

/** Figma's nine Key Icon colours, each the state family Figma paints it with. Teal is state/verified, as Figma has it. The Key Icon and Payment Icon pages both read it. */
export const KEY_ICON_COLOURS: { value: KeyIconColor; label: string; state: string }[] = [
  { value: 'gray', label: 'Gray', state: 'faded' },
  { value: 'blue', label: 'Blue', state: 'information' },
  { value: 'orange', label: 'Orange', state: 'warning' },
  { value: 'red', label: 'Red', state: 'error' },
  { value: 'green', label: 'Green', state: 'success' },
  { value: 'yellow', label: 'Yellow', state: 'away' },
  { value: 'purple', label: 'Purple', state: 'feature' },
  { value: 'pink', label: 'Pink', state: 'highlighted' },
  { value: 'teal', label: 'Teal', state: 'verified' },
]

/** One colour's entry, by its value. */
export const keyIconColour = (value: KeyIconColor) => KEY_ICON_COLOURS.find((c) => c.value === value)!
