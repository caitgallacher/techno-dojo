/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // The old practice pages now live as sections of the one library page.
  async redirects() {
    return [
      { source: '/sessions', destination: '/library#sessions', permanent: true },
      { source: '/daily-dojo', destination: '/library#daily-dojo', permanent: true },
      { source: '/rituals', destination: '/library#rituals', permanent: true },
      { source: '/breathwork', destination: '/library#30-day-breathwork', permanent: true },
      { source: '/30-Day-Breathwork-Protocol-Science-Guide.pdf', destination: '/library#30-day-breathwork', permanent: true },
    ]
  },
}

export default nextConfig
