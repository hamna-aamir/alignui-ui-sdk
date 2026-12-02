import '../../../agent.ts'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-sdk/core/web.css'
import '../../../theme/colors.css'
import { DocsShell } from './DocsShell.tsx'
import { textSizeFromUrl } from './text-size.ts'

// After the styles above are in the page: ?text=200 stands in for the browser's text size (text-size.ts).
textSizeFromUrl()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DocsShell />
  </StrictMode>,
)
