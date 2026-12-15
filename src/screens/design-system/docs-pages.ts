import { BUTTON_OUTLINE } from './button/button-outline.ts'
import { COMPACT_BUTTON_OUTLINE } from './compact-button/compact-outline.ts'
import { FANCY_BUTTON_OUTLINE } from './fancy-button/fancy-outline.ts'
import { LINK_BUTTON_OUTLINE } from './link-button/link-outline.ts'
import { SOCIAL_BUTTON_OUTLINE } from './social-button/social-outline.ts'
import { BUTTON_GROUP_OUTLINE } from './button-group/group-outline.ts'
import { AVATAR_OUTLINE } from './avatar/avatar-outline.ts'
import { TAG_OUTLINE } from './tag/tag-outline.ts'
import { LABEL_OUTLINE } from './label/label-outline.ts'
import { HINT_TEXT_OUTLINE } from './hint-text/hint-text-outline.ts'
import { PASSWORD_STRENGTH_OUTLINE } from './password-strength/password-strength-outline.ts'
import { TEXT_INPUT_OUTLINE } from './text-input/text-input-outline.ts'
import { CHARACTER_COUNTER_OUTLINE } from './character-counter/character-counter-outline.ts'
import { TEXT_AREA_OUTLINE } from './text-area/text-area-outline.ts'
import { TAG_INPUT_OUTLINE } from './tag-input/tag-input-outline.ts'
import { COUNTER_INPUT_OUTLINE } from './counter-input/counter-input-outline.ts'
import { DIGIT_INPUT_OUTLINE } from './digit-input/digit-outline.ts'
import { INLINE_INPUT_OUTLINE } from './inline-input/inline-outline.ts'
import { BADGE_OUTLINE } from './badge/badge-outline.ts'
import { KEY_ICON_OUTLINE } from './key-icon/key-icon-outline.ts'
import { PAYMENT_ICON_OUTLINE } from './payment-icon/payment-icon-outline.ts'
import { CHECKBOX_OUTLINE } from './checkbox/checkbox-outline.ts'
import { CHECKBOX_LABEL_OUTLINE } from './checkbox-label/checkbox-label-outline.ts'
import { CHECKBOX_CARD_OUTLINE } from './checkbox-card/checkbox-card-outline.ts'
import { RADIO_OUTLINE } from './radio/radio-outline.ts'
import { RADIO_LABEL_OUTLINE } from './radio-label/radio-label-outline.ts'
import { RADIO_CARD_OUTLINE } from './radio-card/radio-card-outline.ts'
import { SWITCH_OUTLINE } from './switch/switch-outline.ts'
import { CONTENT_DIVIDER_OUTLINE } from './content-divider/content-divider-outline.ts'
import { DROPDOWN_ITEMS_OUTLINE } from './dropdown-items/dropdown-items-outline.ts'
import { INLINE_SELECT_OUTLINE } from './inline-select/inline-select-outline.ts'
import { COLOURS_OUTLINE } from './colours/colours-outline.ts'
import { GRADIENTS_OUTLINE, GRIDS_OUTLINE, RADIUS_OUTLINE, SHADOWS_OUTLINE, SPACING_OUTLINE } from './foundations/outlines.ts'
import { TYPOGRAPHY_OUTLINE } from './typography/typography-outline.ts'

/*
 * Every docs page, in the rail's order. The rail, the search and each page's On this page list all read this,
 * so a page is listed, found and outlined from one entry. A page's outline is its h2 sections (level 3 indents).
 * `written: false` is a foundation whose task has not landed yet: listed, marked Soon, and opens its empty state.
 */
export type OutlineEntry = { id: string; title: string; level?: 2 | 3 }

export type DocsPage = {
  slug: string
  label: string
  group: GroupId
  written: boolean
  /** One line, for the Overview's list and the not-yet-written state. */
  summary: string
  /** A page not written yet: what it arrives with, ending the sentence "It arrives …". */
  arrives?: string
  outline: readonly OutlineEntry[]
  /** More words search matches, like a token prefix. */
  keywords?: string[]
}

