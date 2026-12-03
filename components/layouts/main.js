import Head from 'next/head'
import dynamic from 'next/dynamic'
import NavBar from '../navbar'
import ProtossGlobal from '../sc2/protoss-global'
import ProtossShieldLayer from '../protoss-shield-layer'
import PlanetHorizon from '../planet-horizon'
import { Box, Container, Link } from '@chakra-ui/react'
import Footer from '../footer'
import { useSiteTheme, PROTOSS_CYAN } from '../../lib/site-theme-context'
import {
  LINKEDIN_URL,
  GITHUB_URL,
  TWITTER_URL,
  INSTAGRAM_URL,
  BLOG_URL
} from '../../lib/social-profile-urls'

// LotV pass: the 3D pylon/sword slot above the fold is retired — the hero
// commander frame owns it now. Those component files stay on disk.

// SC2-only animated psionic background layer (client-side canvas)
const LazyPsionicBackground = dynamic(() => import('../psionic-background'), {
  ssr: false
})

const Main = ({ children, router }) => {
  const { theme } = useSiteTheme()
  return (
    <Box as="main" pb={8}>
      {/* Tags with a `key` can be overridden per page (see layouts/article.js) */}
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Mobile browser bar matches the dark page background (lib/theme.js) */}
        <meta name="theme-color" content="#05080f" />
        <meta
          key="description"
          name="description"
          content="Building products that scale. Technical architect and AI agent builder, ex-CTO. 19+ years shipping web platforms, now building with AI agents (Claude Code, LLM systems). Co-founder of GDG Mien Trung. Da Nang, Vietnam."
        />
        <meta name="author" content="Tony Tin Nguyen" />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.nguyenquangtin.com${router.asPath.split('?')[0]}`}
        />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@nguyenquangtin" />
        <meta name="twitter:creator" content="@nguyenquangtin" />
        <meta
          key="twitter:title"
          name="twitter:title"
          content="Tony Tin Nguyen · Building products that scale."
        />
        <meta
          key="twitter:description"
          name="twitter:description"
          content="Building products that scale. Technical architect and AI agent builder, ex-CTO. Building with AI agents and LLM systems. Co-founder of GDG Mien Trung."
        />
        <meta
          key="twitter:image"
          name="twitter:image"
          content="https://www.nguyenquangtin.com/social-card-v2.jpg"
        />

        {/* Open Graph */}
        <meta property="og:site_name" content="Tony Tin Nguyen" />
        <meta
          key="og:title"
          property="og:title"
          content="Tony Tin Nguyen · Building products that scale."
        />
        <meta
          key="og:description"
          property="og:description"
          content="Building products that scale. Technical architect and AI agent builder, ex-CTO. Building with AI agents and LLM systems. Co-founder of GDG Mien Trung."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.nguyenquangtin.com${
            router.asPath.split('?')[0]
          }`}
        />
        <meta
          key="og:image"
          property="og:image"
          content="https://www.nguyenquangtin.com/social-card-v2.jpg"
        />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta
          key="og:image:alt"
          property="og:image:alt"
          content="Tony Tin Nguyen, technical architect and AI agent builder, ex-CTO"
        />
        <meta property="og:locale" content="en_US" />

        {/* JSON-LD Person schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Tony Tin Nguyen',
              url: 'https://www.nguyenquangtin.com',
              jobTitle: 'Technical Architect & AI Agent Builder',
              image: 'https://www.nguyenquangtin.com/images/tony.png',
              description:
                'Technical architect and AI agent builder, ex-CTO, based in Da Nang. 19+ years shipping web platforms; scaled three SaaS products to 80,000+ users and led 20+ engineers.',
              knowsAbout: [
                'Software architecture',
                'AI agents',
                'LLM systems',
                'Claude Code',
                'Multi-tenant SaaS',
                'TikTok Marketing API',
                'TypeScript',
                'React',
                'Node.js'
              ],
              alumniOf: [
                'Ecomdy Media',
                'NFQ Asia',
                'Ylinkee',
                'Dotmark Connect',
                'Webpuppies Singapore'
              ].map(name => ({ '@type': 'Organization', name })),
              memberOf: {
                '@type': 'Organization',
                name: 'GDG Mien Trung',
                url: 'https://gdgmientrung.com/'
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Da Nang',
                addressCountry: 'VN'
              },
              sameAs: [
                LINKEDIN_URL,
                GITHUB_URL,
                TWITTER_URL,
                INSTAGRAM_URL,
                BLOG_URL
              ]
            })
          }}
        />

        <title>Tony Tin Nguyen · Building products that scale.</title>
      </Head>

      {theme === 'sc2' && <ProtossGlobal />}
      {theme === 'sc2' && <PlanetHorizon />}
      {theme === 'sc2' && <LazyPsionicBackground />}
      {theme === 'sc2' && <ProtossShieldLayer />}

      {/* Keyboard users can jump past the menu; hidden until focused */}
      <Link
        href="#main-content"
        position="fixed"
        left={4}
        top="-60px"
        zIndex={2000}
        px={4}
        py={2}
        bg="#05080f"
        color={PROTOSS_CYAN}
        border={`2px solid ${PROTOSS_CYAN}`}
        fontFamily="mono"
        fontSize="sm"
        _focus={{ top: 3 }}
      >
        Skip to content
      </Link>

      <NavBar path={router.asPath} />

      <Container
        id="main-content"
        tabIndex={-1}
        _focus={{ outline: 'none' }}
        maxW="container.xl"
        pt={{ base: '94px', md: '90px' }}
      >
        {children}

        <Footer />
      </Container>
    </Box>
  )
}

export default Main
