import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { hrefFor, onLinkClick } from '../route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../docs-parts.tsx'
import { jsxAttr } from '../playground-code.ts'
import { Button } from '../../../components/ui/Button.tsx'
import { HintText } from '../../../components/ui/HintText.tsx'
import { Label } from '../../../components/ui/Label.tsx'
import { PasswordTextInput, TextInput, TextInputField, TextInputPicture, type TextInputPictureState, type TextInputSize } from '../../../components/ui/TextInput.tsx'
import { BankCardIcon, CopyIcon, EmotionIcon, EyeIcon, InfoCustomIcon, InformationIcon, LinksIcon, LockIcon, MailIcon, SearchIcon, UserIcon } from '../field-docs/field-icons.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { CardPlaceholder, EyeOffIcon, Mastercard, SleepingFace } from './sample-pictures.tsx'
import './text-input-page.css'

/* Sample content, in one place. Figma: "Text Input [1.1]" (266:5251), Base Components › Text Input. */
type TypeId = 'basic' | 'email' | 'card' | 'website' | 'search' | 'password' | 'button' | 'emoji'
type TypeSpec = {
  value: TypeId
  label: string
  /** The Figma variant's own name. */
  figma: string
  field: string
  placeholder: string
  filled: string
  note: string
  icon?: () => ReactNode
  iconName?: string
}
const TYPES: TypeSpec[] = [
  { value: 'basic', label: 'Basic', figma: '📂 Basic', field: 'Full name', placeholder: 'James Brown', filled: 'Emma Wright', icon: UserIcon, iconName: 'UserIcon', note: 'Any short text, with an icon that says what goes in it.' },
  { value: 'email', label: 'Email', figma: '💌 Email', field: 'Email address', placeholder: 'hello@alignui.com', filled: 'emma@apex.com', icon: MailIcon, iconName: 'MailIcon', note: 'An email address: type="email" brings the email keyboard on phones and the browser checks the format.' },
  { value: 'card', label: 'Card', figma: '💳 Card', field: 'Card number', placeholder: '0000 0000 0000 0000', filled: '5412 7534 1234 5678', icon: BankCardIcon, iconName: 'BankCardIcon', note: 'A card number, with the card’s picture at the end: a grey card until you know its brand.' },
  { value: 'website', label: 'Website', figma: '🌐 Website', field: 'Website', placeholder: 'www.example.com', filled: 'www.alignui.com', note: 'An address after a fixed start, like “https://”, in its own part. Pressing the part focuses the text.' },
  { value: 'search', label: 'Search', figma: '🔍 Search', field: 'Search', placeholder: 'Search...', filled: 'Invoices', icon: SearchIcon, iconName: 'SearchIcon', note: 'A search, with the key that focuses it shown at the end.' },
  { value: 'password', label: 'Password', figma: '🔒 Password', field: 'Password', placeholder: '••••••••••', filled: '••••••••••', icon: LockIcon, iconName: 'LockIcon', note: 'A password, with a button that shows and hides it. Its strength meter comes with Password Strength.' },
  { value: 'button', label: 'Button', figma: '🔘 Button', field: 'Share link', placeholder: 'www.example.com', filled: 'alignui.com/s/8f2k', icon: LinksIcon, iconName: 'LinksIcon', note: 'A value with an action beside it in its own part, like a link and a Copy button.' },
  { value: 'emoji', label: 'Emoji', figma: '🙂 Emoji', field: 'Status', placeholder: 'Type or select an emoji...', filled: 'Sleepy', icon: EmotionIcon, iconName: 'EmotionIcon', note: 'A short text led by an emoji: the emoji someone picked takes the icon’s place.' },
]
const typeOf = (id: TypeId) => TYPES.find((t) => t.value === id)!

const SIZES: { value: TextInputSize; label: string; px: number }[] = [
  { value: 'medium', label: 'Medium', px: 40 },
  { value: 'small', label: 'Small', px: 36 },
  { value: 'x-small', label: 'X-Small', px: 32 },
]
const STATES: { value: TextInputPictureState; label: string }[] = [
  { value: 'placeholder', label: 'Placeholder' },
  { value: 'hover', label: 'Hover' },
  { value: 'focus', label: 'Focus' },
  { value: 'filled', label: 'Filled' },
  { value: 'disabled', label: 'Disabled' },
  { value: 'error', label: 'Error' },
]
const HINT = 'This is a hint text to help user.'
/** The Search sample's shortcut. Figma shows ⌘1, which browsers keep for their own tabs, and the docs search has ⌘K, so the live sample uses /. */
const SHORTCUT = { shown: '/', keys: '/' }

