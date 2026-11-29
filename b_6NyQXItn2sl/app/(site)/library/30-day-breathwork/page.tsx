import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Why I Made a Free 30-Day Breathwork Program | Techno Dojo',
  description: 'I built this for my little brother, the least mindfulness person I know. Thirty days, under ten minutes each, from your first breath to leading yourself.',
  alternates: { canonical: '/library/30-day-breathwork' },
}

export default function Story() {
  return (
    <article className="narrow prose" style={{ paddingTop: 64, paddingBottom: 104 }}>
      <Link className="ul small" href="/library#30-day-breathwork">30-Day Breathwork</Link>
      <img className="doodle" src="/art/nose.webp" alt="" style={{ width: 110, height: 110, display: 'block' }} />
      <h1 className="h1s">Why I made this one</h1>
      <p className="head" style={{ fontSize: 24, lineHeight: 1.3 }}>It started with my little brother.</p>
      <p>My little brother is the least &ldquo;mindfulness&rdquo; person I know. He played high-level hockey. He skis because it&apos;s fun. He makes a decision and trusts it.</p>
      <p>So when he told me he&apos;d started trying breathwork, I was honestly surprised. This is the guy with the big goals, the full days, the travel, the training. All momentum, all the time.</p>
      <p>Then I thought: oh. Okay. Even him.</p>
      <p>I didn&apos;t want to send him a list of tips. I wanted to give him something he could actually use. Not advice. A tool.</p>
      <p>And I know that kind of life pretty well. Elite sport, consulting, an MBA, building a business, living out of a backpack. Breathwork didn&apos;t make me any less ambitious. It gave me room to hold all of it.</p>
      <p>So I made him thirty days of it. For him, and for anyone like him: building a big, full life, and wanting to keep going.</p>
      <div style={{ background: 'var(--sand)', borderRadius: 24, padding: '22px 26px' }}>
        <p className="eyebrow">How it&apos;s built</p>
        <p style={{ marginTop: 8 }}>Thirty days, under ten minutes each. Days 1 to 10 are about control, 11 to 20 about capacity, 21 to 30 about trusting yourself. By the end my voice has mostly faded and you&apos;re leading. It&apos;s free on Spotify and YouTube, and on <a href="https://www.patreon.com/thetechnodojo" target="_blank" rel="noopener">Patreon</a> if you&apos;d like to support it.</p>
      </div>
      <div className="wrapr">
        <a className="btn" href="https://open.spotify.com/episode/7wJX9T7PZm8P6LAzbZFE3G" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>Start Day 1 on Spotify</a>
        <a className="btn-out" href="https://youtu.be/5YuRdCYrbOw" target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>or YouTube</a>
      </div>
      <p className="small quiet">Breath holds start on Day 6. If you&apos;re pregnant or have a heart, breathing or seizure condition, check with your doctor first, and never practice while driving or in water. <Link href="/library#30-day-breathwork">See all 30 days</Link>.</p>
    </article>
  )
}
