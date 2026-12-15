import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { Button } from '@/components/ui/Button'
import { CompactButton } from '@/components/ui/CompactButton'
import { FancyButton } from '@/components/ui/FancyButton'
import { LinkButton } from '@/components/ui/LinkButton'
import { SocialButton } from '@/components/ui/SocialButton'
import { ButtonGroup } from '@/components/ui/ButtonGroup'
import { Avatar } from '@/components/ui/Avatar'
import { Tag } from '@/components/ui/Tag'
import { Label } from '@/components/ui/Label'
import { HintText } from '@/components/ui/HintText'
import { PasswordStrength } from '@/components/ui/PasswordStrength'
import { TextInput } from '@/components/ui/TextInput'
import { CharacterCounter } from '@/components/ui/CharacterCounter'
import { TextArea } from '@/components/ui/TextArea'
import { TagInput } from '@/components/ui/TagInput'
import { CounterInput } from '@/components/ui/CounterInput'
import { DigitInput } from '@/components/ui/DigitInput'
import { InlineInput } from '@/components/ui/InlineInput'
import { Badge } from '@/components/ui/Badge'
import { KeyIcon } from '@/components/ui/KeyIcon'
import { PaymentIcon } from '@/components/ui/PaymentIcon'
import { Checkbox } from '@/components/ui/Checkbox'
import { Switch } from '@/components/ui/Switch'
import { InlineSelect } from '@/components/ui/InlineSelect'
import { ContentDivider } from '@/components/ui/ContentDivider'
import { Button as UiButton } from '@ui-sdk/react/button'
import App from './App'
import type { DocsPage } from './screens/design-system/docs-pages.ts'
import { NotWrittenPage } from './screens/design-system/pages.tsx'

afterEach(() => history.replaceState(null, '', '/'))

const openAt = (path: string) => {
  history.replaceState(null, '', path)
  return render(<App />)
}
const title = () => screen.getByRole('heading', { level: 1 }).textContent

test('opening / or another non-docs address replaces it with the Overview', () => {
  for (const path of ['/', '/design-systems']) {
    const length = history.length
    const { unmount } = openAt(path)
    expect(location.pathname).toBe('/design-system')
    expect(title()).toBe('AlignUI design system')
    expect(history.length).toBe(length)
    unmount()
  }
})

test('/design-system opens the Overview in the docs shell, with its rail of every page', () => {
  openAt('/design-system')
  expect(title()).toBe('AlignUI design system')
  expect(document.title).toBe('Overview | AlignUI design system')
  const rail = screen.getByRole('navigation', { name: 'Docs pages' })
  expect([...rail.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
    '/design-system',
    '/design-system/colours',
    '/design-system/typography',
    '/design-system/spacing',
    '/design-system/radius',
    '/design-system/shadows',
    '/design-system/gradients',
    '/design-system/layout-grids',
    '/design-system/button',
    '/design-system/compact-button',
    '/design-system/link-button',
    '/design-system/fancy-button',
    '/design-system/social-button',
    '/design-system/button-group',
    '/design-system/avatar',
    '/design-system/tag',
    '/design-system/label',
    '/design-system/hint-text',
    '/design-system/password-strength',
    '/design-system/text-input',
    '/design-system/character-counter',
    '/design-system/text-area',
    '/design-system/tag-input',
    '/design-system/counter-input',
    '/design-system/digit-input',
    '/design-system/inline-input',
    '/design-system/badge',
    '/design-system/key-icon',
    '/design-system/payment-icon',
    '/design-system/checkbox',
    '/design-system/checkbox-label',
    '/design-system/checkbox-card',
    '/design-system/radio',
    '/design-system/radio-label',
    '/design-system/radio-card',
    '/design-system/switch',
    '/design-system/dropdown-items',
    '/design-system/inline-select',
    '/design-system/content-divider',
    '/design-system/finance-banking-login',
    '/design-system/component-page-template',
  ])
  expect(rail.querySelector('[aria-current="page"]')?.textContent).toBe('Overview')
})

test('/design-system/finance-banking-login opens the example in the shell, under Examples, with no On this page', () => {
  const { container } = openAt('/design-system/finance-banking-login')
  expect(title()).toBe('Finance & Banking login')
  const rail = screen.getByRole('navigation', { name: 'Docs pages' })
  expect([...rail.querySelectorAll('.ds-rail-label')].map((l) => l.textContent)).toContain('Examples')
  expect(rail.querySelector('[aria-current="page"]')?.textContent).toBe('Finance & Banking login')
  expect(document.title).toBe('Finance & Banking login | AlignUI design system')
  // No On this page column at all (an empty outline still renders an empty .ds-toc), and the body spans its room.
  expect(container.querySelector('.ds-toc')).toBeNull()
  expect(container.querySelector('.ds-body')?.hasAttribute('data-wide')).toBe(true)
  const frame = screen.getByRole('region', { name: 'Example: Finance & Banking login' })
  expect(within(frame).getByRole('switch', { name: 'Dark mode' })).toBeTruthy()
})

test('/design-system/colours shows the Colours page in the shell, with or without a trailing slash', () => {
  for (const path of ['/design-system/colours', '/design-system/colours/']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('Colours')
    expect(screen.getByRole('navigation', { name: 'Docs pages' }).querySelector('[aria-current="page"]')?.textContent).toBe('Colours')
    unmount()
  }
})

