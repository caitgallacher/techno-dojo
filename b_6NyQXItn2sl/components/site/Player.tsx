'use client'

import { useEffect, useRef, useState } from 'react'
import { useDialog } from './useEscape'

const PICKS = {
  calm: { title: 'Calmer', pattern: 'Calming · in 4, out 6', blurb: 'For when your head is busy and you want to come down a notch. Longer breaths out than in.' },
  steady: { title: 'Steadier', pattern: 'Steadying · in 5, out 5', blurb: 'For when you feel flat or scattered and want to find your feet. Even breaths, in and out.' },
} as const

export function Player({ initial, onClose }: { initial: 'calm' | 'steady'; onClose: () => void }) {
  const ref = useDialog(onClose)
  const [pick, setPick] = useState<'calm' | 'steady'>(initial)
  const [url, setUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>('loading')
  const audio = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    let live = true
    setStatus('loading'); setUrl(null)
    fetch(`/api/free-practice?id=${pick}`).then((r) => r.json()).then((d) => {
      if (!live) return
      if (d.ready && d.url) { setUrl(d.url); setStatus('ready') } else setStatus('missing')
    }).catch(() => live && setStatus('missing'))
    return () => { live = false }
  }, [pick])

  return (
    <div className="scrim" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="player-title" className="modal" style={{ maxWidth: 520 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="eyebrow">A free practice · 6 minutes</span>
          <button type="button" className="xbtn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <h2 id="player-title" className="head" style={{ fontSize: 28, lineHeight: 1.15 }}>How do you want to feel?</h2>
        <div className="g2" style={{ gap: 10 }} role="group" aria-label="Pick a practice">
          {(['calm', 'steady'] as const).map((k) => (
            <button key={k} type="button" aria-pressed={pick === k} onClick={() => setPick(k)} style={{ textAlign: 'left', borderRadius: 20, padding: '14px 16px', background: k === 'calm' ? 'var(--sage)' : 'var(--peach)', border: `2px solid ${pick === k ? '#B4532A' : 'transparent'}`, color: 'var(--ink)', font: 'inherit', cursor: 'pointer' }}>
              <span className="head" style={{ display: 'block', fontSize: 19 }}>{PICKS[k].title}</span>
              <span className="tiny quiet">{PICKS[k].pattern}</span>
            </button>
          ))}
        </div>
        <p className="small">{PICKS[pick].blurb}</p>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
          <div style={{ position: 'relative', width: 150, height: 150 }} role="img" aria-label="A river stone buddy, breathing with you">
            <img src="/art/cushion.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <div className="breathe" style={{ position: 'absolute', inset: 0 }}>
              <img src="/art/body.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
              <img className="peek" src="/art/eyes-open.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            </div>
          </div>
        </div>
        {status === 'ready' && url && <audio ref={audio} controls autoPlay src={url} style={{ width: '100%' }}>Your browser can&apos;t play audio here.</audio>}
        {status === 'loading' && <p className="small quiet center">Getting it ready...</p>}
        {status === 'missing' && <p className="small center">This one&apos;s taking a breather. Try the <a className="ul" href="/library">library</a> while I sort it out?</p>}
        <p className="tiny quiet center">The same two practices the app starts everyone with. No sign-up.</p>
      </div>
    </div>
  )
}
