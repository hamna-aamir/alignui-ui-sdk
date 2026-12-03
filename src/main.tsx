import './agent.ts'
import './theme/colors.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-sdk/core/web.css'
import App from './App.tsx'
import { apply, startFromUrl } from './screens/design-system/appearance.ts'
import { textSizeFromUrl } from './screens/design-system/text-size.ts'

// Test aids, development only (the build drops the branch): ?mode= &neutral= &theme= &forget, and ?text=125|150|200.
if (import.meta.env.DEV) {
  startFromUrl()
  textSizeFromUrl()
} else apply()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
