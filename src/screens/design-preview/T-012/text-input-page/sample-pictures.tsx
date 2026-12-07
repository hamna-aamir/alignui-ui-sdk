/*
 * The pictures the Text Input page's samples show, exported from the AlignUI Figma file: the card placeholder (214:1291)
 * and Mastercard (214:1327) on the Card type, and the Sleeping Face emoji (253:3653) on the Emoji type. Sample art for
 * the docs only: payment and brand pictures, flags and emoji are Core Elements and Assets (R-001).
 */
import { EyeIcon } from '../components/field-icons.tsx'
import sleepingFace from './samples/sleeping-face.png'

/** No card yet: Figma's grey card, its fill icon/disabled-300, its marks static white, its shadows as drawn. */
export function CardPlaceholder() {
  return (
    <svg className="tin-card" viewBox="0 0 32 24" fill="none" aria-hidden="true">
      <g filter="url(#tin-card-lift)">
        <rect x="3" y="3" width="26" height="18" rx="4" fill="var(--icon-disabled-300)" />
      </g>
      <g opacity="0.72" fill="var(--static-static-white)">
        <rect x="17" y="15" width="8" height="2" rx="1" />
        <rect x="7" y="15" width="8" height="2" rx="1" />
        <rect x="7" y="7" width="3" height="3" rx="1.5" />
      </g>
      <defs>
        <filter id="tin-card-lift" x="1" y="0" width="30" height="25" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="none" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="alpha" />
          <feOffset dy="2" />
          <feGaussianBlur stdDeviation="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.105882 0 0 0 0 0.109804 0 0 0 0 0.113725 0 0 0 0.04 0" />
          <feBlend mode="normal" in2="none" result="drop" />
          <feBlend mode="normal" in="SourceGraphic" in2="drop" result="shape" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="alpha2" />
          <feOffset dy="-3" />
          <feGaussianBlur stdDeviation="1.5" />
          <feComposite in2="alpha2" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.16 0" />
          <feBlend mode="normal" in2="shape" />
        </filter>
      </defs>
    </svg>
  )
}

/** Mastercard, in its brand's own colours (plain Figma values, as the social logos). */
export function Mastercard() {
  return (
    <svg className="tin-card" viewBox="0 0 32 24" fill="none" role="img" aria-label="Mastercard">
      <rect width="32" height="24" rx="4" fill="#252525" />
      <path d="M19.2451 6.14941H12.7554V17.851H19.2451V6.14941Z" fill="#FF5F00" />
      <path d="M13.1674 12C13.1663 10.873 13.4208 9.7606 13.9116 8.74694C14.4024 7.73328 15.1166 6.84494 16.0001 6.14918C14.906 5.28626 13.592 4.74963 12.2083 4.60061C10.8246 4.45159 9.42698 4.6962 8.17526 5.30648C6.92355 5.91677 5.86821 6.8681 5.12987 8.05175C4.39154 9.23539 4 10.6036 4 12C4 13.3963 4.39154 14.7645 5.12987 15.9482C5.86821 17.1318 6.92355 18.0831 8.17526 18.6934C9.42698 19.3037 10.8246 19.5483 12.2083 19.3993C13.592 19.2503 14.906 18.7136 16.0001 17.8507C15.1166 17.155 14.4024 16.2666 13.9116 15.253C13.4209 14.2393 13.1663 13.1269 13.1674 12Z" fill="#EB001B" />
      <path d="M28 12C28.0001 13.3963 27.6086 14.7645 26.8703 15.9481C26.132 17.1318 25.0767 18.0831 23.825 18.6934C22.5733 19.3037 21.1757 19.5483 19.792 19.3993C18.4083 19.2503 17.0943 18.7136 16.0002 17.8507C16.883 17.1543 17.5966 16.2658 18.0873 15.2523C18.578 14.2388 18.833 13.1267 18.833 12C18.833 10.8732 18.578 9.76113 18.0873 8.74763C17.5966 7.73413 16.883 6.84565 16.0002 6.14917C17.0943 5.28626 18.4083 4.74962 19.792 4.60061C21.1757 4.45159 22.5733 4.69621 23.825 5.3065C25.0767 5.91679 26.132 6.86813 26.8703 8.05177C27.6086 9.23541 28.0001 10.6036 28 12Z" fill="#F79E1B" />
    </svg>
  )
}

/** The emoji someone picked, in the Emoji type's leading place (Figma: Sleeping Face). */
export function SleepingFace() {
  return <img src={sleepingFace} alt="" width={20} height={20} />
}

/**
 * The Password toggle's icon while the password shows. The Figma file has only eye-line, so this is eye-line with a
 * stroke across it, until R-001 brings Remix's own eye-off-line.
 */
export function EyeOffIcon() {
  return (
    <span className="tin-eye-off">
      <EyeIcon />
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.22 2.81 21.19 19.78 19.78 21.19 2.81 4.22Z" />
      </svg>
    </span>
  )
}
