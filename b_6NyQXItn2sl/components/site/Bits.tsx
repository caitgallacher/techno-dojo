'use client'

import { useState } from 'react'
import { useSite } from './SiteProvider'
import type { SheetPractice } from './PracticeSheet'

export function TryButton({ label = 'Try a free practice', className = 'btn', style }: { label?: string; className?: string; style?: React.CSSProperties }) {
  const { openPlayer } = useSite()
  return <button type="button" className={className} style={style} onClick={() => openPlayer()}>{label}</button>
}

const BUDDIES = [
  ['stone', 'Breathe with me?', 'A smiling river stone buddy, breathing'],
  ['mug-matcha', 'Steeping. One sec.', 'A mug of matcha buddy, breathing'],
  ['disco', 'Slow dance?', 'A disco ball buddy, breathing'],
  ['sun', 'Morning! Breathe with me?', 'A sun buddy, breathing'],
  ['moon', 'Shhh. Breathe with me?', 'A crescent moon buddy, breathing'],
  ['sloth', 'No rush. Ever.', 'A sloth buddy, breathing'],
  ['tiger', 'In through the nose. Like a big cat.', 'A tiger buddy, breathing'],
  ['mango', 'Ripe and ready.', 'A mango buddy, breathing'],
] as const

export function BuddyHero() {
  const [i, setI] = useState(0)
  const [file, line, alt] = BUDDIES[i % BUDDIES.length]
  return (
    <>
      <span aria-live="polite" style={{ display: 'block', background: 'var(--card)', color: 'var(--ink)', padding: '12px 22px', borderRadius: 20, fontSize: 17, boxShadow: '0 2px 10px rgba(0,0,0,.07)', marginBottom: 4 }}>{line}</span>
      <img className="breathe" src={`/art/${file}.webp`} alt={alt} width={290} height={290} style={{ width: 'min(290px, 70vw)', height: 'auto' }} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, marginTop: 2 }}>
        <button type="button" onClick={() => setI(i + 1)} style={{ height: 36, padding: '0 14px', borderRadius: 999, border: '1px solid var(--line)', background: 'transparent', color: 'var(--ink)', font: 'inherit', fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" /></svg>
          Swap buddy
        </button>
        <span style={{ fontSize: 12 }} className="quiet">You&apos;ll pick your own in the app.</span>
      </div>
    </>
  )
}

const SPE = 'https://open.spotify.com/episode/', YTE = 'https://youtu.be/'
type Tile = { q: string; bg: string; fg: string; art: string; artStyle?: React.CSSProperties; p: SheetPractice }
const TILES: Tile[] = [
  { q: "Physically, you're at dinner. Mentally, you're still at work.", bg: 'var(--sage)', fg: 'var(--ink)', art: 'in-between', p: { kind: 'Sessions · Meditation', type: 'guided meditation', title: 'Eliminating Past and Future', min: 19, img: '/art/in-between.webp', sp: SPE + '7LlbbTTSGIhfBiNmPCbYHC', yt: YTE + '0v5j4Dqc0DU', line: "Ever get to the end of a day and realize you missed most of it? This one's about catching yourself drifting off, and coming back. Again and again. (That's the practice.)" } },
  { q: 'You have no idea how this is going to turn out. (Which can be scary... or exciting... usually both 😉)', bg: '#2E3D28', fg: '#F2EDE4', art: 'hammock', artStyle: { filter: 'brightness(1.4)' }, p: { kind: 'Sessions · Meditation', type: 'guided meditation', title: 'Sitting in Uncertainty', min: 17, img: '/art/hammock.webp', locked: true, line: "For when you're waiting to find out. The job, the move, the 'can we talk later?' text. A way to sit with not knowing, without needing to fix it." } },
  { q: "Monday motivation: you're refuelled, fired up, and you've got big plans for this week.", bg: 'var(--goldsoft)', fg: 'var(--ink)', art: 'morning-light', p: { kind: 'Daily Dojo · Meditation', type: 'Monday morning', title: 'Monday Focus', min: 7, img: '/art/morning-light.webp', sp: SPE + '2T1OlXpNcMyRGYikT9tRgN', yt: YTE + '0ZwVLE4nZXQ', line: "Monday's a clean slate. Seven minutes to get clear on what you want this week to be about, before your inbox decides for you." } },
  { q: 'Something big just changed.\nNew month?\nNew city?\nNew chapter?', bg: 'var(--peach)', fg: 'var(--ink)', art: 'plane', p: { kind: 'Rituals · Meditation', type: 'for the first of the month', title: 'New Month', min: 18, img: '/art/showing-up.webp', sp: SPE + '1EB6TFYuu1xBYpzOnMrINr', yt: YTE + '0MzghuT9GmI', line: 'Close out last month. Then pick one word for who you want to be in this one. (It works for a new city or a new chapter too.)' } },
  { q: "You've been feeling a bit off lately, and you can't quite say why.", bg: '#B4532A', fg: '#FFF7EE', art: 'heartbeat', artStyle: { filter: 'brightness(0) invert(1)', opacity: 0.85 }, p: { kind: 'Sessions · Meditation', type: 'guided meditation', title: 'The Signals', min: 29, img: '/art/heartbeat.webp', sp: SPE + '07BrKYpXTCLx76DLdD9r6Y', yt: YTE + '4K-BXQ7KMac', line: "Your body usually knows how you're doing before you do. This one's about learning to listen in." } },
  { q: "Honestly? Life's pretty great right now. And you don't want to miss it.", bg: 'var(--sand)', fg: 'var(--ink)', art: 'savour', p: { kind: 'Free practice · Breathwork', type: 'in 4, out 6', title: 'Calming', min: 7, img: '/art/savour.webp', here: true, line: 'Slow in, longer out. Seven minutes to soak up a good day instead of rushing past it. No sign-up, it plays right here.' } },
]

export function HomeTiles() {
  const { openSheet } = useSite()
  return (
    <div className="g3" style={{ marginTop: 32 }}>
      {TILES.map((t) => (
        <button key={t.p.title} type="button" className="tile lift" aria-haspopup="dialog" onClick={() => openSheet(t.p)} style={{ background: t.bg, color: t.fg }}>
          <img className={`art${t.artStyle ? "" : " doodle"}`} src={`/art/${t.art}.webp`} alt="" style={{ ...t.artStyle }} />
          <span className="q">{t.q}</span>
          <span className="playpill"><i aria-hidden="true">▶</i>{t.p.title} · {t.p.min} min</span>
        </button>
      ))}
    </div>
  )
}
