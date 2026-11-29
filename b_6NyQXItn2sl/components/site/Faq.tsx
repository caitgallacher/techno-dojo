export type QA = { q: string; a: string }

/** Questions as plain details, plus the same text as structured data for search and AI answers. */
export function Faq({ items, title = 'Questions people ask me', aside }: { items: QA[]; title?: string; aside?: React.ReactNode }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) }
  return (
    <section className="wrap sec split" style={{ paddingTop: 24 }}>
      <div style={{ flex: '1 1 320px' }}>
        <h2 className="h2" style={{ fontSize: 'clamp(30px, 4vw, 40px)' }}>{title}</h2>
        {aside && <p className="quiet" style={{ marginTop: 14 }}>{aside}</p>}
      </div>
      <div className="faq" style={{ flex: '2 1 560px' }}>
        {items.map((i, k) => (
          <details key={i.q} open={k === 0}><summary>{i.q}</summary>{i.a.split('\n\n').map((t) => <p key={t}>{t}</p>)}</details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  )
}
