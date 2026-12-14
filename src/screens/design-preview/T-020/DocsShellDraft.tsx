/* DRAFT (T-020) of DocsShell: the real DocsShell as it is now, with the Checkbox Card page in CONTENT. Build adds that line (and its import) to DocsShell. */
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { GradientsPage, LayoutGridsPage, RadiusPage, ShadowsPage, SpacingPage } from '../../design-system/foundations/pages.tsx'
import { ColoursPage } from '../../design-system/colours/ColoursPage.tsx'
import { TypographyPage } from '../../design-system/typography/TypographyPage.tsx'
import { AppearanceControls } from '../../design-system/AppearanceControls.tsx'
import { pageBySlug, type DocsPage } from '../../design-system/docs-pages.ts'
import { DocsRail } from '../../design-system/DocsRail.tsx'
import { DocsSearch } from '../../design-system/DocsSearch.tsx'
import { DocsToc, DocsTocBar } from '../../design-system/DocsToc.tsx'
import { Icon } from '../../design-system/icons.tsx'
import { NotFoundPage, NotWrittenPage, OverviewPage, TemplatePage } from '../../design-system/pages.tsx'
import { ButtonPage } from '../../design-system/button/ButtonPage.tsx'
import { CompactButtonPage } from '../../design-system/compact-button/CompactButtonPage.tsx'
import { FancyButtonPage } from '../../design-system/fancy-button/FancyButtonPage.tsx'
import { SocialButtonPage } from '../../design-system/social-button/SocialButtonPage.tsx'
import { ButtonGroupPage } from '../../design-system/button-group/ButtonGroupPage.tsx'
import { LinkButtonPage } from '../../design-system/link-button/LinkButtonPage.tsx'
import { AvatarPage } from '../../design-system/avatar/AvatarPage.tsx'
import { TagPage } from '../../design-system/tag/TagPage.tsx'
import { LabelPage } from '../../design-system/label/LabelPage.tsx'
import { HintTextPage } from '../../design-system/hint-text/HintTextPage.tsx'
import { PasswordStrengthPage } from '../../design-system/password-strength/PasswordStrengthPage.tsx'
import { TextInputPage } from '../../design-system/text-input/TextInputPage.tsx'
import { CharacterCounterPage } from '../../design-system/character-counter/CharacterCounterPage.tsx'
import { TextAreaPage } from '../../design-system/text-area/TextAreaPage.tsx'
import { TagInputPage } from '../../design-system/tag-input/TagInputPage.tsx'
import { CounterInputPage } from '../../design-system/counter-input/CounterInputPage.tsx'
import { DigitInputPage } from '../../design-system/digit-input/DigitInputPage.tsx'
import { InlineInputPage } from '../../design-system/inline-input/InlineInputPage.tsx'
import { BadgePage } from '../../design-system/badge/BadgePage.tsx'
import { KeyIconPage } from '../../design-system/key-icon/KeyIconPage.tsx'
import { PaymentIconPage } from '../../design-system/payment-icon/PaymentIconPage.tsx'
import { CheckboxPage } from '../../design-system/checkbox/CheckboxPage.tsx'
import { CheckboxLabelPage } from '../../design-system/checkbox-label/CheckboxLabelPage.tsx'
import { CheckboxCardPage } from './checkbox-card-page/CheckboxCardPage.tsx'
import { SwitchPage } from '../../design-system/switch/SwitchPage.tsx'
import { DropdownItemsPage } from '../../design-system/dropdown-items/DropdownItemsPage.tsx'
import { InlineSelectPage } from '../../design-system/inline-select/InlineSelectPage.tsx'
import { ContentDividerPage } from '../../design-system/content-divider/ContentDividerPage.tsx'
import { headingOf, hrefFor, onLinkClick, sectionOf, useOnBack, useRoute } from '../../design-system/route.ts'
import '../../design-system/docs-shell.css'
import '../../design-system/docs-page.css'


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
  switch: SwitchPage,
  'dropdown-items': DropdownItemsPage,
  'inline-select': InlineSelectPage,
  'content-divider': ContentDividerPage,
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

export function DocsShellDraft() {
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
      <div className="ds-body">
        <DocsRail current={slug} />
        <main id="content" className="ds-main" tabIndex={-1}>
          <DocsTocBar key={`bar-${slug}`} outline={outline} headingOf={headingOf} />
          <PageContent key={slug} page={page} />
        </main>
        <DocsToc key={slug} outline={outline} />
      </div>
    </div>
  )
}