/** The Button type's action: copy the value, then say so. */
function CopyAction({ size, value, disabled }: { size: TextInputSize; value: () => string; disabled?: boolean }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setDone(false), 1600)
    return () => clearTimeout(t)
  }, [done])
  return (
    <>
      <Button kind="neutral" variant="ghost" size={size} icon={<CopyIcon />} aria-label="Copy link" disabled={disabled} onClick={() => navigator.clipboard?.writeText(value()).then(() => setDone(true), () => undefined)} />
      <span className="ds-visually-hidden" role="status">{done ? 'Link copied.' : ''}</span>
    </>
  )
}

/** One live Text Input of a type, as an app would write it. `value` makes it controlled (the Card's picture follows it). */
function LiveInput({ type, size = 'medium', placeholder, disabled, leading = true, trailingIcon, defaultValue, label }: { type: TypeId; size?: TextInputSize; placeholder?: string; disabled?: boolean; leading?: boolean; trailingIcon?: boolean; defaultValue?: string; /** Its name when no Label names it. */ label?: string }) {
  const spec = { ...typeOf(type), ...(placeholder ? { placeholder } : {}) }
  const [value, setValue] = useState(defaultValue ?? '')
  const input = useRef<HTMLInputElement>(null)
  const icon = leading && spec.icon ? <spec.icon /> : undefined
  const info = trailingIcon ? <InfoCustomIcon /> : undefined
  const common = { size, placeholder: spec.placeholder, autoComplete: 'off', 'aria-label': label }
  if (type === 'password') return <PasswordTextInput size={size} leadingIcon={icon} placeholder={spec.placeholder} disabled={disabled} defaultValue={defaultValue} autoComplete="new-password" aria-label={label} hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />} />
  if (type === 'email') return <TextInput {...common} type="email" leadingIcon={icon} trailingIcon={info} defaultValue={defaultValue} />
  if (type === 'card') return <TextInput {...common} inputMode="numeric" leadingIcon={icon} value={value} onValueChange={(v) => setValue(v)} trailing={value ? <Mastercard /> : <CardPlaceholder />} />
  if (type === 'website') return <TextInput {...common} inputMode="url" prefix="https://" trailingIcon={info} defaultValue={defaultValue} />
  if (type === 'search') return <SearchInput size={size} leading={icon} placeholder={spec.placeholder} defaultValue={defaultValue} />
  if (type === 'button') return <TextInput {...common} ref={input} leadingIcon={icon} trailingIcon={info} defaultValue={defaultValue} suffix={<CopyAction size={size} disabled={disabled} value={() => input.current?.value ?? ''} />} />
  if (type === 'emoji') return <TextInput {...common} leadingIcon={value ? <SleepingFace /> : icon} value={value} onValueChange={(v) => setValue(v)} trailingIcon={info} />
  return <TextInput {...common} leadingIcon={icon} trailingIcon={info} defaultValue={defaultValue} />
}

/** Search, with its shortcut bound on this page: / focuses it, unless you are typing somewhere. */
function SearchInput({ size, leading, placeholder, defaultValue }: { size: TextInputSize; leading?: ReactNode; placeholder: string; defaultValue?: string }) {
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')
      const first = document.querySelector('input[aria-keyshortcuts="/"]') === input.current
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !typing && first) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return <TextInput ref={input} size={size} type="search" leadingIcon={leading} placeholder={placeholder} shortcut={SHORTCUT.shown} aria-keyshortcuts={SHORTCUT.keys} defaultValue={defaultValue} autoComplete="off" />
}