test('/design-system/overview and a trailing slash open the Overview too', () => {
  for (const path of ['/design-system/', '/design-system/overview']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('AlignUI design system')
    unmount()
  }
})

test('a page not written yet opens its empty state', () => {
  // No page is unwritten today, so a stand-in entry keeps the empty state covered.
  const page: DocsPage = { slug: 'later', label: 'Later', group: 'foundations', written: false, summary: 'A page to come.', outline: [], arrives: 'with its task' }
  render(<NotWrittenPage page={page} />)
  expect(title()).toBe('Later')
  expect(screen.getByRole('status').textContent).toContain('It arrives with its task.')
})

test('Spacing, Radius, Shadows, Gradients and Layout grids open in the shell, written', () => {
  for (const [slug, name] of [['spacing', 'Spacing'], ['radius', 'Radius'], ['shadows', 'Shadows'], ['gradients', 'Gradients'], ['layout-grids', 'Layout grids']]) {
    const { unmount } = openAt(`/design-system/${slug}`)
    expect(title()).toBe(name)
    expect(document.querySelectorAll('#content .fp-copy').length).toBeGreaterThan(0)
    unmount()
  }
})

test('/design-system/button shows the Button page in the shell, its live buttons on the AlignUI look', () => {
  const { container } = openAt('/design-system/button')
  expect(title()).toBe('Button')
  expect(screen.getByRole('group', { name: 'Button playground controls' })).toBeTruthy()
  expect(container.querySelectorAll('#content button.al-button').length).toBeGreaterThan(0)
})

test('the Button page and the template list hover on a mouse only under Added beyond Figma', () => {
  for (const path of ['/design-system/button', '/design-system/component-page-template']) {
    const { container, unmount } = openAt(path)
    expect(container.querySelector('#added-beyond-figma')?.textContent).toContain("The hover look shows only on devices with a mouse, so on a phone a tapped button doesn't stay looking hovered. UI SDK shows hover on every device.")
    unmount()
  }
})

test('every code block on the Button page imports Button from @/components/ui/Button, and that import resolves', async () => {
  const { container } = openAt('/design-system/button')
  const code = [...container.querySelectorAll('#content .dp-code code')].map((c) => c.textContent ?? '')
  const from = code.flatMap((c) => [...c.matchAll(/from '([^']+)'/g)].map((m) => m[1]))
  expect(from.length).toBeGreaterThanOrEqual(2) // the page header's Import and the Playground's code
  expect(new Set(from)).toEqual(new Set(['@/components/ui/Button']))
  // Copied as is into any file, the line finds the same Button the page renders.
  const mod = await import(/* @vite-ignore */ from[0])
  expect(mod.Button).toBe(Button)
})

test("the template's code blocks import UI SDK's own Button from its package, and that import resolves", async () => {
  const { container } = openAt('/design-system/component-page-template')
  const code = [...container.querySelectorAll('#content .dp-code code')].map((c) => c.textContent ?? '')
  const from = new Set(code.flatMap((c) => [...c.matchAll(/from '([^']+)'/g)].map((m) => m[1])))
  expect(from).toEqual(new Set(['@ui-sdk/react/button']))
  const mod = await import(/* @vite-ignore */ [...from][0])
  expect(mod.Button).toBe(UiButton)
})

test('/design-system/typography shows the Typography page in the shell', () => {
  const { container } = openAt('/design-system/typography')
  expect(title()).toBe('Typography')
  expect(container.querySelectorAll('.tp-style')).toHaveLength(34)
})

test('any other address under /design-system opens Not found in the shell, with no page marked', () => {
  for (const path of ['/design-system/nope', '/design-system/colours/extra', '/design-system/%E0%A4%A', '/design-system/colours.html']) {
    const { unmount } = openAt(path)
    expect(title()).toBe('No page here')
    expect(document.title).toBe('No page here | AlignUI design system')
    expect(screen.getByRole('navigation', { name: 'Docs pages' }).querySelector('[aria-current]')).toBeNull()
    unmount()
  }
})

test('a malformed section in the address opens the page instead of failing', () => {
  openAt('/design-system/colours#%E0%A4%A')
  expect(title()).toBe('Colours')
})

test('a rail link moves in the page: the address, title and marked page change, focus lands on the title, Back returns', async () => {
  openAt('/design-system')
  const rail = screen.getByRole('navigation', { name: 'Docs pages' })
  const colours = [...rail.querySelectorAll('a')].find((a) => a.textContent === 'Colours')!
  act(() => colours.click())
  expect(location.pathname).toBe('/design-system/colours')
  expect(title()).toBe('Colours')
  expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
  expect(rail.querySelector('[aria-current="page"]')?.textContent).toBe('Colours')
  await act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
  })
  expect(title()).toBe('AlignUI design system')
})

const back = () =>
  act(async () => {
    history.back()
    await new Promise((r) => addEventListener('popstate', r, { once: true }))
    await new Promise((r) => setTimeout(r, 50))
  })

test('Back with the Menu or the search open closes it with the page, and focus lands on the page title', async () => {
  for (const opener of ['Menu', 'Search docs']) {
    const { unmount } = openAt('/design-system')
    const rail = screen.getByRole('navigation', { name: 'Docs pages' })
    act(() => [...rail.querySelectorAll('a')].find((a) => a.textContent === 'Colours')!.click())
    act(() => screen.getByRole('button', { name: new RegExp(opener) }).click())
    expect(await screen.findByRole('dialog')).toBeTruthy()
    await back()
    expect(title()).toBe('AlignUI design system')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole('heading', { level: 1 }))
    unmount()
  }
})

