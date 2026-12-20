import { Analytics } from '@vercel/analytics/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { applyAnalyticsPreferenceFromUrl, shouldTrackAnalytics } from './lib/analytics'

applyAnalyticsPreferenceFromUrl()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics beforeSend={(event) => shouldTrackAnalytics() ? event : null} />
  </StrictMode>,
)
