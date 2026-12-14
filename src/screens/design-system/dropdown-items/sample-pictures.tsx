/*
 * Sample pictures for the Dropdown Items and Inline Select pages: Figma's own sample lists on the Select page (270:1084), exported as SVG from the
 * AlignUI Figma file on 2026-12-10, in their own plain colours (as the Tag's flag and logos). Docs samples only, never
 * part of a component; real flags and logos arrive with R-001.
 */
import { useId } from 'react'

const uid = (raw: string) => `t19${raw.replace(/[^a-z0-9]/gi, '')}`

/** Austria (253:5354). */
export function AustriaFlag() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <g clipPath={`url(#${u}clip0_199711_71637)`}>
    <path d="M19.378 13.4783C19.78 12.395 20 11.2232 20 10C20 8.77683 19.78 7.60515 19.378 6.52179L10 5.65222L0.621992 6.52179C0.220039 7.60515 0 8.77683 0 10C0 11.2232 0.220039 12.395 0.621992 13.4783L10 14.3478L19.378 13.4783Z" fill="#F0F0F0"/>
    <path d="M10.0001 20C14.2997 20 17.9652 17.2863 19.3781 13.4783H0.62207C2.03504 17.2863 5.70043 20 10.0001 20Z" fill="#D80027"/>
    <path d="M10.0001 0C5.70043 0 2.03504 2.71375 0.62207 6.52176H19.3781C17.9652 2.71375 14.2997 0 10.0001 0Z" fill="#D80027"/>
    </g>
    <defs>
    <clipPath id={`${u}clip0_199711_71637`}>
    <rect width="20" height="20" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  )
}

/** France (253:6489). */
export function FranceFlag() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <g clipPath={`url(#${u}clip0_199711_70586)`}>
    <path d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20Z" fill="#F0F0F0"/>
    <path d="M20 9.99996C20 5.70031 17.2863 2.03488 13.4783 0.621948V19.378C17.2863 17.965 20 14.2996 20 9.99996V9.99996Z" fill="#D80027"/>
    <path d="M0 9.99996C0 14.2996 2.71379 17.965 6.52176 19.378V0.621948C2.71379 2.03488 0 5.70031 0 9.99996Z" fill="#0052B4"/>
    </g>
    <defs>
    <clipPath id={`${u}clip0_199711_70586`}>
    <rect width="20" height="20" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  )
}

/** Germany (253:6562). */
export function GermanyFlag() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <g clipPath={`url(#${u}clip0_199711_71293)`}>
    <path d="M0.62207 13.4783C2.035 17.2863 5.70043 20.0001 10.0001 20.0001C14.2997 20.0001 17.9652 17.2863 19.3781 13.4783L10.0001 12.6088L0.62207 13.4783Z" fill="#FFDA44"/>
    <path d="M10.0001 0C5.70043 0 2.035 2.71375 0.62207 6.52176L10.0001 7.39129L19.3781 6.52172C17.9652 2.71375 14.2997 0 10.0001 0Z" fill="black"/>
    <path d="M0.621992 6.52173C0.220039 7.60505 0 8.77677 0 9.99997C0 11.2232 0.220039 12.3949 0.621992 13.4782H19.378C19.78 12.3949 20 11.2232 20 9.99997C20 8.77677 19.78 7.60505 19.378 6.52173H0.621992Z" fill="#D80027"/>
    </g>
    <defs>
    <clipPath id={`${u}clip0_199711_71293`}>
    <rect width="20" height="20" fill="white"/>
    </clipPath>
    </defs>
    </svg>
  )
}

