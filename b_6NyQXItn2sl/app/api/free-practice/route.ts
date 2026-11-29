import { NextResponse } from 'next/server'

// The two free practices live with the app. This asks the app for a fresh link to the
// stored recording, so the site never links to the app itself. Links last two hours.
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id')
  if (id !== 'calm' && id !== 'steady') return NextResponse.json({ ready: false }, { status: 404 })
  try {
    const res = await fetch(`https://breathe.thetechnodojo.com/api/free-practice?id=${id}`, { next: { revalidate: 1800 } })
    const data = await res.json()
    return NextResponse.json({ ready: !!data.ready, url: data.url ?? null })
  } catch {
    return NextResponse.json({ ready: false })
  }
}
