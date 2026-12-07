/*
 * Sample content for the docs: Figma's default company for the Company status, "Synergy" (254:3501, Pick Company), as
 * exported. Its circle is purple/500 (bound in Figma); the mark is white fading out, plain in Figma. Not a product logo.
 */
import { useId } from 'react'

export function SynergyLogo() {
  const id = `avp-logo-${useId().replace(/[^a-z0-9]/gi, '')}`
  const stops = (id: string) => (
    <linearGradient id={id} x1="12" y1="2.667" x2="12" y2="30.972" gradientUnits="userSpaceOnUse">
      <stop offset="0.313" stopColor="var(--static-static-white)" />
      <stop offset="1" stopColor="var(--static-static-white)" stopOpacity="0" />
    </linearGradient>
  )
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>{stops(id)}</defs>
      <path d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z" fill="var(--purple-500)" />
      <g fill={`url(#${id})`} fillOpacity="0.88">
        <path d="M14.4164 3.15879L12.5747 2.66699L11.0227 8.43945L9.62154 3.22804L7.77983 3.71984L9.29371 9.35039L5.523 5.59251L4.1748 6.93613L8.31079 11.0581L3.16007 9.68265L2.6666 11.5181L8.2944 13.0209C8.22997 12.7439 8.19588 12.4553 8.19588 12.1588C8.19588 10.06 9.90315 8.35849 12.0092 8.35849C14.1152 8.35849 15.8225 10.06 15.8225 12.1588C15.8225 12.4534 15.7888 12.7402 15.7252 13.0156L20.8398 14.3814L21.3333 12.546L15.6831 11.0372L20.8341 9.66161L20.3406 7.82621L14.6907 9.33494L18.4614 5.57709L17.1132 4.23346L13.0346 8.29824L14.4164 3.15879Z" />
        <path d="M15.7202 13.0371C15.5623 13.7024 15.2289 14.3 14.7716 14.7789L18.4769 18.4717L19.8251 17.128L15.7202 13.0371Z" />
        <path d="M14.7342 14.8174C14.2712 15.2886 13.6862 15.6402 13.0302 15.8214L14.3785 20.8362L16.2202 20.3444L14.7342 14.8174Z" />
        <path d="M12.9614 15.8398C12.6571 15.9178 12.3381 15.9592 12.0093 15.9592C11.6571 15.9592 11.316 15.9116 10.9922 15.8225L9.64267 20.8419L11.4843 21.3337L12.9614 15.8398Z" />
        <path d="M10.9271 15.8041C10.2811 15.6139 9.70646 15.2578 9.253 14.7853L5.53856 18.4871L6.88676 19.8307L10.9271 15.8041Z" />
        <path d="M9.22191 14.7525C8.77622 14.277 8.45158 13.6873 8.29705 13.0323L3.16572 14.4026L3.65919 16.238L9.22191 14.7525Z" />
      </g>
    </svg>
  )
}
