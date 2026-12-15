/*
 * The Finance & Banking login, Figma "Login Page [Finance & Banking]" (3969:30780), read 2026-12-15
 * (tasks/T-024/figma/3969-30780.md). Look only: the fields, checkbox, links, language picker and the mode switch work;
 * Login checks the fields with UI SDK's own validation and a valid form signs in to nothing, silently. Password Strength
 * stays out, as Figma hides it (Nova, 2026-12-15); the fields keep their required * (Hamna Amir, 2026-12-15).
 *
 * Built only from the AlignUI components as they are. The Apex logo and the pattern are Figma's own SVGs
 * (login-pictures.tsx). The switch at the right of the top bar is the brief's, not Figma's: it sets the docs' own mode.
 */
import { useCallback, useState, type FormEvent } from 'react'
import { ContentDivider } from '../../../../components/ui/ContentDivider.tsx'
import { CheckboxLabel } from '../../../../components/ui/CheckboxLabel.tsx'
import { DropdownItem } from '../../../../components/ui/DropdownItems.tsx'
import { FancyButton } from '../../../../components/ui/FancyButton.tsx'
import { HintTextError } from '../../../../components/ui/HintText.tsx'
import { InlineSelect } from '../../../../components/ui/InlineSelect.tsx'
import { KeyIcon } from '../../../../components/ui/KeyIcon.tsx'
import { Label } from '../../../../components/ui/Label.tsx'
import { LinkButton } from '../../../../components/ui/LinkButton.tsx'
import { Switch } from '../../../../components/ui/Switch.tsx'
import { PasswordTextInput, TextInput, TextInputField } from '../../../../components/ui/TextInput.tsx'
import { choose, useAppearance } from '../../appearance.ts'
import { useOnBack } from '../../route.ts'
import { EyeIcon, InformationIcon, LockIcon, MailIcon } from '../../field-docs/field-icons.tsx'
import { EyeOffIcon } from '../../text-input/sample-pictures.tsx'
import { GlobeIcon } from '../../dropdown-items/sample-pictures.tsx'
import { LANGUAGES } from '../../dropdown-items/samples.tsx'
import { ApexLogo, LoginPattern, MoonLineIcon, SunLineIcon, UserFillIcon } from './login-pictures.tsx'
import './finance-login.css'

/* Sample content, in one place: Figma's text as drawn, plus the brief's switch and the error messages. */
const SAMPLE = {
  brand: 'Apex Financial',
  account: "Don't have an account?",
  register: 'Register',
  mode: 'Dark mode', // the switch's name; the top bar shows only its icon
  title: 'Login to your account',
  lede: 'Enter your details to login.',
  email: {
    label: 'Email Address',
    placeholder: 'hello@alignui.com',
    missing: 'Enter your email address.',
    mismatch: 'Enter an email address like hello@alignui.com.',
  },
  password: {
    label: 'Password',
    placeholder: '• • • • • • • • • •',
    missing: 'Enter your password.',
    show: 'Show password',
  },
  keep: 'Keep me logged in',
  forgot: 'Forgot password?',
  submit: 'Login',
  copyright: '© 2024 Apex Financial',
  language: 'Language',
  defaultLanguage: 'en',
}

/**
 * The brief's light/dark switch: on is dark. It sets the same mode as the docs' Mode control, remembered the same way.
 * One icon before it shows the mode the page is in, a sun in light and a moon in dark (Hamna Amir, 2026-12-15); the
 * icon is decoration, so the switch keeps "Dark mode" as its name. The label wraps both, so a click on the icon flips it too.
 */
function ModeSwitch() {
  const { mode } = useAppearance()
  const dark = mode === 'dark'
  return (
    <div className="fbl-mode">
      <label className="fbl-mode-label">
        <span className="fbl-mode-icon" data-icon={dark ? 'moon' : 'sun'}>{dark ? <MoonLineIcon /> : <SunLineIcon />}</span>
        <Switch aria-label={SAMPLE.mode} checked={dark} onCheckedChange={(on) => choose({ mode: on ? 'dark' : 'light' })} />
      </label>
    </div>
  )
}

/** Figma's footer Inline Select: the globe and "ENG", picking the page's language from the docs' sample languages. */
function LanguageSelect() {
  const [open, setOpen] = useState(false)
  useOnBack(useCallback(() => setOpen(false), []))
  return (
    <InlineSelect type="icon" icon={<GlobeIcon />} aria-label={SAMPLE.language} defaultValue={SAMPLE.defaultLanguage} open={open} onOpenChange={setOpen}>
      {LANGUAGES.map((l) => (
        <DropdownItem key={l.value} value={l.value} label={l.label} type="country" media={l.media} sublabel={l.label} check>
          {l.name}
        </DropdownItem>
      ))}
    </InlineSelect>
  )
}

export function FinanceLogin() {
  /* Look only: a valid form signs in to nothing and says nothing. An invalid one never gets here: UI SDK shows its errors and focuses the first. */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault()

  return (
    <div className="fbl-screen">
      <LoginPattern />

      <header className="fbl-top">
        <ApexLogo label={SAMPLE.brand} />
        <div className="fbl-account">
          <span className="fbl-account-text text-paragraph-small">{SAMPLE.account}</span>
          <LinkButton variant="primary" underline type="button">{SAMPLE.register}</LinkButton>
        </div>
        <ModeSwitch />
      </header>

      <div className="fbl-middle">
        <form className="fbl-card" aria-labelledby="fbl-title" onSubmit={onSubmit}>
          <div className="fbl-head">
            <span className="fbl-key">
              <KeyIcon variant="stroke" color="gray" size={64}><UserFillIcon /></KeyIcon>
            </span>
            <div className="fbl-title">
              <h2 id="fbl-title" className="fbl-title-text text-title-h5-title">{SAMPLE.title}</h2>
              <p className="fbl-lede text-paragraph-medium">{SAMPLE.lede}</p>
            </div>
          </div>

          <ContentDivider type="line" decorative />

          <div className="fbl-fields">
            <TextInputField name="email">
              <Label>{SAMPLE.email.label}</Label>
              <TextInput type="email" required autoComplete="username" leadingIcon={<MailIcon />} placeholder={SAMPLE.email.placeholder} />
              <HintTextError match="valueMissing" icon={<InformationIcon />}>{SAMPLE.email.missing}</HintTextError>
              <HintTextError match="typeMismatch" icon={<InformationIcon />}>{SAMPLE.email.mismatch}</HintTextError>
            </TextInputField>

            <TextInputField name="password">
              <Label>{SAMPLE.password.label}</Label>
              <PasswordTextInput
                required
                autoComplete="current-password"
                leadingIcon={<LockIcon />}
                placeholder={SAMPLE.password.placeholder}
                showLabel={SAMPLE.password.show}
                hiddenIcon={<EyeIcon />}
                shownIcon={<EyeOffIcon />}
              />
              <HintTextError match="valueMissing" icon={<InformationIcon />}>{SAMPLE.password.missing}</HintTextError>
            </TextInputField>
          </div>

          <div className="fbl-support">
            <CheckboxLabel name="keep">{SAMPLE.keep}</CheckboxLabel>
            <LinkButton variant="gray" underline type="button">{SAMPLE.forgot}</LinkButton>
          </div>

          <FancyButton kind="primary" size="medium" type="submit" className="fbl-submit">{SAMPLE.submit}</FancyButton>
        </form>
      </div>

      <footer className="fbl-foot">
        <span className="fbl-copyright text-paragraph-small">{SAMPLE.copyright}</span>
        <LanguageSelect />
      </footer>
    </div>
  )
}
