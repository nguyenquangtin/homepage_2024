import { Fragment } from 'react'
import {
  Link,
  Heading,
  Box,
  SimpleGrid,
  Text,
  Flex,
  useColorModeValue
} from '@chakra-ui/react'
import {
  IoLogoLinkedin,
  IoLogoInstagram,
  IoLogoGithub,
  IoLogoRss,
  IoMail
} from 'react-icons/io5'
import { FaXTwitter } from 'react-icons/fa6'
import {
  LINKEDIN_URL,
  GITHUB_URL,
  TWITTER_URL,
  INSTAGRAM_URL,
  BLOG_URL,
  EMAIL,
  EMAIL_URL
} from '../lib/social-profile-urls'
import Paragraph from '../components/paragraph'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import CommanderProfileSheet from '../components/sc2/commander-profile-sheet'
import TechArsenalMenu from '../components/sc2/tech-arsenal-menu'
import StatusEffectsRow from '../components/sc2/status-effects-row'
import NewsletterCommsPanel from '../components/sc2/newsletter-comms-panel'
import AchievementsPanel from '../components/achievements-panel'
import StarChartLocationPanel from '../components/sc2/star-chart-location-panel'
import ProtossWarpIn from '../components/protoss-warp-in'
import CommanderPortrait from '../components/sc2/commander-portrait'
import PhaseSmithHeroBanner from '../components/sc2/phase-smith-hero-banner'
import Sc2Panel from '../components/sc2/sc2-panel'
import { PROTOSS_LABELS, PLAIN_LABELS } from '../lib/protoss-terminology'
import Sc2SectionHeader from '../components/sc2/sc2-section-header'
import ProofStatsRow from '../components/sc2/proof-stats-row'
import HelpOffersPanel from '../components/sc2/help-offers-panel'
import FaqPanel from '../components/sc2/faq-panel'
import MobileEmailDock from '../components/sc2/mobile-email-dock'
import ProfilePageJsonLd from '../components/profile-page-json-ld'
import { PROTOSS_CYAN, PROTOSS_CYAN_RGB } from '../lib/site-design-tokens'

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

const socialLinks = [
  { icon: <IoLogoLinkedin />, label: 'LinkedIn', href: LINKEDIN_URL },
  { icon: <IoLogoGithub />, label: '@nguyenquangtin', href: GITHUB_URL },
  { icon: <FaXTwitter />, label: '@nguyenquangtin', href: TWITTER_URL },
  { icon: <IoLogoInstagram />, label: '@tonytinnguyen', href: INSTAGRAM_URL },
  { icon: <IoLogoRss />, label: 'Blog · coderhorizon.com', href: BLOG_URL },
  { icon: <IoMail />, label: EMAIL, href: EMAIL_URL }
]

const SECTION_LABELS = {
  charSheet: 'Commander Profile',
  newsletter: 'Khalai Comms',
  help: 'How I can help',
  faq: 'FAQ'
}

const Home = () => {
  const cardBg = useColorModeValue('white', 'whiteAlpha.50')
  const cardBorder = useColorModeValue('gray.200', 'whiteAlpha.100')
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
              <Sc2SectionHeader subtitle={PLAIN_LABELS.help}>
                {SECTION_LABELS.help}
              </Sc2SectionHeader>
              <HelpOffersPanel />
            </Section>

            {/* COMMANDER PROFILE */}
            <Section delay={0.15}>
              <Sc2SectionHeader subtitle={PLAIN_LABELS.charSheet}>
                {SECTION_LABELS.charSheet}
              </Sc2SectionHeader>
              {/* Decorative status chips: desktop only, phones skip them */}
              <Box display={{ base: 'none', md: 'block' }}>
                <StatusEffectsRow />
              </Box>
              {/* 2-column row: CharSheet | Skills & Stack */}
              <SimpleGrid
                columns={{ base: 1, sm: 2 }}
                gap={4}
                alignItems="stretch"
                mt={3}
                sx={{
                  '@media (min-width: 48em)': {
                    gridTemplateColumns: '2fr 1.4fr'
                  }
                }}
              >
                <CommanderProfileSheet />
                <TechArsenalMenu />
              </SimpleGrid>
            </Section>

            {/* RELICS — companies & milestones */}
            <Section delay={0.25}>
              <Sc2SectionHeader subtitle={PLAIN_LABELS.featured}>
                {PROTOSS_LABELS.featured}
              </Sc2SectionHeader>
              <AchievementsPanel />
            </Section>

            {/* CAREER — mobile only (shows inline in stack) */}
            <Box display={{ base: 'block', lg: 'none' }}>
              <Section delay={0.2}>
                <Sc2SectionHeader subtitle={PLAIN_LABELS.career}>
                  {PROTOSS_LABELS.career}
                </Sc2SectionHeader>
                {CareerPanel}
              </Section>
            </Box>

            {/* STAR CHART — location; desktop only (Da Nang is in the header,
                pitch and FAQ, so phones skip the map) */}
            <Box display={{ base: 'none', md: 'block' }}>
              <Section delay={0.3}>
                <Sc2SectionHeader subtitle={PLAIN_LABELS.location}>
                  {PROTOSS_LABELS.location}
                </Sc2SectionHeader>
                <StarChartLocationPanel />
              </Section>
            </Box>

            {/* SOCIAL LINKS */}
            <Section delay={0.35}>
              <Sc2SectionHeader subtitle={PLAIN_LABELS.onTheWeb}>
                {PROTOSS_LABELS.onTheWeb}
              </Sc2SectionHeader>
              <Flex gap={3} wrap="wrap" mt={2}>
                {socialLinks.map(({ icon, label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    isExternal={!href.startsWith('mailto:')}
                    _hover={{ textDecoration: 'none' }}
                  >
                    <Flex
                      align="center"
                      gap={2}
                      px={3}
                      py={2}
                      borderRadius="lg"
                      border="1px solid"
                      borderColor={cardBorder}
                      bg={cardBg}
                      fontSize="sm"
                      fontWeight={500}
                      _hover={{
                        borderColor: PROTOSS_CYAN,
                        boxShadow: `0 0 14px rgba(${PROTOSS_CYAN_RGB}, 0.35)`
                      }}
                      transition="border-color 0.2s, box-shadow 0.2s"
                      cursor="pointer"
                    >
                      {icon}
                      <Text>{label}</Text>
                    </Flex>
                  </Link>
                ))}
              </Flex>
            </Section>

            {/* FAQ — plain answers + FAQPage JSON-LD */}
            <Section delay={0.38}>
              <Sc2SectionHeader subtitle={PLAIN_LABELS.faq}>
                {SECTION_LABELS.faq}
              </Sc2SectionHeader>
              <FaqPanel />
            </Section>

            {/* NEWSLETTER CTA */}
            <Section delay={0.4}>
              <Sc2SectionHeader subtitle={PLAIN_LABELS.newsletter}>
                {SECTION_LABELS.newsletter}
              </Sc2SectionHeader>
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
              <Sc2SectionHeader subtitle={PLAIN_LABELS.career}>
                {PROTOSS_LABELS.career}
              </Sc2SectionHeader>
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
