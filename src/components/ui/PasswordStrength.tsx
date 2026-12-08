import { Meter, MeterTrack } from '@ui-sdk/react/meter'
import type { ReactNode } from 'react'
import './password-strength.css'

export type PasswordStrength = 'empty' | 'weak' | 'moderate' | 'strong'
export type PasswordRule = { label: ReactNode; met: boolean }

/** Figma: select-box-circle-fill (a rule met, or every rule before anything is typed). */
function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21C7.0293 21 3 16.9707 3 12C3 7.0293 7.0293 3 12 3C16.9707 3 21 7.0293 21 12C21 16.9707 16.9707 21 12 21ZM11.1027 15.6L17.4657 9.2361L16.1931 7.9635L11.1027 13.0548L8.5566 10.5087L7.284 11.7813L11.1027 15.6Z" />
    </svg>
  )
}

/** Figma: close-circle-fill (a rule not met yet). */
function CloseCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21C7.0293 21 3 16.9707 3 12C3 7.0293 7.0293 3 12 3C16.9707 3 21 7.0293 21 12C21 16.9707 16.9707 21 12 21ZM12 10.7274L9.4548 8.1813L8.1813 9.4548L10.7274 12L8.1813 14.5452L9.4548 15.8187L12 13.2726L14.5452 15.8187L15.8187 14.5452L13.2726 12L15.8187 9.4548L14.5452 8.1813L12 10.7274Z" />
    </svg>
  )
}

/** Figma's four strengths: how many of the three bars fill, and the name a screen reader hears. */
const LEVEL: Record<PasswordStrength, number> = { empty: 0, weak: 1, moderate: 2, strong: 3 }
const NAME: Record<PasswordStrength, string> = { empty: 'Empty', weak: 'Weak', moderate: 'Moderate', strong: 'Strong' }

type Parts = {
  /** Empty (nothing typed), Weak, Moderate or Strong: how many bars fill, red, orange and green. Figma: Strength. */
  strength: PasswordStrength
  /** The rules the password must meet, each with whether it does. Figma draws three. */
  rules: PasswordRule[]
  /** The line above the rules. Figma: "Must contain at least;". */
  title?: ReactNode
}

function Bars({ strength }: { strength: PasswordStrength }) {
  return [1, 2, 3].map((n) => <span key={n} className="al-password-strength-bar" data-bar={n} data-on={LEVEL[strength] >= n ? '' : undefined} />)
}

/** Each rule's mark, as Figma draws it: every rule a grey tick while Empty; then a green tick when met, a grey cross when not. */
function Rules({ strength, rules }: Pick<Parts, 'strength' | 'rules'>) {
  return (
    <ul className="al-password-strength-rules">
      {rules.map((rule, i) => {
        const look = strength === 'empty' ? 'waiting' : rule.met ? 'met' : 'unmet'
        return (
          <li key={i} className="al-password-strength-rule" data-look={look}>
            <span className="al-password-strength-mark" aria-hidden="true">{look === 'unmet' ? <CloseCircleIcon /> : <CheckCircleIcon />}</span>
            <span className="al-password-strength-text">
              {rule.label}
              <span className="al-password-strength-status">{rule.met ? ', met' : ', not met'}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * How strong a new password is, and the rules it must meet (Figma: Password Strength [1.1]). The bars are UI SDK's Meter,
 * named "Password strength" and read as Empty, Weak, Moderate or Strong; the rules are a list, each read as met or not met.
 * Your app decides the strength and which rules are met; this shows them. Put it under a Password Text Input, in its field.
 */
export function PasswordStrength({ strength, rules, title = 'Must contain at least;', label = 'Password strength', id, className }: Parts & {
  /** The meter's name for screen readers and agents. */
  label?: string
  /** An id for the whole block, to describe the password with aria-describedby. */
  id?: string
  className?: string
}) {
  return (
    <div id={id} className={['al-password-strength', className].filter(Boolean).join(' ')} data-strength={strength}>
      <Meter value={LEVEL[strength]} min={0} max={3} aria-label={label} getValueLabel={() => NAME[strength]} className="al-password-strength-meter">
        <MeterTrack className="al-password-strength-level">
          <Bars strength={strength} />
        </MeterTrack>
      </Meter>
      <p className="al-password-strength-title">{title}</p>
      <Rules strength={strength} rules={rules} />
    </div>
  )
}

/** A picture of the Password Strength in one state, for docs: the same markup and CSS as spans, no meter, so it stays out of the agent bridge. */
export function PasswordStrengthPicture({ strength, rules, title = 'Must contain at least;' }: Parts) {
  return (
    <span className="al-password-strength" data-strength={strength}>
      <span className="al-password-strength-level"><Bars strength={strength} /></span>
      <span className="al-password-strength-title">{title}</span>
      <span className="al-password-strength-rules">
        {rules.map((rule, i) => {
          const look = strength === 'empty' ? 'waiting' : rule.met ? 'met' : 'unmet'
          return (
            <span key={i} className="al-password-strength-rule" data-look={look}>
              <span className="al-password-strength-mark">{look === 'unmet' ? <CloseCircleIcon /> : <CheckCircleIcon />}</span>
              <span className="al-password-strength-text">{rule.label}</span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
