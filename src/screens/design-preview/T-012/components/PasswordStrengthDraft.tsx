/* DRAFT (T-012) of the AlignUI Password Strength. Build moves it to src/components/ui/PasswordStrength.tsx (and password-strength-draft.css to password-strength.css), dropping "Draft". */
import { Meter, MeterTrack } from '@ui-sdk/react/meter'
import type { ReactNode } from 'react'
import { CheckCircleIcon, CloseCircleIcon } from './field-icons.tsx'
import './password-strength-draft.css'

export type PasswordStrength = 'empty' | 'weak' | 'moderate' | 'strong'
export type PasswordRule = { label: ReactNode; met: boolean }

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
export function PasswordStrengthDraft({ strength, rules, title = 'Must contain at least;', label = 'Password strength', id, className }: Parts & {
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