/** Opens one of the Button Playground's lists by its label. */
const openList = async (label: string) => {
  const controls = screen.getByRole('group', { name: 'Button playground controls' })
  const trigger = within(controls).getByRole('combobox', { name: label })
  await act(async () => trigger.click())
  return screen.findByRole('listbox')
}

test("Back with a Playground list open closes it with the page", async () => {
  openAt('/design-system/button')
  act(() => history.pushState(null, '', '/design-system/button#playground'))
  await openList('Kind')
  await back()
  expect(location.hash).toBe('')
  expect(screen.queryByRole('listbox')).toBeNull()
  expect(within(screen.getByRole('group', { name: 'Button playground controls' })).getByRole('combobox', { name: 'Kind' }).getAttribute('aria-expanded')).toBe('false')
})

test("the Button Playground's code follows its controls", async () => {
  openAt('/design-system/button')
  const code = () => within(screen.getByRole('group', { name: 'Button playground code' })).getByRole('code').textContent
  expect(code()).toContain('<Button>Save</Button>')
  const list = await openList('Kind')
  await act(async () => within(list).getByRole('option', { name: 'Error' }).click())
  expect(code()).toContain('<Button kind="error">Save</Button>')
  const controls = screen.getByRole('group', { name: 'Button playground controls' })
  await act(async () => within(controls).getByRole('switch', { name: 'Icon only' }).click())
  expect(code()).toContain('<Button kind="error" icon={<CopyIcon />} aria-label="Save" />')
})

const PAGES = [
  { slug: 'compact-button', title: 'Compact Button', name: 'CompactButton', component: CompactButton, live: 'button.al-compact-button', hover: "a tapped button doesn't stay looking hovered" },
  { slug: 'link-button', title: 'Link Button', name: 'LinkButton', component: LinkButton, live: '.al-link-button:is(button, a)', hover: "a tapped Link Button doesn't stay underlined" },
  { slug: 'fancy-button', title: 'Fancy Button', name: 'FancyButton', component: FancyButton, live: 'button.al-fancy-button', hover: "a tapped button doesn't stay looking hovered" },
  { slug: 'social-button', title: 'Social Button', name: 'SocialButton', component: SocialButton, live: 'button.al-social-button', hover: "a tapped button doesn't stay looking hovered" },
  { slug: 'button-group', title: 'Button Group', name: 'ButtonGroup', component: ButtonGroup, live: 'button.al-button-group-item', hover: "a tapped item doesn't stay looking hovered" },
]

test.each(PAGES)('/design-system/$slug opens its page in the shell, live, listing hover on a mouse only', ({ slug, title: name, live, hover }) => {
  const { container } = openAt(`/design-system/${slug}`)
  expect(title()).toBe(name)
  expect(screen.getByRole('group', { name: `${name} playground controls` })).toBeTruthy()
  expect(container.querySelectorAll(`#content ${live}`).length).toBeGreaterThan(0)
  expect(container.querySelector('#added-beyond-figma')?.textContent).toContain(hover)
})

