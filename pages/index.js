import { Fragment } from 'react'
import NextLink from 'next/link'
import {
  Link,
  Heading,
  Box,
  Text,
  Flex,
  useColorModeValue
} from '@chakra-ui/react'
import Paragraph from '../components/paragraph'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import NewsletterCommsPanel from '../components/sc2/newsletter-comms-panel'
import AchievementsPanel from '../components/achievements-panel'
import ProtossWarpIn from '../components/protoss-warp-in'
import CommanderPortrait from '../components/sc2/commander-portrait'
import PhaseSmithHeroBanner from '../components/sc2/phase-smith-hero-banner'
import Sc2Panel from '../components/sc2/sc2-panel'
import Sc2Button from '../components/sc2/sc2-button'
import { PROTOSS_LABELS, PLAIN_LABELS } from '../lib/protoss-terminology'
import Sc2SectionHeader from '../components/sc2/sc2-section-header'
import ProofStatsRow from '../components/sc2/proof-stats-row'
import HelpOffersPanel from '../components/sc2/help-offers-panel'
import MobileEmailDock from '../components/sc2/mobile-email-dock'
import ProfilePageJsonLd from '../components/profile-page-json-ld'

// Resume timeline entries — keeps JSX clean
const career = [
  // Multiple roles at one company share one entry (newest role first)
  {
    year: 'Sep 2022 to Nov 2026',
    roles: [
      { role: 'Head of Tech Partnership', years: '2026' },
      { role: 'CTO', years: '2022 to 2026' }
    ],
    company: 'Ecomdy Media',
    url: 'https://ecomdymedia.com/'
  },
  {
    year: '2020 to 2022',
    role: 'Technical Leader / Core Dev',
    company: 'NFQ Asia · Shopware',
    url: 'https://www.nfq.com/'
  },
  {
    year: '2019 to 2020',
    role: 'Technical Leader',
    company: 'Ylinkee',
    url: 'https://www.facebook.com/Ylinkee/'
  },
  {
    year: '2017 to 2019',
    role: 'Tech Lead / Product Manager',
    company: 'Dotmark Connect · ADT Group (ZAZU, VTV Giải Trí)',
    url: null
  },
  {
    year: '2010 to 2017',
    roles: [
      { role: 'Branch Manager Vietnam', years: '2014 to 2017' },
      { role: 'Senior Interactive Developer', years: '2010 to 2014' }
    ],
    company: 'Webpuppies Singapore',
    url: 'https://webpuppies.com.sg/'
  },
  // First jobs folded into one line so the sticky sidebar fits short laptop
  // screens (~720px tall) without clipping
  {
    year: '2007 to 2010',
    role: 'Early career: Frontend & Interactive Web Dev',
    companies: [
      { name: 'Success Software', url: 'https://successsoftware.global/' },
      {
        name: 'Clearpath Development',
        url: 'https://clearpathdevelopment.com/'
      }
    ]
  }
]

// Home section headings: plain name first so a recruiter skimming for 30
// seconds can read the page; the Protoss name stays as the subtitle.
const HEADINGS = {
  help: { title: 'How I can help', subtitle: PLAIN_LABELS.help },
  featured: {
    title: 'Experience highlights',
    subtitle: PROTOSS_LABELS.featured
  },
  career: { title: 'Experience', subtitle: PROTOSS_LABELS.career },
  newsletter: { title: 'Newsletter', subtitle: 'Khalai Comms' }
}

const SectionHeading = ({ id }) => (
  <Sc2SectionHeader subtitle={HEADINGS[id].subtitle}>
    {HEADINGS[id].title}
  </Sc2SectionHeader>
)

