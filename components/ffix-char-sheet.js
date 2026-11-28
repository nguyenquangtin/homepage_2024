import { Box, Text, Flex } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { useSiteTheme } from '../lib/site-theme-context'
import Sc2Panel from './sc2/sc2-panel'
import {
  MineralIcon,
  GasIcon,
  SupplyIcon,
  AlliedIcon,
  PylonIcon
} from './sc2/sc2-resource-icons'

// Animated stat bar (fills on mount)
const StatBar = ({ label, value, max = 100, color, accent, text }) => (
  <Flex align="center" gap={2} mb={1.5}>
    <Text fontSize="10px" fontFamily="monospace" color={accent} w="30px" letterSpacing="0.05em">
      {label}
    </Text>
    <Box flex={1} h="7px" bg="rgba(255,255,255,0.08)" borderRadius="sm" overflow="hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        style={{ height: '100%', background: color, borderRadius: '2px' }}
      />
    </Box>
    <Text fontSize="10px" fontFamily="monospace" color={text} w="24px" textAlign="right">
      {value}
    </Text>
  </Flex>
)

// Cycling gauge bar — used for ATB/Cooldown and Trance/Psi Surge
const CyclingBar = ({ label, color, gradient, duration, symbol, times }) => (
  <Flex align="center" gap={2} mt={1}>
    <Text fontSize="10px" fontFamily="monospace" color={color} w="30px">{label}</Text>
    <Box flex={1} h="7px" bg="rgba(255,255,255,0.08)" borderRadius="sm" overflow="hidden">
      <motion.div
        animate={{ width: ['0%', '100%', '100%', '0%'], ...(label === 'TRN' || label === 'PSI' ? { opacity: [0.8, 1, 0.4, 0.8] } : {}) }}
        transition={{ repeat: Infinity, duration, times: times || [0, 0.65, 0.9, 1], ease: label === 'ATB' || label === 'CDN' ? 'linear' : 'easeInOut' }}
        style={{ height: '100%', background: gradient, borderRadius: '2px' }}
      />
    </Box>
    <Text fontSize="10px" fontFamily="monospace" color={color} w="24px" textAlign="right">
      {symbol}
    </Text>
  </Flex>
)

// SC2 resource-bar rows over real career numbers: icon + themed label + value,
// with a plain caption underneath so non-gamers can read it
const RecordRows = ({ rows, muted }) => (
  <Box>
    {rows.map(({ icon: Icon, label, value, caption, color }) => (
      <Box key={label} py={1.5} borderBottom="1px solid rgba(255,255,255,0.06)">
        <Flex justify="space-between" align="center" gap={3}>
          <Flex align="center" gap="6px" flexShrink={0}>
            <Icon />
            <Text fontSize="10px" color={muted} letterSpacing="0.1em">{label}</Text>
          </Flex>
          <Text fontSize="11px" color={color} fontWeight="bold" textAlign="right">{value}</Text>
        </Flex>
        <Text fontSize="10px" color={muted} opacity={0.75} pl="16px" mt={0.5} fontFamily="body">{caption}</Text>
      </Box>
    ))}
  </Box>
)

const THEME_DATA = {
  ffix: {
    header: 'Character',
    job: 'BLACK MAGE',
    hp: { current: 3780, max: 5400, color: '#00cc55', gradient: 'linear-gradient(90deg,#009933,#00ff55)' },
    resource: { label: 'MP', current: 663, max: 720, color: '#bb77ff', gradient: 'linear-gradient(90deg,#7722cc,#bb66ff)' },
    atb: { label: 'ATB', color: '#ffcc00', gradient: '#ffcc00', duration: 3.2 },
    surge: { label: 'TRN', color: '#cc88ff', gradient: 'linear-gradient(90deg,#7722cc,#cc66ff)', duration: 12, symbol: '✦', times: [0, 0.78, 0.92, 1] },
    stats: [
      { label: 'MAG', value: 92, color: '#aa66ff' },
      { label: 'SPI', value: 85, color: '#44ccff' },
      { label: 'SPD', value: 76, color: '#ffcc00' },
      { label: 'VIT', value: 64, color: '#00cc55' },
      { label: 'STR', value: 58, color: '#ff8844' },
    ],
    currency: 'GIL',
    currencyValue: '8,888,888',
    currencyColor: '#ffd700',
  },
  sc2: {
    header: 'Commander',
    job: 'PHASE-SMITH',
    // Real numbers only (replaces the old HP/NRG/PSI game stats)
    // SC2 resource framing over real numbers; `caption` is the plain reading
    record: [
      { icon: MineralIcon, label: 'MINERALS MINED', value: '19+ YRS', caption: 'years shipping since 2007', color: '#ffcc00' },
      { icon: GasIcon, label: 'VESPENE HARVESTED', value: '8-FIGURE/YR', caption: 'ad spend scaled', color: '#00ddff' },
      { icon: SupplyIcon, label: 'SUPPLY COMMANDED', value: '3+ YRS', caption: 'CTO, Ecomdy Media', color: '#ffcc00' },
      { icon: AlliedIcon, label: 'ALLIED FORCES', value: 'BREADTALK · COOPERVISION', caption: 'global brand clients', color: '#00ddff' },
      { icon: PylonIcon, label: 'PYLON RAISED', value: 'GDG MIEN TRUNG', caption: 'community co-founder', color: '#ffcc00' },
    ],
  },
}

