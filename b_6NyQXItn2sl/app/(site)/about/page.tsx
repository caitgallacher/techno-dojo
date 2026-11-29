import type { Metadata } from 'next'
import { TryButton } from '@/components/site/Bits'

export const metadata: Metadata = {
  title: 'About Cait: Breathwork, Yoga and Why I Built Techno Dojo',
  description: 'Yoga teacher, breathwork facilitator and former Team Canada athlete. Why I built Techno Dojo: to go hard and still enjoy the ride on any given Tuesday.',
  alternates: { canonical: '/about' },
}

function Two({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="wrap" style={{ paddingTop: 72, paddingBottom: 72, display: 'flex', flexWrap: 'wrap', gap: '24px 64px', borderTop: '1px solid var(--line)' }}>
      <div style={{ flex: '1 1 300px' }}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" style={{ marginTop: 10, fontSize: 'clamp(30px, 4vw, 40px)' }}>{title}</h2>
      </div>
      <div style={{ flex: '2 1 520px', display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>
    </section>
  )
}

const FACTS: [string, string, string, string][] = [
  ['#B4532A', '#FFF7EE', 'I live out of a backpack.', "Thailand, Canada, Spain, Morocco, Greece, and wherever's next. (My mom calls me a snail... Get it? House on my back? Yeah, you get it.)"],
  ['var(--sage)', 'var(--ink)', 'Former Team Canada cheerleader.', 'Yes, the flips. I still have an annual backflip check day, just to make sure I can.'],
  ['#2E3D28', '#F2EDE4', 'I make the music.', 'Every breathwork track is mine (Made in Suno) (It still counts) (DJ lessons are on the to-do list)'],
  ['var(--peach)', 'var(--ink)', 'The friendly consultant.', "MBA, loved every minute of consulting, and still do freelance strategy and brand work for wellness startups. A partner once told me I was the most cheerful emailer he'd ever met. (Have a great day!!)"],
  ['var(--goldsoft)', 'var(--ink)', 'I am beach.', 'Most girls watched the Barbie movie and saw themselves in Barbie. I saw myself in Ken. My entire adult life has been one long attempt to live closer to a beach. (Beach > mountains. Always.)'],
  ['#171411', '#F2EDE4', 'Professional beginner.', "I still play with Lego and I can't walk past a puzzle. 200-hour yoga teacher, breathwork and meditation trained, and my own practice still teaches me something new every week."],
]

export default function About() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 72, display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 420px' }}>
          <h1 className="h1">Hi. I&apos;m Cait.</h1>
          <p style={{ marginTop: 20, fontSize: 22, maxWidth: 560 }}>Yoga teacher, breathwork facilitator, strategy and brand consultant, full-time traveller. Former Team Canada athlete.</p>
          <p className="quiet" style={{ marginTop: 12 }}>Currently somewhere by the beach.</p>
        </div>
        <img src="/art/cait.jpg" alt="Cait standing in a golden field at sunset, smiling over her shoulder" style={{ flex: '1 1 360px', maxWidth: 460, width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 28 }} />
      </section>

      <Two eyebrow="The good life" title="The good life, on the way">
        <p>For years I thought the good life would start once I got the thing. The dream job. The dream apartment. The dream boyfriend. The dream trip.</p>
        <p>Then I noticed something. Every time I got the thing, I already wanted the next one.</p>
        <p>And everyone seemed to agree on the plan: work hard now, save, enjoy it later. Later. Later. Around 65, probably.</p>
        <p>I&apos;m all for working hard, and I&apos;m not against waiting for good things. (Hi, Techno.) I just didn&apos;t want to wait until I got there to enjoy the ride.</p>
        <p>I want the good life on the way. On a random Tuesday. In the bus queue. In the sea.</p>
      </Two>

      <Two eyebrow="Why Techno Dojo" title="Both, please">
        <p>I&apos;ve spent most of my life being two things at once.</p>
        <p><strong>Techno</strong> is the part of me that loves trying really hard at things. The former Team Canada athlete. The big-city consultant. The one who measures herself against the highest standards and loves it.</p>
        <p><strong>Dojo</strong> is the part that thinks the whole point is to feel alive. To feel real joy and have fun, every day. To be close to the people around me. The endless optimist.</p>
        <p>For a long time I thought I had to pick one. The corporate world treated play like a bad thing. The spiritual world felt a bit allergic to ambition. I was always choosing: one version of me here, another one there.</p>
        <p>I didn&apos;t want to choose.</p>
      </Two>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <div style={{ background: 'var(--sand)', borderRadius: 32, padding: 'clamp(28px, 4vw, 44px)', display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
          <img className="doodle" src="/art/showing-up.webp" alt="" style={{ width: 120, height: 120 }} />
          <div style={{ flex: '1 1 400px' }}>
            <p className="small quiet">My coach asked me this once, and I&apos;ve carried it every day since:</p>
            <p className="head" style={{ marginTop: 10, fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.2 }}>&ldquo;Who am I becoming, and am I living in alignment with that person?&rdquo;</p>
          </div>
        </div>
      </section>

      <Two eyebrow="Who it's for" title="People who love being alive">
        <p>That question changed how I spent my days. I started taking the inside stuff as seriously as any goal I&apos;d ever set.</p>
        <p>And I wanted to share it with people who love being alive. Meeting new humans. Learning something random. Laughing at the wrong moment. That loose, curious, kid-on-a-trampoline kind of joy.</p>
        <p>No right or wrong here. No good or bad. Just you, being alive, and being absolutely enamoured by the experience of life itself.</p>
        <p>So I built Techno Dojo. A place to go hard and stay whole.</p>
      </Two>

      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 72, borderTop: '1px solid var(--line)' }}>
        <h2 className="h2" style={{ maxWidth: 760 }}>Six things you should know if we&apos;re going to hang out</h2>
        <div className="g3" style={{ marginTop: 32 }}>
          {FACTS.map(([bg, fg, t, d], i) => (
            <div key={t} style={{ background: bg, color: fg, borderRadius: 28, padding: 26, display: 'flex', gap: 16 }}>
              <span className="head" style={{ fontSize: 15, opacity: 0.7 }}>{String(i + 1).padStart(2, '0')}</span>
              <div><h3 className="h3">{t}</h3><p style={{ marginTop: 8, fontSize: 16 }}>{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <Two eyebrow="Where this is going" title="Next up">
        <p>Right now it&apos;s a free library of everything I&apos;ve recorded.</p>
        <p>Next: an app that makes you a new practice every day. A small inner circle is testing it right now.</p>
        <p>It&apos;s early, I&apos;m building it in the open, and I&apos;d love you to be part of it.</p>
        <p className="head" style={{ fontSize: 20 }}>Go hard. Stay whole.<br />— Cait</p>
        <div><TryButton /></div>
      </Two>
    </>
  )
}
