import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react'
import { IoMail } from 'react-icons/io5'
import Sc2Button from './sc2-button'
import {
  chamferClip,
  PROTOSS_CYAN,
  PROTOSS_CYAN_RGB
} from '../../lib/site-theme-context'
import { EMAIL_URL } from '../../lib/social-profile-urls'

// What Tony can be hired or partnered for, built on the strengths he leads
// with: requirements and architecture, AI-agent products, partner platforms
const OFFERS = [
  {
    title: 'Architecture & requirements',
    text: 'Turn a business need into a clear technical plan: requirements, system design and a build roadmap.'
  },
  {
    title: 'AI-agent products',
    text: 'Design and build AI-agent features and workflows on Claude Code and LLM systems, from prototype to production.'
  },
  {
    title: 'Partner & API platforms',
    text: 'Multi-tenant APIs, white-label platforms and integrations with partners such as TikTok and Stripe.'
  }
]

const HelpOffersPanel = () => (
  <Box>
    <SimpleGrid
      as="ul"
      listStyleType="none"
      columns={{ base: 1, md: 3 }}
      gap={3}
      mt={3}
    >
      {OFFERS.map(({ title, text }) => (
        <Box
          as="li"
          key={title}
          p={4}
          bg={`rgba(${PROTOSS_CYAN_RGB}, 0.05)`}
          border={`1px solid rgba(${PROTOSS_CYAN_RGB}, 0.25)`}
          clipPath={chamferClip(10, 'tl')}
        >
          <Text fontWeight={700} fontSize="sm" color={PROTOSS_CYAN} mb={1}>
            {title}
          </Text>
          <Text fontSize="sm" color="gray.300" lineHeight={1.5}>
            {text}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
    <Flex mt={4} justify={{ base: 'center', md: 'flex-start' }}>
      <Sc2Button
        as="a"
        href={`${EMAIL_URL}?subject=${encodeURIComponent('Project enquiry')}`}
        variant="gold"
        leftIcon={<IoMail />}
      >
        Email me about a project
      </Sc2Button>
    </Flex>
  </Box>
)

export default HelpOffersPanel
