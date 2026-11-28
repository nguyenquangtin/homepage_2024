import { Flex, Text } from '@chakra-ui/react'
import { KHALA_GOLD, PALETTES } from '../../lib/site-theme-context'
import { MineralIcon, GasIcon, SupplyIcon } from './sc2-resource-icons'

const goldText = { color: KHALA_GOLD, fontWeight: 'bold' }
const mutedText = { color: PALETTES.sc2.muted }

// SC2 in-game top bar, transplanted to the command console: static commander
// stats, desktop-only flavor text (LotV pass). Not real telemetry.
const NavResourceBar = props => (
  <Flex
    aria-label="commander stats"
    fontFamily="mono"
    fontSize="11px"
    letterSpacing="0.08em"
    align="center"
    gap={4}
    display={{ base: 'none', lg: 'flex' }}
    {...props}
  >
    <Flex align="center" gap="6px">
      <MineralIcon />
      <Text as="span" {...goldText}>
        19
      </Text>
      <Text as="span" {...mutedText}>
        YRS
      </Text>
    </Flex>
    <Flex align="center" gap="6px">
      <GasIcon />
      <Text as="span" {...mutedText}>
        LV
      </Text>
      <Text as="span" {...goldText}>
        39
      </Text>
    </Flex>
    <Flex align="center" gap="6px">
      <SupplyIcon />
      <Text as="span" {...goldText}>
        DANANG
      </Text>
    </Flex>
  </Flex>
)

export default NavResourceBar
