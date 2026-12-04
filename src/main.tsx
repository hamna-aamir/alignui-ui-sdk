import './agent.ts'
import './theme/colors.css'
import './theme/fonts.css'
import './theme/typography.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-sdk/core/web.css'
import './theme/spacing.css'
import './theme/radius.css'
import './theme/shadows.css'
import './theme/gradients.css'
import './theme/layout-grids.css'
import App from './App.tsx'
import { apply, startFromUrl } from './screens/design-system/appearance.ts'
import { textSizeFromUrl } from './screens/design-system/text-size.ts'
import { fontsFailFromUrl } from './screens/design-system/typography/fonts.ts'

// Test aids, development only (the build drops the branch): ?mode= &neutral= &theme= &forget, ?text=125|150|200, and ?fonts=fail.
if (import.meta.env.DEV) {
  startFromUrl()
  textSizeFromUrl()
  fontsFailFromUrl()
} else apply()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
