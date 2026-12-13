import Head from 'next/head'
import { Box, Heading, Link, Text } from '@chakra-ui/react'
import {
  chamferClip,
  PROTOSS_CYAN,
  PROTOSS_CYAN_RGB
} from '../../lib/site-design-tokens'
import { FAQ_GROUPS } from '../../lib/faq-content'
import { FAQ_UPDATED } from '../../lib/page-updated-dates'
import Sc2SectionHeader from './sc2-section-header'
import { PERSON_REF } from '../profile-page-json-ld'

// FAQPage JSON-LD built from the same FAQ_GROUPS as the visible list.
// Rendered on /faq only: one FAQPage per site avoids duplicate markup.
const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: 'https://www.nguyenquangtin.com/faq',
  about: PERSON_REF,
  dateModified: FAQ_UPDATED,
  mainEntity: FAQ_GROUPS.flatMap(group => group.items).map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
}

const FaqItem = ({ q, a, link }) => (
  <Box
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
            {`${link.label} →`}
          </Link>
        </>
      )}
    </Text>
  </Box>
)

const FaqPanel = () => (
  <>
    <Head>
      <script
        key="faq-page-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
    </Head>
    {FAQ_GROUPS.map(group => (
      <Box as="section" key={group.title}>
        <Sc2SectionHeader>{group.title}</Sc2SectionHeader>
        <Box as="dl" display="grid" gap={3}>
          {group.items.map(item => (
            <FaqItem key={item.q} {...item} />
          ))}
        </Box>
      </Box>
    ))}
  </>
)

export default FaqPanel
