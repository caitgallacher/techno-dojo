import Link from 'next/link'
import { Nav } from '@/components/site/Nav'
import { Footer } from '@/components/site/Footer'
import { TryButton } from '@/components/site/Bits'

export const metadata = { title: 'Page not found | Techno Dojo', robots: { index: false } }

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="narrow center" style={{ paddingTop: 72, paddingBottom: 112, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ display: 'block', background: 'var(--card)', padding: '12px 22px', borderRadius: 20, fontSize: 17, boxShadow: '0 2px 10px rgba(0,0,0,.07)', marginBottom: 4 }}>No rush. Ever. (But this page isn&apos;t here.)</span>
        <img className="breathe" src="/art/sloth.webp" alt="A sloth buddy, breathing" style={{ width: 240, height: 240 }} />
        <p className="eyebrow" style={{ marginTop: 18 }}>404</p>
        <h1 className="h1s" style={{ marginTop: 10 }}>This page went for a walk.</h1>
        <p className="quiet" style={{ marginTop: 16, maxWidth: 520 }}>The link might be old, or the page moved when I gave the site a little makeover. Everything&apos;s still here, just somewhere else.</p>
        <div className="wrapr" style={{ marginTop: 30, justifyContent: 'center' }}>
          <TryButton />
          <Link className="btn-out" href="/library">Browse the library</Link>
        </div>
        <Link className="ul" href="/" style={{ marginTop: 18, fontSize: 16, fontWeight: 500 }}>Or head home</Link>
      </main>
      <Footer />
    </>
  )
}
