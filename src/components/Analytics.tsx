'use client'

import { useEffect, useState } from 'react'
import {
  ANALYTICS_CONFIGURED,
  CONSENT_KEY,
  COOKIE_PREFS_EVENT,
  GTM_ID,
  consentState,
} from '@/lib/cookie-consent'

// Consent-gated, privacy-hardened analytics for a research-peptides shop
// (health-adjacent). PostHog loads ONLY after the visitor explicitly accepts.
// Session replay masks ALL inputs and ALL text; profiles are only created for
// identified users. Key and host come from env — nothing fires until
// NEXT_PUBLIC_POSTHOG_KEY is set.
const PH_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || ''
// First-party reverse proxy: analytics load from this site's own /ingest path
// (rewritten to PostHog in next.config) so no third party sits in the data path.
const PH_HOST = '/ingest'

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    posthog?: any
    __ppPhLoaded?: boolean
    __ppGtmLoaded?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dataLayer?: any[]
  }
}

/**
 * Flip the Consent Mode v2 signals. layout.tsx pushed them all `denied` before
 * first paint; this is the only thing that grants them.
 *
 * This matters even when the container is not loaded: GTM replays the
 * dataLayer on load, so the correct state is already queued by the time the
 * container arrives.
 */
function setGtmConsent(granted: boolean) {
  try {
    window.gtag?.('consent', 'update', consentState(granted))
  } catch { /* ignore */ }
}

/**
 * Inject the GTM container. Called only after an explicit accept — never at
 * module load, never from layout.
 *
 * Nothing is lost by deferring it: dataLayer is a plain array that exists from
 * the consent-defaults script onward, so earlier pushes (the ai_referral event
 * in layout.tsx among them) sit in the queue and GTM replays them on load.
 */
function loadGtm() {
  if (!GTM_ID || typeof window === 'undefined' || window.__ppGtmLoaded) return
  window.__ppGtmLoaded = true
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(s)
}

function loadPostHog() {
  if (!PH_KEY || typeof window === 'undefined' || window.__ppPhLoaded) return
  window.__ppPhLoaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `${PH_HOST}/static/array.js`
  document.head.appendChild(s)
  s.onload = () => {
    try {
      window.posthog!.init(PH_KEY, {
        api_host: PH_HOST,
        ui_host: 'https://eu.posthog.com',
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: true,
        person_profiles: 'identified_only',
        session_recording: { maskAllInputs: true, maskTextSelector: '*' },
      })
      // PostHog persists an opt-out of its own. A reader who declined, then
      // later accepted, would otherwise init into a still-opted-out instance
      // and we would silently honour the stale refusal.
      window.posthog!.opt_in_capturing?.()
      window.posthog!.register({ site: 'premio-peptides', site_name: 'Premio Peptides', site_domain: 'premiopeptides.co.uk' })
    } catch { /* ignore */ }
  }
}

export default function Analytics() {
  const [show, setShow] = useState(false)
  // What the reader chose last time, so a reopened banner states the current
  // position instead of asking as though it were a first visit.
  const [current, setCurrent] = useState<'accepted' | 'declined' | null>(null)

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(CONSENT_KEY) } catch { /* ignore */ }
    if (saved === 'accepted' || saved === 'declined') setCurrent(saved)
    if (saved === 'accepted') {
      // Returning visitor who already accepted. Grant first, then load, so the
      // container never runs a tag against the denied defaults.
      setGtmConsent(true)
      loadGtm()
      loadPostHog()
    } else if (saved !== 'declined' && ANALYTICS_CONFIGURED) {
      // ANALYTICS_CONFIGURED, not PH_KEY: GTM is gated behind this banner now,
      // so a deployment with no PostHog key must still ask, or nothing loads.
      setShow(true)
    }

    // Withdrawal route. Fired by CookiePreferencesButton in the footer and on
    // /cookies — without it there is no way back to this dialog once answered.
    const reopen = () => setShow(true)
    window.addEventListener(COOKIE_PREFS_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_PREFS_EVENT, reopen)
  }, [])

  const accept = () => {
    try { localStorage.setItem(CONSENT_KEY, 'accepted') } catch { /* ignore */ }
    setCurrent('accepted')
    setGtmConsent(true)
    loadGtm()
    loadPostHog()
    // Re-consenting after a withdrawal: PostHog persists the opt-out itself, so
    // an already-loaded instance would keep ignoring events until told
    // otherwise. loadPostHog() short-circuits on __ppPhLoaded and never
    // re-runs its onload, so clear the flag here as well as there.
    try { window.posthog?.opt_in_capturing?.() } catch { /* ignore */ }
    setShow(false)
  }

  const decline = () => {
    try { localStorage.setItem(CONSENT_KEY, 'declined') } catch { /* ignore */ }
    setCurrent('declined')
    // Revoke the Consent Mode signals. If the container was loaded earlier in
    // this page's life it stays loaded — a script cannot be unloaded — but
    // from this push onward its tags are denied storage, which is what the
    // consent actually governs.
    setGtmConsent(false)
    // A WITHDRAWAL, not just a first-visit refusal: if the reader accepted
    // earlier in this page's life, PostHog is already loaded. A script cannot
    // be unloaded, so stopping it is the honest best available —
    // opt_out_capturing halts collection and persists the opt-out across
    // loads, and reset(true) drops the distinct_id and stored properties so
    // the next session is not stitched to this one.
    try {
      window.posthog?.opt_out_capturing?.()
      window.posthog?.reset?.(true)
    } catch { /* ignore */ }
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: 'fixed', left: 16, right: 16, bottom: 16, zIndex: 1000,
        maxWidth: 560, marginLeft: 'auto', marginRight: 'auto',
        background: '#111827', color: '#e5e7eb', borderRadius: 14,
        padding: '16px 18px', boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
        display: 'flex', flexDirection: 'column', gap: 12,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ fontSize: 13.5, lineHeight: 1.55 }}>
        We use privacy-respecting analytics to understand how this site is used. We never
        record the details you type. You can decline and the site works exactly the same.{' '}
        <a href="/privacy" style={{ color: '#86efac', textDecoration: 'underline' }}>Privacy Policy</a>
        {current && (
          <span style={{ display: 'block', marginTop: 6, opacity: 0.75 }}>
            {current === 'accepted'
              ? 'You currently allow analytics. Withdrawing stops collection and clears the identifier for your visits.'
              : 'Analytics are currently off.'}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <button onClick={decline} style={{ background: 'transparent', color: '#d1d5db', border: '1px solid #374151', padding: '8px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          {current === 'accepted' ? 'Withdraw consent' : 'Decline'}
        </button>
        <button onClick={accept} style={{ background: '#059669', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 700 }}>
          Accept analytics
        </button>
      </div>
    </div>
  )
}
