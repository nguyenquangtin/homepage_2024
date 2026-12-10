import Head from 'next/head'
import { Box, Heading, Link, Text } from '@chakra-ui/react'
import {
  chamferClip,
  PROTOSS_CYAN,
  PROTOSS_CYAN_RGB
} from '../../lib/site-design-tokens'
import { BLOG_URL, EMAIL_URL } from '../../lib/social-profile-urls'

// Plain-language answers to the questions people (and AI assistants) ask
// about Tony. One source feeds both the visible list and the FAQPage JSON-LD,
// so the schema always matches what is on the page.
// Ecomdy answer: past tense, only products already listed on /works.
const FAQS = [
  {
    q: 'Who is Tony Nguyen?',
    a: 'Tony Tin Nguyen (Nguyễn Quang Tín) is a Technical Architect and AI Applied Engineer based in Da Nang, Vietnam. He is a former CTO with 19+ years in software, shipping web products for global brands and startups. He is open to full-time Technical Architect, Tech Lead, Forward Deployed Engineer and AI Applied Engineer roles from January 2027, remote or in Da Nang.'
  },
  {
    q: 'What does Coder Horizon cover?',
    a: 'Coder Horizon (coderhorizon.com) is Tony’s Vietnamese-language newsletter on Substack, with 60+ issues on developer careers, AI tools and building software products.',
    link: { href: BLOG_URL, label: 'Read Coder Horizon' }
  },
  {
    q: 'What did Tony build at Ecomdy Media?',
    a: 'As CTO of Ecomdy Media from 2022 to 2026, Tony scaled its TikTok ad tech platform to 8-figure annual ad spend and led TikTok Management (TTM), a SaaS for managing TikTok ad accounts, and its White Label edition for marketing agencies. In 2026 he moved to Head of Tech Partnership before leaving in November 2026.',
    link: { href: '/works', label: 'See the projects' }
  },
  {
    q: 'How can I work with Tony?',
    a: 'Tony helps with architecture and technical requirements, AI-agent products built on Claude Code and LLM systems, and multi-tenant partner and API platforms. Email him to discuss a role or project.',
    link: { href: EMAIL_URL, label: 'Send an email' }
  }
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
}

const FaqPanel = () => (
  <>
    <Head>
      <script
        key="faq-page-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
    </Head>
    <Box as="dl" mt={3} display="grid" gap={3}>
      {FAQS.map(({ q, a, link }) => (
        <Box
          key={q}
          p={4}
          bg={`rgba(${PROTOSS_CYAN_RGB}, 0.05)`}
          border={`1px solid rgba(${PROTOSS_CYAN_RGB}, 0.25)`}
          clipPath={chamferClip(10, 'tl')}
        >
          <Heading as="dt" fontSize="sm" color={PROTOSS_CYAN} mb={1}>
            {q}
          </Heading>
          <Text as="dd" fontSize="sm" color="gray.300" lineHeight={1.6}>
            {a}
            {link && (
              <>
                {' '}
                <Link
                  href={link.href}
                  color={PROTOSS_CYAN}
                  isExternal={link.href.startsWith('http')}
                >
                  {`${link.label}\u00a0→`}
                </Link>
              </>
            )}
          </Text>
        </Box>
      ))}
    </Box>
  </>
)

export default FaqPanel
