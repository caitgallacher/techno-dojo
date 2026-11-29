import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { SiteProvider } from '@/components/site/SiteProvider'
import { SITE_URL } from '@/lib/site'

// Fonts are self-hosted (SIL Open Font License), so no visitor request ever goes to Google Fonts.
const workSans = localFont({ variable: '--f-head', display: 'swap', src: [{ path: './fonts/work-sans-latin-500-normal.woff2', weight: '500' }, { path: './fonts/work-sans-latin-600-normal.woff2', weight: '600' }] })
const inter = localFont({ variable: '--f-body', display: 'swap', src: [{ path: './fonts/inter-latin-400-normal.woff2', weight: '400' }, { path: './fonts/inter-latin-500-normal.woff2', weight: '500' }, { path: './fonts/inter-latin-600-normal.woff2', weight: '600' }] })
const dmSans = localFont({ variable: '--f-mark', display: 'swap', src: [{ path: './fonts/dm-sans-latin-600-normal.woff2', weight: '600' }] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Techno Dojo: Free Guided Breathwork and Meditation by Cait',
  description: 'Free guided breathwork and meditations, recorded by Cait. For big days, ordinary days and everything in between. On Spotify and YouTube, no sign-up.',
  openGraph: { siteName: 'Techno Dojo', type: 'website', images: ['/art/cait.jpg'] },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: '/apple-touch-icon.png',
  },
  other: { 'google-site-verification': 'c_6CkV5Z-7g7Dx-EeMmJGHSYi-eWSZ5k6vvano9L2kY' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EEE4' },
    { media: '(prefers-color-scheme: dark)', color: '#171411' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${workSans.variable} ${inter.variable} ${dmSans.variable}`}>
      <body className="td">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  )
}
