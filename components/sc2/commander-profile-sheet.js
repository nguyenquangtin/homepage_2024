import { Box, Text, Flex } from '@chakra-ui/react'
import { PALETTE } from '../../lib/site-design-tokens'
import Sc2Panel from './sc2-panel'
import {
  MineralIcon,
  SupplyIcon,
  AlliedIcon
} from './sc2-resource-icons'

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

// SC2 resource framing over real facts; `caption` is the plain reading.
// Only facts the proof stats, intro and Relics panel don't already show.
const RECORD = [
      { icon: MineralIcon, label: 'ACADEMY RANK', value: 'FIRST CLASS HONS', caption: 'BTech Computer Science, University of Greenwich', color: '#ffcc00' },
      { icon: SupplyIcon, label: 'BASES HELD', value: 'SINGAPORE · VIETNAM', caption: 'worked across both markets', color: '#00ddff' },
      { icon: AlliedIcon, label: 'ALLIED FORCES', value: 'BREADTALK · COOPERVISION', caption: 'global brand clients', color: '#ffcc00' },
]

const CommanderProfileSheet = () => {
  const { accent, text: textColor, muted, jobColor } = PALETTE

  return (
    <Sc2Panel tone="cyan" title="Commander" unpadded>
      <Box px={4} py={3} fontFamily="monospace">
        {/* Name + Job */}
        <Flex justify="space-between" align="baseline" mb={3} pb={2} borderBottom={`1px solid ${accent}33`}>
          <Box>
            <Text fontSize="10px" color={muted} letterSpacing="0.1em" mb={0.5}>NAME</Text>
            <Text color={textColor} fontWeight="bold" fontSize="sm" letterSpacing="0.06em">TONY TIN NGUYEN</Text>
          </Box>
          <Box textAlign="right">
            <Text fontSize="10px" color={muted} letterSpacing="0.1em" mb={0.5}>JOB</Text>
            <Text color={jobColor} fontSize="xs" fontWeight="bold" letterSpacing="0.04em">PHASE-SMITH</Text>
          </Box>
        </Flex>

          <Text fontSize="10px" color={muted} letterSpacing="0.12em" mb={1}>◆ SERVICE RECORD</Text>
          <RecordRows rows={RECORD} muted={muted} />

        {/* LV + EXP */}
        <Flex justify="space-between" mt={3} pt={2} borderTop={`1px solid ${accent}33`}>
          <Text fontSize="10px" color={accent}>LV <Text as="span" color={textColor}>39</Text></Text>
          <Text fontSize="10px" color={muted}>EXP <Text as="span" color={textColor}>19 YRS</Text></Text>
        </Flex>

      </Box>
    </Sc2Panel>
  )
}

export default CommanderProfileSheet