const FfixCharSheet = () => {
  const { theme, palette } = useSiteTheme()
  const d = THEME_DATA[theme]
  const { accent, text: textColor, muted, jobColor } = palette

  // LotV pass: the outer cyan double-border is now the shared gold frame;
  // everything inside still reads from `palette` so FFIX data stays intact.
  return (
    <Sc2Panel tone="cyan" title={d.header} unpadded>
      <Box px={4} py={3} fontFamily="monospace">
        {/* Name + Job */}
        <Flex justify="space-between" align="baseline" mb={3} pb={2} borderBottom={`1px solid ${accent}33`}>
          <Box>
            <Text fontSize="10px" color={muted} letterSpacing="0.1em" mb={0.5}>NAME</Text>
            <Text color={textColor} fontWeight="bold" fontSize="sm" letterSpacing="0.06em">TONY TIN NGUYEN</Text>
          </Box>
          <Box textAlign="right">
            <Text fontSize="10px" color={muted} letterSpacing="0.1em" mb={0.5}>JOB</Text>
            <Text color={jobColor} fontSize="xs" fontWeight="bold" letterSpacing="0.04em">{d.job}</Text>
          </Box>
        </Flex>

        {d.record ? (
          <>
            <Text fontSize="10px" color={muted} letterSpacing="0.12em" mb={1}>◆ SERVICE RECORD</Text>
            <RecordRows rows={d.record} muted={muted} />
          </>
        ) : (
          <>
        {/* HP + Resource row */}
        <Flex gap={3} mb={3}>
          <Box flex={1}>
            <Flex justify="space-between" mb={1}>
              <Text fontSize="10px" color={accent}>HP</Text>
              <Text fontSize="10px" color={d.hp.color}>{d.hp.current}/{d.hp.max}</Text>
            </Flex>
            <Box h="6px" bg="rgba(255,255,255,0.08)" borderRadius="sm" overflow="hidden">
              <Box h="full" w={`${(d.hp.current / d.hp.max) * 100}%`} bg={d.hp.gradient} />
            </Box>
          </Box>
          <Box flex={1}>
            <Flex justify="space-between" mb={1}>
              <Text fontSize="10px" color={accent}>{d.resource.label}</Text>
              <Text fontSize="10px" color={d.resource.color}>{d.resource.current}/{d.resource.max}</Text>
            </Flex>
            <Box h="6px" bg="rgba(255,255,255,0.08)" borderRadius="sm" overflow="hidden">
              <Box h="full" w={`${(d.resource.current / d.resource.max) * 100}%`} bg={d.resource.gradient} />
            </Box>
          </Box>
        </Flex>

        <CyclingBar label={d.atb.label} color={d.atb.color} gradient={d.atb.gradient} duration={d.atb.duration} symbol="▶" />
        <CyclingBar {...d.surge} />

        <Box borderTop={`1px solid ${accent}33`} my={3} />

        <Text fontSize="10px" color={muted} letterSpacing="0.12em" mb={2}>◆ ATTRIBUTES</Text>
        {d.stats.map(s => (
          <StatBar key={s.label} {...s} accent={accent} text={textColor} />
        ))}

          </>
        )}

        {/* LV + EXP */}
        <Flex justify="space-between" mt={3} pt={2} borderTop={`1px solid ${accent}33`}>
          <Text fontSize="10px" color={accent}>LV <Text as="span" color={textColor}>39</Text></Text>
          <Text fontSize="10px" color={muted}>EXP <Text as="span" color={textColor}>19 YRS</Text></Text>
        </Flex>

        {/* Currency (FFIX only) */}
        {d.currency && (
        <Flex justify="flex-end" mt={1.5} gap={3}>
          <Text fontSize="10px" color={accent} letterSpacing="0.05em">
            {d.currency} <Text as="span" color={d.currencyColor} fontWeight="bold">{d.currencyValue}</Text>
          </Text>
          {d.currency2 && (
            <Text fontSize="10px" color={accent} letterSpacing="0.05em">
              {d.currency2} <Text as="span" color={d.currency2Color} fontWeight="bold">{d.currency2Value}</Text>
            </Text>
          )}
        </Flex>
        )}
      </Box>
    </Sc2Panel>
  )
}

export default FfixCharSheet
