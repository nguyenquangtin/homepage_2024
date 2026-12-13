import { DM_Sans, Orbitron, Share_Tech_Mono } from 'next/font/google'

// Self-hosted at build time by next/font: no request to Google at runtime,
// and size-adjusted fallbacks cut layout shift while the files load.
// _app.js exposes the families as CSS variables for lib/theme.js; SVG text
// can't read CSS variables in attributes, so it uses `.style.fontFamily`.
export const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap'
})

export const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700'],
  display: 'swap'
})

export const shareTechMono = Share_Tech_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap'
})

export const FONT_CSS_VARIABLES = `:root {
  --font-orbitron: ${orbitron.style.fontFamily};
  --font-dm-sans: ${dmSans.style.fontFamily};
  --font-share-tech-mono: ${shareTechMono.style.fontFamily};
}`
