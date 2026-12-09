// Shared between the consent banner (components/Analytics.tsx) and the
// controls that reopen it (components/CookiePreferencesButton.tsx). Kept in
// its own module so the footer does not pull the whole analytics component
// into its bundle just to read a string.

/** localStorage key holding 'accepted' | 'declined'. Absent means never asked. */
export const CONSENT_KEY = 'pp_cookie_consent'

/**
 * Dispatch on `window` to reopen the consent banner.
 *
 * Why this exists: UK GDPR art.7(3) requires withdrawing consent to be as easy
 * as giving it. Before this there was no way to withdraw at all — once
 * pp_cookie_consent was 'accepted' the banner never returned, nothing in the
 * codebase cleared the key, and /cookies told readers to use their browser
 * settings, which do not touch localStorage. The only route out was manually
 * clearing site data.
 */
export const COOKIE_PREFS_EVENT = 'pp:cookie-prefs'

/**
 * Google Tag Manager container.
 *
 * This used to be injected unconditionally from layout.tsx — `afterInteractive`
 * on every page, plus a <noscript> iframe that fired even with JavaScript off —
 * so whatever tags it holds ran before any consent was given, beside a PostHog
 * that was carefully gated. It is now loaded only after an explicit accept, by
 * loadGtm() in components/Analytics.tsx.
 *
 * Two layers, because either alone has a hole:
 *   1. Consent Mode v2 defaults are pushed `denied` in layout.tsx before
 *      anything else runs, so any tag that does reach the page cannot write
 *      storage until told otherwise.
 *   2. The container script itself is not fetched until accept.
 */
export const GTM_ID = 'GTM-NRFW3QTF'

/**
 * The Consent Mode v2 signals we flip. functionality_storage and
 * security_storage are not listed: they stay granted, being strictly necessary.
 */
export const CONSENT_SIGNALS = [
  'ad_storage',
  'ad_user_data',
  'ad_personalization',
  'analytics_storage',
  'personalization_storage',
] as const

/**
 * Is there anything to ask consent for?
 *
 * This MUST consider GTM as well as PostHog. It once read
 * `Boolean(NEXT_PUBLIC_POSTHOG_KEY)` alone, which was correct while GTM loaded
 * unconditionally — but now that GTM is gated behind this banner, a deployment
 * without a PostHog key would never show the banner, so GTM would never load
 * and all tag-managed tracking would silently stop.
 */
export const ANALYTICS_CONFIGURED =
  Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY) || Boolean(GTM_ID)

export function consentState(granted: boolean): Record<string, 'granted' | 'denied'> {
  const value = granted ? 'granted' : 'denied'
  return Object.fromEntries(CONSENT_SIGNALS.map((k) => [k, value]))
}
