import { useState } from 'react'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { jsxText } from '../../../design-system/playground-code.ts'
import { HintTextDraft } from '../components/HintTextDraft.tsx'
import { LabelDraft } from '../components/LabelDraft.tsx'
import { PasswordStrengthDraft, PasswordStrengthPicture, type PasswordRule, type PasswordStrength } from '../components/PasswordStrengthDraft.tsx'
import { PasswordTextInputDraft, TextInputField } from '../components/TextInputDraft.tsx'
import { CheckCircleIcon, CloseCircleIcon, EyeIcon, InformationIcon, LockIcon } from '../components/field-icons.tsx'
import { ContrastFlags } from '../field-docs/ContrastFlags.tsx'
import { EyeOffIcon } from '../text-input-page/sample-pictures.tsx'
import './password-strength-page.css'

/* Sample content, in one place. Figma: "Password Strength [1.1]" (327:8202), Base Components › Key Components. */
const SAMPLE = { title: 'Must contain at least;', label: 'Password', hint: 'Choose a password you don’t use anywhere else.', placeholder: '••••••••••' }
const RULES = ['At least 1 uppercase', 'At least 1 number', 'At least 8 characters']

/** Sample logic, not the component: which of Figma's three rules a password meets, and the strength from how many. */
function check(password: string): { strength: PasswordStrength; rules: PasswordRule[] } {
  const met = [/[A-Z]/.test(password), /[0-9]/.test(password), password.length >= 8]
  const count = met.filter(Boolean).length
  const strength: PasswordStrength = !password ? 'empty' : count >= 3 ? 'strong' : count === 2 ? 'moderate' : 'weak'
  return { strength, rules: RULES.map((label, i) => ({ label, met: met[i] })) }
}

type StrengthOption = { value: PasswordStrength; label: string; figma: string; met: number; how: string }
const STRENGTHS: StrengthOption[] = [
  { value: 'empty', label: 'Empty', figma: '⚪️ Empty', met: 0, how: 'Nothing typed yet: grey bars, a grey tick by every rule.' },
  { value: 'weak', label: 'Weak', figma: '🔴 Weak', met: 1, how: 'One bar, red. A met rule gets a green tick, the rest a grey cross.' },
  { value: 'moderate', label: 'Moderate', figma: '🟡 Moderate', met: 2, how: 'Two bars, red and orange.' },
  { value: 'strong', label: 'Strong', figma: '🟢 Strong', met: 3, how: 'Three bars, red, orange and green: every rule met.' },
]

/** Figma's rules for each strength: the first one, two or three met, as the component set draws them. */
const rulesAt = (s: StrengthOption): PasswordRule[] => RULES.map((label, i) => ({ label, met: i < s.met }))

/** What the Playground shows when it opens: Figma's default strength, Empty. */
const START = { strength: 'empty' as PasswordStrength, title: SAMPLE.title }
type Props = typeof START

function codeOf(p: Props) {
  const title = p.title.trim() || SAMPLE.title
  const s = STRENGTHS.find((x) => x.value === p.strength)!
  return `import { PasswordStrength } from '@/components/ui/PasswordStrength'

// Your app decides the strength and which rules are met, as the password changes.
<PasswordStrength
  strength="${p.strength}"${title === SAMPLE.title ? '' : `\n  title=${JSON.stringify(title)}`}
  rules={[
${rulesAt(s).map((r) => `    { label: '${r.label}', met: ${r.met} },`).join('\n')}
  ]}
/>`
}

function StrengthPlayground() {
  const [p, setP] = useState<Props>(START)
  const set = <K extends keyof Props>(key: K) => (value: Props[K]) => setP((prev) => ({ ...prev, [key]: value }))
  const s = STRENGTHS.find((x) => x.value === p.strength)!
  return (
    <Playground
      label="Password Strength playground"
      live={<div className="pws-sample"><PasswordStrengthDraft strength={p.strength} rules={rulesAt(s)} title={p.title.trim() || SAMPLE.title} /></div>}
      code={codeOf(p)}
      controls={
        <>
          <PlaygroundSelect label="Strength" value={p.strength} options={STRENGTHS.map(({ value, label }) => ({ value, label }))} onChange={set('strength')} />
          <PlaygroundText label="Title" value={p.title} placeholder={SAMPLE.title} onChange={set('title')} />
        </>
      }
    />
  )
}

/** Under a real Password Text Input: type, and the bars and the rules follow. */
function PasswordSample() {
  const [password, setPassword] = useState('')
  const { strength, rules } = check(password)
  return (
    <TextInputField name="new-password" className="pws-field">
      <LabelDraft>{SAMPLE.label}</LabelDraft>
      <PasswordTextInputDraft leadingIcon={<LockIcon />} placeholder={SAMPLE.placeholder} autoComplete="new-password" value={password} onValueChange={(v: string) => setPassword(v)} hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />} />
      <HintTextDraft icon={<InformationIcon />}>{SAMPLE.hint}</HintTextDraft>
      <PasswordStrengthDraft strength={strength} rules={rules} />
    </TextInputField>
  )
}