test.each(PAGES)('every code block on the $title page imports it from @/components/ui/$name, and that import resolves', async ({ slug, name, component }) => {
  const { container } = openAt(`/design-system/${slug}`)
  const code = [...container.querySelectorAll('#content .dp-code code')].map((c) => c.textContent ?? '')
  const from = code.flatMap((c) => [...c.matchAll(/from '([^']+)'/g)].map((m) => m[1]))
  expect(from.length).toBeGreaterThanOrEqual(2)
  expect(new Set(from)).toEqual(new Set([`@/components/ui/${name}`]))
  const mod = await import(/* @vite-ignore */ from[0])
  expect(mod[name]).toBe(component)
})

test.each([
  { slug: 'compact-button', title: 'Compact Button', control: 'Full radius', before: '<CompactButton icon={<CloseIcon />} aria-label="Close" />', after: '<CompactButton fullRadius icon={<CloseIcon />} aria-label="Close" />' },
  { slug: 'link-button', title: 'Link Button', control: 'Underline', before: '<LinkButton leadingIcon', after: '<LinkButton underline leadingIcon' },
  { slug: 'fancy-button', title: 'Fancy Button', control: 'Disabled', before: 'trailingIcon={<ArrowRightIcon />}>Button</FancyButton>', after: 'trailingIcon={<ArrowRightIcon />} disabled>Button</FancyButton>' },
  { slug: 'social-button', title: 'Social Button', control: 'Icon only', before: '<SocialButton brand="apple">Login with Apple</SocialButton>', after: '<SocialButton brand="apple" aria-label="Login with Apple" />' },
  { slug: 'button-group', title: 'Button Group', control: 'Last one disabled', before: '<ButtonGroupItem>All</ButtonGroupItem>', after: '<ButtonGroupItem disabled>All</ButtonGroupItem>' },
])("the $title Playground's code follows its controls", async ({ slug, title: name, control, before, after }) => {
  openAt(`/design-system/${slug}`)
  const code = () => within(screen.getByRole('group', { name: `${name} playground code` })).getByRole('code').textContent
  expect(code()).toContain(before)
  await act(async () => within(screen.getByRole('group', { name: `${name} playground controls` })).getByRole('switch', { name: control }).click())
  expect(code()).toContain(after)
})

test.each(PAGES)("the $title Playground, with Pending on, goes pending on a click and keeps its name", async ({ slug, title: name }) => {
  openAt(`/design-system/${slug}`)
  const controls = screen.getByRole('group', { name: `${name} playground controls` })
  if (slug === 'link-button') {
    await act(async () => within(controls).getByRole('combobox', { name: 'Renders as' }).click())
    await act(async () => within(await screen.findByRole('listbox')).getByRole('option', { name: /^Button/ }).click())
  }
  await act(async () => within(controls).getByRole('switch', { name: 'Pending on press' }).click())
  const stage = document.querySelector<HTMLElement>('#playground .dp-playground-stage')!
  const live = within(stage).getAllByRole('button')[0]
  const label = live.getAttribute('aria-label') ?? live.textContent
  act(() => live.click())
  expect([live.hasAttribute('data-pending'), live.getAttribute('aria-busy')]).toEqual([true, 'true'])
  expect(within(stage).getByRole('button', { name: label! })).toBe(live)
})

test.each([
  { icons: 'None', note: null },
  { icons: 'Left', note: "// ArrowLeftIcon stands for your own icon component (AlignUI's icons are Remix Icon)." },
  { icons: 'Left and right', note: "// ArrowLeftIcon and ArrowRightIcon stand for your own icon components (AlignUI's icons are Remix Icon)." },
  { icons: 'Icon only', note: "// ArrowDownIcon stands for your own icon component (AlignUI's icons are Remix Icon)." },
])("the Button Group Playground's code says the $icons icons stand for your own", async ({ icons, note }) => {
  openAt('/design-system/button-group')
  const controls = screen.getByRole('group', { name: 'Button Group playground controls' })
  await act(async () => within(controls).getByRole('combobox', { name: 'Icons' }).click())
  await act(async () => within(await screen.findByRole('listbox')).getByRole('option', { name: icons }).click())
  const code = within(screen.getByRole('group', { name: 'Button Group playground code' })).getByRole('code').textContent!
  if (note) expect(code.split('\n')[2]).toBe(note)
  else expect(code).not.toContain('stand')
})

test.each([
  { slug: 'social-button', title: 'Social Button', field: 'Label (aria-label)', icon: () => within(screen.getByRole('group', { name: 'Social Button playground controls' })).getByRole('switch', { name: 'Icon only' }).click(), want: '<SocialButton brand="apple" aria-label={"R&amp;D \\"1\\""} />' },
  { slug: 'button-group', title: 'Button Group', field: 'First label (aria-label)', icon: async () => { within(screen.getByRole('group', { name: 'Button Group playground controls' })).getByRole('combobox', { name: 'Icons' }).click(); within(await screen.findByRole('listbox')).getByRole('option', { name: 'Icon only' }).click() }, want: 'aria-label={"R&amp;D \\"1\\""} />' },
])("the $title Playground writes a typed icon-only label as a JS string, so & and quotes copy as typed", async ({ slug, title: name, field, icon, want }) => {
  openAt(`/design-system/${slug}`)
  await act(async () => icon())
  const input = within(screen.getByRole('group', { name: `${name} playground controls` })).getByRole('textbox', { name: field })
  act(() => fireEvent.input(input, { target: { value: 'R&amp;D "1"' } }))
  expect(within(screen.getByRole('group', { name: `${name} playground code` })).getByRole('code').textContent).toContain(want)
})

test("Back with the Button Group page's font menu open closes it with the page", async () => {
  openAt('/design-system/button-group')
  act(() => history.pushState(null, '', '/design-system/button-group#do-and-dont'))
  const trigger = screen.getAllByRole('button', { name: 'Inter' })[0]
  await act(async () => trigger.click())
  expect(await screen.findByRole('menu')).toBeTruthy()
  await back()
  expect(location.hash).toBe('')
  expect(screen.queryByRole('menu')).toBeNull()
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
})

const PICTURE_PAGES = [
  { slug: 'avatar', title: 'Avatar', name: 'Avatar', component: Avatar, live: '.al-avatar[role="img"]', control: 'Picture fails to load', before: '<Avatar name="James Brown" src={photoUrl} />', after: '<Avatar name="James Brown" src={missingPicture} />' },
  { slug: 'tag', title: 'Tag', name: 'Tag', component: Tag, live: 'button.al-tag-remove', control: 'Dismiss icon', before: '<Tag>Design</Tag>', after: '<Tag onRemove={(text) => remove(text)}>Design</Tag>' },
  { slug: 'digit-input', title: 'Digit Input', name: 'DigitInput', component: DigitInput, live: '.al-digit-input input', control: 'Error (invalid)', before: '<DigitInput aria-label="Verification code" onValueCommit={verify} />', after: '<DigitInput aria-label="Verification code" invalid aria-describedby="code-error" onValueCommit={verify} />' },
  { slug: 'inline-input', title: 'Inline Input', name: 'InlineInput', component: InlineInput, live: '.al-inline-input input', control: 'Buttons', before: 'icon={<UserIcon />} onValueCommit={saveName} />', after: 'icon={<UserIcon />} buttons={false} onValueCommit={saveName} />' },
  { slug: 'badge', title: 'Badge', name: 'Badge', component: Badge, live: '.al-badge', control: 'Disabled', before: '<Badge>Badge</Badge>', after: '<Badge disabled>Badge</Badge>' },
  { slug: 'key-icon', title: 'Key Icon', name: 'KeyIcon', component: KeyIcon, live: '.al-key-icon', control: 'Name it', before: '<KeyIcon>', after: '<KeyIcon label="Account">' },
  { slug: 'payment-icon', title: 'Payment Icon', name: 'PaymentIcon', component: PaymentIcon, live: '.al-payment-icon', control: 'Name it', before: '<PaymentIcon type="water" />', after: '<PaymentIcon type="water" label="Water" />' },
  { slug: 'checkbox', title: 'Checkbox', name: 'Checkbox', component: Checkbox, live: 'button.al-checkbox[role="checkbox"]', control: 'Disabled', before: '<Checkbox aria-label="Select all invoices" />', after: '<Checkbox disabled aria-label="Select all invoices" />' },
  { slug: 'switch', title: 'Switch', name: 'Switch', component: Switch, live: 'button.al-switch[role="switch"]', control: 'Disabled', before: '<Switch aria-label="Dark mode" />', after: '<Switch disabled aria-label="Dark mode" />' },
]

test.each(PICTURE_PAGES)('/design-system/$slug opens its page in the shell, live, its code from @/components/ui/$name, and its Playground code follows its controls', async ({ slug, title: heading, name, component, live, control, before, after }) => {
  const { container } = openAt(`/design-system/${slug}`)
  expect(title()).toBe(heading)
  expect(container.querySelectorAll(`#content ${live}`).length).toBeGreaterThan(0)
  const from = [...container.querySelectorAll('#content .dp-code code')].flatMap((c) => [...(c.textContent ?? '').matchAll(/from '([^']+)'/g)].map((m) => m[1]))
  expect(from.length).toBeGreaterThanOrEqual(2)
  expect(new Set(from)).toEqual(new Set([`@/components/ui/${name}`]))
  expect((await import(/* @vite-ignore */ from[0]))[name]).toBe(component)
  const code = () => within(screen.getByRole('group', { name: `${heading} playground code` })).getByRole('code').textContent
  expect(code()).toContain(before)
  await act(async () => within(screen.getByRole('group', { name: `${heading} playground controls` })).getByRole('switch', { name: control }).click())
  expect(code()).toContain(after)
})

// Checkbox Label's snippet imports Badge too, and LinkButton once Description is on, so it has its own test.
test('/design-system/checkbox-label opens its page in the shell, live, its imports resolve, and the link shows in the code only with a description', async () => {
  const { container } = openAt('/design-system/checkbox-label')
  expect(title()).toBe('Checkbox Label')
  expect(container.querySelectorAll('#content .al-checkbox-label').length).toBeGreaterThan(0)
  for (const c of container.querySelectorAll('#content .dp-code code')) {
    for (const m of (c.textContent ?? '').matchAll(/import \{ ([^}]+) \} from '([^']+)'/g)) {
      expect(m[2]).toMatch(/^@\/components\/ui\/[A-Z][A-Za-z]+$/)
      const module = await import(/* @vite-ignore */ m[2])
      for (const n of m[1].split(',')) expect(module[n.trim()], `${n} from ${m[2]}`).toBeDefined()
    }
  }
  const code = () => within(screen.getByRole('group', { name: 'Checkbox Label playground code' })).getByRole('code').textContent ?? ''
  expect(code()).toContain("import { CheckboxLabel } from '@/components/ui/CheckboxLabel'")
  expect(code()).toContain("import { Badge } from '@/components/ui/Badge'")
  expect(code()).not.toContain('action=')
  expect(code()).not.toContain('LinkButton')
  await act(async () => within(screen.getByRole('group', { name: 'Checkbox Label playground controls' })).getByRole('switch', { name: 'Description' }).click())
  expect(code()).toContain('description=')
  expect(code()).toContain('action={<LinkButton variant="primary" size="small">')
  expect(code()).toContain("import { LinkButton } from '@/components/ui/LinkButton'")
})

