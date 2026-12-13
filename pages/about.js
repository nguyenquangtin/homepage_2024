import Head from 'next/head'
import NextLink from 'next/link'
import { Box, Container, Flex, SimpleGrid } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import Paragraph from '../components/paragraph'
import Sc2SectionHeader from '../components/sc2/sc2-section-header'
import Sc2Button from '../components/sc2/sc2-button'
import CommanderProfileSheet from '../components/sc2/commander-profile-sheet'
import TechArsenalMenu from '../components/sc2/tech-arsenal-menu'
import StatusEffectsRow from '../components/sc2/status-effects-row'
import StarChartLocationPanel from '../components/sc2/star-chart-location-panel'
import SocialLinksRow from '../components/social-links-row'
import { PERSON_REF } from '../components/profile-page-json-ld'
import { PROTOSS_LABELS } from '../lib/protoss-terminology'
import { CV_URL, EMAIL_URL } from '../lib/social-profile-urls'
import { ABOUT_UPDATED } from '../lib/page-updated-dates'
import LastUpdatedNote from '../components/last-updated-note'
import shareImage from '../public/images/og/about.jpg'

const DESCRIPTION =
  'About Tony Tin Nguyen: Technical Architect and AI Applied Engineer in Da Nang, Vietnam. Ex-CTO with 19+ years in software, profile, skills, location and contact links.'

// AboutPage points at the Person entity defined once on the home page
const ABOUT_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: 'https://www.nguyenquangtin.com/about',
  name: 'About Tony Tin Nguyen',
  description: DESCRIPTION,
  dateModified: ABOUT_UPDATED,
  mainEntity: PERSON_REF
}

const About = () => (
  <Layout title="About" description={DESCRIPTION} image={shareImage}>
    <Head>
      <script
        key="about-page-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_PAGE_SCHEMA) }}
      />
    </Head>
    <Container>
      <Sc2SectionHeader as="h1" mt={0} subtitle="Commander Profile">
        About Tony
      </Sc2SectionHeader>

      {/* STORY: plain first-person summary, quotable on its own */}
      <Section delay={0.05}>
        <Paragraph>
          I&apos;m Tony Tin Nguyen (Nguyễn Quang Tín), a Technical Architect and
          AI Applied Engineer in Da Nang, Vietnam. I&apos;ve spent 19+ years
          building web products: interactive sites for global brands at
          Webpuppies Singapore, internet TV at ZAZU and VTV Giải Trí, open
          source Shopware work at NFQ Asia, and TikTok ad tech platforms as CTO
          of Ecomdy Media.
        </Paragraph>
        <Paragraph>
          These days I focus on what I do best: turning a client&apos;s problem
          into clear technical requirements and an architecture a team can ship,
          working with external partners and their APIs, and building AI-agent
          products with Claude Code and LLM systems. I&apos;m open to full-time
          roles from January 2027 and to project partnerships.
        </Paragraph>
        <Flex mt={4} gap={3} wrap="wrap">
          <Sc2Button as="a" href={EMAIL_URL} variant="gold" size="sm">
            Email me
          </Sc2Button>
          <Sc2Button
            as="a"
            href={CV_URL}
            target="_blank"
            rel="noopener"
            variant="cyan"
            size="sm"
          >
            Download CV
          </Sc2Button>
          <Sc2Button as={NextLink} href="/faq" variant="cyan" size="sm">
            Read the FAQ
          </Sc2Button>
        </Flex>
      </Section>

      {/* PROFILE & SKILLS (moved from the home page) */}
      <Section delay={0.1}>
        <Sc2SectionHeader subtitle="Profile & skills">
          Service record
        </Sc2SectionHeader>
        {/* Decorative status chips: desktop only, phones skip them */}
        <Box display={{ base: 'none', md: 'block' }}>
          <StatusEffectsRow />
        </Box>
        <SimpleGrid
          columns={{ base: 1, sm: 2 }}
          gap={4}
          alignItems="stretch"
          mt={3}
          sx={{
            '@media (min-width: 48em)': { gridTemplateColumns: '2fr 1.4fr' }
          }}
        >
          <CommanderProfileSheet />
          <TechArsenalMenu />
        </SimpleGrid>
      </Section>

      {/* LOCATION */}
      <Section delay={0.15}>
        <Sc2SectionHeader subtitle={PROTOSS_LABELS.location}>
          Location
        </Sc2SectionHeader>
        <StarChartLocationPanel />
      </Section>

      {/* LINKS & CONTACT */}
      <Section delay={0.2}>
        <Sc2SectionHeader subtitle={PROTOSS_LABELS.onTheWeb}>
          Links & contact
        </Sc2SectionHeader>
        <SocialLinksRow />
      </Section>

      <LastUpdatedNote date={ABOUT_UPDATED} />
    </Container>
  </Layout>
)

export default About
