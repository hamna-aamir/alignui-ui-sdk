import { Button } from '@ui-sdk/react/button'
import { ColoursPage } from './screens/design-system/colours/ColoursPage'

// shortcut: a plain pathname switch, no router; T-005's docs shell replaces it with its own routes and wraps the pages.
const PAGES: Record<string, () => React.JSX.Element> = {
  '/design-system/colours': ColoursPage,
}

export default function App() {
  const Page = PAGES[location.pathname.replace(/\/+$/, '')]
  if (Page) return <Page />
  return (
    <main>
      <h1>AlignUI</h1>
      {/* shortcut: proves the UI SDK install, remove when the first AlignUI component page uses UI SDK */}
      <Button>AlignUI</Button>
    </main>
  )
}