const FIELD_CODE = `import { HintText } from '@/components/ui/HintText'
import { Label } from '@/components/ui/Label'
import { PasswordStrength } from '@/components/ui/PasswordStrength'
import { PasswordTextInput, TextInputField } from '@/components/ui/TextInput'

const [password, setPassword] = useState('')
const { strength, rules } = checkPassword(password) // your own rules

<TextInputField name="new-password">
  <Label>Password</Label>
  <PasswordTextInput value={password} onValueChange={setPassword} autoComplete="new-password" hiddenIcon={<EyeIcon />} shownIcon={<EyeOffIcon />} />
  <HintText icon={<InformationIcon />}>${jsxText(SAMPLE.hint)}</HintText>
  <PasswordStrength strength={strength} rules={rules} />
</TextInputField>`

function Probes() {
  const on = 'bg/white-0 (the page)'
  return (
    <>
      <span className="al-password-strength">
        <span className="al-password-strength-title" data-check="text" data-what="Title and rules" data-token="text/sub-600" data-on={on}>Aa</span>
      </span>
      <span className="al-password-strength">
        <span className="al-password-strength-rules">
          <span className="al-password-strength-rule" data-look="waiting"><span className="al-password-strength-mark" data-check="icon" data-what="Mark, grey (tick or cross)" data-token="icon/soft-400" data-on={on}><CheckCircleIcon /></span></span>
          <span className="al-password-strength-rule" data-look="met"><span className="al-password-strength-mark" data-check="icon" data-what="Mark, met" data-token="state/success/base" data-on={on}><CheckCircleIcon /></span></span>
          <span className="al-password-strength-rule" data-look="unmet"><span className="al-password-strength-mark" data-check="icon" data-what="Mark, grey (tick or cross)" data-token="icon/soft-400" data-on={on}><CloseCircleIcon /></span></span>
        </span>
      </span>
      <span className="pws-probe" data-bar="empty" data-check="icon" data-what="Bar, empty" data-token="bg/soft-200" data-on={on} />
      <span className="pws-probe" data-bar="1" data-check="icon" data-what="Bar 1, filled" data-token="state/error/base" data-on={on} />
      <span className="pws-probe" data-bar="2" data-check="icon" data-what="Bar 2, filled" data-token="state/warning/base" data-on={on} />
      <span className="pws-probe" data-bar="3" data-check="icon" data-what="Bar 3, filled" data-token="state/success/base" data-on={on} />
    </>
  )
}

