import type { MetadataRoute } from 'next'
import { POSTCARDS } from '@/lib/postcards'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/library', '/library/30-day-breathwork', '/postcards', '/app', '/join', '/privacy']
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 })),
    ...POSTCARDS.map((p) => ({ url: `${SITE_URL}/postcards/${p.slug}`, lastModified: new Date(`${p.date}T12:00:00Z`), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]
}
