import { useState } from 'react'
import { CodeBlock, DocsPageHeader, DocsSection, Guidance, Playground, PlaygroundSelect, PlaygroundSwitch, PlaygroundText, SpecTable, StateGrid, UsageLists } from '../../../design-system/docs-parts.tsx'
import { ContrastFlags } from '../../../design-system/field-docs/ContrastFlags.tsx'
import { jsxAttr } from '../../../design-system/playground-code.ts'
import { hrefFor, onLinkClick } from '../../../design-system/route.ts'
import { PaymentIconDraft } from '../components/PaymentIconDraft.tsx'
import { PAYMENT_ICONS, type PaymentIconType } from '../components/payment-icons.ts'
import './payment-icon-page.css'

/* Sample content, in one place. Figma: "Payment Icons [1.1]" (2942:9995). */

const KINDS = Object.entries(PAYMENT_ICONS).map(([value, k]) => ({ value: value as PaymentIconType, label: k.name }))

/** The Key Icon colour name of each Figma state family. */
const STATE_OF: Record<string, string> = { teal: 'verified', red: 'error', yellow: 'away', pink: 'highlighted', blue: 'information', orange: 'warning', green: 'success', purple: 'feature' }
const KEY_NAME: Record<string, string> = { teal: 'Teal', red: 'Red', yellow: 'Yellow', pink: 'Pink', blue: 'Blue', orange: 'Orange', green: 'Green', purple: 'Purple' }

/** A month of bills: each kind beside its name, so the icons are hidden from screen readers. */
const BILLS: { type: PaymentIconType; title: string; due: string; amount: string }[] = [
  { type: 'electricity', title: 'Electricity', due: 'Due 12 December', amount: '$84.20' },
  { type: 'water', title: 'Water', due: 'Due 15 December', amount: '$31.75' },
  { type: 'internet', title: 'Internet', due: 'Paid 2 December', amount: '$45.00' },
  { type: 'rent', title: 'Rent', due: 'Due 1 January', amount: '$1,250.00' },
]

/** What the Playground shows when it opens: Figma's default (Water), hidden from screen readers. */
const START = { type: 'water' as PaymentIconType, named: false, label: 'Water' }
type Props = typeof START

function codeOf(p: Props) {
  return `import { PaymentIcon } from '@/components/ui/PaymentIcon'\n\n<PaymentIcon type="${p.type}"${p.named ? ` label=${jsxAttr(p.label)}` : ''} />`
}

function PaymentIconPlayground() {
  const [p, setP] = useState<Props>(START)
  const label = p.label.trim() || PAYMENT_ICONS[p.type].name
  return (
    <Playground
      label="Payment Icon playground"
      live={<PaymentIconDraft type={p.type} label={p.named ? label : undefined} />}
      code={codeOf({ ...p, label })}
      controls={
        <>
          <PlaygroundSelect label="Type" value={p.type} options={KINDS} onChange={(v) => setP((prev) => ({ ...prev, type: v, label: PAYMENT_ICONS[v].name }))} />
          <PlaygroundSwitch label="Name it" checked={p.named} onChange={(v) => setP((prev) => ({ ...prev, named: v }))} />
          {p.named && <PlaygroundText label="Name" value={p.label} placeholder={PAYMENT_ICONS[p.type].name} onChange={(v) => setP((prev) => ({ ...prev, label: v }))} />}
        </>
      }
    />
  )
}

/** The bills list: what a Payment Icon is for. */
function Bills() {
  return (
    <ul className="pyi-bills">
      {BILLS.map((b) => (
        <li key={b.type}>
          <PaymentIconDraft type={b.type} />
          <span className="pyi-bill-text">
            <b>{b.title}</b>
            <span>{b.due}</span>
          </span>
          <span className="pyi-bill-amount">{b.amount}</span>
        </li>
      ))}
    </ul>
  )
}

/** Each kind's icon against its circle (3:1, WCAG 1.4.11, for a named Payment Icon). */
const PROBES = KINDS.map((k) => {
  const c = PAYMENT_ICONS[k.value].color
  return <PaymentIconDraft key={k.value} type={k.value} data-check="icon" data-what={`${k.label}: icon`} data-token={`state/${STATE_OF[c]}/base`} data-on={`state/${STATE_OF[c]}/lighter`} />
})

