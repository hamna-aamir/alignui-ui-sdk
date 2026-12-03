import { Button } from '@ui-sdk/react/button'
import { DocsShell } from './screens/design-system/DocsShell'
import { BASE } from './screens/design-system/route'

export default function App() {
  if (location.pathname === BASE || location.pathname.startsWith(`${BASE}/`)) return <DocsShell />
  return (
    <main>
      <h1>AlignUI</h1>
      {/* shortcut: proves the UI SDK install, remove when the first AlignUI component page uses UI SDK */}
      <Button>AlignUI</Button>
    </main>
  )
}
