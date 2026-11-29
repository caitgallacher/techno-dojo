import type { Metadata } from 'next'
import Link from 'next/link'
import { POSTCARDS, photo, niceDate } from '@/lib/postcards'
import { Stamp } from '@/components/site/Stamp'
import { EmailForm } from '@/components/site/EmailForm'

export const metadata: Metadata = {
  title: 'Postcards from Cait: Weekly Stories, Science and Experiments',
  description: 'Every Friday I send a postcard from wherever my dojo is that week: a real story, the science behind it and one tiny experiment to try. Read them all here.',
  alternates: { canonical: '/postcards' },
}

const FILLS = ['#E1E7D2', '#F3D9C9', '#F7E3B8', '#E8E2D6']
const TILT = ['-1deg', '0.8deg', '-0.4deg', '1deg']

export default function Postcards() {
  const [latest, ...rest] = POSTCARDS
  return (
    <>
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 48 }}>
        <h1 className="h1">Postcards</h1>
        <p style={{ marginTop: 20, maxWidth: 640, fontSize: 20 }}>Every Friday I send a postcard from wherever my dojo is that week. A story, a question, a practice to try. Sometimes all three. Here they all are.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <p className="eyebrow" style={{ marginBottom: 16 }}>The latest</p>
        <Link href={`/postcards/${latest.slug}`} className="paper lift" style={{ display: 'flex', flexWrap: 'wrap', overflow: 'hidden', transform: 'rotate(-0.6deg)', boxShadow: '0 18px 40px rgba(23,20,17,.16)' }}>
          <div style={{ position: 'relative', flex: '1 1 380px', minHeight: 360 }}>
            <img src={photo(latest)} alt={latest.alt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div className="photo-label" style={{ right: 'auto' }}><p className="k">MY DOJO THIS WEEK</p><p className="v">{latest.place}</p></div>
          </div>
          <div style={{ flex: '1 1 360px', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div aria-hidden="true" style={{ width: 92, height: 92, borderRadius: 999, border: '2px dashed rgba(23,20,17,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-12deg)', fontSize: 10, letterSpacing: '0.14em', color: 'rgba(23,20,17,.55)', fontWeight: 600, textAlign: 'center', lineHeight: 1.4 }}>FRIDAY<br />NO. {latest.n}</div>
              <Stamp word={latest.stamp} art={latest.art} fill={FILLS[1]} />
            </div>
            <h2 className="head" style={{ fontSize: 'clamp(28px, 3.4vw, 40px)', lineHeight: 1.08 }}>{latest.subject}</h2>
            <p style={{ fontSize: 16 }}>{latest.answer}</p>
            <p className="small quiet" style={{ color: 'rgba(23,20,17,.6)' }}>{niceDate(latest.date)}</p>
            <p style={{ fontSize: 15, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>Read the postcard</p>
          </div>
        </Link>
      </section>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <h2 className="h2" style={{ fontSize: 36 }}>Every postcard so far</h2>
        <div className="g3" style={{ marginTop: 24, gap: 22 }}>
          {rest.map((p, k) => (
            <Link key={p.slug} href={`/postcards/${p.slug}`} className="paper lift" style={{ padding: '12px 12px 22px', display: 'flex', flexDirection: 'column', gap: 10, transform: `rotate(${TILT[k % 4]})` }}>
              <div style={{ position: 'relative', height: 200, borderRadius: 6, overflow: 'hidden', background: FILLS[k % 4] }}>
                <img src={photo(p)} alt={p.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="photo-label"><p className="k">MY DOJO THIS WEEK</p><p className="v">{p.place}</p></div>
              </div>
              <div style={{ padding: '4px 10px 0', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <p style={{ fontSize: 11, letterSpacing: '0.14em', fontWeight: 600, color: 'rgba(23,20,17,.55)' }}>NO. {p.n} · {niceDate(p.date).toUpperCase()}</p>
                  <Stamp word={p.stamp} art={p.art} size="sm" fill={FILLS[k % 4]} />
                </div>
                <h3 className="head" style={{ fontSize: 21, lineHeight: 1.25 }}>{p.subject}</h3>
                <p style={{ fontSize: 15, flex: 1 }}>{p.answer.split('. ')[0]}.</p>
                <p style={{ fontSize: 14, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>Read it</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div style={{ background: 'var(--peach)', borderRadius: 32, padding: 'clamp(28px, 4vw, 44px)', display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
          <div style={{ flex: '1 1 340px' }}>
            <h2 className="head" style={{ fontSize: 28 }}>Want the next one in your inbox?</h2>
            <p style={{ marginTop: 8, fontSize: 16 }}>They land in your inbox first, every Friday.</p>
          </div>
          <div style={{ flex: '1 1 380px' }}><EmailForm list="postcards" id="pc-em" button="Send me postcards" /></div>
        </div>
      </section>
    </>
  )
}
