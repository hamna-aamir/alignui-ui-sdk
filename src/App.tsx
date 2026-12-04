import { DocsShell } from './screens/design-system/DocsShell'
import { BASE } from './screens/design-system/route'

export default function App() {
  // The docs are the whole site: any other path is replaced (not pushed) so Back never returns to it.
  if (location.pathname !== BASE && !location.pathname.startsWith(`${BASE}/`)) history.replaceState(null, '', BASE)
  return <DocsShell />
}
