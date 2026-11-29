'use client'

import { useEffect, useState } from 'react'
import { STRIPE_UNCERTAINTY } from '@/lib/library'
import { UNCERTAINTY_AUDIO } from '@/lib/site'

const KEY = 'td-unlocked'

async function call(action: 'check' | 'subscribe', email: string) {
  const res = await fetch('/.netlify/functions/subscribe-verify', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, action }),
  })
  return res.json().catch(() => ({}))
}

/** Sitting in Uncertainty: free for anyone on the Friday list. Same box for both cases. */
export function Unlock({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'open' | 'error'>('idle')
  useEffect(() => { try { if (localStorage.getItem(KEY)) setState('open') } catch {} }, [])

  async function go(e: React.FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) return setState('error')
    setState('busy')
    try {
      const c = await call('check', email)
      const ok = c.subscribed || (await call('subscribe', email)).success
      if (!ok) return setState('error')
      try { localStorage.setItem(KEY, '1') } catch {}
      setState('open')
      ;(window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'sign_up', { method: 'unlock' })
    } catch { setState('error') }
  }

  if (state === 'open') {
    return (
      <div style={{ borderRadius: 18, background: 'var(--bg)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p className="small" style={{ fontWeight: 600 }}>Unlocked. Enjoy this one.</p>
        <audio controls preload="none" src={UNCERTAINTY_AUDIO} style={{ width: '100%' }}>Your browser can't play audio here.</audio>
      </div>
    )
  }

  return (
    <form onSubmit={go} style={{ borderRadius: 18, background: compact ? 'var(--card)' : 'var(--bg)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={{ fontSize: 14, fontWeight: 600, display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        Free with my Friday postcards
      </p>
      <p style={{ fontSize: 13 }}>Already on the list? Pop your email in. Not yet? Same box: you&apos;ll be signed up and it unlocks.</p>
      <div className="row">
        <label htmlFor={compact ? 'unlock-em-s' : 'unlock-em'} className="sr-only">Email address</label>
        <input id={compact ? 'unlock-em-s' : 'unlock-em'} className="field" style={{ height: 42, fontSize: 14, padding: '0 14px' }} type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn btn-sm" style={{ height: 42 }} disabled={state === 'busy'}>{state === 'busy' ? 'One sec' : 'Unlock'}</button>
      </div>
      {state === 'error' && <p role="alert" style={{ fontSize: 13, color: 'var(--accent)' }}>Hmm, that didn&apos;t work. Check the email and try again?</p>}
      <p style={{ fontSize: 12 }} className="quiet">By unlocking, you&apos;ll get my Friday postcards. Unsubscribe whenever. <a className="ul" href="/privacy">Privacy policy</a></p>
      <a className="ul" href={STRIPE_UNCERTAINTY} style={{ fontSize: 14 }}>Or buy it for €5.99</a>
    </form>
  )
}
