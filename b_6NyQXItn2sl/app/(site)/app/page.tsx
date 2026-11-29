import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailForm } from '@/components/site/EmailForm'
import { Stripe, WipBadge } from '@/components/site/AppProgress'
import { CONTACT } from '@/lib/site'

export const metadata: Metadata = {
  title: 'The Techno Dojo App: A New Breathwork Practice Every Day',
  description: 'An app that makes you a new guided practice every morning, shaped around your goal and how you feel that day. In testing now. Join the list to hear first.',
  alternates: { canonical: '/app' },
}

const STEPS = [
  ['Pick a goal.', 'Fifteen to pick from, like sleeping better, feeling calmer, focusing, feeling more alive, or switching gears between parts of your day. Your top one shapes every practice.', 'var(--sage)'],
  ['Check in.', "A couple of taps each day. How you slept, how you feel, what's coming up.", 'var(--peach)'],
  ['Breathe.', 'Your practice is ready in about a minute. Your buddy breathes along at its pace.', 'var(--goldsoft)'],
  ['Notice.', "Every so often you'll take a minute to look back at what's shifted. Your energy was a 3 out of 10 on Thursday and a 6 on Sunday? Huh. What do you make of that?", 'var(--sand)'],
]
const BUDDIES = ['stone', 'mug-matcha', 'disco', 'lava-pink', 'sun', 'moon', 'mango', 'monkey', 'tiger', 'elephant', 'butterfly', 'sloth']

function Phone() {
  return (
    <div style={{ width: 300, height: 600, borderRadius: 48, background: '#171411', padding: 12, boxShadow: '0 30px 60px rgba(23,20,17,.18)', flex: 'none', boxSizing: 'border-box' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 38, background: 'var(--bg)', overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '34px 20px 0', boxSizing: 'border-box' }}>
        <span style={{ position: 'absolute', top: 14, right: 18, fontSize: 9, letterSpacing: '0.2em', padding: '3px 8px', borderRadius: 999, background: 'var(--goldsoft)' }}>SNEAK PEEK</span>
        <p className="head" style={{ fontSize: 26, lineHeight: 1.05, marginTop: 10 }}>Good morning</p>
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ background: 'var(--card)', padding: '9px 14px', borderRadius: 16, fontSize: 13, lineHeight: 1.35, textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,.07)', maxWidth: 230 }}>Morning, you! Big stretch with me, then we breathe.</span>
          <div style={{ position: 'relative', width: 160, height: 160, marginTop: 4 }} role="img" aria-label="Your buddy, breathing">
            <img src="/art/cushion.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <div className="breathe" style={{ position: 'absolute', inset: 0 }}>
              <img src="/art/body.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
              <img className="peek" src="/art/eyes-open.webp" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            </div>
          </div>
          <span className="head" style={{ marginTop: 8, background: '#8F3F1C', color: '#FFF7EE', padding: '11px 24px', borderRadius: 999, fontSize: 17 }}>Breathe with me</span>
        </div>
        <div style={{ marginTop: 20, background: 'var(--sage)', borderRadius: 20, padding: '14px 16px' }}>
          <p className="quiet" style={{ fontSize: 9, letterSpacing: '0.2em' }}>A LITTLE FOOD FOR THOUGHT</p>
          <p className="head" style={{ marginTop: 6, fontSize: 15, lineHeight: 1.3 }}>What would you notice today if you weren&apos;t in a hurry?</p>
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 58, borderTop: '1px solid var(--line)', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontSize: 11, fontWeight: 500 }} className="quiet">
          <span style={{ color: 'var(--ink)' }}>Home</span><span>Insights</span><span>Learn</span><span>You</span>
        </div>
      </div>
    </div>
  )
}

export default function AppPage() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 64, paddingBottom: 88, display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: '1 1 460px', maxWidth: 620 }}>
          <p className="eyebrow" style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}>The app <WipBadge /></p>
          <h1 className="h1" style={{ marginTop: 16 }}>Your daily practice, made fresh every morning</h1>
          <p style={{ marginTop: 20, fontSize: 20 }}>One practice, written for you today, in my voice, with a little buddy breathing beside you.</p>
          <div style={{ marginTop: 28, maxWidth: 520 }}>
            <EmailForm list="app" id="em-app1" button="Tell me first!" note={<>Heading for the App Store. A small inner circle is testing it right now, and you&apos;ll hear the day it&apos;s ready. <a className="ul" href="/privacy">Privacy policy</a>.</>} />
          </div>
        </div>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}><Phone /></div>
      </section>

      <section style={{ background: 'var(--sand)', paddingBottom: 88 }}>
        <Stripe />
        <div className="wrap" style={{ paddingTop: 72 }}>
          <h2 className="h2">How it&apos;ll work (it&apos;s very simple)</h2>
          <div className="g4" style={{ marginTop: 32, gap: 16 }}>
            {STEPS.map(([t, d, bg], i) => (
              <div key={t} style={{ background: i % 2 ? 'var(--card)' : 'var(--bg)', borderRadius: 28, padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="head" style={{ width: 40, height: 40, borderRadius: 999, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <h3 className="h3">{t}</h3>
                <p style={{ fontSize: 16 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 88, paddingBottom: 88 }}>
        <h2 className="h2">Meet the buddies</h2>
        <p style={{ marginTop: 12, maxWidth: 620 }}>A rock. A mug of matcha. A disco ball that meditates. You pick one, and it sticks around.</p>
        <div role="img" aria-label="Twelve buddies: river stone, matcha mug, disco ball, lava lamp, sun, moon, mango, monkey, tiger, elephant, butterfly and sloth" style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 12 }}>
          {BUDDIES.map((b, i) => <img key={b} className="breathe" src={`/art/${b}.webp`} alt="" style={{ width: '100%', height: 'auto', animationDelay: `${-i * 0.8}s` }} />)}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 88 }}>
        <div className="g2">
          <div style={{ background: 'var(--peach)', borderRadius: 28, padding: 30 }}>
            <h3 className="h3" style={{ fontSize: 26 }}>Early days (come help)</h3>
            <p style={{ marginTop: 10 }}>A small inner circle is testing it right now, and I&apos;m building it in the open. Got an early thought, a wish or a wild idea? <a className="ul" href={`mailto:${CONTACT}`}>Tell me</a>. I read everything.</p>
          </div>
          <div style={{ background: 'var(--sage)', borderRadius: 28, padding: 30 }}>
            <h3 className="h3" style={{ fontSize: 26 }}>Where it comes from</h3>
            <p style={{ marginTop: 10 }}>Three places: research I trust, years of my own training in yoga, breathwork and meditation, and a whole lot of my own practice. You&apos;ll see the sources in the app, and I&apos;ll tell you when the evidence is still thin.</p>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div style={{ background: 'var(--goldsoft)', borderRadius: 32, padding: 'clamp(28px, 4vw, 48px)', display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 360px' }}>
            <h2 className="h2" style={{ fontSize: 'clamp(28px, 3.6vw, 40px)' }}>Want in when it launches?</h2>
            <p style={{ marginTop: 10 }}>One email the day it&apos;s out. Until then, the <Link className="ul" href="/library">free library</Link> is all yours.</p>
          </div>
          <div style={{ flex: '1 1 400px' }}><EmailForm list="app" id="em-app2" button="Tell me first!" note={<>Just the launch news. <a className="ul" href="/privacy">Privacy policy</a>.</>} /></div>
        </div>
      </section>
    </>
  )
}
