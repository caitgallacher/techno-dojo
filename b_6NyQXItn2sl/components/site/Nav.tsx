'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { NAV } from '@/lib/site'
import { useSite } from './SiteProvider'

export function Nav() {
  const path = usePathname()
  const { openPlayer } = useSite()
  const [open, setOpen] = useState(false)
  const on = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="mark" aria-label="Techno Dojo home"><span>TECHNO</span><b>DOJO</b></Link>
        <nav aria-label="Main" className="nav-links">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={on(n.href) ? 'page' : undefined}>
              {n.label}{n.soon && <span className="soon">SOON</span>}
            </Link>
          ))}
        </nav>
        <button type="button" className="btn btn-sm nav-cta" onClick={() => openPlayer()}>Try a free practice</button>
        <button type="button" className="nav-burger" aria-expanded={open} aria-controls="nav-sheet" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      <nav id="nav-sheet" aria-label="Main" className={`nav-sheet${open ? ' open' : ''}`}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={on(n.href) ? 'page' : undefined}>
            {n.label}{n.soon && <span className="soon">SOON</span>}
          </Link>
        ))}
        <button type="button" className="btn" style={{ marginTop: 16 }} onClick={() => { setOpen(false); openPlayer() }}>Try a free practice</button>
      </nav>
    </header>
  )
}