/** Amex (214:1299). */
export function AmexLogo() {
  return (
    <svg viewBox="0 0 26 20" fill="none" aria-hidden="true">
    <rect width="26" height="20" rx="4" fill="#3671C6"/>
    <path d="M4.19252 7.08325L1.625 12.9108H4.69868L5.07973 11.9816H5.95072L6.33177 12.9108H9.71503V12.2016L10.0165 12.9108H11.7666L12.0681 12.1866V12.9108H19.1043L19.9599 12.0058L20.761 12.9108L24.375 12.9183L21.7994 10.0133L24.375 7.08325H20.8171L19.9842 7.97155L19.2083 7.08325H11.5538L10.8965 8.58739L10.2238 7.08325H7.15651V7.76828L6.81529 7.08325H4.19252ZM14.6998 7.91089H18.7403L19.9762 9.28003L21.2518 7.91089H22.4876L20.6099 10.0126L22.4876 12.0901H21.1958L19.9599 10.705L18.6778 12.0901H14.6998V7.91089ZM15.6975 9.53971V8.77635L18.2187 8.77562L19.3188 9.99642L18.1699 11.2239H15.6975V10.3905H17.9018V9.53971H15.6975ZM4.7873 7.91089H6.28555L7.98859 11.8626V7.91089H9.62987L10.9453 10.7442L12.1576 7.91089H13.7906V12.0925H12.7969L12.7888 8.81582L11.3401 12.0925H10.4512L8.99441 8.81582V12.0925H6.95016L6.56261 11.1551H4.46881L4.08206 12.0917H2.98677L4.7873 7.91089ZM4.8263 10.2885L5.51612 8.61849L6.20515 10.2885H4.8263Z" fillRule="evenodd" clipRule="evenodd" fill="white"/>
    </svg>
  )
}

/** Apple Pay (214:1301). */
export function ApplePayLogo() {
  return (
    <svg viewBox="0 0 26 20" fill="none" aria-hidden="true">
    <rect width="26" height="20" rx="4" fill="black"/>
    <path d="M6.81302 6.90763C6.58448 7.1891 6.21881 7.41111 5.85314 7.3794C5.80743 6.99881 5.98646 6.59443 6.19596 6.34467C6.4245 6.05526 6.82445 5.84911 7.14821 5.83325C7.1863 6.2297 7.03775 6.61822 6.81302 6.90763ZM7.1444 7.45472C6.61495 7.42301 6.16167 7.76792 5.91028 7.76792C5.65507 7.76792 5.27036 7.47058 4.85137 7.47851C4.30668 7.48644 3.80008 7.80756 3.52202 8.31898C2.95066 9.34182 3.37346 10.8562 3.92577 11.6888C4.19621 12.1011 4.51998 12.553 4.94659 12.5372C5.35035 12.5213 5.51033 12.2636 5.99789 12.2636C6.48925 12.2636 6.63018 12.5372 7.0568 12.5293C7.49864 12.5213 7.7767 12.117 8.04714 11.7046C8.35568 11.2368 8.48137 10.7809 8.48899 10.7571C8.48137 10.7492 7.63577 10.4122 7.62815 9.39732C7.62053 8.54892 8.29473 8.14454 8.3252 8.12076C7.9443 7.53401 7.35009 7.47058 7.1444 7.45472ZM10.2031 6.30502V12.4856H11.1248V10.3726H12.4009C13.5664 10.3726 14.3854 9.54004 14.3854 8.33484C14.3854 7.12964 13.5817 6.30502 12.4313 6.30502H10.2031ZM11.1248 7.11378H12.1876C12.9875 7.11378 13.4445 7.5578 13.4445 8.3388C13.4445 9.1198 12.9875 9.56779 12.1838 9.56779H11.1248V7.11378ZM16.069 12.5332C16.6479 12.5332 17.185 12.228 17.4288 11.7443H17.4478V12.4856H18.3011V9.40921C18.3011 8.5172 17.6154 7.94235 16.5603 7.94235C15.5814 7.94235 14.8577 8.52513 14.831 9.32596H15.6614C15.73 8.94537 16.069 8.69561 16.5337 8.69561C17.0974 8.69561 17.4135 8.96915 17.4135 9.47264V9.81359L16.2632 9.88495C15.1929 9.95234 14.6139 10.4083 14.6139 11.2012C14.6139 12.002 15.2119 12.5332 16.069 12.5332ZM16.3165 11.7998C15.8252 11.7998 15.5128 11.554 15.5128 11.1774C15.5128 10.7888 15.8138 10.5629 16.3889 10.5272L17.4135 10.4598V10.8087C17.4135 11.3875 16.9412 11.7998 16.3165 11.7998ZM19.44 14.1666C20.3389 14.1666 20.7617 13.8098 21.1312 12.7275L22.75 8.00182H21.813L20.7274 11.6531H20.7084L19.6228 8.00182H18.6591L20.2208 12.5015L20.137 12.7751C19.9961 13.2389 19.7675 13.4173 19.36 13.4173C19.2876 13.4173 19.1467 13.4094 19.0895 13.4014V14.1428C19.1428 14.1587 19.3714 14.1666 19.44 14.1666Z" fill="white"/>
    </svg>
  )
}

