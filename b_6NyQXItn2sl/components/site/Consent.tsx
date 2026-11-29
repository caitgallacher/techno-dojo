'use client'

import { useEffect, useState } from 'react'
import { GA_ID } from '@/lib/site'

const KEY = 'td-consent'
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182
type Choice = { v: 'yes' | 'no'; at: number }

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }

function read(): Choice | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null') as Choice | null
    return c && Date.now() - c.at < SIX_MONTHS ? c : null
  } catch { return null }
}

/** Google Analytics loads only after a yes. Nothing at all runs before that. */
function loadAnalytics() {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

function clearAnalyticsCookies() {
  const host = location.hostname.replace(/^www\./, '')
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga')).forEach((n) => {
    for (const d of ['', `; domain=.${host}`, `; domain=${host}`]) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
  })
}

export function Consent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const c = read()
    if (c?.v === 'yes') loadAnalytics()
    if (!c) setShow(true)
    const reopen = () => setShow(true)
    window.addEventListener('td-cookie-settings', reopen)
    return () => window.removeEventListener('td-cookie-settings', reopen)
  }, [])

  function choose(v: 'yes' | 'no') {
    const before = read()?.v
    try { localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() })) } catch {}
    setShow(false)
    if (v === 'yes') loadAnalytics()
    if (v === 'no' && before === 'yes') { clearAnalyticsCookies(); location.reload() }
  }

  if (!show) return null
  return (
    <div role="dialog" aria-label="Cookie choice" style={{ position: 'fixed', left: 16, bottom: 16, zIndex: 40, width: 380, maxWidth: 'calc(100% - 32px)', boxSizing: 'border-box', background: 'var(--bg)', color: 'var(--ink)', border: '1px solid var(--line)', borderRadius: 26, padding: '20px 22px', boxShadow: '0 18px 50px rgba(23,20,17,.18)', fontSize: 15, lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <p className="head" style={{ fontSize: 19 }}>Cookies? Just the one kind.</p>
      <p>I use Google Analytics to see which pages people read, so I know what to make more of. No ads, no selling. Okay with you?</p>
      <div className="g2" style={{ gap: 8, marginTop: 4 }}>
        <button type="button" className="btn" style={{ height: 46, fontSize: 16, padding: 0 }} onClick={() => choose('yes')}>Sure</button>
        <button type="button" className="btn-out" style={{ height: 46, fontSize: 16, padding: 0 }} onClick={() => choose('no')}>No thanks</button>
      </div>
      <p className="tiny quiet">Change your mind any time under Cookie settings, at the bottom of every page. <a className="ul" href="/privacy">Privacy policy</a></p>
    </div>
  )
}
