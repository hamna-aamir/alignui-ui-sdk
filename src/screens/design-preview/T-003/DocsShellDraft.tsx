/* DRAFT of DocsShell (T-003): the same shell, with the Spacing, Radius, Shadows, Gradients and Layout grids pages in CONTENT. Build adds those five lines to DocsShell. */
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer'
import { GradientsPage, LayoutGridsPage, RadiusPage, ShadowsPage, SpacingPage } from './foundations/pages.tsx'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ColoursPage } from '../../design-system/colours/ColoursPage.tsx'
import { TypographyPage } from '../../design-system/typography/TypographyPage.tsx'
import { AppearanceControls } from '../../design-system/AppearanceControls.tsx'
import { pageBySlug, type DocsPage } from '../../design-system/docs-pages.ts'
import { DocsRail } from '../../design-system/DocsRail.tsx'
import { DocsSearch } from '../../design-system/DocsSearch.tsx'
import { DocsToc, DocsTocBar } from '../../design-system/DocsToc.tsx'
import { Icon } from '../../design-system/icons.tsx'
import { NotFoundPage, NotWrittenPage, OverviewPage, TemplatePage } from '../../design-system/pages.tsx'
import { hrefFor, onLinkClick, sectionOf, useOnBack, useRoute } from '../../design-system/route.ts'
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
  'component-page-template': TemplatePage,
}

function PageContent({ page }: { page: DocsPage | undefined }) {
  if (!page) return <NotFoundPage />
  const Written = CONTENT[page.slug]
  return Written ? <Written /> : <NotWrittenPage page={page} />
}

/** The heading a jump to a section lands on (made focusable), or a token's copy button (T-003: links to a token row), or null. */
function headingOf(id: string): HTMLElement | null {
  const section = id ? document.getElementById(id) : null
  const target = section?.matches('h1, h2, h3, th') ? section : (section?.querySelector<HTMLElement>('h2, h3, .fp-copy') ?? null)
  if (target && !target.hasAttribute('tabindex')) target.tabIndex = -1
  return target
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
