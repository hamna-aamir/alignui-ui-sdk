import { Separator } from '@ui-sdk/react/separator'
import { useLayoutEffect, useRef, type ComponentProps, type ReactNode, type Ref } from 'react'
import './content-divider.css'

/*
 * The AlignUI Content Divider, Figma "Content Divider [1.1]" (414:4401), read 2026-12-10. Built on UI SDK's Separator.
 */

/** Figma: Type. The nine types, in Figma's order. */
export type ContentDividerType =
  | 'line'
  | 'line-spacing'
  | 'text-line'
  | 'text'
  | 'solid-text'
  | 'icon-button'
  | 'icon-button-group'
  | 'text-button'
  | 'text-button-group'

type Div = Omit<ComponentProps<'div'>, 'children'>

/** Line and Line Spacing: UI SDK's Separator itself. Decorative hides it from screen readers, as UI SDK's does. */
type LineTypes = Div & { type?: 'line' | 'line-spacing'; decorative?: boolean; children?: never }
/** Text & Line, Text and Solid Text: the words (Figma: Edit Text). */
type TextTypes = Div & { type: 'text-line' | 'text' | 'solid-text'; children: ReactNode; decorative?: never }
/** The four button types: the Button or Button Group between the two lines. */
type ActionTypes = Div & { type: 'icon-button' | 'icon-button-group' | 'text-button' | 'text-button-group'; children: ReactNode; decorative?: never }

export type ContentDividerProps = LineTypes | TextTypes | ActionTypes

const classes = (className?: string) => ['al-content-divider', className].filter(Boolean).join(' ')

/** A line that only draws: the words or the button between two of them already say the content is split. */
function Line() {
  return <Separator decorative className="al-content-divider-line" />
}

const WRAP = ['data-wrap-top', 'data-wrap-bottom', 'data-wrap-start', 'data-wrap-end'] as const

/**
 * Marks where each button of a wrapped Button Group landed (Added beyond Figma, team 2026-12-10): the group gets
 * data-wrapped, and each button data-wrap-top / -bottom (first or last row) and -start / -end (first or last in its row),
 * which the CSS turns into the box's corners and the line between rows. Re-read whenever the divider or the group
 * changes size (a narrower window, larger text). Only attributes change, never the layout, so it can't loop.
 */
function useWrappedGroup(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = ref.current
    const group = enabled ? root?.querySelector<HTMLElement>(':scope > .al-button-group') : null
    if (!root || !group) return
    const mark = () => {
      const items = [...group.querySelectorAll<HTMLElement>(':scope > .al-button-group-item')]
      const tops = [...new Set(items.map((item) => item.offsetTop))].sort((a, b) => a - b)
      const wrapped = tops.length > 1
      group.toggleAttribute('data-wrapped', wrapped)
      items.forEach((item, i) => {
        const top = item.offsetTop
        const on = {
          'data-wrap-top': top === tops[0],
          'data-wrap-bottom': top === tops[tops.length - 1],
          'data-wrap-start': items[i - 1]?.offsetTop !== top,
          'data-wrap-end': items[i + 1]?.offsetTop !== top,
        }
        WRAP.forEach((name) => item.toggleAttribute(name, wrapped && on[name]))
      })
    }
    mark()
    const observer = new ResizeObserver(mark)
    observer.observe(root)
    observer.observe(group)
    return () => observer.disconnect()
  })
  return ref
}

/**
 * A line, words or an action that splits content into parts (Figma: Content Divider [1.1]). Line and Line Spacing are
 * UI SDK's Separator; the words of Text & Line, Text and Solid Text are read as they are; the button types hold an
 * AlignUI Button or Button Group between two lines that only draw.
 */
export function ContentDivider(props: ContentDividerProps) {
  const { type = 'line', className, children, decorative, ref: callerRef, ...rest } = props
  const ref = useWrappedGroup(type === 'icon-button-group' || type === 'text-button-group')
  /* The caller's ref still reaches the outer element. */
  const both = (el: HTMLDivElement | null) => {
    ref.current = el
    if (typeof callerRef === 'function') callerRef(el)
    else if (callerRef) callerRef.current = el
  }
  if (type === 'line' || type === 'line-spacing') {
    return <Separator {...(rest as Div)} ref={callerRef as Ref<HTMLDivElement>} decorative={decorative} className={classes(className)} data-type={type} />
  }
  if (type === 'text' || type === 'solid-text') {
    return (
      <div {...rest} ref={callerRef} className={classes(className)} data-type={type}>
        <span className="al-content-divider-text">{children}</span>
      </div>
    )
  }
  return (
    <div {...rest} ref={both} className={classes(className)} data-type={type}>
      <Line />
      {type === 'text-line' ? <span className="al-content-divider-text">{children}</span> : children}
      <Line />
    </div>
  )
}

/**
 * A picture of one type, for docs: the same markup and CSS, but spans with no roles, so it is not announced as a
 * separator and stays out of the agent bridge. Not for product screens.
 */
export function ContentDividerPicture({ type = 'line', children, ...rest }: { type?: ContentDividerType; children?: ReactNode } & ComponentProps<'span'>) {
  if (type === 'line' || type === 'line-spacing') return <span {...rest} className="al-content-divider" data-slot="separator" data-type={type} />
  const line = <span className="al-content-divider-line" data-slot="separator" />
  if (type === 'text' || type === 'solid-text') {
    return (
      <span className="al-content-divider" data-type={type}>
        <span {...rest} className="al-content-divider-text">{children}</span>
      </span>
    )
  }
  return (
    <span className="al-content-divider" data-type={type}>
      {line}
      {type === 'text-line' ? <span {...rest} className="al-content-divider-text">{children}</span> : children}
      {line}
    </span>
  )
}
