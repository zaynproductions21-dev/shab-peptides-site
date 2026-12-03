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

/** True when analytics are actually configured; no key means nothing to consent to. */
export const ANALYTICS_CONFIGURED = Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY)