/** Bitcoin (214:1305). */
export function BitcoinLogo() {
  return (
    <svg viewBox="0 0 26 20" fill="none" aria-hidden="true">
    <rect width="26" height="20" rx="4" fill="#F7931A"/>
    <path d="M20.0936 11.8143C19.1168 15.8322 15.1487 18.2774 11.2304 17.2755C7.31367 16.2738 4.92931 12.2041 5.90655 8.18649C6.88287 4.16817 10.851 1.72273 14.7682 2.72443C18.6863 3.72614 21.0704 7.79626 20.0936 11.8143Z" fill="white"/>
    <path d="M16.2243 8.93145C16.3699 7.93349 15.629 7.39701 14.6159 7.03912L14.9445 5.68726L14.1421 5.48218L13.8221 6.79842C13.6112 6.74451 13.3946 6.69366 13.1793 6.64327L13.5015 5.31836L12.6996 5.11328L12.3707 6.46467C12.1961 6.42389 12.0247 6.38358 11.8583 6.34116L11.8592 6.33694L10.7526 6.05358L10.5392 6.93248C10.5392 6.93248 11.1345 7.0724 11.122 7.08107C11.4469 7.16428 11.5057 7.38482 11.4958 7.55966L11.1215 9.09973C11.1439 9.10559 11.1729 9.11402 11.2049 9.12715C11.1782 9.12035 11.1496 9.11285 11.1201 9.10559L10.5954 11.263C10.5556 11.3642 10.4548 11.5161 10.2277 11.4585C10.2357 11.4704 9.64444 11.3092 9.64444 11.3092L9.24609 12.2511L10.2903 12.5181C10.4846 12.568 10.6749 12.6202 10.8623 12.6695L10.5303 14.0368L11.3317 14.2419L11.6606 12.8891C11.8796 12.95 12.0921 13.0062 12.3001 13.0592L11.9723 14.4057L12.7748 14.6108L13.1068 13.246C14.4751 13.5116 15.504 13.4044 15.9371 12.1353C16.286 11.1135 15.9197 10.524 15.1998 10.1396C15.7241 10.0157 16.119 9.66199 16.2243 8.93145ZM14.391 11.5679C14.143 12.5898 12.4653 12.0374 11.9214 11.8988L12.362 10.0874C12.9059 10.2266 14.6502 10.5022 14.391 11.5679ZM14.6392 8.91668C14.4129 9.8462 13.0165 9.37394 12.5636 9.25816L12.9631 7.61521C13.416 7.73099 14.8748 7.94708 14.6392 8.91668Z" fill="#F7931A"/>
    </svg>
  )
}

