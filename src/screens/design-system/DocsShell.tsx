import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { GradientsPage, LayoutGridsPage, RadiusPage, ShadowsPage, SpacingPage } from './foundations/pages.tsx'
import { ColoursPage } from './colours/ColoursPage.tsx'
import { TypographyPage } from './typography/TypographyPage.tsx'
import { AppearanceControls } from './AppearanceControls.tsx'
import { pageBySlug, type DocsPage } from './docs-pages.ts'
import { DocsRail } from './DocsRail.tsx'
import { DocsSearch } from './DocsSearch.tsx'
import { DocsToc, DocsTocBar } from './DocsToc.tsx'
import { Icon } from './icons.tsx'
import { NotFoundPage, NotWrittenPage, OverviewPage, TemplatePage } from './pages.tsx'
import { ButtonPage } from './button/ButtonPage.tsx'
import { CompactButtonPage } from './compact-button/CompactButtonPage.tsx'
import { FancyButtonPage } from './fancy-button/FancyButtonPage.tsx'
import { SocialButtonPage } from './social-button/SocialButtonPage.tsx'
import { ButtonGroupPage } from './button-group/ButtonGroupPage.tsx'
import { LinkButtonPage } from './link-button/LinkButtonPage.tsx'
import { AvatarPage } from './avatar/AvatarPage.tsx'
import { TagPage } from './tag/TagPage.tsx'
import { LabelPage } from './label/LabelPage.tsx'
import { HintTextPage } from './hint-text/HintTextPage.tsx'
import { PasswordStrengthPage } from './password-strength/PasswordStrengthPage.tsx'
import { TextInputPage } from './text-input/TextInputPage.tsx'
import { CharacterCounterPage } from './character-counter/CharacterCounterPage.tsx'
import { TextAreaPage } from './text-area/TextAreaPage.tsx'
import { TagInputPage } from './tag-input/TagInputPage.tsx'
import { CounterInputPage } from './counter-input/CounterInputPage.tsx'
import { DigitInputPage } from './digit-input/DigitInputPage.tsx'
import { InlineInputPage } from './inline-input/InlineInputPage.tsx'
import { BadgePage } from './badge/BadgePage.tsx'
import { KeyIconPage } from './key-icon/KeyIconPage.tsx'
import { PaymentIconPage } from './payment-icon/PaymentIconPage.tsx'
import { CheckboxPage } from './checkbox/CheckboxPage.tsx'
import { CheckboxLabelPage } from './checkbox-label/CheckboxLabelPage.tsx'
import { CheckboxCardPage } from './checkbox-card/CheckboxCardPage.tsx'
import { RadioPage } from './radio/RadioPage.tsx'
import { RadioLabelPage } from './radio-label/RadioLabelPage.tsx'
import { RadioCardPage } from './radio-card/RadioCardPage.tsx'
import { SwitchPage } from './switch/SwitchPage.tsx'
import { DropdownItemsPage } from './dropdown-items/DropdownItemsPage.tsx'
import { InlineSelectPage } from './inline-select/InlineSelectPage.tsx'
import { ContentDividerPage } from './content-divider/ContentDividerPage.tsx'
import { FinanceLoginPage } from './examples/finance-banking-login/FinanceLoginPage.tsx'
import { headingOf, hrefFor, onLinkClick, sectionOf, useOnBack, useRoute } from './route.ts'
import './docs-shell.css'
import './docs-page.css'


