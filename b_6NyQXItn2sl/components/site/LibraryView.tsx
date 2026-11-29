'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { LIBRARY, type Section } from '@/lib/library'
import { Unlock } from './Unlock'

const CHIPS = [['all', 'Everything'], ['med', 'Meditation'], ['breath', 'Breathwork'], ['short', 'Under 10 minutes']] as const

export function LibraryView() {
  const [f, setF] = useState<(typeof CHIPS)[number][0]>('all')
  const [q, setQ] = useState('')
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return LIBRARY.filter((x) => f === 'all' || f === 'short' || (f === 'med' && x.kind === 'MEDITATION') || (f === 'breath' && x.kind === 'BREATHWORK'))
      .map((x): Section => ({ ...x, items: x.items.filter((i) => (f !== 'short' || i.min < 10) && (!needle || `${i.title} ${i.line} ${x.title}`.toLowerCase().includes(needle))) }))
      .filter((x) => x.items.length > 0)
  }, [f, q])

  return (
    <>
      <div className="wrap" style={{ paddingBottom: 24, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <label htmlFor="lib-search" className="sr-only">Search the library</label>
        <div style={{ flex: '1 1 260px', maxWidth: 360, height: 46, borderRadius: 999, border: '1.5px solid var(--line)', background: 'var(--field)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', boxSizing: 'border-box' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input id="lib-search" type="search" placeholder="Search, like sleep or Monday" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1, minWidth: 0, border: 0, background: 'transparent', color: 'var(--ink)', font: 'inherit', fontSize: 15, outline: 'none' }} />
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }} role="group" aria-label="Filter practices">
          {CHIPS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={f === id} onClick={() => setF(id)} style={{ height: 44, padding: '0 20px', borderRadius: 999, border: `1.5px solid ${f === id ? '#B4532A' : 'var(--line)'}`, background: f === id ? '#B4532A' : 'transparent', color: f === id ? '#FFF7EE' : 'inherit', font: 'inherit', fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>{label}</button>
          ))}
        </div>
      </div>

      {shown.length === 0 && <p className="wrap quiet" style={{ paddingTop: 40, paddingBottom: 40 }}>Nothing matches that one. Try another word?</p>}

      {shown.map((sec) => (
        <section key={sec.id} id={sec.id} className="wrap" style={{ paddingTop: 48, paddingBottom: 24, scrollMarginTop: 80 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-end', justifyContent: 'space-between', borderTop: '1px solid var(--line)', paddingTop: 40 }}>
            <div style={{ maxWidth: 680 }}>
              <p className="eyebrow">{sec.kind}</p>
              <h2 className="h2" style={{ marginTop: 8, fontSize: 'clamp(30px, 4vw, 40px)' }}>{sec.title}</h2>
              <p className="quiet" style={{ marginTop: 10 }}>{sec.desc}</p>
            </div>
            {sec.story && <Link href="/library/30-day-breathwork" style={{ height: 40, padding: '0 16px', borderRadius: 999, background: 'var(--goldsoft)', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}>Why I made this</Link>}
          </div>

          {!sec.compact && (
            <div className="g3" style={{ marginTop: 28, gap: 20 }}>
              {sec.items.map((it) => (
                <article key={it.title} className="pcard lift" style={{ background: sec.fill }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <img className="doodle" src={it.img} alt="" style={{ width: 84, height: 84, objectFit: 'contain' }} />
                    <span style={{ fontSize: 13, fontWeight: 500, padding: '6px 12px', borderRadius: 999, background: 'var(--bg)' }}>{it.min} min</span>
                  </div>
                  <h3 className="head" style={{ fontSize: 21, lineHeight: 1.25 }}>{it.title}</h3>
                  <p style={{ fontSize: 15, flex: 1 }}>{it.line}</p>
                  {it.locked ? <Unlock /> : (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                      {it.links.map((l) => <a key={l.label} className="chip" style={{ height: 38, padding: '0 14px' }} href={l.href} target="_blank" rel="noopener">{l.label}</a>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {sec.compact && (
            <div className="g2" style={{ marginTop: 28, gap: 10 }}>
              {sec.items.map((it) => (
                <article key={it.title} style={{ background: sec.fill, borderRadius: 22, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{ flex: 'none', width: 58, height: 58, borderRadius: 999, background: 'var(--bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
                    <span className="quiet" style={{ fontSize: 10, letterSpacing: '0.12em' }}>DAY</span>
                    <span className="head" style={{ fontSize: 22 }}>{it.n}</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 className="sr-only">{it.title}</h3>
                    <p style={{ fontSize: 15 }}>{it.line}</p>
                    <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="quiet" style={{ fontSize: 13, marginRight: 4 }}>{it.min} min</span>
                      {it.links.map((l) => <a key={l.label} className="chip" style={{ height: 30, padding: '0 12px', fontSize: 13 }} href={l.href} target="_blank" rel="noopener" aria-label={`${it.title} on ${l.label}`}>{l.label}</a>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      ))}
    </>
  )
}