/** Apple Music (214:365). */
export function AppleMusicLogo() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <ellipse cx="10.0001" cy="10.0098" rx="7.97566" ry="7.98534" fill={`url(#${u}paint0_linear_199711_72007)`}/>
    <path d="M8.22197 5.31913L13.4768 4.27475C13.7162 4.22716 13.9394 4.41036 13.9394 4.65449V12.7059C13.9394 13.3913 13.4601 13.9833 12.7897 14.126L12.3255 14.2248C11.5167 14.3968 10.755 13.7801 10.755 12.9533C10.755 12.3708 11.1476 11.8616 11.7108 11.7133L13.0266 11.3671C13.2052 11.3201 13.3296 11.1586 13.3296 10.9739V7.23579C13.3296 7.06394 13.1717 6.93547 13.0035 6.97045L8.62454 7.88058C8.48982 7.90858 8.39325 8.02728 8.39325 8.16488V13.7472C8.39325 14.4969 7.86868 15.1445 7.13525 15.3L6.81691 15.3676C5.98362 15.5443 5.19912 14.9088 5.19912 14.0569C5.19912 13.5141 5.56449 13.0392 6.08923 12.9L7.46649 12.5349C7.63623 12.4899 7.75443 12.3362 7.75443 12.1606V5.88875C7.75443 5.61165 7.95019 5.37315 8.22197 5.31913Z" fill={`url(#${u}paint1_radial_199711_72007)`}/>
    <path d="M18.75 10C18.75 14.8325 14.8325 18.75 10 18.75C5.16751 18.75 1.25 14.8325 1.25 10C1.25 5.16751 5.16751 1.25 10 1.25C14.8325 1.25 18.75 5.16751 18.75 10ZM17.9757 10.0097C17.9757 14.4199 14.4048 17.995 10 17.995C5.59516 17.995 2.02434 14.4199 2.02434 10.0097C2.02434 5.5995 5.59516 2.02434 10 2.02434C14.4048 2.02434 17.9757 5.5995 17.9757 10.0097Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint2_radial_199711_72007)`}/>
    <defs>
    <linearGradient id={`${u}paint0_linear_199711_72007`} x1="10.0001" y1="2.02441" x2="10.0001" y2="17.9951" gradientUnits="userSpaceOnUse">
    <stop stopColor="white"/>
    <stop offset="1" stopColor="#DDE2E7"/>
    </linearGradient>
    <radialGradient id={`${u}paint1_radial_199711_72007`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(5.19911 17.3368) rotate(-55.1325) scale(17.5068 13.748)">
    <stop stopColor="#7A66FB"/>
    <stop offset="0.440198" stopColor="#52A2F4"/>
    <stop offset="0.702" stopColor="#FC5D6D"/>
    <stop offset="1" stopColor="#E85E7B"/>
    </radialGradient>
    <radialGradient id={`${u}paint2_radial_199711_72007`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(5.19911 17.3368) rotate(-55.1325) scale(17.5068 13.748)">
    <stop stopColor="#7A66FB"/>
    <stop offset="0.440198" stopColor="#52A2F4"/>
    <stop offset="0.702" stopColor="#FC5D6D"/>
    <stop offset="1" stopColor="#E85E7B"/>
    </radialGradient>
    </defs>
    </svg>
  )
}

