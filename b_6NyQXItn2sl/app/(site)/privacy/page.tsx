import type { Metadata } from 'next'
import { PRIVACY_HTML } from '@/lib/privacy'

export const metadata: Metadata = {
  title: 'Privacy Policy | Techno Dojo',
  description: 'How Techno Dojo handles your information, in plain English: what I collect, why, who helps me run things, cookies, and your rights.',
  alternates: { canonical: '/privacy' },
}

export default function Privacy() {
  return (
    <article className="narrow" style={{ paddingTop: 72, paddingBottom: 104 }}>
      <p className="eyebrow">Privacy policy</p>
      <h1 className="h1s" style={{ marginTop: 10 }}>Your information, in plain English</h1>
      <p className="small quiet" style={{ marginTop: 14 }}>Last updated: 29 November 2026</p>
      <div className="prose" style={{ marginTop: 28 }} dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }} />
      <p className="head" style={{ marginTop: 48, fontSize: 20 }}>Thanks for trusting me with your inbox. I don&apos;t take it lightly.<br />— Cait</p>
    </article>
  )
}
