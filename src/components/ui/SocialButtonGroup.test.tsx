import { act, fireEvent, render, screen } from '@testing-library/react'
import { Menu, MenuContent, MenuItem } from '@ui-sdk/react/menu'
import type { ReactElement } from 'react'
import { expect, test, vi } from 'vitest'
import { ButtonGroup, ButtonGroupItem, ButtonGroupItemPicture, ButtonGroupMenuTrigger, ButtonGroupPicture, ButtonGroupToggle } from './ButtonGroup.tsx'
import groupCss from './button-group.css?raw'
import { SocialButton, SocialButtonPicture } from './SocialButton.tsx'
import socialCss from './social-button.css?raw'

test('Social Button: Filled by default, brand on the data attributes, logo hidden; logo alone is named by aria-label', () => {
  render(
    <>
      <SocialButton brand="apple">Login with Apple</SocialButton>
      <SocialButton brand="google" variant="stroke" aria-label="Login with Google" />
    </>,
  )
  const a = screen.getByRole('button', { name: 'Login with Apple' })
  expect([a.className, a.dataset.brand, a.dataset.variant, 'iconOnly' in a.dataset]).toEqual(['al-social-button', 'apple', 'filled', false])
  expect(a.querySelector('.al-social-button-logo')?.getAttribute('aria-hidden')).toBe('true')
  const g = screen.getByRole('button', { name: 'Login with Google' })
  expect([g.dataset.brand, g.dataset.variant, 'iconOnly' in g.dataset]).toEqual(['google', 'stroke', true])
  expect(g.querySelector('.al-social-button-label')).toBeNull()
})

test('Button Group: a named group whose size reaches every kind of item', () => {
  render(
    <ButtonGroup size="2x-small" aria-label="Text formatting">
      <Menu>
        <ButtonGroupMenuTrigger trailingIcon={<svg />}>Inter</ButtonGroupMenuTrigger>
        <MenuContent><MenuItem>Inter</MenuItem></MenuContent>
      </Menu>
      <ButtonGroupToggle icon={<svg />} aria-label="Bold" defaultPressed />
      <ButtonGroupItem leadingIcon={<svg />}>Refresh</ButtonGroupItem>
    </ButtonGroup>,
  )
  const group = screen.getByRole('group', { name: 'Text formatting' })
  expect(group.dataset.size).toBe('2x-small')
  const items = [...group.querySelectorAll<HTMLElement>('.al-button-group-item')]
  expect(items.map((i) => [i.dataset.size, i.dataset.icons, 'iconOnly' in i.dataset])).toEqual([
    ['2x-small', 'one', false],
    ['2x-small', undefined, true],
    ['2x-small', 'one', false],
  ])
  expect(screen.getByRole('button', { name: 'Bold' }).getAttribute('aria-pressed')).toBe('true')
  expect(group.querySelectorAll('.al-button-group-icon:not([aria-hidden="true"])')).toHaveLength(0)
})

const cornerRules = () => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(groupCss)
  const rules = [...sheet.cssRules].filter((r): r is CSSStyleRule => r instanceof CSSStyleRule)
  return {
    start: rules.filter((r) => r.style.borderStartStartRadius).map((r) => r.selectorText),
    end: rules.filter((r) => r.style.borderStartEndRadius).map((r) => r.selectorText),
  }
}

// D-Y7: by class, not tag or any child, so a link item and an open Menu's popup among the items don't move the corners.
test('Button Group: only the end items take the corners, with a link item and an open Menu among them', async () => {
  render(
    <ButtonGroup aria-label="Mixed">
      <ButtonGroupItem render={<a href="#a" />}>First</ButtonGroupItem>
      <Menu defaultOpen>
        <ButtonGroupMenuTrigger>Menu</ButtonGroupMenuTrigger>
        <MenuContent><MenuItem>One</MenuItem></MenuContent>
      </Menu>
      <ButtonGroupItem render={<a href="#b" />}>Middle</ButtonGroupItem>
      <ButtonGroupItem>Last</ButtonGroupItem>
      <div>not an item</div>
    </ButtonGroup>,
  )
  expect(await screen.findByRole('menu')).toBeTruthy()
  const group = screen.getByRole('group', { name: 'Mixed' })
  expect(group.querySelectorAll(':scope > :not(.al-button-group-item)').length).toBeGreaterThanOrEqual(1)
  const { start, end } = cornerRules()
  expect([start.length, end.length]).toEqual([1, 1])
  const items = [...group.querySelectorAll('.al-button-group-item')]
  expect(items.map((i) => i.textContent)).toEqual(['First', 'Menu', 'Middle', 'Last'])
  expect(items.map((i) => [i.matches(start[0]), i.matches(end[0])])).toEqual([
    [true, false],
    [false, false],
    [false, false],
    [false, true],
  ])
})