/** Deezer (214:368). */
export function DeezerLogo() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 1.25C14.8325 1.25 18.75 5.16751 18.75 10C18.75 14.8325 14.8325 18.75 10 18.75C5.16751 18.75 1.25 14.8325 1.25 10C1.25 5.16751 5.16751 1.25 10 1.25Z" fillRule="evenodd" clipRule="evenodd" fill="black"/>
    <path d="M14.3112 6.58252H12.25V7.78544H14.3112V6.58252Z" fillRule="evenodd" clipRule="evenodd" fill="#29AB70"/>
    <path d="M12.25 8.25732H14.3111V9.46069H12.25V8.25732Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint0_linear_199711_70998)`}/>
    <path d="M12.249 9.93311H14.3099V11.1363H12.249V9.93311Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint1_linear_199711_70998)`}/>
    <path d="M4.77856 11.6069H6.83963V12.8106H4.77856V11.6069Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint2_linear_199711_70998)`}/>
    <path d="M7.2688 11.6069H9.3299V12.8106H7.2688V11.6069Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint3_linear_199711_70998)`}/>
    <path d="M9.75977 11.6069H11.8209V12.8106H9.75977V11.6069Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint4_linear_199711_70998)`}/>
    <path d="M12.25 11.6069H14.3112V12.8106H12.25V11.6069Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint5_linear_199711_70998)`}/>
    <path d="M9.75977 9.93115H11.8208V11.1331H9.75977V9.93115Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint6_linear_199711_70998)`}/>
    <path d="M7.26855 9.93213H9.33021V11.1344H7.26855V9.93213Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint7_linear_199711_70998)`}/>
    <path d="M7.26929 8.25781H9.32933V9.46029H7.26929V8.25781Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint8_linear_199711_70998)`}/>
    <defs>
    <linearGradient id={`${u}paint0_linear_199711_70998`} x1="9.10578" y1="11.7143" x2="8.8376" y2="13.2335" gradientUnits="userSpaceOnUse">
    <stop stopColor="#2C8C9D"/>
    <stop offset="0.039" stopColor="#298E9A"/>
    <stop offset="0.388" stopColor="#129C83"/>
    <stop offset="0.722" stopColor="#05A475"/>
    <stop offset="1" stopColor="#00A770"/>
    </linearGradient>
    <linearGradient id={`${u}paint1_linear_199711_70998`} x1="12.3197" y1="9.57436" x2="14.4425" y2="10.6561" gradientUnits="userSpaceOnUse">
    <stop stopColor="#2839BA"/>
    <stop offset="1" stopColor="#148CB3"/>
    </linearGradient>
    <linearGradient id={`${u}paint2_linear_199711_70998`} x1="4.77856" y1="7.19389" x2="6.83963" y2="7.19389" gradientUnits="userSpaceOnUse">
    <stop stopColor="#F6A500"/>
    <stop offset="1" stopColor="#F29100"/>
    </linearGradient>
    <linearGradient id={`${u}paint3_linear_199711_70998`} x1="7.2688" y1="7.19389" x2="9.3299" y2="7.19389" gradientUnits="userSpaceOnUse">
    <stop stopColor="#F29100"/>
    <stop offset="1" stopColor="#D12F5F"/>
    </linearGradient>
    <linearGradient id={`${u}paint4_linear_199711_70998`} x1="9.75977" y1="7.19389" x2="11.8209" y2="7.19389" gradientUnits="userSpaceOnUse">
    <stop stopColor="#B4197C"/>
    <stop offset="1" stopColor="#472EAD"/>
    </linearGradient>
    <linearGradient id={`${u}paint5_linear_199711_70998`} x1="12.25" y1="7.19386" x2="14.3111" y2="7.19386" gradientUnits="userSpaceOnUse">
    <stop stopColor="#2839BA"/>
    <stop offset="1" stopColor="#3072B7"/>
    </linearGradient>
    <linearGradient id={`${u}paint6_linear_199711_70998`} x1="9.90893" y1="8.60207" x2="12.1317" y2="9.25197" gradientUnits="userSpaceOnUse">
    <stop stopColor="#B4197C"/>
    <stop offset="1" stopColor="#373AAC"/>
    </linearGradient>
    <linearGradient id={`${u}paint7_linear_199711_70998`} x1="7.05739" y1="10.1477" x2="9.264" y2="9.34492" gradientUnits="userSpaceOnUse">
    <stop stopColor="#FFCB00"/>
    <stop offset="1" stopColor="#D12F5F"/>
    </linearGradient>
    <linearGradient id={`${u}paint8_linear_199711_70998`} x1="8.65336" y1="12.7451" x2="10.3658" y2="11.1646" gradientUnits="userSpaceOnUse">
    <stop stopColor="#FFCF00"/>
    <stop offset="1" stopColor="#ED743B"/>
    </linearGradient>
    </defs>
    </svg>
  )
}

