'use client'

import { useDialog } from './useEscape'
import { Unlock } from './Unlock'

export type SheetPractice = {
  kind: string; type: string; title: string; min: number; img: string; line: string
  sp?: string; yt?: string; here?: boolean; locked?: boolean
}

export function PracticeSheet({ p, onClose, onPlayHere }: { p: SheetPractice; onClose: () => void; onPlayHere: () => void }) {
  const ref = useDialog(onClose)
  return (
    <div className="scrim" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="pr-title" className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="eyebrow" style={{ fontSize: 12 }}>{p.kind}</span>
          <button type="button" className="xbtn" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <img className="doodle" src={p.img} alt="" style={{ width: 84, height: 84, objectFit: 'contain', flex: 'none' }} />
          <div>
            <h2 id="pr-title" className="head" style={{ fontSize: 26, lineHeight: 1.15 }}>{p.title}</h2>
            <p className="small quiet" style={{ marginTop: 4 }}>{p.min} minutes · {p.type}</p>
          </div>
        </div>
        <p style={{ fontSize: 16 }}>{p.line}</p>
        {p.sp && p.yt && (
          <div className="g2" style={{ gap: 10, marginTop: 4 }}>
            <a className="btn" style={{ height: 50, fontSize: 16 }} href={p.sp} target="_blank" rel="noopener">Listen on Spotify</a>
            <a className="btn-out" style={{ height: 50, fontSize: 16 }} href={p.yt} target="_blank" rel="noopener">Watch on YouTube</a>
          </div>
        )}
        {p.here && <button type="button" className="btn" style={{ height: 50, fontSize: 16, marginTop: 4 }} onClick={onPlayHere}>Play it right here</button>}
        {p.locked && <Unlock compact />}
        <p className="center quiet" style={{ fontSize: 15, marginTop: 6 }}>Not quite it? <a className="ul" href="/library" style={{ color: 'var(--ink)', fontWeight: 500 }}>Discover more in the library</a></p>
      </div>
    </div>
  )
}