const Home = () => {
  const mutedText = useColorModeValue('gray.500', 'gray.400')
  const timelineLine = useColorModeValue('blue.400', 'blue.500')

  // ── Career sidebar (reused in both mobile stack and desktop sidebar)
  // LotV pass: framed with the shared Sc2Panel so it matches the hero
  const CareerPanel = (
    <Sc2Panel dense>
      <Box borderLeft="2px solid" borderColor={timelineLine} pl={4}>
        {career.map((entry, i) => (
          <Box key={i} mb={i < career.length - 1 ? 2.5 : 0} position="relative">
            <Box
              position="absolute"
              left="-21px"
              top="5px"
              w="8px"
              h="8px"
              borderRadius="full"
              bg={timelineLine}
            />
            <Text fontSize="xs" color={mutedText} fontFamily="mono" mb={0.5}>
              {entry.year}
            </Text>
            {(entry.roles || [{ role: entry.role }]).map(r => (
              <Text
                key={r.role}
                fontWeight={600}
                fontSize="sm"
                lineHeight={1.3}
              >
                {r.role}
                {r.years && (
                  <Text
                    as="span"
                    fontWeight={400}
                    fontSize="xs"
                    color={mutedText}
                    fontFamily="mono"
                  >
                    {' '}
                    · {r.years}
                  </Text>
                )}
              </Text>
            ))}
            <Text fontSize="xs" color={mutedText}>
              {(entry.companies || [entry]).map((c, j) => {
                const name = c.name || c.company
                return (
                  <Fragment key={name}>
                    {j > 0 && ' · '}
                    {c.url ? (
                      <Link href={c.url} isExternal>
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                  </Fragment>
                )
              })}
            </Text>
          </Box>
        ))}
      </Box>
    </Sc2Panel>
  )

  return (
    <>
      <ProfilePageJsonLd />
      <Layout>
        {/* ── TWO-COLUMN DESKTOP LAYOUT ─────────────────── */}
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          align="flex-start"
          gap={8}
        >
          {/* ── LEFT COLUMN — main content ─────────────── */}
          <Box flex={3} minW={0}>
            {/* HERO — Protoss warp-in reveal */}
            <Section delay={0}>
              <ProtossWarpIn>
                {/* Phase-smith cinematic banner sits above the commander card */}
                <PhaseSmithHeroBanner />
                <CommanderPortrait />
              </ProtossWarpIn>
            </Section>

            {/* WORK */}
            <Section delay={0.1}>
              <Heading as="h2" variant="section-title">
                Work
              </Heading>
              <Paragraph>
                19+ years shipping web products for global brands (BreadTalk,
                CooperVision) and fast-growing startups, including 3+ years as
                CTO of an ad tech platform built on TikTok APIs. These days I
                design platform architecture and build with AI agents: Claude
                Code workflows, LLM systems, and the TypeScript, React and
                Node.js products around them.
              </Paragraph>
              <ProofStatsRow />
            </Section>

            {/* HOW I CAN HELP — plain offers + email CTA */}
            <Section delay={0.12}>
              <SectionHeading id="help" />
              <HelpOffersPanel />
            </Section>

            {/* RELICS — companies & milestones */}
            <Section delay={0.25}>
              <SectionHeading id="featured" />
              <AchievementsPanel />
            </Section>

            {/* CAREER — mobile only (shows inline in stack) */}
            <Box display={{ base: 'block', lg: 'none' }}>
              <Section delay={0.2}>
                <SectionHeading id="career" />
                {CareerPanel}
              </Section>
            </Box>

            {/* MORE — profile, skills and FAQ live on their own pages */}
            <Section delay={0.3}>
              <Flex gap={3} wrap="wrap">
                <Sc2Button as={NextLink} href="/about" variant="cyan" size="sm">
                  Full profile & skills →
                </Sc2Button>
                <Sc2Button as={NextLink} href="/faq" variant="cyan" size="sm">
                  Common questions →
                </Sc2Button>
              </Flex>
            </Section>

            {/* NEWSLETTER CTA */}
            <Section delay={0.4}>
              <SectionHeading id="newsletter" />
              <NewsletterCommsPanel />
            </Section>
          </Box>

          {/* ── RIGHT COLUMN — sticky career (desktop only) ─ */}
          <Box
            flex={2}
            minW="280px"
            display={{ base: 'none', lg: 'block' }}
            position="sticky"
            top="80px"
            alignSelf="flex-start"
          >
            <Section delay={0.2}>
              <SectionHeading id="career" />
              {CareerPanel}
            </Section>
          </Box>
        </Flex>
      </Layout>
      <MobileEmailDock />
    </>
  )
}

export default Home
