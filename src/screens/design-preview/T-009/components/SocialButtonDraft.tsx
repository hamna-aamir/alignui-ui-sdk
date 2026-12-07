/* DRAFT (T-009) of src/components/ui/SocialButton.tsx: the AlignUI Social Button on UI SDK's Button. Build moves it, its CSS and social-logos.tsx into src/components/ui. */
import { Button } from '@ui-sdk/react/button'
import type { ComponentProps, ReactNode } from 'react'
import { AppleLogo, DropboxLogo, FacebookLogo, GitHubLogo, GoogleLogo, LinkedInLogo, XLogo } from './social-logos.tsx'
import './social-button-draft.css'

/** Figma: Brand (Apple, X (Twitter), Google, Facebook, Linkedin, Github, Dropbox). */
export type SocialBrand = 'apple' | 'x' | 'google' | 'facebook' | 'linkedin' | 'github' | 'dropbox'
/** Figma: Style (Filled, Stroke). */
export type SocialButtonVariant = 'filled' | 'stroke'

const LOGOS: Record<SocialBrand, () => ReactNode> = {
  apple: AppleLogo,
  x: XLogo,
  google: GoogleLogo,
  facebook: FacebookLogo,
  linkedin: LinkedInLogo,
  github: GitHubLogo,
  dropbox: DropboxLogo,
}

type Look = { brand: SocialBrand; variant?: SocialButtonVariant }

/**
 * A label, or the logo alone (Figma: Only Icon). With no label it needs an aria-label, its only name.
 */
type Content = { children: ReactNode; 'aria-label'?: string } | { children?: undefined; 'aria-label': string }

/**
 * The Button for signing in with another service (Figma: Social Buttons [1.1]): the brand's logo and a label, or the logo
 * alone. One size, 40 px.
 */
export type SocialButtonDraftProps = Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'aria-label'> &
  Look &
  Content & { className?: string }

/** Shown while pending (Added beyond Figma, as the Button: "Spinner + label"): in the logo's place. */
function Spinner() {
  return (
    <span className="al-social-button-spinner" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2" opacity="0.25" />
        <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function SocialButtonContent({ brand, children }: { brand: SocialBrand; children?: ReactNode }) {
  const Logo = LOGOS[brand]
  return (
    <>
      <span className="al-social-button-logo" aria-hidden="true">
        <Logo />
      </span>
      {children != null && children !== '' && <span className="al-social-button-label">{children}</span>}
    </>
  )
}

const iconOnly = (children: ReactNode) => children == null || children === ''

export function SocialButtonDraft({ brand, variant = 'filled', className, children, ...props }: SocialButtonDraftProps) {
  return (
    <Button
      {...props}
      className={['al-social-button', className].filter(Boolean).join(' ')}
      data-brand={brand}
      data-variant={variant}
      data-icon-only={iconOnly(children) ? '' : undefined}
    >
      <Spinner />
      <SocialButtonContent brand={brand}>{children}</SocialButtonContent>
    </Button>
  )
}

/**
 * A picture of the Social Button in one state, for docs: the same markup and CSS, but a span, so it is no control, takes
 * no focus and stays out of the agent bridge. Not for product screens.
 */
export function SocialButtonPicture({ brand, variant = 'filled', state = 'default', children }: Look & {
  /** disabled is the Button's disabled look, which Figma doesn't draw (Added beyond Figma). */
  state?: 'default' | 'hover' | 'focus' | 'disabled'
  children?: ReactNode
}) {
  return (
    <span
      className="al-social-button"
      data-brand={brand}
      data-variant={variant}
      data-icon-only={iconOnly(children) ? '' : undefined}
      data-preview={state === 'hover' || state === 'focus' ? state : undefined}
      data-disabled={state === 'disabled' ? '' : undefined}
    >
      <SocialButtonContent brand={brand}>{children}</SocialButtonContent>
    </span>
  )
}
