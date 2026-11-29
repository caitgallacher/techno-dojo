'use client'

import { useState } from 'react'

type Props = { list: 'postcards' | 'app'; button: string; id: string; note?: React.ReactNode; size?: 'lg' | 'md' }

/** One email box. "postcards" joins the Friday list, "app" joins the app waitlist. */
export function EmailForm({ list, button, id, note, size = 'lg' }: Props) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')

  async function go(e: React.FormEvent) {
    e.preventDefault()
    setState('busy')
    try {
      const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, list }) })
      if (!res.ok) throw new Error()
      setState('done')
      ;(window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'sign_up', { method: list })
    } catch { setState('error') }
  }

  if (state === 'done') {
    return (
      <p role="status" className="head" style={{ fontSize: 20 }}>
        {list === 'app' ? "You're on the list! You'll hear the day it's out." : "You're in! Your first postcard lands on Friday."}
      </p>
    )
  }
  const h = size === 'lg' ? 56 : 50
  return (
    <form onSubmit={go} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <div className="row stackable">
        <label htmlFor={id} className="sr-only">Email address</label>
        <input id={id} className="field" style={{ height: h }} type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn" style={{ height: h }} disabled={state === 'busy'}>{state === 'busy' ? 'Sending...' : button}</button>
      </div>
      {state === 'error' && <p role="alert" className="tiny" style={{ color: 'var(--accent)' }}>Hmm, that didn&apos;t go through. Try again?</p>}
      <p className="tiny quiet">{note ?? <>One email a week. Unsubscribe whenever. <a className="ul" href="/privacy">Privacy policy</a>.</>}</p>
    </form>
  )
}