// Checkbox Card's snippet imports Badge too while Badge is on, so it has its own test.
test('/design-system/checkbox-card opens its page in the shell, live, its imports resolve, and the code follows Badge and Disabled', async () => {
  const { container } = openAt('/design-system/checkbox-card')
  expect(title()).toBe('Checkbox Card')
  expect(container.querySelectorAll('#content .al-choice-card').length).toBeGreaterThan(0)
  for (const c of container.querySelectorAll('#content .dp-code code')) {
    for (const m of (c.textContent ?? '').matchAll(/import \{ ([^}]+) \} from '([^']+)'/g)) {
      expect(m[2]).toMatch(/^@\/components\/ui\/[A-Z][A-Za-z]+$/)
      const module = await import(/* @vite-ignore */ m[2])
      for (const n of m[1].split(',')) expect(module[n.trim()], `${n} from ${m[2]}`).toBeDefined()
    }
  }
  const code = () => within(screen.getByRole('group', { name: 'Checkbox Card playground code' })).getByRole('code').textContent ?? ''
  const controls = within(screen.getByRole('group', { name: 'Checkbox Card playground controls' }))
  expect(code()).toContain("import { CheckboxCard } from '@/components/ui/CheckboxCard'")
  expect(code()).toContain("import { Badge } from '@/components/ui/Badge'")
  expect(code()).toContain('name="summary"')
  expect(code()).not.toContain('defaultChecked')
  expect(code()).not.toMatch(/^\s*disabled$/m)
  await act(async () => controls.getByRole('switch', { name: 'Badge' }).click())
  expect(code()).not.toContain('badge=')
  expect(code()).not.toContain('Badge')
  await act(async () => controls.getByRole('switch', { name: 'Disabled' }).click())
  expect(code()).toMatch(/^\s*disabled$/m)
})

