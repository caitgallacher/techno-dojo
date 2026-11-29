import fs from 'node:fs'
import path from 'node:path'

// Each Friday email, lightly shaped for the web: a title that says what it's about, a short
// answer up top, subheadings, a "Try this" box and linked sources. Files live in content/postcards.
export type Source = { text: string; url?: string }
export type Postcard = {
  n: number; slug: string; date: string; subject: string; title: string; description: string; answer: string
  place: string; alt: string; stamp: string; art: string; practice?: { label: string; href: string }
  body: string; tryThis?: string; sources: Source[]
}

const DIR = path.join(process.cwd(), 'content/postcards')

function parse(file: string): Postcard {
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8')
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error(`Bad postcard file: ${file}`)
  const meta: Record<string, string> = {}
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  let body = m[2]
  const block = (name: string) => {
    const r = new RegExp(`:::${name}\\n([\\s\\S]*?)\\n:::\\n?`)
    const b = body.match(r)
    body = body.replace(r, '')
    return b?.[1]
  }
  const tryThis = block('try')
  const sources = (block('sources') ?? '').split('\n').filter(Boolean).map((l) => {
    const [text, url] = l.split('|')
    return { text: text.trim(), url: url?.trim() }
  })
  const [pl, ph] = (meta.practice ?? '').split('|')
  return {
    n: Number(meta.n), slug: meta.slug, date: meta.date, subject: meta.subject, title: meta.title,
    description: meta.description, answer: meta.answer, place: meta.place, alt: meta.alt, stamp: meta.stamp, art: meta.art,
    practice: pl && ph ? { label: pl, href: ph } : undefined, body: body.trim(), tryThis: tryThis?.trim(), sources,
  }
}

export const POSTCARDS: Postcard[] = fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map(parse).sort((a, b) => b.n - a.n)
export const photo = (p: Postcard) => `/postcards/${String(p.n).padStart(2, '0')}.jpg`
export const niceDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const readMinutes = (p: Postcard) => Math.max(2, Math.round(p.body.replace('[[try]]', '').split(/\s+/).length / 220))
