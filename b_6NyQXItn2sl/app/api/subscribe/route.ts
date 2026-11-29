import { NextResponse } from 'next/server'

// MailerLite groups: the Friday postcards list ("Website") and the app waitlist.
const GROUPS = { postcards: '188720136122795593', app: '205233357754205894' } as const

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}))
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const list: keyof typeof GROUPS = body.list === 'app' ? 'app' : 'postcards'

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'A valid email is required' }, { status: 400 })
  }

  try {
    const response = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}` },
      body: JSON.stringify({ email, groups: [GROUPS[list]] }),
    })
    if (!response.ok) throw new Error('Failed to subscribe')
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Try again.' }, { status: 500 })
  }
}