/** Tidal (214:397). */
export function TidalLogo() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 1.25C14.8325 1.25 18.75 5.16751 18.75 10C18.75 14.8325 14.8325 18.75 10 18.75C5.16751 18.75 1.25 14.8325 1.25 10C1.25 5.16751 5.16751 1.25 10 1.25ZM11.7221 8.75104L10.0004 10.4731L11.7223 12.1955L10.0003 13.9179L8.27782 12.1955L10.0002 10.4732L8.27782 8.75087L10.0003 7.02917L11.7223 8.75077L13.4446 7.02896L15.1666 8.75101L13.4446 10.4734L11.7221 8.75104ZM8.27793 8.75101L6.55554 10.4734L4.8334 8.75101L6.55554 7.02896L8.27793 8.75101Z" fillRule="evenodd" clipRule="evenodd" fill="black"/>
    </svg>
  )
}

/** Synergy, Style Original. */
export function SynergyLogo() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z" fill="#7D52F4"/>
    <path d="M12.0136 2.632L10.4789 2.22217L9.18559 7.03255L8.01795 2.6897L6.4832 3.09954L7.74476 7.79166L4.60251 4.6601L3.479 5.77979L6.92566 9.21476L2.6334 8.06855L2.22217 9.59805L6.91201 10.8504C6.85831 10.6196 6.82991 10.3791 6.82991 10.132C6.82991 8.38297 8.25263 6.96508 10.0077 6.96508C11.7627 6.96508 13.1854 8.38297 13.1854 10.132C13.1854 10.3775 13.1573 10.6165 13.1043 10.846L17.3665 11.9842L17.7777 10.4547L13.0692 9.1973L17.3618 8.05101L16.9505 6.52151L12.2423 7.77879L15.3845 4.64725L14.261 3.52756L10.8621 6.91487L12.0136 2.632Z" fill={`url(#${u}paint0_linear_199711_70932)`} fillOpacity="0.88"/>
    <path d="M13.1002 10.8639C12.9686 11.4183 12.6908 11.9164 12.3096 12.3154L15.3974 15.3927L16.5209 14.273L13.1002 10.8639Z" fill={`url(#${u}paint1_linear_199711_70932)`} fillOpacity="0.88"/>
    <path d="M12.2785 12.3475C11.8927 12.7402 11.4052 13.0332 10.8585 13.1842L11.9821 17.3632L13.5168 16.9534L12.2785 12.3475Z" fill={`url(#${u}paint2_linear_199711_70932)`} fillOpacity="0.88"/>
    <path d="M10.8012 13.1995C10.5476 13.2645 10.2817 13.299 10.0077 13.299C9.71423 13.299 9.42999 13.2593 9.16016 13.1851L8.03556 17.3679L9.57028 17.7777L10.8012 13.1995Z" fill={`url(#${u}paint3_linear_199711_70932)`} fillOpacity="0.88"/>
    <path d="M9.1059 13.1698C8.56755 13.0113 8.08872 12.7145 7.71084 12.3207L4.61547 15.4056L5.73897 16.5253L9.1059 13.1698Z" fill={`url(#${u}paint4_linear_199711_70932)`} fillOpacity="0.88"/>
    <path d="M7.68493 12.2935C7.31352 11.8972 7.04299 11.4058 6.91422 10.8599L2.6381 12.0018L3.04933 13.5313L7.68493 12.2935Z" fill={`url(#${u}paint5_linear_199711_70932)`} fillOpacity="0.88"/>
    <defs>
    <linearGradient id={`${u}paint0_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint1_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint2_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint3_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint4_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint5_linear_199711_70932`} x1="9.99995" y1="2.22217" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    </defs>
    </svg>
  )
}

