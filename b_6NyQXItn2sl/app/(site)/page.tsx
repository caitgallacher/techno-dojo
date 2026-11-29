import Link from 'next/link'
import { BuddyHero, HomeTiles, TryButton } from '@/components/site/Bits'
import { EmailForm } from '@/components/site/EmailForm'
import { Faq } from '@/components/site/Faq'
import { AppProgress, Stripe, WipBadge } from '@/components/site/AppProgress'

const LIB = [
  ['Sessions', 'in-between', 'var(--sage)', 'sessions', 'The longer ones. Each trains one thing: coming back to now, listening to your body, or choosing how you respond.'],
  ['Daily Dojo', 'morning-light', 'var(--peach)', 'daily-dojo', 'A short one for every weekday morning, Monday to Friday. Six to eight minutes. Pairs well with your first coffee.'],
  ['Rituals', 'showing-up', 'var(--goldsoft)', 'rituals', 'For the moments with a bit of weight to them. A new month, halfway through the year, a day for the people you love. More as life keeps happening.'],
  ['30-Day Breathwork', 'nose', 'var(--sand)', '30-day-breathwork', "Thirty days, under ten minutes each. Start with the basics, build up, and by the end you're leading yourself."],
]

const FAQ = [
  { q: 'What is Techno Dojo?', a: "Breathwork and meditation by me, Cait. There's a free library of practices I've recorded, an email every Friday, and an app on the way. It's for anyone who loves being alive and wants to feel more of it." },
  { q: 'Is it free?', a: 'The library is. Every practice is on Spotify and YouTube, and one special session unlocks free when you sign up for my Friday postcards.' },
  { q: 'Do I need any experience?', a: "Nope. If you're breathing, you're in. (You're doing it right now. Look at you.)" },
  { q: "What's the difference between breathwork and meditation?", a: 'Breathwork means changing how you breathe on purpose: slower, longer, a different rhythm. Meditation is more about where your attention goes. They overlap a lot, and I use both.' },
  { q: 'When is the app coming out?', a: "Soon. A small inner circle is testing it right now. Pop your email in above and you'll hear the day it's out." },
]

