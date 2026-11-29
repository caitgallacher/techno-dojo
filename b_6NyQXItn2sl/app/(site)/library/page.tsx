import type { Metadata } from 'next'
import { LibraryView } from '@/components/site/LibraryView'
import { Faq } from '@/components/site/Faq'

export const metadata: Metadata = {
  title: 'Free Guided Meditations and Breathwork Library | Techno Dojo',
  description: 'Every Techno Dojo practice in one place: guided meditations, short morning meditations, rituals for a new month and a free 30-day breathwork program.',
  alternates: { canonical: '/library' },
}

const FAQ = [
  { q: 'New to this?', a: 'Perfect. Every one of these works the very first time you sit down. If you want somewhere to start, try Eliminating Past and Future, or whichever Daily Dojo matches today.' },
  { q: 'Why no music in the meditations?', a: "Music is lovely. It's also a lot to pay attention to. I want your attention free to wander and come back, because that's the whole practice. (The breathwork has music. I made it myself. Be nice.)" },
  { q: 'How often should I listen?', a: 'Little and often beats long and rare. A few minutes most days does more than an hour once a month.' },
  { q: 'Is breathwork safe for everyone?', a: "These are gentle, but breathwork isn't one-size-fits-all. If you're pregnant, or you have a heart condition, epilepsy, panic attacks, a breathing condition, or anything else that changing how you breathe could affect, check with your doctor first, especially before the breath holds (they start on Day 6). Never practice while driving, in water, or anywhere a little dizziness could hurt you. Feeling light-headed? Stop, and breathe the way you usually do." },
  { q: "What's the difference between the library and the app?", a: "The library is what I've recorded, the same for everyone. The app (coming soon) makes a new practice for you each day, based on how you're doing." },
]

export default function Library() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 40, display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 520px' }}>
          <h1 className="h1">The library</h1>
          <p style={{ marginTop: 20, maxWidth: 620, fontSize: 20 }}>Every practice I&apos;ve recorded, free on Spotify and YouTube. Pick whatever fits today.</p>
        </div>
        <img className="doodle" src="/art/hammock.webp" alt="" style={{ width: 190, height: 190, objectFit: 'contain' }} />
      </section>
      <LibraryView />
      <div style={{ paddingTop: 64 }}>
        <Faq items={FAQ} aside="Coming next: practices for moving countries, starting over, and ending a chapter. (Writing these from experience. Lots of it.)" />
      </div>
    </>
  )
}