// Every Radio snippet also imports UI SDK's RadioGroup, so the Radio pages have their own tests.
const radioImportsResolve = async (container: HTMLElement) => {
  for (const c of container.querySelectorAll('#content .dp-code code')) {
    for (const m of (c.textContent ?? '').matchAll(/import \{ ([^}]+) \} from '([^']+)'/g)) {
      expect(m[2]).toMatch(/^(@\/components\/ui\/[A-Z][A-Za-z]+|@ui-sdk\/react\/radio)$/)
      const module = await import(/* @vite-ignore */ m[2])
      for (const n of m[1].split(',')) expect(module[n.trim()], `${n} from ${m[2]}`).toBeDefined()
    }
  }
}

test('/design-system/radio opens its page in the shell, live, its imports resolve, and the code follows Checked and Disabled', async () => {
  const { container } = openAt('/design-system/radio')
  expect(title()).toBe('Radio')
  expect(container.querySelectorAll('#content button.al-radio[role="radio"]').length).toBeGreaterThan(0)
  await radioImportsResolve(container)
  expect((await import('@ui-sdk/react/radio')).RadioGroup).toBeDefined()
  const code = () => within(screen.getByRole('group', { name: 'Radio playground code' })).getByRole('code').textContent ?? ''
  const controls = within(screen.getByRole('group', { name: 'Radio playground controls' }))
  expect(code()).toContain("import { Radio } from '@/components/ui/Radio'")
  expect(code()).toContain('<RadioGroup aria-label="Delivery speed">')
  expect(code()).toContain('aria-label="Express delivery"')
  expect(code()).not.toContain('defaultValue')
  expect(code()).not.toContain('disabled')
  await act(async () => controls.getByRole('switch', { name: 'Checked' }).click())
  expect(code()).toContain('defaultValue="express"')
  await act(async () => controls.getByRole('switch', { name: 'Disabled' }).click())
  expect(code()).toContain('disabled')
})

test('/design-system/radio-label opens its page in the shell, live, its imports resolve, and the link shows in the code only with a description', async () => {
  const { container } = openAt('/design-system/radio-label')
  expect(title()).toBe('Radio Label')
  expect(container.querySelectorAll('#content .al-radio-label').length).toBeGreaterThan(0)
  await radioImportsResolve(container)
  const code = () => within(screen.getByRole('group', { name: 'Radio Label playground code' })).getByRole('code').textContent ?? ''
  expect(code()).toContain("import { RadioLabel } from '@/components/ui/RadioLabel'")
  expect(code()).toContain("import { Badge } from '@/components/ui/Badge'")
  expect(code()).toContain('name="diet"')
  expect(code()).not.toContain('action=')
  expect(code()).not.toContain('LinkButton')
  await act(async () => within(screen.getByRole('group', { name: 'Radio Label playground controls' })).getByRole('switch', { name: 'Description' }).click())
  expect(code()).toContain('description=')
  expect(code()).toContain('action={<LinkButton variant="primary" size="small">')
  expect(code()).toContain("import { LinkButton } from '@/components/ui/LinkButton'")
})

test('/design-system/radio-card opens its page in the shell, live, its imports resolve, and the code follows Checked, Badge and Disabled', async () => {
  const { container } = openAt('/design-system/radio-card')
  expect(title()).toBe('Radio Card')
  expect(container.querySelectorAll('#content .al-radio-card').length).toBeGreaterThan(0)
  await radioImportsResolve(container)
  const code = () => within(screen.getByRole('group', { name: 'Radio Card playground code' })).getByRole('code').textContent ?? ''
  const controls = within(screen.getByRole('group', { name: 'Radio Card playground controls' }))
  expect(code()).toContain("import { RadioCard } from '@/components/ui/RadioCard'")
  expect(code()).toContain("import { Badge } from '@/components/ui/Badge'")
  expect(code()).toContain('<RadioGroup aria-label="Delivery" name="delivery">')
  expect(code()).not.toContain('defaultValue')
  expect(code()).not.toMatch(/^\s*disabled$/m)
  await act(async () => controls.getByRole('switch', { name: 'Checked' }).click())
  expect(code()).toContain('defaultValue="standard"')
  await act(async () => controls.getByRole('switch', { name: 'Badge' }).click())
  expect(code()).not.toContain('badge=')
  expect(code()).not.toContain("import { Badge }")
  await act(async () => controls.getByRole('switch', { name: 'Disabled' }).click())
  expect(code()).toMatch(/^\s*disabled$/m)
})

