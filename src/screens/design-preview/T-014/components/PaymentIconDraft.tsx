/*
 * DRAFT (T-014) of the AlignUI Payment Icon, Figma "Payment Icons [1.1]" (2942:9995). Build moves it to
 * src/components/ui/PaymentIcon.tsx.
 *
 * A Key Icon in Figma's Lighter style at Medium (40), with the icon and colour Figma gives each of the eight kinds. Shown
 * only, as the Key Icon: hidden from screen readers when the text beside it names the bill, otherwise one image with a
 * name (`label`, for example "Electricity").
 */
import { KeyIconDraft } from './KeyIconDraft.tsx'
import { PAYMENT_ICONS, type PaymentIconType } from './payment-icons.ts'

export type PaymentIconProps = {
  /** Figma: Type. */
  type: PaymentIconType
  /** Its name, when no text beside it says what it is, like "Electricity": it is then one image with this name. */
  label?: string
  className?: string
} & { [data: `data-${string}`]: string | undefined }

export function PaymentIconDraft({ type, label, className, ...data }: PaymentIconProps) {
  const kind = PAYMENT_ICONS[type]
  return (
    <KeyIconDraft {...data} className={className ? `al-payment-icon ${className}` : 'al-payment-icon'} data-type={type} variant="lighter" color={kind.color} size={40} label={label}>
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d={kind.path} fill="currentColor" />
      </svg>
    </KeyIconDraft>
  )
}
