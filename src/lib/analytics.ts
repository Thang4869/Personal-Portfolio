const ANALYTICS_OPT_OUT_KEY = 'portfolio-analytics-opt-out'

/**
 * Apply a one-time analytics preference from the URL and remove the control
 * parameter so it does not remain in the address bar or get shared accidentally.
 *
 * ?analytics=off disables tracking in this browser.
 * ?analytics=on re-enables tracking in this browser.
 */
export function applyAnalyticsPreferenceFromUrl(): void {
  const url = new URL(window.location.href)
  const preference = url.searchParams.get('analytics')

  if (preference !== 'off' && preference !== 'on') return

  try {
    if (preference === 'off') {
      window.localStorage.setItem(ANALYTICS_OPT_OUT_KEY, 'true')
    } else {
      window.localStorage.removeItem(ANALYTICS_OPT_OUT_KEY)
    }
  } catch {
    // Analytics preference storage is optional; never block application startup.
  }

  url.searchParams.delete('analytics')
  window.history.replaceState(
    window.history.state,
    '',
    `${url.pathname}${url.search}${url.hash}`,
  )
}

/**
 * Fail open when browser storage is unavailable; the site must remain usable.
 */
export function shouldTrackAnalytics(): boolean {
  try {
    return window.localStorage.getItem(ANALYTICS_OPT_OUT_KEY) !== 'true'
  } catch {
    return true
  }
}
