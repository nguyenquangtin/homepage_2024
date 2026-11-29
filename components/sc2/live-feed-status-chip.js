import { Box, Text } from '@chakra-ui/react'
import { chamferClip, PROTOSS_PANEL_RGB } from '../../lib/site-theme-context'

// Console status chip for an embedded live scene: standby / warping / online.
// The dot breathes (protoss-gem-core) while warping; it is disabled under
// prefers-reduced-motion by ProtossGlobal.
const STATES = {
  standby: { label: 'Live feed · standby', rgb: '240, 192, 64' },
  warping: { label: 'Live feed · warping in', rgb: '0, 221, 255' },
  online: { label: 'Live feed · online', rgb: '48, 216, 96' }
}

const LiveFeedStatusChip = ({ status = 'standby' }) => {
  const s = STATES[status] || STATES.standby
  return (
    <Box
      role="status"
      aria-live="polite"
      display="inline-flex"
      alignItems="center"
      gap={2}
      px={2.5}
      h={6}
      bg={`rgba(${PROTOSS_PANEL_RGB}, 0.85)`}
      border="1px solid"
      borderColor={`rgba(${s.rgb}, 0.6)`}
      clipPath={chamferClip(6, 'tl')}
    >
      <Box
        className={status === 'warping' ? 'protoss-gem-core' : undefined}
        w="7px"
        h="7px"
        borderRadius="full"
        bg={`rgb(${s.rgb})`}
        boxShadow={`0 0 8px rgba(${s.rgb}, 0.9)`}
      />
      <Text
        fontFamily="mono"
        fontSize="10px"
        fontWeight="bold"
        letterSpacing="0.14em"
        textTransform="uppercase"
        color={`rgb(${s.rgb})`}
      >
        {s.label}
      </Text>
    </Box>
  )
}

export default LiveFeedStatusChip