export function PaymentIconPage() {
  return (
    <article className="dp-page pyi-page">
      <DocsPageHeader title="Payment Icon" lede="Figma’s eight Key Icons for kinds of bill: water, gas, electricity, donation, internet, phone, rent and tax, each with its own icon and colour. It is only shown; beside the bill’s name it is hidden from screen readers, and on its own it is one image with a name.">
        <CodeBlock code="import { PaymentIcon } from '@/components/ui/PaymentIcon'" label="Import" />
      </DocsPageHeader>

      <DocsSection id="playground" title="Playground" lede="Pick a kind, and name it when no text beside it says what it is. The code under it follows what you pick.">
        <PaymentIconPlayground />
      </DocsSection>

      <DocsSection id="states" title="States" lede="A Payment Icon is shown, never pressed, so it has no hover, focus or pressed look. These are its looks, live, then all eight kinds.">
        <StateGrid
          states={[
            { name: 'Beside its name', how: 'Hidden from screen readers: the bill’s name says what it is.', specimen: <span className="pyi-row pyi-beside"><PaymentIconDraft type="gas" /><b>Gas</b></span> },
            { name: 'On its own', how: 'One image, named: a screen reader says “Gas, image”.', specimen: <PaymentIconDraft type="gas" label="Gas" /> },
          ]}
        />
        <div className="dp-example" id="bills">
          <h3>In a list of bills</h3>
          <p>Each bill’s icon beside its name, due date and amount, so the icons are hidden from screen readers.</p>
          <div className="dp-stage">
            <Bills />
          </div>
        </div>
        <div className="dp-example" id="variant-table">
          <h3>All eight kinds</h3>
          <p>All 8 Figma variants. Each is a Key Icon in the Lighter style at Medium (40), with a Remix icon at 20 px and its colour.</p>
          <div className="pyi-matrix">
            <table className="pyi-table">
              <caption className="ds-visually-hidden">Payment Icons, every kind</caption>
              <thead>
                <tr>
                  <th scope="col">Kind</th>
                  <th scope="col">Icon</th>
                  <th scope="col">Key Icon colour</th>
                  <th scope="col">Remix icon</th>
                </tr>
              </thead>
              <tbody>
                {KINDS.map((k) => {
                  const kind = PAYMENT_ICONS[k.value]
                  return (
                    <tr key={k.value}>
                      <th scope="row">{k.label}</th>
                      <td data-label="Icon"><PaymentIconDraft type={k.value} /></td>
                      <td data-label="Key Icon colour">{KEY_NAME[kind.color]} <code>state/{STATE_OF[kind.color]}</code></td>
                      <td data-label="Remix icon"><code>{kind.icon}</code></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </DocsSection>

      <DocsSection id="usage" title="Usage" lede="When to use it, when to name it, and what to use instead.">
        <dl className="pyi-pick">
          <div>
            <dt>Type<span className="pyi-figma-name">Figma: Type</span></dt>
            <dd>The kind of bill. Each kind keeps Figma’s icon and colour, so electricity is the same yellow on every screen.</dd>
          </div>
          <div>
            <dt>Name<span className="pyi-figma-name">Not in Figma</span></dt>
            <dd>Leave it out beside the bill’s name, as in a list. Give one when it stands alone, so a screen reader can say what it shows.</dd>
          </div>
        </dl>
        <UsageLists
          use={['A list of bills or payments, one icon per kind.', 'A payment’s detail page or receipt, beside its title.', 'Choosing what to pay, one icon per option, beside its name.']}
          avoid={['Anything that isn’t one of the eight kinds: use a Key Icon with your own icon.', 'A company or a brand: use its logo, or an Avatar.', 'An action: a Payment Icon can’t be pressed, so use a Button.']}
        />
      </DocsSection>

      <DocsSection id="do-and-dont" title="Do and don't" lede="Right and wrong uses side by side, each with the reason.">
        <Guidance
          items={[
            { tone: 'do', specimen: <span className="pyi-row pyi-beside"><PaymentIconDraft type="phone" /><b>Phone</b></span>, text: 'Show the bill’s name beside it. The icon helps people scan; the name says what it is.' },
            { tone: 'dont', specimen: <span className="pyi-row"><PaymentIconDraft type="phone" /><PaymentIconDraft type="internet" /><PaymentIconDraft type="tax" /></span>, text: 'Use the icons alone as the only way to tell bills apart.' },
            { tone: 'do', specimen: <span className="pyi-row pyi-beside"><PaymentIconDraft type="donate" /><b>Donation</b></span>, text: 'Use the kind that matches: Donate for a donation, whatever it is to.' },
            { tone: 'dont', specimen: <span className="pyi-row pyi-beside"><PaymentIconDraft type="rent" /><b>Groceries</b></span>, text: 'Borrow a kind for something it isn’t. Use a Key Icon with its own icon instead.' },
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility" lede="What a screen reader hears, and the colour pairs below AA.">
        <ul className="pyi-notes">
          <li>Beside the bill’s name, a Payment Icon is hidden from screen readers, so the name isn’t heard twice.</li>
          <li>On its own, give it a <code>label</code>, like “Electricity”: it is then one image with that name, and a screen reader says “Electricity, image”.</li>
          <li>It takes no focus and answers no keys: Tab goes past it.</li>
          <li>Its colour is never the only sign of the kind: the icon’s shape and the name say it too.</li>
        </ul>
        <div className="dp-example" id="contrast">
          <h3>Colour pairs below AA</h3>
          <p>AlignUI’s Figma colours are kept exactly (team decision, 2026-12-04), so some pairs fall below WCAG 2.2 AA. A named Payment Icon is an image people need to make out, so its icon needs 3:1 against its circle (1.4.11). One hidden beside the bill’s name is exempt. Read live in the mode, neutral and theme you have picked; switch them in the header to check the others.</p>
          <ContrastFlags label="Payment Icon" probes={<div className="dp-stage">{PROBES}</div>} />
        </div>
      </DocsSection>

      <DocsSection id="built-on" title="Built on" lede="What comes from UI SDK, and what AlignUI adds.">
        <div className="pyi-built">
          <p>
            UI SDK has no Payment Icon, so it is <b>built from UI SDK core</b>, through AlignUI’s <a href={hrefFor('key-icon')} onClick={onLinkClick}>Key Icon</a>: each kind is a Key Icon in the Lighter style at Medium (40), with its icon and colour set. It is shown only: it takes no focus, keys or presses, so it needs none of core’s behaviours.
          </p>
          <ul>
            <li><b>Hidden or named, never half.</b> Without a name it is hidden from screen readers; with one it is a single image with that name.</li>
            <li><b>Not on the agent bridge.</b> UI SDK’s agent bridge lists the parts people use, not pictures that are only shown. An agent reads the bill’s name beside it.</li>
          </ul>
          <p>
            <b>AlignUI adds the look:</b> Figma’s eight kinds, their icons and colours, from the AlignUI tokens and the Figma file, and the name, listed under <a href={hrefFor('payment-icon', 'added-beyond-figma')} onClick={onLinkClick}>Added beyond Figma</a>.
          </p>
        </div>
      </DocsSection>

      <DocsSection id="added-beyond-figma" title="Added beyond Figma" lede="What the Payment Icon does that the AlignUI Figma file doesn't draw, what it looks like here, and how to see it.">
        <ul className="pyi-added">
          <li>
            <div className="dp-stage" data-size="small">
              <PaymentIconDraft type="electricity" label="Electricity" />
            </div>
            <div>
              <h3>A name, when it stands alone</h3>
              <p>Figma draws the icon only. Here a <code>label</code> makes it one image with that name, as the product’s component list asks (“Electricity”); without one it is hidden. Nothing changes on screen.</p>
              <p className="pyi-added-how">To hear it, turn on a screen reader and move to this one with its reading keys.</p>
            </div>
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="api-reference" title="API reference" lede="Every prop, its type and what it does.">
        <SpecTable
          caption="Payment Icon props"
          columns={['Prop', 'Type', 'Does']}
          rows={[
            [<code>type</code>, <code>"water" | "gas" | "electricity" | "donate" | "internet" | "phone" | "rent" | "tax"</code>, 'The kind of bill, with Figma’s icon and colour. Figma: Type.'],
            [<code>label</code>, <code>string</code>, 'Its name, when no text beside it says what it is, like "Electricity": it becomes one image with this name. Leave it out beside the bill’s name.'],
          ]}
        />
      </DocsSection>
    </article>
  )
}