/** Aurora, Style Original. */
export function AuroraLogo() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z" fill="#FB3748"/>
    <path d="M16.4418 11.7241C14.8263 12.0065 12.6392 11.8981 10.0354 10.5963C7.51015 9.33365 5.50031 9.34955 4.1448 9.65078C3.84391 9.71762 3.57324 9.79905 3.33447 9.88502C3.33382 9.92325 3.3335 9.96158 3.3335 9.99998C3.3335 13.6819 6.31826 16.6667 10.0002 16.6667C13.0859 16.6667 15.6819 14.5703 16.4418 11.7241Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint0_linear_199711_70943)`} fillOpacity="0.9"/>
    <path d="M16.6204 9.20937C14.9891 9.53151 12.7364 9.46534 10.0353 8.11481C7.51013 6.85221 5.50029 6.86811 4.14478 7.16934C4.07481 7.18487 4.00649 7.20121 3.93982 7.21821C3.76235 7.60417 3.62069 8.01004 3.51904 8.43151C3.6276 8.40251 3.73979 8.37494 3.85553 8.34921C5.5 7.98377 7.8235 7.99964 10.6316 9.40371C13.1568 10.6663 15.1667 10.6504 16.5222 10.3492C16.5686 10.3389 16.6144 10.3282 16.6594 10.3172C16.6643 10.2121 16.6668 10.1063 16.6668 10C16.6668 9.73251 16.6511 9.46867 16.6204 9.20937Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint1_linear_199711_70943)`} fillOpacity="0.72"/>
    <path d="M6.18433 4.53271C5.70744 4.86617 5.27621 5.26042 4.90186 5.70423C6.43162 5.5622 8.37514 5.79411 10.6315 6.92232C13.0411 8.12705 14.9813 8.16779 16.3317 7.90732C16.2091 7.53635 16.0549 7.17982 15.8722 6.84089C14.3264 7.00392 12.3447 6.78812 10.0353 5.63342C8.56874 4.90015 7.276 4.59809 6.18433 4.53271Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint2_linear_199711_70943)`} fillOpacity="0.56"/>
    <path d="M14.9692 5.55571C13.7485 4.19183 11.9745 3.3335 10.0001 3.3335C9.42022 3.3335 8.85762 3.40753 8.32129 3.54666C9.04769 3.74486 9.81936 4.03482 10.6315 4.44092C12.3224 5.28634 13.7822 5.55855 14.9692 5.55571Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint3_linear_199711_70943)`} fillOpacity="0.48"/>
    <defs>
    <linearGradient id={`${u}paint0_linear_199711_70943`} x1="10.0002" y1="3.33331" x2="10.0002" y2="23.5514" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint1_linear_199711_70943`} x1="10.0001" y1="3.33328" x2="10.0001" y2="23.5513" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint2_linear_199711_70943`} x1="10.0001" y1="3.33344" x2="10.0001" y2="23.5515" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint3_linear_199711_70943`} x1="10.0001" y1="3.3335" x2="10.0001" y2="23.5516" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    </defs>
    </svg>
  )
}

/** Pulse, Style Original. */
export function PulseLogo() {
  const u = uid(useId())
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10Z" fill="#47C2FF"/>
    <path d="M12.9475 12.0007C14.0526 13.1058 15.8441 13.1058 16.9492 12.0007C18.0541 10.8957 18.0541 9.10416 16.9492 7.99913C15.8441 6.89417 14.0526 6.89417 12.9475 7.99913L10.9468 9.99997L12.9475 12.0007Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint0_linear_199711_69565)`} fillOpacity="0.72"/>
    <path d="M12.0007 16.9487C13.1057 15.8436 13.1057 14.0521 12.0007 12.9471L9.99991 10.9463L7.99913 12.9471C6.89417 14.0521 6.89417 15.8436 7.99913 16.9487C9.10416 18.0537 10.8957 18.0537 12.0007 16.9487Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint1_linear_199711_69565)`} fillOpacity="0.64"/>
    <path d="M3.05091 12.0007C1.94592 10.8957 1.94592 9.10416 3.05091 7.99913C4.15596 6.89417 5.94751 6.89417 7.05254 7.99913L9.05331 9.99997L7.05254 12.0007C5.94751 13.1058 4.15596 13.1058 3.05091 12.0007Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint2_linear_199711_69565)`} fillOpacity="0.56"/>
    <path d="M12.0007 7.05254C13.1057 5.94751 13.1057 4.15596 12.0007 3.05093C10.8957 1.94591 9.10416 1.94591 7.99913 3.05093C6.89417 4.15596 6.89417 5.94751 7.99913 7.05254L9.99991 9.05332L12.0007 7.05254Z" fillRule="evenodd" clipRule="evenodd" fill={`url(#${u}paint3_linear_199711_69565)`} fillOpacity="0.8"/>
    <defs>
    <linearGradient id={`${u}paint0_linear_199711_69565`} x1="10.0001" y1="2.22209" x2="10.0001" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint1_linear_199711_69565`} x1="9.99989" y1="2.22189" x2="9.99989" y2="25.8097" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint2_linear_199711_69565`} x1="9.99995" y1="2.22209" x2="9.99995" y2="25.8099" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${u}paint3_linear_199711_69565`} x1="9.99989" y1="2.22217" x2="9.99989" y2="25.81" gradientUnits="userSpaceOnUse">
    <stop offset="0.313079" stopColor="white"/>
    <stop offset="1" stopColor="white" stopOpacity="0"/>
    </linearGradient>
    </defs>
    </svg>
  )
}

/** Figma's global-line (Remix, 41:1073), the Basic type's default Left Icon, in currentColor. */
export function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 17.5C5.85775 17.5 2.5 14.1422 2.5 10C2.5 5.85775 5.85775 2.5 10 2.5C14.1422 2.5 17.5 5.85775 17.5 10C17.5 14.1422 14.1422 17.5 10 17.5ZM8.2825 15.7502C7.54256 14.1807 7.1139 12.4827 7.02025 10.75H4.0465C4.19244 11.9042 4.67044 12.9911 5.42243 13.8788C6.17441 14.7664 7.16801 15.4166 8.2825 15.7502ZM8.5225 10.75C8.63575 12.5792 9.1585 14.2975 10 15.814C10.8642 14.2574 11.3691 12.5271 11.4775 10.75H8.5225ZM15.9535 10.75H12.9797C12.8861 12.4827 12.4574 14.1807 11.7175 15.7502C12.832 15.4166 13.8256 14.7664 14.5776 13.8788C15.3296 12.9911 15.8076 11.9042 15.9535 10.75ZM4.0465 9.25H7.02025C7.1139 7.51734 7.54256 5.81926 8.2825 4.24975C7.16801 4.58341 6.17441 5.23356 5.42243 6.12122C4.67044 7.00888 4.19244 8.09583 4.0465 9.25ZM8.52325 9.25H11.4767C11.3686 7.47295 10.864 5.74265 10 4.186C9.13576 5.74259 8.63092 7.47289 8.5225 9.25H8.52325ZM11.7175 4.24975C12.4574 5.81926 12.8861 7.51734 12.9797 9.25H15.9535C15.8076 8.09583 15.3296 7.00888 14.5776 6.12122C13.8256 5.23356 12.832 4.58341 11.7175 4.24975Z" />
    </svg>
  )
}

/** Figma's add-line (Remix, 41:8377), the Button row's sample icon. */
export function AddIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M9.25 9.25V4.75H10.75V9.25H15.25V10.75H10.75V15.25H9.25V10.75H4.75V9.25H9.25Z" />
    </svg>
  )
}

