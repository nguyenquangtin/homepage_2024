import { Box, SimpleGrid, Text } from '@chakra-ui/react'
import {
  chamferClip,
  KHALA_GOLD,
  PROTOSS_CYAN_RGB
} from '../../lib/site-design-tokens'

// Headline numbers from the CV (cv/tony-tin-nguyen-cv.html summary), shown
// under the home intro so recruiters and partners see proof at a glance
const STATS = [
  { value: '80,000+', label: 'users across three SaaS products' },
  { value: '8 figures', label: 'annual ad spend, grown from $200K' },
  { value: '20+', label: 'engineers led' },
  { value: '298K', label: 'peak concurrent viewers on ZAZU internet TV' },
  // Full-width tile: platform breadth for Architect and FDE recruiters
  {
    value: '5 ad platforms',
    label:
      'in one multi-tenant API platform: TikTok, Google, Meta, Amazon, Shopify',
    wide: true
  }
]

const ProofStatsRow = () => (
  <SimpleGrid
    as="ul"
    listStyleType="none"
    columns={{ base: 2, md: 4 }}
    gap={3}
    mt={4}
  >
    {STATS.map(({ value, label, wide }) => (
      <Box
        as="li"
        key={value}
        gridColumn={wide ? '1 / -1' : undefined}
        px={3}
        py={3}
        bg={`rgba(${PROTOSS_CYAN_RGB}, 0.05)`}
        border={`1px solid rgba(${PROTOSS_CYAN_RGB}, 0.25)`}
        clipPath={chamferClip(8, 'tl')}
      >
        <Text
          fontFamily="mono"
          fontWeight={700}
          fontSize={{ base: 'md', md: 'lg' }}
          color={KHALA_GOLD}
          lineHeight={1.2}
        >
          {value}
        </Text>
        <Text fontSize="xs" color="gray.300" mt={1} lineHeight={1.35}>
          {label}
        </Text>
      </Box>
    ))}
  </SimpleGrid>
)

export default ProofStatsRow