const pressable = (onClick: () => Promise<void>): [string, ReactElement][] => [
  ['Login with Google', <SocialButton brand="google" onClick={onClick}>Login with Google</SocialButton>],
  ['Login with GitHub', <SocialButton brand="github" variant="stroke" aria-label="Login with GitHub" onClick={onClick} />],
  ['Refresh', <ButtonGroup aria-label="G"><ButtonGroupItem leadingIcon={<svg />} onClick={onClick}>Refresh</ButtonGroupItem></ButtonGroup>],
  ['Next', <ButtonGroup aria-label="G"><ButtonGroupItem icon={<svg />} aria-label="Next" onClick={onClick} /></ButtonGroup>],
]

// A DOM click, not an agent bridge press: the bridge's press does not start UI SDK's pending everywhere (hand-off).
test('each, pressed with a Promise onClick, goes pending with its spinner, keeps its name and ignores a second press', async () => {
  for (const [name] of pressable(async () => {})) {
    let finish = () => {}
    const onClick = vi.fn(() => new Promise<void>((r) => (finish = r)))
    const { unmount } = render(pressable(onClick).find(([n]) => n === name)![1])
    const b = screen.getByRole('button', { name })
    fireEvent.click(b)
    expect([b.hasAttribute('data-pending'), b.getAttribute('aria-busy')]).toEqual([true, 'true'])
    expect(b.querySelector('[class$="-spinner"][aria-hidden="true"] svg')).not.toBeNull()
    expect(screen.getByRole('button', { name })).toBe(b)
    fireEvent.click(b)
    expect(onClick).toHaveBeenCalledTimes(1)
    await act(async () => finish())
    expect(b.hasAttribute('data-pending')).toBe(false)
    unmount()
  }
})

test('pictures are no controls: spans with the state shown through data attributes, and no spinner', () => {
  const { container } = render(
    <>
      <SocialButtonPicture brand="x" state="hover">Login with X</SocialButtonPicture>
      <SocialButtonPicture brand="dropbox" variant="stroke" state="disabled" />
      <ButtonGroupPicture size="x-small">
        <ButtonGroupItemPicture state="active">Day</ButtonGroupItemPicture>
        <ButtonGroupItemPicture state="focus" icon={<svg />} />
      </ButtonGroupPicture>
    </>,
  )
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.queryByRole('group')).toBeNull()
  const [x, dropbox, group] = [...container.children] as HTMLElement[]
  expect([x.tagName, x.dataset.preview, dropbox.tagName, 'disabled' in dropbox.dataset, 'iconOnly' in dropbox.dataset]).toEqual(['SPAN', 'hover', 'SPAN', true, true])
  const items = [...group.children] as HTMLElement[]
  expect(items.map((i) => [i.tagName, i.dataset.size, 'pressed' in i.dataset, i.dataset.preview])).toEqual([
    ['SPAN', 'x-small', true, undefined],
    ['SPAN', 'x-small', false, 'focus'],
  ])
  expect(container.querySelector('[class$="-spinner"]')).toBeNull()
})

const styleRules = (rules: CSSRuleList, media: string[] = []): { rule: CSSStyleRule; media: string[] }[] =>
  [...rules].flatMap((r) =>
    r instanceof CSSMediaRule ? styleRules(r.cssRules, [...media, r.conditionText]) : r instanceof CSSStyleRule ? [{ rule: r, media }] : [])
const sheetOf = (css: string) => {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
  return styleRules(sheet.cssRules)
}

test.each([['social', socialCss], ['group', groupCss]])('%s: hover only where there is a mouse, never while disabled or pending', (_, css) => {
  const hover = sheetOf(css).filter(({ rule }) => rule.selectorText.includes(':hover'))
  expect(hover.length).toBeGreaterThan(0)
  for (const { rule, media } of hover) {
    expect(media.some((m) => m.includes('(hover: hover)'))).toBe(true)
    expect(rule.selectorText).toMatch(/:not\(\[data-disabled\], \[data-pending\]\)/)
  }
})

test.each([['social', socialCss], ['group', groupCss]])('%s: pending hides only by opacity, so the label and icon keep the name', (_, css) => {
  const pending = sheetOf(css).filter(({ rule }) => rule.selectorText.includes('[data-pending]'))
  expect(pending.length).toBeGreaterThan(0)
  for (const { rule } of pending) {
    expect(rule.style.visibility).toBe('')
    expect(rule.style.display).not.toBe('none')
  }
})
