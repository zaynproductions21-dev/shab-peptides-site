'use client'

import { ANALYTICS_CONFIGURED, COOKIE_PREFS_EVENT } from '@/lib/cookie-consent'

/**
 * Reopens the consent banner so a reader can change or withdraw a choice they
 * already made. See COOKIE_PREFS_EVENT for why this is required rather than
 * nice to have.
 *
 * Renders nothing when no analytics key is configured: with nothing to consent
 * to, a control that opens an empty choice is worse than no control.
 */
export default function CookiePreferencesButton({
  className = '',
}: {
  className?: string
}) {
  if (!ANALYTICS_CONFIGURED) return null

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_PREFS_EVENT))}
      className={className}
    >
      Manage cookies
    </button>
  )
}
