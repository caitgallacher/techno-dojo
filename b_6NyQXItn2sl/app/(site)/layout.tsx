import { Nav } from '@/components/site/Nav'
import { Footer } from '@/components/site/Footer'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
