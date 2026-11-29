import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailForm } from '@/components/site/EmailForm'
import { POSTCARDS } from '@/lib/postcards'

export const metadata: Metadata = {
  title: 'Get a Postcard from Cait Every Friday | Techno Dojo',
  description: 'One email a week: a real story, the science behind it and a tiny experiment to try. Plus Sitting in Uncertainty, a 17-minute session free for the list.',
  alternates: { canonical: '/join' },
}

export default function Join() {
  const recent = POSTCARDS.slice(0, 3)
  const fills = ['var(--sage)', 'var(--peach)', 'var(--goldsoft)']
  return (
    <section className="narrow center" style={{ paddingTop: 40, paddingBottom: 104, maxWidth: 620, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 180, height: 180 }} role="img" aria-label="A river stone buddy waving hello">
        <img src="/art/cushion.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        <img className="breathe" src="/art/body-wave.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>
      <p className="eyebrow" style={{ marginTop: 14 }}>Postcards, every Friday</p>
      <h1 className="h1s" style={{ marginTop: 10 }}>Want a postcard from me every Friday?</h1>
      <p style={{ marginTop: 16, fontSize: 18 }}>From wherever my dojo is that week. A real story, the science behind it (named lightly, sources at the bottom), and one tiny experiment to try.</p>
      <p className="quiet" style={{ marginTop: 10 }}>Plus Sitting in Uncertainty, a 17-minute session that&apos;s free for everyone on the list.</p>
      <div style={{ width: '100%', marginTop: 26, textAlign: 'left' }}>
        <EmailForm list="postcards" id="join-em" button="Send me postcards" note={<>One email a week, Fridays. Unsubscribe whenever. <a className="ul" href="/privacy">Privacy policy</a>.</>} />
      </div>
      <div style={{ width: '100%', marginTop: 36, display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}>
        <p className="tiny quiet" style={{ letterSpacing: '0.16em', fontWeight: 500 }}>RECENT POSTCARDS</p>
        {recent.map((p, i) => (
          <Link key={p.slug} href={`/postcards/${p.slug}`} className="head lift" style={{ background: fills[i], borderRadius: 18, padding: '14px 18px', fontSize: 17 }}>{p.subject}</Link>
        ))}
      </div>
      <Link className="ul" href="/" style={{ marginTop: 32, fontSize: 15, fontWeight: 500 }}>Or have a look around first</Link>
    </section>
  )
}
