'use client'

import Link from 'next/link'
import { SOCIALS } from '@/lib/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'space-between' }}>
          <div style={{ maxWidth: 320 }}>
            <Link href="/" className="mark" aria-label="Techno Dojo home"><span>TECHNO</span><b>DOJO</b></Link>
            <p className="head" style={{ fontSize: 22, marginTop: 14 }}>Go hard. Stay whole.</p>
            <p className="quiet" style={{ marginTop: 8 }}>For the joy of being alive on any given Tuesday.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 56 }}>
            <nav aria-label="Practice" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p className="tiny quiet" style={{ letterSpacing: '0.16em', fontWeight: 500 }}>PRACTICE</p>
              <Link href="/app">The app</Link>
              <Link href="/library">Library</Link>
            </nav>
            <nav aria-label="Me" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p className="tiny quiet" style={{ letterSpacing: '0.16em', fontWeight: 500 }}>ME</p>
              <Link href="/about">My story</Link>
              <Link href="/postcards">Postcards</Link>
              <Link href="/join">Get the Friday postcards</Link>
            </nav>
            <nav aria-label="Find me" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p className="tiny quiet" style={{ letterSpacing: '0.16em', fontWeight: 500 }}>FIND ME</p>
              {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}
            </nav>
          </div>
        </div>
        <div style={{ marginTop: 40, paddingTop: 20, borderTop: '1px solid var(--line)', display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: 14 }} className="quiet">
          <span>© {new Date().getFullYear()} Techno Dojo</span>
          <Link href="/privacy">Privacy</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event('td-cookie-settings'))} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' }}>Cookie settings</button>
        </div>
      </div>
    </footer>
  )
}