export default function Home() {
  return (
    <>
      <section className="wrap" style={{ padding: '48px 32px 88px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <BuddyHero />
        <p className="eyebrow" style={{ marginTop: 22 }}>Breathwork and meditation, by Cait</p>
        <h1 className="h1" style={{ marginTop: 12 }}>Go hard. Stay whole.</h1>
        <p className="head" style={{ marginTop: 18, fontWeight: 500, fontSize: 'clamp(21px, 2.6vw, 26px)', letterSpacing: '-0.015em' }}>For the joy of being alive on any given Tuesday.</p>
        <p className="quiet" style={{ marginTop: 16, maxWidth: 540 }}>Free guided breathwork and meditations, recorded by me. For big days, ordinary days and everything in between.</p>
        <TryButton style={{ marginTop: 30, height: 58, padding: '0 34px', fontSize: 18 }} />
        <p className="small quiet" style={{ marginTop: 12 }}>No sign-up. Just press play.</p>
        <Link className="ul" href="/library" style={{ marginTop: 14, fontSize: 16, fontWeight: 500 }}>Or browse the free library</Link>
      </section>

      <section aria-label="What Techno Dojo means" className="wrap" style={{ paddingBottom: 96 }}>
        <div className="g2" style={{ gap: 16 }}>
          <div style={{ background: '#171411', color: '#F2EDE4', borderRadius: 28, padding: 30, display: 'flex', flexDirection: 'column', gap: 10, border: '1px solid var(--line)' }}>
            <p className="eyebrow" style={{ color: '#F7E3B8' }}>Techno</p>
            <p className="head" style={{ fontSize: 30, lineHeight: 1.15 }}>The part of you that loves going hard.</p>
            <p style={{ fontSize: 17, opacity: 0.85 }}>Big goals, full days, saying yes to the thing that scares you a bit.</p>
          </div>
          <div style={{ background: 'var(--sage)', borderRadius: 28, padding: 30, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <p className="eyebrow">Dojo</p>
            <p className="head" style={{ fontSize: 30, lineHeight: 1.15 }}>The part that wants to feel alive while you do it.</p>
            <p style={{ fontSize: 17 }}>Joy, play, the people around you, and actually being there for your own life.</p>
          </div>
        </div>
        <p className="head center" style={{ marginTop: 20, fontWeight: 500, fontSize: 20 }}>You don&apos;t have to pick one. (I tried. It didn&apos;t work.)</p>
      </section>

      <section className="wrap sec">
        <h2 className="h2">Maybe you&apos;re here because...</h2>
        <HomeTiles />
        <p className="quiet" style={{ marginTop: 24 }}>Same here. That&apos;s why I made these.</p>
      </section>

      <section className="wrap sec">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ maxWidth: 640 }}>
            <h2 className="h2">The free library</h2>
            <p className="quiet" style={{ marginTop: 14 }}>Everything I&apos;ve recorded, free. Pick whatever fits today.</p>
          </div>
          <Link className="ul" href="/library" style={{ fontWeight: 500, fontSize: 16 }}>See the whole library</Link>
        </div>
        <div className="g2" style={{ marginTop: 32 }}>
          {LIB.map(([t, img, bg, id, d]) => (
            <Link key={t} href={`/library#${id}`} className="libcard lift" style={{ background: bg }}>
              <img className="doodle" src={`/art/${img}.webp`} alt="" style={{ width: 'clamp(72px, 9vw, 104px)', height: 'auto', flex: 'none' }} />
              <div style={{ flex: 1 }}><h3 className="h3">{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
              <span aria-hidden="true" className="arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec split" style={{ alignItems: 'center', gap: 56 }}>
        <img src="/art/cait.jpg" alt="Cait standing in a golden field at sunset, smiling over her shoulder" style={{ flex: '1 1 380px', maxWidth: 500, width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 28 }} />
        <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: 16, fontSize: 20 }}>
          <h2 className="h2">Hi, I&apos;m Cait.</h2>
          <p>For years I thought the good life would start once I got the thing. The dream job. The dream apartment. The dream boyfriend. The dream trip.</p>
          <p>Then I noticed something. Every time I got the thing, I already wanted the next one.</p>
          <p>And everyone seemed to agree on the plan: work hard now, enjoy it later. Later. Later. Around 65, probably.</p>
          <p>I&apos;m all for working hard. (Hi, Techno.) I just didn&apos;t want to wait until I got there to enjoy the ride. I wanted the good life on the way. On a random Tuesday. In the bus queue. In the sea.</p>
          <p className="quiet" style={{ fontSize: 18 }}>Techno Dojo is for anyone who loves being alive. Come be curious with me.</p>
          <Link className="ul" href="/about" style={{ fontWeight: 500, fontSize: 16 }}>Read my story</Link>
        </div>
      </section>

      <section style={{ background: 'var(--sand)', paddingBottom: 96 }}>
        <Stripe />
        <div className="wrap" style={{ paddingTop: 80, display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ maxWidth: 700 }}>
              <p className="eyebrow" style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}>The app <WipBadge /></p>
              <h2 className="h2" style={{ marginTop: 14 }}>A practice that&apos;s different every day (because you are)</h2>
              <p style={{ marginTop: 16 }}>I&apos;m building an app that makes you a brand-new practice every morning, shaped around your goal and how you&apos;re feeling that day. A small inner circle is testing it right now, and it&apos;s getting good. (I might be a little obsessed.)</p>
            </div>
            <Link className="ul" href="/app" style={{ fontWeight: 500, fontSize: 16 }}>Peek at how it works</Link>
          </div>
          <AppProgress />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 24px', alignItems: 'center' }}>
            <p className="head" style={{ fontSize: 22 }}>Want to know the day it&apos;s out?</p>
            <div style={{ flex: '1 1 420px', maxWidth: 560 }}><EmailForm list="app" id="em-app" button="Tell me first!" size="md" note={<>Just the launch news. <a className="ul" href="/privacy">Privacy policy</a>.</>} /></div>
          </div>
        </div>
      </section>

      <div style={{ paddingTop: 80 }}><Faq items={FAQ} /></div>

      <section className="wrap sec">
        <div style={{ background: 'var(--peach)', borderRadius: 32, padding: 'clamp(28px, 4vw, 44px) clamp(22px, 4vw, 48px)', display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center', justifyContent: 'space-between' }}>
          <img className="doodle" src="/art/plane.webp" alt="" style={{ width: 120, height: 120 }} />
          <div style={{ flex: '1 1 340px' }}>
            <p className="eyebrow quiet" style={{ color: 'var(--quiet)' }}>Postcards</p>
            <h2 className="head" style={{ marginTop: 8, fontSize: 32, lineHeight: 1.1 }}>Want a postcard from me every Friday?</h2>
            <p style={{ marginTop: 8, fontSize: 16 }}>Every Friday, something from wherever I am. A story, a question, a practice to try. Sometimes all three. <Link className="ul" href="/postcards">Read past ones</Link>.</p>
          </div>
          <div style={{ flex: '1 1 340px' }}><EmailForm list="postcards" id="em-home" button="Send me postcards" /></div>
        </div>
      </section>
    </>
  )
}