/** A picture of a type in a state, for the docs' tables: the Figma variant, as spans. */
function Picture({ type, size = 'medium', state }: { type: TypeId; size?: TextInputSize; state: TextInputPictureState }) {
  const spec = typeOf(type)
  const filled = state === 'filled' || state === 'focus' || state === 'error' || state === 'error-focus'
  const icon = type === 'emoji' && filled ? <SleepingFace /> : spec.icon ? <spec.icon /> : undefined
  const text = filled ? spec.filled : spec.placeholder
  if (type === 'website') return <TextInputPicture size={size} state={state} prefix="https://" text={text} />
  if (type === 'card') return <TextInputPicture size={size} state={state} leadingIcon={icon} trailing={filled || state === 'disabled' ? <Mastercard /> : <CardPlaceholder />} text={text} />
  if (type === 'search') return <TextInputPicture size={size} state={state} leadingIcon={icon} shortcut="⌘1" text={text} />
  if (type === 'password') return <TextInputPicture size={size} state={state} leadingIcon={icon} trailingIcon={<EyeIcon />} text={text} />
  if (type === 'button') return <TextInputPicture size={size} state={state} leadingIcon={icon} suffix={<span className="al-button" data-kind="neutral" data-variant="ghost" data-size={size} data-icon-only="" data-disabled={state === 'disabled' ? '' : undefined}><span className="al-button-icon" aria-hidden="true"><CopyIcon /></span></span>} text={text} />
  return <TextInputPicture size={size} state={state} leadingIcon={icon} text={text} />
}

/** What the Playground shows when it opens: Figma's own defaults (Basic, Medium, Label and Hint on, Left Icon on, Right Icon off). */
const START = { type: 'basic' as TypeId, size: 'medium' as TextInputSize, label: true, hint: true, leading: true, trailingIcon: false, error: false, disabled: false, placeholder: '' }
type Props = typeof START

function codeOf(p: Props) {
  const spec = typeOf(p.type)
  const placeholder = p.placeholder.trim() || spec.placeholder
  const size = p.size !== 'medium' ? ` size="${p.size}"` : ''
  const icon = p.leading && spec.iconName ? ` leadingIcon={<${spec.iconName} />}` : ''
  const info = p.trailingIcon && !['card', 'search', 'password'].includes(p.type) ? ' trailingIcon={<InfoCustomIcon />}' : ''
  const ph = ` placeholder=${jsxAttr(placeholder)}`
  const control =
    p.type === 'password'
      ? `<PasswordTextInput${size}${icon}${ph} autoComplete="new-password" hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />} />`
      : p.type === 'card'
        ? `<TextInput${size}${icon}${ph} inputMode="numeric" autoComplete="cc-number" value={number} onValueChange={setNumber} trailing={number ? <CardBrand number={number} /> : <CardPlaceholder />} />`
        : p.type === 'website'
          ? `<TextInput${size} prefix="https://"${info}${ph} inputMode="url" />`
          : p.type === 'search'
            ? `<TextInput${size} type="search"${icon}${ph} shortcut="${SHORTCUT.shown}" aria-keyshortcuts="${SHORTCUT.keys}" />`
            : p.type === 'button'
              ? `<TextInput${size}${icon}${info}${ph} suffix={<Button kind="neutral" variant="ghost"${size} icon={<CopyIcon />} aria-label="Copy link" onClick={copy} />} />`
              : p.type === 'emoji'
                ? `<TextInput${size} leadingIcon={emoji ?? <EmotionIcon />}${info}${ph} />`
                : `<TextInput${size}${p.type === 'email' ? ' type="email"' : ''}${icon}${info}${ph} />`
  const names = [p.type === 'password' ? 'PasswordTextInput' : 'TextInput', 'TextInputField'].join(', ')
  const imports = [
    `import { ${names} } from '@/components/ui/TextInput'`,
    p.label && `import { Label } from '@/components/ui/Label'`,
    p.hint && `import { HintText } from '@/components/ui/HintText'`,
    p.type === 'button' && `import { Button } from '@/components/ui/Button'`,
  ].filter(Boolean)
  const notes = [`// Icons stand for your own icon components (AlignUI’s icons are Remix Icon).`, p.type === 'card' && '// CardPlaceholder and CardBrand stand for your own card pictures, 32 × 24.', p.type === 'card' && '// number and setNumber are your own state, the card number as typed.', p.type === 'button' && '// copy stands for your own handler: copy the link, then say so.', p.type === 'emoji' && '// emoji is the one people picked, your own state; EmotionIcon shows until then.', p.type === 'search' && '// Bind the shortcut in your app: it is shown, not listened for.'].filter(Boolean)
  const field = [`<TextInputField name="${p.type}"${p.error ? ' invalid' : ''}${p.disabled ? ' disabled' : ''}>`, p.label && `  <Label>${spec.field}</Label>`, `  ${control}`, p.hint && `  <HintText icon={<InformationIcon />}>${HINT}</HintText>`, '</TextInputField>'].filter(Boolean)
  return `${imports.join('\n')}\n\n${notes.join('\n')}\n${field.join('\n')}`
}

function TextInputPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const spec = typeOf(p.type)
  return (
    <Playground
      label="Text Input playground"
      live={
        <TextInputField key={`${p.type}-${p.placeholder}`} name={`playground-${p.type}`} invalid={p.error ? true : undefined} disabled={p.disabled} className="tin-field">
          {p.label && <Label>{spec.field}</Label>}
          <LiveInput type={p.type} size={p.size} placeholder={p.placeholder.trim() || undefined} disabled={p.disabled} leading={p.leading} trailingIcon={p.trailingIcon && !['card', 'search', 'password'].includes(p.type)} />
          {p.hint && <HintText icon={<InformationIcon />}>{HINT}</HintText>}
        </TextInputField>
      }
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={TYPES.map((t) => ({ value: t.value, label: t.label }))} onChange={set('type')} />
          <PlaygroundSelect label="Size" value={p.size} options={SIZES.map((s) => ({ value: s.value, label: `${s.label} (${s.px})` }))} onChange={set('size')} />
          <PlaygroundText label="Placeholder" value={p.placeholder} placeholder={spec.placeholder} onChange={set('placeholder')} />
          <PlaygroundSwitch label="Label" checked={p.label} onChange={set('label')} />
          <PlaygroundSwitch label="Hint Text" checked={p.hint} onChange={set('hint')} />
          <PlaygroundSwitch label="Leading icon" checked={p.leading} onChange={set('leading')} />
          <PlaygroundSwitch label="Trailing icon" checked={p.trailingIcon} onChange={set('trailingIcon')} />
          <PlaygroundSwitch label="Error" checked={p.error} onChange={set('error')} />
          <PlaygroundSwitch label="Disabled" checked={p.disabled} onChange={set('disabled')} />
        </>
      }
    />
  )
}