// Dropdown Items' snippet also imports UI SDK's Select, and its imports follow the controls, so it has its own test.
test('/design-system/dropdown-items opens its page in the shell, live, its imports resolve, and its code imports and declares what each control adds', async () => {
  const { container } = openAt('/design-system/dropdown-items')
  expect(title()).toBe('Dropdown Items')
  expect(container.querySelectorAll('#content .ddi-trigger [role="combobox"]').length).toBeGreaterThan(0)
  const expectImportsResolve = async () => {
    const imports = [...container.querySelectorAll('#content .dp-code code')].flatMap((c) => [...(c.textContent ?? '').matchAll(/import \{ ([^}]+) \} from '(@\/components\/ui\/[^']+)'/g)])
    expect(imports.length).toBeGreaterThanOrEqual(2)
    for (const [, names, from] of imports) {
      const module = await import(/* @vite-ignore */ from)
      for (const n of names.split(',')) expect(module[n.trim()], `${n} from ${from}`).toBeDefined()
    }
  }
  const code = () => within(screen.getByRole('group', { name: 'Dropdown Items playground code' })).getByRole('code').textContent ?? ''
  const controls = within(screen.getByRole('group', { name: 'Dropdown Items playground controls' }))
  const pick = async (select: string, option: string) => {
    await act(async () => controls.getByRole('combobox', { name: select }).click())
    await act(async () => within(await screen.findByRole('listbox')).getByRole('option', { name: option }).click())
  }
  await expectImportsResolve()
  expect(code()).toContain("import { DropdownContent, DropdownItem } from '@/components/ui/DropdownItems'")
  expect(code()).not.toContain('useState')

  await pick('Right icon', 'Arrow')
  expect(code()).toContain("import { DropdownContent, DropdownItem, ArrowRightIcon } from '@/components/ui/DropdownItems'")
  expect(code()).toContain('trailingIcon={<ArrowRightIcon />}')

  await act(async () => controls.getByRole('switch', { name: 'Search row' }).click())
  await act(async () => controls.getByRole('switch', { name: 'Caption under the list' }).click())
  expect(code()).toContain("const [query, setQuery] = useState('')")
  expect(code()).toContain('query={query} onQueryChange={setQuery}')
  expect(code()).toContain("import { DropdownContent, DropdownItem, DropdownSearch, DropdownEmpty, DropdownFooter, ArrowRightIcon } from '@/components/ui/DropdownItems'")
  expect(code()).toContain('<DropdownFooter>v.1.5.69 · Terms & Conditions</DropdownFooter>')
  await expectImportsResolve()

  await pick('Right icon', 'Check')
  await pick('Mark', 'Checkbox: pick several')
  expect(code()).toContain("<Select items={items} multiple defaultValue={['europe']}")
  expect(code()).toContain('mark="checkbox"')
  expect(code()).not.toContain('ArrowRightIcon')
})

// The field pages' snippets import several components (Label, Text Input, Hint Text…), so each is checked to come from
// @/components/ui/<Name> and resolve to that export, the page's own among them. A select control picks an option.
const FIELD_PAGES = [
  { slug: 'label', title: 'Label', name: 'Label', component: Label, live: '.al-label label', control: { switch: 'Disabled' }, before: ['<TextInputField name="email">'], after: ['<TextInputField name="email" disabled>'] },
  { slug: 'hint-text', title: 'Hint Text', name: 'HintText', component: HintText, live: '.al-hint-text', control: { switch: 'Icon' }, before: ['<HintText icon={<InformationIcon />}>'], after: ['<HintText>'] },
  { slug: 'password-strength', title: 'Password Strength', name: 'PasswordStrength', component: PasswordStrength, live: '.al-password-strength [role="meter"]', control: { select: 'Strength', option: 'Weak' }, before: ['strength="empty"'], after: ['strength="weak"', "{ label: 'At least 1 uppercase', met: true },"] },
  { slug: 'text-input', title: 'Text Input', name: 'TextInput', component: TextInput, live: '.al-text-input input', control: { switch: 'Error' }, before: ['<TextInputField name="basic">'], after: ['<TextInputField name="basic" invalid>'] },
  { slug: 'character-counter', title: 'Character Counter', name: 'CharacterCounter', component: CharacterCounter, live: '.al-character-counter', control: { switch: 'Resize' }, before: ['<TextArea maxLength={200} defaultValue={bio} />'], after: ['<TextArea maxLength={200} resizable={false} defaultValue={bio} />'] },
  { slug: 'text-area', title: 'Text Area', name: 'TextArea', component: TextArea, live: '.al-text-area textarea', control: { switch: 'Counter' }, before: ['<TextArea maxLength={200}'], after: ['<TextArea counter={false}'] },
  { slug: 'tag-input', title: 'Tag Input', name: 'TagInput', component: TagInput, live: '.al-tag-input .al-tag-input-editor', control: { switch: 'Error' }, before: ['<TextInputField name="cities">'], after: ['<TextInputField name="cities" invalid>'] },
  { slug: 'counter-input', title: 'Counter Input', name: 'CounterInput', component: CounterInput, live: '.al-counter-input input', control: { switch: 'Min and max' }, before: ['min={1} max={8}'], after: ['<CounterInput placeholder="2" defaultValue={2} />'] },
  { slug: 'inline-select', title: 'Inline Select', name: 'InlineSelect', component: InlineSelect, live: '.al-inline-select[role="combobox"]', control: { switch: 'Disabled' }, before: ['defaultValue="USD">'], after: ['defaultValue="USD" disabled>'] },
  { slug: 'content-divider', title: 'Content Divider', name: 'ContentDivider', component: ContentDivider, live: '.al-content-divider[role="separator"]', control: { switch: 'Decorative' }, before: ['<ContentDivider />'], after: ['<ContentDivider decorative />'] },
]