export function PasswordStrengthPage() {
  return (
    <article className="dp-page pws-page">
      <DocsPageHeader title="Password Strength" lede="How strong a new password is, and the rules it must meet: three bars that fill red, orange and green, and a tick or a cross by each rule. It sits under a Password Text Input. It looks like AlignUI and is UI SDK's Meter.">
        <CodeBlock code="import { PasswordStrength } from '@/components/ui/PasswordStrength'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a strength and change the title. The rules are Figma's three, met as Figma draws each strength. The code under it follows what you pick.">
        <StrengthPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="Figma's four strengths, live, then under a real password field, then each strength as a picture.">
        <StateGrid states={STRENGTHS.map((s) => ({ name: s.label, how: s.how, specimen: <div className="pws-sample"><PasswordStrengthDraft strength={s.value} rules={rulesAt(s)} label={`Password strength, ${s.label.toLowerCase()} sample`} /></div> }))} />
        <div className="dp-example">
          <h3>Under a password field</h3>
          <p>Type a password. The rules here are Figma's three, checked by the sample as you type: one met is Weak, two Moderate, all three Strong. Your app sets its own rules and strength.</p>
          <div className="dp-stage" data-size="small"><PasswordSample /></div>
          <CodeBlock code={FIELD_CODE} label="Code" />
        </div>
        <div className="dp-example" id="state-table">
          <h3>Every strength</h3>
          <p>Pictures of each strength, as Figma's component set draws them.</p>
          <ul className="pws-matrix">
            {STRENGTHS.map((s) => (
              <li key={s.value}>
                <p>{s.label}<span> · Figma: {s.figma}</span></p>
                <span className="pws-sample" role="img" aria-label={`Password Strength, ${s.label}: ${s.met} of 3 rules met`}>
                  <PasswordStrengthPicture strength={s.value} rules={rulesAt(s)} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, and what to use instead.">
        <dl className="pws-pick">
          <div>
            <dt>Strength</dt>
            <dd>Your app decides it. Figma's samples fill one bar for one rule met, two for two, three for all; a strength checker can decide it another way. Empty until something is typed.</dd>
          </div>
          <div>
            <dt>Rules</dt>
            <dd>The rules a password must meet, each marked met or not. Keep them short and checkable, like “At least 8 characters”. Figma draws three.</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>Under a <a href={hrefFor('text-input')} onClick={onLinkClick}>Text Input</a> of the Password type, in its field, after the <a href={hrefFor('hint-text')} onClick={onLinkClick}>Hint Text</a>, as Figma's Text Input places it.</dd>
          </div>
        </dl>
        <UsageLists
          use={['Help people choose a new password: on sign up, or when they change it.', 'Show which rules the password still misses, as they type.']}
          avoid={['Sign in with a password they already have: show no strength there.', 'Measure other things, like storage used: use a meter of their own.', 'Say why a submitted password was refused: use the Hint Text’s error.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            {
              tone: 'do',
              specimen: <span className="pws-sample"><PasswordStrengthPicture strength="moderate" rules={rulesAt(STRENGTHS[2])} /></span>,
              text: 'Mark every rule as it is met, so people see what is left.',
            },
            {
              tone: 'dont',
              specimen: <span className="pws-sample"><PasswordStrengthPicture strength="moderate" rules={[{ label: 'Make it stronger', met: false }]} /></span>,
              text: 'Give a rule people can’t check. They can’t tell what to change.',
            },
            {
              tone: 'do',
              specimen: <span className="pws-sample"><PasswordStrengthPicture strength="empty" rules={rulesAt(STRENGTHS[0])} /></span>,
              text: 'Start Empty, before anything is typed.',
            },
            {
              tone: 'dont',
              specimen: <span className="pws-sample"><PasswordStrengthPicture strength="weak" rules={RULES.map((label) => ({ label, met: false }))} /></span>,
              text: 'Call an empty field Weak. Nothing has gone wrong yet.',
            },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="pws-notes">
          <li>The bars are one meter, named “Password strength”, read as Empty, Weak, Moderate or Strong, not as a number.</li>
          <li>The rules are a list. Each is read with “met” or “not met” after it: the ticks and crosses are hidden from screen readers, and colour is never the only sign (1.4.1).</li>
          <li>It comes after the password field in reading order, so a screen reader reaches it next. It doesn't speak by itself while people type.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI's Figma colours are kept exactly (team decision, 2026-12-04), so some pairs may fall below WCAG 2.2 AA: 4.5:1 for text against the page (1.4.3), and 3:1 for the marks and bars (1.4.11). Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Password Strength" probes={<Probes />} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="pws-built">
          <p>
            <b>UI SDK's Meter</b> (<code>Meter</code> and <code>MeterTrack</code> from <code>@ui-sdk/react/meter</code>), from 0 to 3. Every behaviour below is UI SDK's, unchanged.
          </p>
          <ul>
            <li><b>Is a meter.</b> It has the <code>meter</code> role, its name, and a value between its minimum and maximum.</li>
            <li><b>Reads in words.</b> Its value label gives the strength's name in place of a number.</li>
            <li><b>Follows your value.</b> Give it a new strength and it updates; it has no state of its own.</li>
          </ul>
          <p>
            <b>AlignUI adds the look and the rules:</b> the three bars in place of one fill, their colours, the title and the list of rules with their marks, from the AlignUI tokens and text styles. Two things the Figma file can't show are listed under <a href={hrefFor('password-strength', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Password Strength does that the AlignUI Figma file doesn't draw or do.">
        <ul className="pws-added">
          <li>
            <h3>“Met” and “not met” for screen readers</h3>
            <p>Figma shows a rule's state by its mark alone. Each rule also says “met” or “not met” to screen readers, so the rules work without seeing the marks.</p>
          </li>
          <li>
            <h3>Bars in forced colours</h3>
            <p>In Windows' high contrast modes the bars keep an outline, and filled bars take the text colour, so the strength still shows where the AlignUI colours are dropped.</p>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Password Strength props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>strength</code>, <code>'empty' | 'weak' | 'moderate' | 'strong'</code>, 'How many bars fill: none, one red, two (red, orange) or three (red, orange, green). Figma: Strength. Required.'],
            [<code>rules</code>, <code>{'{ label: ReactNode; met: boolean }[]'}</code>, 'The rules, each with whether the password meets it. Required.'],
            [<code>title</code>, <code>ReactNode</code>, 'The line above the rules. Default “Must contain at least;”, as Figma.'],
            [<code>label</code>, <code>string</code>, 'The meter’s name for screen readers and agents. Default “Password strength”.'],
            [<code>id</code>, <code>string</code>, 'An id for the whole block.'],
            [<code>className</code>, <code>string</code>, 'A class for the block.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