export type GroupId = 'start' | 'foundations' | 'components' | 'examples' | 'contributing'

export const GROUPS: { id: GroupId; label: string | null; empty?: string }[] = [
  { id: 'start', label: null },
  { id: 'foundations', label: 'Foundations' },
  { id: 'components', label: 'Components', empty: 'None yet. Each component adds its page when it ships.' },
  { id: 'examples', label: 'Examples' },
  { id: 'contributing', label: 'Contributing' },
]

export const OVERVIEW_OUTLINE = [
  { id: 'foundations', title: 'Foundations' },
  { id: 'components', title: 'Components' },
  { id: 'using-the-system', title: 'Using the system' },
] as const

export const TEMPLATE_OUTLINE = [
  { id: 'page-header', title: 'Page header' },
  { id: 'playground', title: 'Playground' },
  { id: 'states', title: 'States' },
  { id: 'usage', title: 'Usage' },
  { id: 'do-and-dont', title: "Do and don't" },
  { id: 'accessibility', title: 'Accessibility' },
  { id: 'built-on', title: 'Built on' },
  { id: 'added-beyond-figma', title: 'Added beyond Figma' },
  { id: 'api-reference', title: 'API reference' },
] as const satisfies readonly OutlineEntry[]

export const DOCS_PAGES: DocsPage[] = [
  { slug: 'overview', label: 'Overview', group: 'start', written: true, summary: 'What the system holds and how to use it.', outline: OVERVIEW_OUTLINE },
  { slug: 'colours', label: 'Colours', group: 'foundations', written: true, summary: 'Every colour token, light and dark, with its Figma name and value.', outline: COLOURS_OUTLINE, keywords: ['color', 'palette', 'tokens'] },
  { slug: 'typography', label: 'Typography', group: 'foundations', written: true, summary: 'Every text style, rendered, with its family, size, weight, line height and letter spacing.', outline: TYPOGRAPHY_OUTLINE, keywords: ['type', 'font', 'text styles', 'inter', 'dm mono', 'fallback'] },
  { slug: 'spacing', label: 'Spacing', group: 'foundations', written: true, summary: 'Every spacing token, with its name and value.', outline: SPACING_OUTLINE, keywords: ['space', 'padding', 'gap', 'margin', 'tokens'] },
  { slug: 'radius', label: 'Radius', group: 'foundations', written: true, summary: 'Every radius token, with its name and value.', outline: RADIUS_OUTLINE, keywords: ['corner', 'rounded', 'border radius', 'tokens'] },
  { slug: 'shadows', label: 'Shadows', group: 'foundations', written: true, summary: 'Every shadow, layer for layer, in light and dark.', outline: SHADOWS_OUTLINE, keywords: ['elevation', 'effects', 'box-shadow', 'focus ring', 'tokens'] },
  { slug: 'gradients', label: 'Gradients', group: 'foundations', written: true, summary: 'Every gradient paint style, fancy and linear, in light and dark.', outline: GRADIENTS_OUTLINE, keywords: ['fancy', 'linear', 'background', 'tokens'] },
  { slug: 'layout-grids', label: 'Layout grids', group: 'foundations', written: true, summary: 'The four 1440 layout grids: columns, gutters and the space for a sidebar.', outline: GRIDS_OUTLINE, keywords: ['grid', 'columns', 'gutter', 'layout', 'tokens'] },
  { slug: 'button', label: 'Button', group: 'components', written: true, summary: 'Runs an action: three kinds, four styles and four sizes, with or without icons.', outline: BUTTON_OUTLINE, keywords: ['buttons', 'action', 'submit', 'icon button', 'primary', 'neutral', 'error', 'filled', 'stroke', 'lighter', 'ghost'] },
  { slug: 'compact-button', label: 'Compact Button', group: 'components', written: true, summary: 'A small icon button, 24 or 20 px, for tight spots like closing a card or clearing a field.', outline: COMPACT_BUTTON_OUTLINE, keywords: ['compact', 'icon button', 'close', 'dismiss', 'small button', 'stroke', 'ghost', 'white', 'modifiable', 'full radius'] },
  { slug: 'link-button', label: 'Link Button', group: 'components', written: true, summary: 'A button that looks like a link, for going to a page or a small action beside text, as a real link when it goes to a page.', outline: LINK_BUTTON_OUTLINE, keywords: ['link', 'text button', 'hyperlink', 'anchor', 'underline', 'gray', 'black', 'primary', 'error', 'modifiable', 'view all', 'learn more'] },
  { slug: 'fancy-button', label: 'Fancy Button', group: 'components', written: true, summary: 'The Button with a fancy look, a soft sheen, an edge and a shadow, for the one action a page or dialog leads to.', outline: FANCY_BUTTON_OUTLINE, keywords: ['fancy', 'gradient', 'sheen', 'call to action', 'cta', 'main action', 'neutral', 'primary', 'destructive', 'basic'] },
  { slug: 'social-button', label: 'Social Button', group: 'components', written: true, summary: 'The Button for signing in with another service: the brand’s logo and a label, or the logo alone.', outline: SOCIAL_BUTTON_OUTLINE, keywords: ['social', 'sign in', 'login', 'oauth', 'brand', 'apple', 'x', 'twitter', 'google', 'facebook', 'linkedin', 'github', 'dropbox', 'filled', 'stroke', 'icon only'] },
  { slug: 'button-group', label: 'Button Group', group: 'components', written: true, summary: 'Buttons joined in one row, for a few related actions or options, like a toolbar or previous and next.', outline: BUTTON_GROUP_OUTLINE, keywords: ['button group', 'toolbar', 'joined buttons', 'toggle', 'pressed', 'active', 'menu', 'bold', 'italic', 'previous', 'next', 'pagination'] },
  { slug: 'avatar', label: 'Avatar', group: 'components', written: true, summary: 'A person’s picture, initials or a placeholder, in nine sizes, with a status in either corner.', outline: AVATAR_OUTLINE, keywords: ['avatar', 'profile', 'picture', 'photo', 'user', 'person', 'initials', 'memoji', 'illustration', 'status', 'online', 'offline', 'busy', 'away', 'verified', 'company'] },
  { slug: 'tag', label: 'Tag', group: 'components', written: true, summary: 'A short label for a filter, a choice, a person or a place, with an optional picture before it and a dismiss icon after it.', outline: TAG_OUTLINE, keywords: ['tag', 'chip', 'pill', 'label', 'filter', 'token', 'dismiss', 'remove', 'country', 'flag', 'brand', 'company', 'logo', 'avatar'] },
  { slug: 'label', label: 'Label', group: 'components', written: true, summary: 'The name above a field, with a required mark, a sublabel, an information mark and an action.', outline: LABEL_OUTLINE, keywords: ['label', 'field label', 'form', 'name', 'required', 'optional', 'sublabel', 'asterisk', 'help'] },
  { slug: 'hint-text', label: 'Hint Text', group: 'components', written: true, summary: 'The line under a field that helps fill it, or says what went wrong.', outline: HINT_TEXT_OUTLINE, keywords: ['hint', 'help text', 'description', 'helper', 'error message', 'validation', 'field', 'form'] },
  { slug: 'password-strength', label: 'Password Strength', group: 'components', written: true, summary: 'A meter under a password field: how strong it is, and which rules it meets.', outline: PASSWORD_STRENGTH_OUTLINE, keywords: ['password strength', 'password', 'strength', 'meter', 'rules', 'security', 'sign up', 'form'] },
  { slug: 'text-input', label: 'Text Input', group: 'components', written: true, summary: 'A one-line text field in three sizes, with icons, a part before or after the text, and its label and hint.', outline: TEXT_INPUT_OUTLINE, keywords: ['text input', 'input', 'text field', 'field', 'form', 'email', 'password', 'search', 'website', 'url', 'card', 'emoji', 'placeholder'] },
  { slug: 'character-counter', label: 'Character Counter', group: 'components', written: true, summary: 'How many characters a field holds against its limit, with the grip that resizes it.', outline: CHARACTER_COUNTER_OUTLINE, keywords: ['character counter', 'counter', 'characters', 'limit', 'max length', 'count', 'resize', 'text area'] },
  { slug: 'text-area', label: 'Text Area', group: 'components', written: true, summary: 'A text field for more than one line, with the Character Counter in its corner, and its label and hint.', outline: TEXT_AREA_OUTLINE, keywords: ['text area', 'textarea', 'multi-line', 'message', 'comment', 'description', 'note', 'field', 'form'] },
  { slug: 'tag-input', label: 'Tag Input', group: 'components', written: true, summary: 'A field that turns what you type into tags: press Enter to add one, Backspace or its cross to remove it.', outline: TAG_INPUT_OUTLINE, keywords: ['tag input', 'tags', 'token input', 'tokens', 'chips', 'keywords', 'labels', 'multi value', 'add tags', 'skills', 'topics'] },
  { slug: 'counter-input', label: 'Counter Input', group: 'components', written: true, summary: 'A number field with minus and plus buttons, for a quantity you step up or down.', outline: COUNTER_INPUT_OUTLINE, keywords: ['counter input', 'counter', 'number input', 'number', 'stepper', 'quantity', 'spin button', 'increment', 'decrement', 'plus', 'minus'] },
  { slug: 'digit-input', label: 'Digit Input', group: 'components', written: true, summary: 'One box per digit, for a one-time code like a sign-in or verification code.', outline: DIGIT_INPUT_OUTLINE, keywords: ['digit', 'otp', 'one-time code', 'one-time password', 'verification', 'pin', 'code', 'two-factor', '2fa'] },
  { slug: 'inline-input', label: 'Inline Input', group: 'components', written: true, summary: 'A field with no box, edited in place, with Save and Cancel while you edit.', outline: INLINE_INPUT_OUTLINE, keywords: ['inline', 'edit in place', 'editable', 'text field', 'input', 'rename', 'pencil', 'save', 'cancel'] },
  { slug: 'badge', label: 'Badge', group: 'components', written: true, summary: 'A short status word or count beside something, in ten colours, four styles and two sizes.', outline: BADGE_OUTLINE, keywords: ['badge', 'status', 'label', 'pill', 'count', 'number', 'new', 'beta', 'dot', 'indicator', 'chip'] },
  { slug: 'key-icon', label: 'Key Icon', group: 'components', written: true, summary: 'An icon in a coloured circle, to mark what a card, row or option is about.', outline: KEY_ICON_OUTLINE, keywords: ['key icon', 'icon', 'circle', 'tile', 'avatar icon', 'feature icon', 'card icon', 'symbol'] },
  { slug: 'payment-icon', label: 'Payment Icon', group: 'components', written: true, summary: 'Eight Key Icons for kinds of bill: water, gas, electricity, donation, internet, phone, rent and tax.', outline: PAYMENT_ICON_OUTLINE, keywords: ['payment icon', 'payment', 'bill', 'water', 'gas', 'electricity', 'donate', 'internet', 'phone', 'rent', 'tax', 'utility'] },
  { slug: 'checkbox', label: 'Checkbox', group: 'components', written: true, summary: 'A box people check or uncheck, in two sizes, with a mixed state for a partly checked list.', outline: CHECKBOX_OUTLINE, keywords: ['checkbox', 'check box', 'tick', 'check', 'select', 'multiple choice', 'indeterminate', 'mixed', 'select all', 'toggle', 'form'] },
  { slug: 'checkbox-label', label: 'Checkbox Label', group: 'components', written: true, summary: 'A Checkbox with its label, and an optional sublabel, badge, description and link, the box before or after the text.', outline: CHECKBOX_LABEL_OUTLINE, keywords: ['checkbox label', 'checkbox', 'label', 'agree', 'terms', 'consent', 'remember me', 'option', 'description', 'sublabel', 'badge', 'flip', 'settings'] },
  { slug: 'checkbox-card', label: 'Checkbox Card', group: 'components', written: true, summary: 'A card people check, pressable all over, with an icon, a person or a logo beside its label.', outline: CHECKBOX_CARD_OUTLINE, keywords: ['checkbox card', 'checkbox', 'card', 'choice card', 'option card', 'selectable card', 'multi-select', 'avatar', 'icon', 'payment', 'brand', 'company', 'logo', 'description', 'badge'] },
  { slug: 'radio', label: 'Radio', group: 'components', written: true, summary: 'A round button for picking one option from a list; picking another clears it.', outline: RADIO_OUTLINE, keywords: ['radio', 'radio button', 'option', 'choose one', 'single choice', 'select', 'group', 'radio group', 'form', 'plan'] },
  { slug: 'radio-label', label: 'Radio Label', group: 'components', written: true, summary: 'A Radio with its label, and an optional sublabel, badge, description and link, the radio before or after the text.', outline: RADIO_LABEL_OUTLINE, keywords: ['radio label', 'radio', 'radio button', 'label', 'option', 'choose one', 'single choice', 'description', 'sublabel', 'badge', 'flip', 'settings', 'preference'] },
  { slug: 'radio-card', label: 'Radio Card', group: 'components', written: true, summary: 'A card people choose one of, pressable all over, with an icon, a person or a logo beside its label.', outline: RADIO_CARD_OUTLINE, keywords: ['radio card', 'radio', 'radio button', 'card', 'choice card', 'option card', 'selectable card', 'choose one', 'single choice', 'avatar', 'icon', 'payment', 'brand', 'company', 'logo', 'description', 'badge', 'plan', 'delivery'] },
  { slug: 'switch', label: 'Switch', group: 'components', written: true, summary: 'A setting people turn on or off, which takes effect at once.', outline: SWITCH_OUTLINE, keywords: ['switch', 'toggle', 'on', 'off', 'setting', 'preference', 'enable', 'disable', 'dark mode', 'notifications'] },
  { slug: 'dropdown-items', label: 'Dropdown Items', group: 'components', written: true, summary: 'The rows of a select’s list, with a search row on top and small print under it.', outline: DROPDOWN_ITEMS_OUTLINE, keywords: ['dropdown', 'dropdown items', 'option', 'options', 'list', 'select', 'listbox', 'menu item', 'row', 'search', 'multi-select', 'checkbox', 'country', 'avatar', 'logo'] },
  { slug: 'inline-select', label: 'Inline Select', group: 'components', written: true, summary: 'A select with no box that sits in a line of text, like a currency or a language.', outline: INLINE_SELECT_OUTLINE, keywords: ['inline select', 'select', 'dropdown', 'picker', 'currency', 'language', 'country', 'locale', 'chevron', 'inline'] },
  { slug: 'content-divider', label: 'Content Divider', group: 'components', written: true, summary: 'A line, a few words or a button between parts of a page, a list or a form, in nine types.', outline: CONTENT_DIVIDER_OUTLINE, keywords: ['content divider', 'divider', 'separator', 'line', 'rule', 'hr', 'or', 'section', 'heading', 'list heading', 'spacing', 'add'] },
  { slug: 'finance-banking-login', label: 'Finance & Banking login', group: 'examples', written: true, summary: 'A login page for a bank, Apex Financial, built from the AlignUI components, in light and dark.', outline: [], keywords: ['example', 'login', 'log in', 'sign in', 'finance', 'banking', 'bank', 'apex', 'page', 'screen', 'form', 'dark mode'] },
  { slug: 'component-page-template', label: 'Component page template', group: 'contributing', written: true, summary: 'The sections every component page has, in order.', outline: TEMPLATE_OUTLINE, keywords: ['template', 'writing'] },
]

export const pageBySlug = (slug: string) => DOCS_PAGES.find((p) => p.slug === slug)
