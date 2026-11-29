// Baseline security headers for every route (HSTS already comes from Vercel).
// No CSP for now: Cloudflare-injected scripts, Google Fonts and the Substack
// feed make a strict policy fiddly for little gain on a static homepage.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  }
]

module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  }
}
