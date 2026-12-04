import { Box, Text, Flex } from '@chakra-ui/react'
import { PALETTE } from '../../lib/site-design-tokens'
import Sc2Panel from './sc2-panel'

// bonus column = real years of use, not game stats
const ITEMS = [
      { slot: 'AMP', name: 'React / Next.js', bonus: '8+ yrs', color: '#00ddff' },
      { slot: 'MOD', name: 'TypeScript',      bonus: '5+ yrs', color: '#00aaff' },
      { slot: 'CORE', name: 'System Design',  bonus: 'ex-CTO', color: '#00aaff' },
      { slot: 'SHD', name: 'Node.js',         bonus: '10+ yrs', color: '#ffcc00' },
      { slot: 'LINK', name: 'TikTok API',     bonus: '3+ yrs', color: '#00ddff' },
]

const EquipmentLoadoutPanel = () => {
  const { accent, text, muted } = PALETTE

  return (
    <Sc2Panel tone="cyan" title="Tech Stack" unpadded dense h="100%">
      <Box p={3} fontFamily="monospace">
        {ITEMS.map(({ slot, name, bonus, color }) => (
          <Flex key={slot} align="center" gap={2} mb={3}>
            <Text fontSize="9px" color={accent} w="32px" letterSpacing="0.1em" flexShrink={0}>
              {slot}
            </Text>
            <Box
              flex={1}
              bg="rgba(255,255,255,0.04)"
              border={`1px solid ${accent}22`}
              borderRadius="sm"
              px={2}
              py={1}
            >
              <Text fontSize="xs" color={text} fontWeight={600} lineHeight={1.2}>{name}</Text>
            </Box>
            <Text fontSize="9px" color={color} w="44px" textAlign="right" flexShrink={0}>
              {bonus}
            </Text>
          </Flex>
        ))}

        <Box mt={1} pt={2} borderTop={`1px solid ${accent}22`}>
          <Text fontSize="9px" color={muted} letterSpacing="0.08em">◇ All upgrades researched</Text>
        </Box>
      </Box>
    </Sc2Panel>
  )
}

export default EquipmentLoadoutPanel