test.each(FIELD_PAGES)('/design-system/$slug opens its page in the shell, live, every snippet import from @/components/ui (its own among them), and its Playground code follows its controls', async ({ slug, title: heading, name, component, live, control, before, after }) => {
  const { container } = openAt(`/design-system/${slug}`)
  expect(title()).toBe(heading)
  expect(container.querySelectorAll(`#content ${live}`).length).toBeGreaterThan(0)
  const imports = [...container.querySelectorAll('#content .dp-code code')].flatMap((c) => [...(c.textContent ?? '').matchAll(/import \{ ([^}]+) \} from '([^']+)'/g)].map((m) => ({ names: m[1].split(',').map((n) => n.trim()), from: m[2] })))
  expect(imports.length).toBeGreaterThanOrEqual(2)
  for (const { names, from } of imports) {
    expect(from).toMatch(/^@\/components\/ui\/[A-Z][A-Za-z]+$/)
    const module = await import(/* @vite-ignore */ from)
    for (const n of names) expect(module[n], `${n} from ${from}`).toBeDefined()
  }
  const own = imports.find((i) => i.from === `@/components/ui/${name}` && i.names.includes(name))
  expect(own).toBeTruthy()
  expect((await import(/* @vite-ignore */ own!.from))[name]).toBe(component)
  const code = () => within(screen.getByRole('group', { name: `${heading} playground code` })).getByRole('code').textContent
  for (const b of before) expect(code()).toContain(b)
  const controls = within(screen.getByRole('group', { name: `${heading} playground controls` }))
  if ('switch' in control) await act(async () => controls.getByRole('switch', { name: control.switch }).click())
  else {
    await act(async () => controls.getByRole('combobox', { name: control.select }).click())
    await act(async () => within(await screen.findByRole('listbox')).getByRole('option', { name: control.option }).click())
  }
  for (const a of after) expect(code()).toContain(a)
})

test("the Avatar page's live samples are named by the person, with a picture and without; a button Avatar by the button", () => {
  openAt('/design-system/avatar')
  const states = within(document.getElementById('states')!)
  expect(states.getAllByRole('img', { name: 'Emma Wright' }).length).toBeGreaterThanOrEqual(3)
  expect(states.getByRole('button', { name: 'Emma Wright’s profile' }).classList.contains('al-avatar')).toBe(true)
})

const nextFrame = () => act(async () => new Promise((r) => setTimeout(r, 20)))

test('the Tag Playground writes typed text with braces and < as a JS string, so it copies as typed', () => {
  openAt('/design-system/tag')
  const input = within(screen.getByRole('group', { name: 'Tag playground controls' })).getByRole('textbox', { name: 'Text' })
  act(() => fireEvent.input(input, { target: { value: 'Ann "<b>x</b>" {y}' } }))
  expect(within(screen.getByRole('group', { name: 'Tag playground code' })).getByRole('code').textContent).toContain('<Tag>{"Ann \\"<b>x</b>\\" {y}"}</Tag>')
})

test('the Tag Playground: removing the tag offers Show it again with focus; pressing it brings the tag back and focuses its Remove', async () => {
  openAt('/design-system/tag')
  await act(async () => within(screen.getByRole('group', { name: 'Tag playground controls' })).getByRole('switch', { name: 'Dismiss icon' }).click())
  const stage = document.querySelector<HTMLElement>('#playground .dp-playground-stage')!
  const remove = within(stage).getByRole('button', { name: 'Remove Design' })
  await act(async () => { remove.focus(); remove.click() })
  await nextFrame()
  expect(stage.textContent).toContain('Design was removed.')
  const again = within(stage).getByRole('button', { name: 'Show it again' })
  expect(document.activeElement).toBe(again)
  await act(async () => again.click())
  await nextFrame()
  expect(document.activeElement).toBe(within(stage).getByRole('button', { name: 'Remove Design' }))
})

test("the Tag page's Removing tags: each removal is reported, focus moves on, and with none left the field takes it", async () => {
  openAt('/design-system/tag')
  const section = within(document.getElementById('removing')!)
  const field = section.getByRole('group', { name: 'Filters' })
  const putBack = section.getByRole('button', { name: 'Put them all back' })
  expect(putBack.getAttribute('aria-disabled') ?? String((putBack as HTMLButtonElement).disabled)).toBe('true')
  expect(field.textContent).toContain('Each removal is reported as a change')
  for (const [name, next] of [['Research', 'Remove Marketing'], ['Sales', 'Remove Marketing'], ['Marketing', 'Remove Design'], ['Design', null]] as const) {
    const button = section.getByRole('button', { name: `Remove ${name}` })
    await act(async () => { button.focus(); fireEvent.click(button) })
    await nextFrame()
    expect(field.textContent).toContain(`Last removal reported: "${name}", reason remove-press, source`)
    expect(document.activeElement).toBe(next ? section.getByRole('button', { name: next }) : field)
  }
  expect(field.textContent).toContain('No filters.')
  await act(async () => putBack.click())
  expect(section.getAllByRole('button', { name: /^Remove / })).toHaveLength(4)
  expect(field.textContent).toContain('Each removal is reported as a change')
})
