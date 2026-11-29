import { Box, Text, SimpleGrid } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import {
  PROTOSS_CYAN_RGB,
  KHALA_GOLD,
  PALETTES
} from '../lib/site-theme-context'
import Sc2Panel from './sc2/sc2-panel'

// Career relics as an SC2 achievements panel (#19): icon medallion, role,
// and one real accomplishment per tile (replaces the old made-up points and
// progress bars).
const MUTED = PALETTES.sc2.muted

const ACHIEVEMENTS = [
  {
    name: 'Ecomdy Media',
    role: 'CTO → HEAD OF TECH PARTNERSHIP',
    glow: '#aa66ff',
    feat: 'Scaled a TikTok-API ad platform to 8-figure annual ad spend',
    years: '2022–2026'
  },
  {
    name: 'NFQ Asia · Shopware',
    role: 'TECH LEAD / CORE DEV',
    glow: '#ffcc00',
    feat: 'Core developer on the open-source Shopware 6 commerce platform',
    years: '2020–2022'
  },
  {
    name: 'GDG Mien Trung',
    role: 'CO-FOUNDER',
    glow: '#00cc55',
    feat: 'Co-founded the Google Developer Group for Central Vietnam',
    years: 'Community'
  },
  {
    name: 'Coder Horizon',
    role: 'AUTHOR',
    glow: '#44ccff',
    feat: '60+ newsletter issues on dev careers and AI, in Vietnamese',
    years: 'Ongoing'
  }
]

// Square icon medallion with the project's glow color — LotV emblem style
const Medallion = ({ glow }) => (
  <Box
    w="44px"
    h="44px"
    mx="auto"
    borderRadius="6px"
    border={`1.5px solid ${glow}aa`}
    bg={`linear-gradient(160deg, ${glow}22, rgba(6, 10, 24, 0.95) 70%)`}
    boxShadow={`0 0 12px ${glow}44, inset 0 0 10px ${glow}22`}
    display="flex"
    alignItems="center"
    justifyContent="center"
  >
    <svg
      width="22"
      height="26"
      viewBox="0 0 10 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <polygon
        points="5,0 10,4 8,13 2,13 0,4"
        fill="rgba(6, 10, 24, 0.9)"
        stroke={glow}
        strokeWidth="1"
      />
      <polygon points="5,2 8,4.5 7,11 3,11 2,4.5" fill={glow} opacity="0.55" />
    </svg>
  </Box>
)

// Single achievement tile: medallion, name, role, accomplishment, years
const AchievementTile = ({ a }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    transition={{ duration: 0.2 }}
    style={{ height: '100%' }}
  >
    <Box
      h="100%"
      bg="rgba(6, 12, 28, 0.85)"
      border={`1px solid rgba(${PROTOSS_CYAN_RGB}, 0.25)`}
      borderRadius="4px"
      p={3}
      textAlign="center"
      _hover={{
        borderColor: `${a.glow}88`,
        boxShadow: `0 0 16px ${a.glow}33`
      }}
      transition="all 0.2s"
    >
      <Medallion glow={a.glow} />
      <Text
        mt={2}
        fontSize="11px"
        fontWeight="bold"
        color="#c0e8ff"
        lineHeight={1.3}
        noOfLines={1}
      >
        {a.name}
      </Text>
      <Text fontSize="9px" color={`${a.glow}cc`} letterSpacing="0.1em" mb={1.5}>
        {a.role}
      </Text>
      <Text
        fontSize="11px"
        fontFamily="body"
        color={PALETTES.sc2.text}
        lineHeight={1.4}
      >
        {a.feat}
      </Text>
      <Text mt={1.5} fontSize="10px" color={KHALA_GOLD} letterSpacing="0.08em">
        ⬢ {a.years}
      </Text>
    </Box>
  </motion.div>
)

// LotV pass: the service record wears the default gold Sc2Panel frame
const AchievementsPanel = () => (
  <Sc2Panel
    title="Achievements — Service Record"
    meta={
      <Box as="span" color={KHALA_GOLD}>
        ⬢ {ACHIEVEMENTS.length} UNLOCKED
      </Box>
    }
    unpadded
    dense
  >
    <Box fontFamily="monospace">
      <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap={3} p={3}>
        {ACHIEVEMENTS.map(a => (
          <AchievementTile key={a.name} a={a} />
        ))}
      </SimpleGrid>
      <Box px={3} pb={2}>
        <Text fontSize="9px" color={MUTED} letterSpacing="0.08em">
          COMPANIES AND COMMUNITIES ACROSS 19+ YEARS
        </Text>
      </Box>
    </Box>
  </Sc2Panel>
)

export default AchievementsPanel
