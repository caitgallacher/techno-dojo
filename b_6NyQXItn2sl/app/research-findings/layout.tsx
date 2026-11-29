import type { Metadata } from 'next'
import localFont from 'next/font/local'

// The September 2026 research report, kept in its original look. Unlinked and out of search,
// so the people who got it by email can still open it.
const bebas = localFont({ variable: '--font-bebas', src: [{ path: '../fonts/bebas-neue-latin-400-normal.woff2', weight: '400' }] })
const montserrat = localFont({ variable: '--font-montserrat', src: [{ path: '../fonts/montserrat-latin-400-normal.woff2', weight: '400' }, { path: '../fonts/montserrat-latin-700-normal.woff2', weight: '700' }] })
const dmSans = localFont({ variable: '--font-dm-sans', src: [{ path: '../fonts/dm-sans-latin-300-normal.woff2', weight: '300' }, { path: '../fonts/dm-sans-latin-400-normal.woff2', weight: '400' }, { path: '../fonts/dm-sans-latin-500-normal.woff2', weight: '500' }, { path: '../fonts/dm-sans-latin-700-normal.woff2', weight: '700' }] })
const spaceMono = localFont({ variable: '--font-space-mono', src: [{ path: '../fonts/space-mono-latin-400-normal.woff2', weight: '400' }, { path: '../fonts/space-mono-latin-700-normal.woff2', weight: '700' }] })
const playfair = localFont({ variable: '--font-playfair', src: [{ path: '../fonts/playfair-display-latin-400-italic.woff2', weight: '400', style: 'italic' }] })

export const metadata: Metadata = { title: 'Research findings | Techno Dojo', robots: { index: false, follow: false } }

export default function Legacy({ children }: { children: React.ReactNode }) {
  return <div className={`legacy font-dm-sans antialiased ${bebas.variable} ${montserrat.variable} ${dmSans.variable} ${spaceMono.variable} ${playfair.variable}`} style={{ minHeight: '100vh' }}>{children}</div>
}