const CONTENT: Record<string, () => React.JSX.Element> = {
  overview: OverviewPage,
  colours: ColoursPage,
  typography: TypographyPage,
  spacing: SpacingPage,
  radius: RadiusPage,
  shadows: ShadowsPage,
  gradients: GradientsPage,
  'layout-grids': LayoutGridsPage,
  button: ButtonPage,
  'compact-button': CompactButtonPage,
  'link-button': LinkButtonPage,
  'fancy-button': FancyButtonPage,
  'social-button': SocialButtonPage,
  'button-group': ButtonGroupPage,
  avatar: AvatarPage,
  tag: TagPage,
  label: LabelPage,
  'hint-text': HintTextPage,
  'password-strength': PasswordStrengthPage,
  'text-input': TextInputPage,
  'character-counter': CharacterCounterPage,
  'text-area': TextAreaPage,
  'tag-input': TagInputPage,
  'counter-input': CounterInputPage,
  'digit-input': DigitInputPage,
  'inline-input': InlineInputPage,
  badge: BadgePage,
  'key-icon': KeyIconPage,
  'payment-icon': PaymentIconPage,
  checkbox: CheckboxPage,
  'checkbox-label': CheckboxLabelPage,
  'checkbox-card': CheckboxCardPage,
  radio: RadioPage,
  'radio-label': RadioLabelPage,
  'radio-card': RadioCardPage,
  switch: SwitchPage,
  'dropdown-items': DropdownItemsPage,
  'inline-select': InlineSelectPage,
  'content-divider': ContentDividerPage,
  'finance-banking-login': FinanceLoginPage,
  'component-page-template': TemplatePage,
}

function PageContent({ page }: { page: DocsPage | undefined }) {
  if (!page) return <NotFoundPage />
  const Written = CONTENT[page.slug]
  return Written ? <Written /> : <NotWrittenPage page={page} />
}

/** Where focus lands after moving to a page or section: the section's heading, or the page title. */
function landOn(): HTMLElement | null {
  const title = document.querySelector<HTMLElement>('#content h1')
  if (title && !title.hasAttribute('tabindex')) title.tabIndex = -1
  return headingOf(sectionOf(location.hash)) ?? title
}

/** Under 64em (1024 px): the pages first, then the appearance controls, in a sheet from the leading edge. */
function MenuButton({ current }: { current: string }) {
  const [open, setOpen] = useState(false)
  useOnBack(useCallback(() => setOpen(false), []))
  return (
    <Drawer side="start" open={open} onOpenChange={setOpen}>
      <DrawerTrigger className="ds-menu-trigger" aria-label="Menu"><Icon name="menu" size="1.5em" /></DrawerTrigger>
      <DrawerBackdrop className="ds-menu-backdrop" />
      <DrawerContent className="ds-menu" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        <div className="ds-menu-head">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose className="ds-menu-close" aria-label="Close"><Icon name="cross" size="1.5em" /></DrawerClose>
        </div>
        <DocsRail current={current} label="Docs pages, menu" />
        <div className="ds-menu-appearance" role="group" aria-labelledby="menu-appearance">
          <p className="ds-rail-label" id="menu-appearance">Appearance</p>
          <AppearanceControls />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export function DocsShell() {
  const { at, slug, section: sectionId } = useRoute()
  const page = pageBySlug(slug)
  const outline = page?.written ? page.outline : []
  const first = useRef(true)

  useLayoutEffect(() => {
    document.title = `${page?.label ?? 'No page here'} | AlignUI design system`
    const section = sectionId ? document.getElementById(sectionId) : null
    // Again on the next frame: a page that fills in values from the running code (Colours) grows after this first pass.
    const frame = section ? requestAnimationFrame(() => section.scrollIntoView()) : 0
    if (section) section.scrollIntoView()
    else scrollTo(0, 0)
    if (!first.current) landOn()?.focus({ preventScroll: true })
    first.current = false
    return () => cancelAnimationFrame(frame)
  }, [at, sectionId, page])

  return (
    <div className="ds-site">
      <a
        className="ds-skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('content')?.focus()
        }}
      >
        Skip to content
      </a>
      <header className="ds-header">
        <div className="ds-header-start">
          <MenuButton current={slug} />
          <a className="ds-brand" href={hrefFor('overview')} onClick={onLinkClick}>
            <b>AlignUI</b>
            <span>Design system</span>
          </a>
        </div>
        <DocsSearch landOn={landOn} />
        <AppearanceControls />
      </header>
      <div className="ds-body" data-wide={page?.group === 'examples' ? '' : undefined}>
        <DocsRail current={slug} />
        <main id="content" className="ds-main" tabIndex={-1}>
          <DocsTocBar key={`bar-${slug}`} outline={outline} headingOf={headingOf} />
          <PageContent key={slug} page={page} />
        </main>
        {page?.group !== 'examples' && <DocsToc key={slug} outline={outline} />}
      </div>
    </div>
  )
}
