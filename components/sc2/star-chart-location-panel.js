import { useEffect, useState } from 'react'
import { Box, Flex, Text } from '@chakra-ui/react'
import { useReducedMotion } from 'framer-motion'
import { PALETTE, KHALA_GOLD, PROTOSS_CYAN } from '../../lib/site-design-tokens'
import Sc2Panel from './sc2-panel'
import GalaxyMapSvg from './galaxy-map-svg'

const sc2 = PALETTE
const TIME_ZONE = 'Asia/Ho_Chi_Minh'

// "HH:MM" in Da Nang; null until mounted so SSR and hydration agree
const useBaseLocalTime = mounted => {
  const [time, setTime] = useState(null)
  useEffect(() => {
    if (!mounted) return
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: TIME_ZONE
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [mounted])
  return time
}

// One labelled fact row: themed label + plain value
const BaseFact = ({ label, children }) => (
  <Box>
    <Text
      fontFamily="mono"
      fontSize="10px"
      letterSpacing="0.12em"
      color={sc2.muted}
    >
      {label}
    </Text>
    <Text fontSize="sm" color={sc2.text} mt={0.5}>
      {children}
    </Text>
  </Box>
)

// Compact Star Chart: SC2-style galaxy map (home base at Sol / Earth)
// beside plain location facts
const StarChartLocationPanel = () => {
  // useReducedMotion() disagrees between SSR and the first client render, so
  // it is read behind a post-mount flag (LotV pass).
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const reduceMotion = mounted && prefersReduced
  const localTime = useBaseLocalTime(mounted)

  return (
    <Sc2Panel title="Galaxy Map · Sol System: Earth" unpadded dense>
      <Flex align="center">
        <Box flexShrink={0} w="46%" borderRight={`1px solid ${PROTOSS_CYAN}22`}>
          <GalaxyMapSvg reduceMotion={reduceMotion} />
        </Box>
        <Flex
          direction="column"
          gap={{ base: 2, md: 3 }}
          px={{ base: 3, md: 5 }}
          py={3}
          minW={0}
        >
          <BaseFact label="◆ NEXUS">
            <Box as="span" color={KHALA_GOLD} fontWeight={600}>
              Da Nang, Vietnam
            </Box>
          </BaseFact>
          <BaseFact label="◆ COORDINATES">16.1°N 108.2°E</BaseFact>
          <BaseFact label="◆ LOCAL TIME">
            {localTime ? `${localTime} · GMT+7` : 'GMT+7'}
          </BaseFact>
        </Flex>
      </Flex>
    </Sc2Panel>
  )
}

export default StarChartLocationPanel
