import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { POSTCARDS, photo, niceDate, readMinutes } from '@/lib/postcards'
import { Prose } from '@/components/site/Prose'
import { Stamp } from '@/components/site/Stamp'
import { EmailForm } from '@/components/site/EmailForm'
import { SITE_URL } from '@/lib/site'

export function generateStaticParams() {
  return POSTCARDS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = POSTCARDS.find((x) => x.slug === slug)
  if (!p) return {}
  const short = p.title.length > 60 ? p.subject.replace(/[.!]$/, '') + ' | Techno Dojo' : p.title
  return {
    title: short,
    description: p.description,
    alternates: { canonical: `/postcards/${p.slug}` },
    openGraph: { type: 'article', title: p.title, description: p.description, images: [photo(p)], publishedTime: p.date },
  }
}

export default async function PostcardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = POSTCARDS.findIndex((x) => x.slug === slug)
  if (i < 0) notFound()
  const p = POSTCARDS[i]
  const newer = POSTCARDS[i - 1], older = POSTCARDS[i + 1]
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
    datePublished: p.date, image: `${SITE_URL}${photo(p)}`, url: `${SITE_URL}/postcards/${p.slug}`,
    author: { '@type': 'Person', name: 'Cait Gallacher', url: `${SITE_URL}/about` }, publisher: { '@type': 'Organization', name: 'Techno Dojo' },
  }
  return (
    <article className="narrow" style={{ paddingTop: 56, paddingBottom: 96 }}>
      <Link className="ul small" href="/postcards">All postcards</Link>
      <div className="paper" style={{ marginTop: 20, padding: 12, transform: 'rotate(-0.4deg)' }}>
        <div style={{ position: 'relative', borderRadius: 6, overflow: 'hidden', aspectRatio: '3 / 2', background: '#E8E2D6' }}>
          <img src={photo(p)} alt={p.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%' }} />
          <div className="photo-label" style={{ right: 'auto' }}><p className="k">MY DOJO THIS WEEK</p><p className="v">{p.place}</p></div>
          <div style={{ position: 'absolute', top: 12, right: 12 }}><Stamp word={p.stamp} art={p.art} fill="#F3D9C9" /></div>
        </div>
      </div>
      <h1 className="h1s" style={{ marginTop: 32 }}>{p.title}</h1>
      <p className="small quiet" style={{ marginTop: 12 }}>Postcard No. {p.n} · {niceDate(p.date)} · {readMinutes(p)} minute read · by <Link className="ul" href="/about">Cait</Link></p>
      <div style={{ marginTop: 22, background: 'var(--sage)', borderRadius: 22, padding: '18px 22px' }}>
        <p className="eyebrow" style={{ fontSize: 12 }}>The short answer</p>
        <p style={{ marginTop: 8, fontSize: 18 }}>{p.answer}</p>
      </div>
      <div className="prose" style={{ marginTop: 32 }}>
        {(() => {
          const [before, after] = p.body.split('[[try]]')
          const box = p.tryThis && (
            <div style={{ background: 'var(--goldsoft)', borderRadius: 24, padding: '22px 26px' }}>
              <p className="eyebrow" style={{ color: 'var(--quiet)' }}>Try this</p>
              <div className="head" style={{ marginTop: 8, display: 'grid', gap: 12, fontSize: 21, lineHeight: 1.35, fontWeight: 500 }}>
                {p.tryThis.split(/\n+/).map((l, k) => {
                  const step = l.match(/^(\d+\.) (.*)$/)
                  return step
                    ? <p key={k} style={{ margin: 0, display: 'flex', gap: 10 }}><span style={{ flex: '0 0 1em' }}>{step[1]}</span><span>{step[2]}</span></p>
                    : <p key={k} style={{ margin: 0 }}>{l}</p>
                })}
              </div>
            </div>
          )
          return <><Prose text={before.trim()} />{box}{after && <Prose text={after.trim()} />}</>
        })()}
        <p className="head" style={{ fontSize: 20 }}>Go hard. Stay whole.<br />— Cait</p>
        {p.practice && (
          <p className="small"><strong>Practice it:</strong> <Link href={p.practice.href}>{p.practice.label}</Link></p>
        )}
      </div>
      {p.sources.length > 0 && (
        <div style={{ marginTop: 40, borderTop: '1px solid var(--line)', paddingTop: 18, fontSize: 14 }} className="quiet">
          <p style={{ fontWeight: 500 }}>Sources</p>
          {p.sources.map((s) => <p key={s.text} style={{ marginTop: 6 }}>{s.url ? <a className="ul" href={s.url} target="_blank" rel="noopener">{s.text}</a> : s.text}</p>)}
        </div>
      )}
      <div style={{ marginTop: 40, background: 'var(--peach)', borderRadius: 28, padding: 'clamp(22px, 4vw, 32px)' }}>
        <h2 className="head" style={{ fontSize: 26 }}>Want a postcard from me every Friday?</h2>
        <p style={{ marginTop: 6, marginBottom: 16, fontSize: 16 }}>One story, the science behind it, and a tiny experiment. Plus a free session just for the list.</p>
        <EmailForm list="postcards" id="post-em" button="Send me postcards" size="md" />
      </div>
      <nav aria-label="More postcards" style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', fontSize: 15 }}>
        {older ? <Link className="ul" href={`/postcards/${older.slug}`}>← {older.subject}</Link> : <span />}
        {newer && <Link className="ul" href={`/postcards/${newer.slug}`}>{newer.subject} →</Link>}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  )
}