/** Every state of one type, in all three sizes, as the Figma component set lays them out. */
function StateTable() {
  const [type, setType] = useState<TypeId>('basic')
  const spec = typeOf(type)
  return (
    <div className="tin-matrix">
      <div className="tin-matrix-head">
        <p id="tin-type-label">Table type</p>
        <SegmentedControl className="tin-type" aria-labelledby="tin-type-label" value={type} onValueChange={(v) => setType(v as TypeId)}>
          <SegmentedControlIndicator />
          {TYPES.map((t) => (
            <SegmentedControlItem key={t.value} value={t.value}>{t.label}</SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <table className="tin-table">
        <caption className="ds-visually-hidden">Text Input, {spec.label}, every state in every size</caption>
        <thead>
          <tr>
            <td />
            {SIZES.map((s) => <th key={s.value} scope="col">{s.label} ({s.px})</th>)}
          </tr>
        </thead>
        <tbody>
          {STATES.map((st) => (
            <tr key={st.value}>
              <th scope="row">{st.label}</th>
              {SIZES.map((s) => (
                <td key={s.value} data-label={`${s.label} (${s.px})`}>
                  <span className="tin-picture" role="img" aria-label={`${spec.label}, ${s.label}, ${st.label.toLowerCase()}`}>
                    <Picture type={type} size={s.value} state={st.value} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Each type, live, with its label and hint, as Figma's Placeholder variant at Medium. */
function TypeGallery() {
  return (
    <ul className="tin-types">
      {TYPES.map((t) => (
        <li key={t.value}>
          <div className="dp-stage" data-size="small">
            <TextInputField name={`type-${t.value}`} className="tin-field">
              <Label>{t.field}</Label>
              <LiveInput type={t.value} />
            </TextInputField>
          </div>
          <b>{t.label}</b>
          <span>{t.note}</span>
        </li>
      ))}
    </ul>
  )
}

const LATER: { name: string; figma: string; waits: string; place: string }[] = [
  { name: 'Phone', figma: '📞 Phone', waits: 'Compact Select for Input (no. 34): the country and its dialling code before the number.', place: 'prefix, as the Website type’s “https://”' },
  { name: 'Amount', figma: '💰 Amount', waits: 'Compact Select for Input (no. 34): the currency after the amount.', place: 'suffix, as the Button type’s Button' },
  { name: 'Dropdown', figma: '🔽 Dropdown', waits: 'Inline Select (no. 35): a choice inside the box after the text, like “can view”.', place: 'trailing, as the Card type’s picture' },
  { name: 'Date', figma: '📅 Date', waits: 'Date Picker (no. 55): the calendar it opens.', place: 'the box as it is, with a calendar icon' },
]

function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <>
      <span className="al-text-input" data-size="medium" data-check="edge" data-what="Edge, at rest" data-token="stroke/soft-200" data-on={on}>
        <span className="al-text-input-part">
          <span className="al-text-input-icon" data-check="icon" data-what="Icon, empty" data-token="icon/soft-400" data-on="bg/white-0"><UserIcon /></span>
          <span className="al-text-input-control" data-shows="placeholder" data-check="text" data-what="Placeholder" data-token="text/soft-400" data-on="bg/white-0">Aa</span>
        </span>
      </span>
      <span className="al-text-input" data-size="medium" data-filled="">
        <span className="al-text-input-part">
          <span className="al-text-input-icon" data-check="icon" data-what="Icon, filled" data-token="icon/sub-600" data-on="bg/white-0"><UserIcon /></span>
          <span className="al-text-input-control" data-shows="value" data-check="text" data-what="Text" data-token="text/strong-950" data-on="bg/white-0">Aa</span>
          <kbd className="al-text-input-shortcut" data-check="text" data-what="Shortcut" data-token="text/soft-400" data-on="bg/white-0">⌘1</kbd>
        </span>
      </span>
      <span className="al-text-input" data-size="medium" data-preview="hover">
        <span className="al-text-input-part">
          <span className="al-text-input-control" data-shows="placeholder" data-check="text" data-what="Placeholder, hover" data-token="text/sub-600" data-on="bg/weak-50">Aa</span>
        </span>
      </span>
      <span className="al-text-input" data-size="medium" data-prefix="">
        <span className="al-text-input-addon" data-side="start" data-check="text" data-what="Part text, empty" data-token="text/soft-400" data-on="bg/white-0">https://</span>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="placeholder">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-preview="focus" data-check="ring" data-what="Focus ring" data-token="alpha/slate/alpha-16" data-on={on}>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-preview="focus" data-invalid="" data-check="ring" data-what="Focus ring, error" data-token="alpha/red/alpha-10" data-on={on}>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-prefix="" data-invalid="" data-check="ring" data-what="Focus ring, error" data-token="alpha/red/alpha-10" data-on={on}>
        <span className="al-text-input-addon" data-side="start">https://</span>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-prefix="" data-preview="focus" data-invalid="" data-check="ring" data-what="Focus ring, error with a part" data-token="state/error/base" data-on={on}>
        <span className="al-text-input-addon" data-side="start">https://</span>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-preview="focus" data-check="edge" data-what="Edge, focus" data-token="stroke/strong-950" data-on={on}>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
      <span className="al-text-input" data-size="medium" data-invalid="" data-check="edge" data-what="Edge, error" data-token="state/error/base" data-on={on}>
        <span className="al-text-input-part"><span className="al-text-input-control" data-shows="value">Aa</span></span>
      </span>
    </>
  )
}


export function TextInputPage() {
  return (
    <article className="dp-page tin-page">
      <DocsPageHeader title="Text Input" lede="A one-line text field: eight types live, three sizes, an icon on either side, a part before or after the text, and the Label and Hint Text around it. It looks like AlignUI and behaves like UI SDK's Input in a Field; the Password type is UI SDK's Password Input.">
        <CodeBlock code="import { PasswordTextInput, TextInput, TextInputField } from '@/components/ui/TextInput'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a type and a size, change the placeholder, turn the label, the hint and the icons on or off, and mark it in error or disabled. The code under it follows what you pick; type in it to try it.">
        <TextInputPlayground />
      </DocsSection>

      <DocsSection id="types" title="Types" lede="Figma's twelve types: eight are here, live, each with its label. Four hold components built later; the Text Input already has the place each one goes.">
        <TypeGallery />
        <div className="dp-example" id="later-types">
          <h3>Types that come later</h3>
          <p>Each of these holds a component from a later group, so it is finished when that component is built. The Text Input's look and states are the same; only what sits in it waits.</p>
          <SpecTable
            caption="Text Input types that come later"
            columns={['Type', 'Waits for', 'Its place in the Text Input']}
            rows={LATER.map((l) => [<span>{l.name}<span className="tin-figma-name"> · Figma: {l.figma}</span></span>, l.waits, <code>{l.place}</code>])}
          />
        </div>
      </DocsSection>

      <DocsSection id="states" title="States" lede="Every state, live, then every type in every state and size, laid out as the Figma component set is.">
        <StateGrid
          states={[
            { name: 'Placeholder', how: 'Empty, as it first renders.', specimen: <div className="tin-field"><LiveInput type="basic" label="Full name, placeholder" /></div> },
            { name: 'Hover', how: 'Point at it with a mouse: it fills grey.', specimen: <div className="tin-field"><LiveInput type="basic" label="Full name, hover" /></div> },
            { name: 'Focus', how: 'Click it or Tab to it: a dark edge and a ring.', specimen: <div className="tin-field"><LiveInput type="basic" label="Full name, focus" /></div> },
            { name: 'Filled', how: 'Type in it: the icon darkens.', specimen: <div className="tin-field"><LiveInput type="basic" label="Full name, filled" defaultValue="Emma Wright" /></div> },
            { name: 'Disabled', how: 'Disable its field: grey, and Tab skips it.', specimen: <TextInputField name="state-disabled" disabled className="tin-field"><LiveInput type="basic" label="Full name, disabled" /></TextInputField> },
            { name: 'Error', how: 'Mark its field invalid, or submit it wrong: a red edge.', specimen: <TextInputField name="state-error" invalid className="tin-field"><LiveInput type="basic" label="Full name, error" defaultValue="Emma Wright" /></TextInputField> },
          ]}
        />
        <div className="dp-example" id="state-table">
          <h3>Every type in every state</h3>
          <p>Pictures of each state, so hover and focus show without pointing or typing, in the three sizes. Pick a type to see it in all of them. The pictures use Figma's own Search shortcut, ⌘1.</p>
          <StateTable />
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, which type and size to pick, and what to use instead.">
        <dl className="tin-pick">
          {TYPES.map((t) => (
            <div key={t.value}>
              <dt>{t.label}</dt>
              <dd>{t.note}</dd>
            </div>
          ))}
          <div>
            <dt>Sizes</dt>
            <dd>Medium (40) in forms, Small (36) in dense forms and side panels, X-Small (32) in toolbars and filters. Keep one size across a form. The text is the same size in all three.</dd>
          </div>
          <div>
            <dt>Label and hint</dt>
            <dd>Wrap it in a TextInputField with a <a href={hrefFor('label')} onClick={onLinkClick}>Label</a> above and a <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a> under it. The field ties them to the text; its invalid reaches all three, and its disabled the text and the Hint Text (the Label stays Normal, as Figma draws it).</dd>
          </div>
        </dl>
        <UsageLists
          use={['Ask for one line of text: a name, an email address, a link, a search.', 'Show a short value people may copy or change, with an action beside it.']}
          avoid={['Ask for more than one line: use a Text Area.', 'Pick from a list: use a Select.', 'Ask for a number with steps: use the Counter Input.', 'Ask for a code of single digits: use the Digit Input.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-label" className="tin-field">
                  <Label>Email address</Label>
                  <TextInput type="email" leadingIcon={<MailIcon />} placeholder="hello@alignui.com" autoComplete="off" />
                </TextInputField>
              ),
              text: 'Name every field with a Label above it. The placeholder is an example, not the name.',
            },
            {
              tone: 'dont',
              specimen: (
                <div className="tin-field">
                  <TextInput type="email" leadingIcon={<MailIcon />} placeholder="Email address" aria-label="Email address" autoComplete="off" />
                </div>
              ),
              text: 'Use the placeholder as the label. It disappears as people type, and its grey is hard to read.',
            },
            {
              tone: 'do',
              specimen: (
                <TextInputField name="do-type" className="tin-field">
                  <Label>Website</Label>
                  <TextInput prefix="https://" inputMode="url" placeholder="www.example.com" autoComplete="off" />
                </TextInputField>
              ),
              text: 'Put a fixed start, like “https://”, in its own part, so people type only what is theirs.',
            },
            {
              tone: 'dont',
              specimen: (
                <TextInputField name="dont-type" className="tin-field">
                  <Label>Website</Label>
                  <TextInput inputMode="url" placeholder="https://www.example.com" autoComplete="off" />
                </TextInputField>
              ),
              text: 'Leave people to type the fixed start themselves, where it is easily typed wrong.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="The keys it answers to, what a screen reader hears, its size, and the colour pairs below AA.">
        <SpecTable
          caption="Text Input keyboard"
          columns={['Key', 'Does']}
          rows={[
            [<kbd>Tab</kbd>, 'Moves focus to the text, then to its Button or its show-and-hide button. A disabled one is skipped.'],
            [<span>Typing</span>, 'Enters text. Enter in a form submits it.'],
            [<span><kbd>Space</kbd> or <kbd>Enter</kbd></span>, 'On the Password type’s eye: shows or hides the password, and focus stays where it was. On the Button type’s Button: presses it.'],
            [<kbd>/</kbd>, 'On this page: focuses the first Search sample, unless you are typing. Shortcuts are yours to bind; the Text Input only shows one.'],
          ]}
        />
        <ul className="tin-notes">
          <li>Its Label is its name and its Hint Text its description, through the field. On its own, give it an aria-label.</li>
          <li>The icons, the shortcut and the card picture are hidden from screen readers. A part before the text, like “https://”, is not part of the value: say it in the label or the hint if it matters.</li>
          <li>An error marks it invalid, and its message is read with it (see <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a>). The red edge is never the only sign.</li>
          <li>Focus always shows. A field in error adds the red focus ring when you type in it; Website and Button, which Figma draws with that ring at rest, turn its outer band solid red instead (over 3:1), so focus never shows by the caret alone.</li>
          <li>The Password type's eye is a button named “Show password” that says whether it is pressed. The password hides again when its form is sent.</li>
          <li>Medium, Small and X-Small are 40, 36 and 32 px tall, over the 24 px WCAG 2.2 asks for (2.5.8). Pressing anywhere in the box focuses the text.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA: 4.5:1 for text, the placeholder and the part's text (1.4.3); 3:1 for the icons, the box's edge and the focus ring (1.4.11). Disabled is left out: WCAG asks no contrast of a control that can't be used. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Text Input" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="tin-built">
          <p>
            <b>UI SDK's Input in an InputGroup</b> (<code>@ui-sdk/react/input</code>), inside UI SDK's Field (<code>@ui-sdk/react/field</code>). The Password type is <b>UI SDK's Password Input</b> (<code>@ui-sdk/react/password-input</code>). Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>A native text field.</b> It renders an <code>&lt;input&gt;</code>: type, inputMode, autoComplete, required and pattern work as they always do, and so does autofill.</li>
            <li><b>Pressing the box focuses it.</b> The group around the text, its icons and its parts, sends a press to the text.</li>
            <li><b>Joins its field.</b> The field's Label names it, its Hint Text describes it, its disabled and invalid reach it, and its errors show after a submit. A disabled field greys the text and the Hint Text and leaves the Label Normal, as Figma draws it.</li>
            <li><b>Show and hide a password.</b> The eye switches the text between hidden and shown, keeps the caret where it was, and hides it again when the form is sent.</li>
            <li><b>Default or controlled.</b> <code>defaultValue</code> to start, or <code>value</code> with <code>onValueChange</code>.</li>
            <li><b>Readable by agents.</b> In development it joins UI SDK's agent bridge by its label, so an agent can find it and fill it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> the box, its sizes, its states, the icons, the shortcut, the picture and the parts before and after, from the AlignUI tokens. The Button type's action is the AlignUI <a href={hrefFor('button')} onClick={onLinkClick}>Button</a>. Things the Figma file doesn't draw are listed under <a href={hrefFor('text-input', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Text Input does that the AlignUI Figma file doesn't draw or do, what each looks like here, and how to see it.">
        <ul className="tin-added">
          <li>
            <div className="dp-stage" data-size="small"><span className="tin-picture" role="img" aria-label="Basic, in error, with focus"><Picture type="basic" state="error-focus" /></span></div>
            <div>
              <h3>Error while typing</h3>
              <p>Figma draws Error and Focus apart. Typing in a one-box field in error (Basic, Email, Card, Search, Password, Emoji) keeps its red edge and adds the red focus ring, as the Button's error focus, so it still says something is wrong while people fix it.</p>
              <p className="tin-added-how">Type in the Error sample under States to see it.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small"><span className="tin-picture" role="img" aria-label="Website, in error, with focus"><Picture type="website" state="error-focus" /></span></div>
            <div>
              <h3>Error while typing, with a part</h3>
              <p>Figma draws a box with a part (Website, Button) in error with the red focus ring already on, at rest, so focus there would show only by the caret. Here it keeps Figma's look at rest, and while you type in it the ring's outer band turns solid red (state/error/base), in the Button's error focus shape, so focus always shows.</p>
              <p className="tin-added-how">Pick Website or Button and Error in the Playground, then Tab into the text.</p>
            </div>
          </li>
          <li>
            <div className="dp-stage" data-size="small">
              <div className="tin-field">
                <PasswordTextInput leadingIcon={<LockIcon />} placeholder="••••••••••" defaultValue="hunter-42" autoComplete="off" aria-label="Password" hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />} />
              </div>
            </div>
            <div>
              <h3>The Password eye, shown and focused</h3>
              <p>Figma draws the eye closed only. While the password shows, the eye is struck through, so it says which way it is; and keyboard focus on it shows the Button's neutral focus ring. The file has no eye-off icon, so this is eye-line with a stroke across it until the icons arrive.</p>
              <p className="tin-added-how">Press the eye, then Tab to it.</p>
            </div>
          </li>
          <li className="tin-added-text">
            <div>
              <h3>Hover on a mouse only</h3>
              <p>The hover look shows only on devices with a mouse, as the Button's, so on a phone a tapped field doesn't stay grey. UI SDK shows hover on every device.</p>
            </div>
          </li>
          <li className="tin-added-text">
            <div>
              <h3>Forced colours</h3>
              <p>The focus ring is drawn as a shadow, and forced colours (Windows contrast themes) remove shadows. So there a focused field gets an outline in the system's colours instead.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does. TextInput takes every prop of UI SDK's Input too, like type, placeholder, value and onValueChange.">
        <SpecTable
          caption="Text Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>size</code>, <code>"medium" | "small" | "x-small"</code>, 'The size: 40, 36 or 32 px tall. Figma: Size. Default "medium".'],
            [<code>leadingIcon</code>, <code>ReactNode</code>, 'A 20 px icon before the text, or the emoji picked on the Emoji type. Figma: Left Icon and Pick Left.'],
            [<code>trailingIcon</code>, <code>ReactNode</code>, 'A 20 px icon after the text, hidden from screen readers. Figma: Right Icon and Pick Right.'],
            [<code>trailing</code>, <code>ReactNode</code>, 'A picture at the end, like the card’s brand on the Card type (32 × 24). Figma: Card Provider.'],
            [<code>shortcut</code>, <code>string</code>, <>A key shown at the end, like “⌘1” on the Search type. Shown only: bind it yourself, and set <code>aria-keyshortcuts</code>. Figma: Shortcut.</>],
            [<code>prefix</code>, <code>ReactNode</code>, 'A part before the text with a line between, like “https://” on the Website type.'],
            [<code>suffix</code>, <code>ReactNode</code>, 'A part after the text with a line between, like a Button on the Button type.'],
            [<code>disabled</code>, <code>boolean</code>, 'Stops typing and leaves the tab order. Inside a field, disable the field instead.'],
            [<code>className</code>, <code>string</code>, 'A class for the box.'],
          ]}
        />
        <SpecTable
          caption="Password Text Input props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>hiddenIcon</code>, <code>ReactNode</code>, 'The eye while the password is hidden. Figma: eye-line. Required.'],
            [<code>shownIcon</code>, <code>ReactNode</code>, 'The eye while it shows. Required.'],
            [<code>showLabel</code>, <code>string</code>, 'The eye’s name. Default “Show password”; its pressed state says whether it shows.'],
            [<code>size</code>, <code>"medium" | "small" | "x-small"</code>, 'As TextInput.'],
            [<code>leadingIcon</code>, <code>ReactNode</code>, 'As TextInput: Figma draws lock-2-line.'],
            [<code>name</code>, <code>string</code>, 'With required, disabled, autoComplete, value and onValueChange: UI SDK’s Password Input’s own. Use autoComplete="new-password" when choosing one.'],
          ]}
        />
        <SpecTable
          caption="Text Input Field props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>name</code>, <code>string</code>, 'The name the text is sent under, when it has none of its own.'],
            [<code>invalid</code>, <code>boolean</code>, 'Shows the field in error now (true), or never (false). Leave it out to show the browser’s checks after a submit.'],
            [<code>disabled</code>, <code>boolean</code>, 'Disables the text and greys its Hint Text. The Label stays Normal, as Figma draws it.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}

