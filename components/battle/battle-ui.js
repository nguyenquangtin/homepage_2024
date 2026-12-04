import { useState } from 'react'
import { Box, Text, Flex } from '@chakra-ui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { PALETTE } from '../../lib/site-design-tokens'

// Panel styling from the shared SC2 palette
const usePanel = () => {
  const palette = PALETTE
  return {
    bg: palette.panelBg,
    border: `2px solid ${palette.accent}`,
    shadow: `0 0 0 3px rgba(8,14,40,0.9), 0 0 0 5px ${palette.accent}33`,
    accent: palette.accent,
    text: palette.text,
    muted: palette.muted,
  }
}

const PLAYER_LABELS = { name: 'PHASE-SMITH TONY', mp: 'NRG' }

// ── HP / MP Bar ──
const StatBar = ({ value, max, color, label, w = '100%', textColor }) => (
  <Flex align="center" gap={1} fontFamily="monospace" fontSize="10px" color={textColor} w={w}>
    <Text w="24px" flexShrink={0}>{label}</Text>
    <Box flex={1} h="8px" bg="rgba(0,0,0,0.6)" borderRadius="1px" overflow="hidden">
      <motion.div
        style={{ height: '100%', background: color, borderRadius: '1px' }}
        animate={{ width: `${Math.max(0, (value / max) * 100)}%` }}
        transition={{ duration: 0.4 }}
      />
    </Box>
    <Text w="50px" textAlign="right" flexShrink={0}>{value}/{max}</Text>
  </Flex>
)

// ── Battle HUD (player + enemy stats) ──
export const BattleHud = ({ player, enemy }) => {
  const p = usePanel()
  const labels = PLAYER_LABELS
  return (
    <Flex justify="space-between" w="100%" px={2} pt={2} position="absolute" top={0} left={0} zIndex={2}>
      <Box bg={p.bg} border={p.border} borderRadius="sm" px={3} py={2} minW="140px" boxShadow={p.shadow}>
        <Text fontFamily="monospace" fontSize="11px" color={p.accent} mb={1} letterSpacing="0.1em">
          {enemy.name}
        </Text>
        <StatBar value={enemy.hp} max={enemy.maxHp} color="#cc3333" label="HP" textColor={p.text} />
      </Box>
      <Box bg={p.bg} border={p.border} borderRadius="sm" px={3} py={2} minW="140px" boxShadow={p.shadow}>
        <Text fontFamily="monospace" fontSize="11px" color={p.accent} mb={1} letterSpacing="0.1em">
          {labels.name}
        </Text>
        <StatBar value={player.hp} max={player.maxHp} color="#33aa55" label="HP" textColor={p.text} />
        <StatBar value={player.mp} max={player.maxMp} color="#00bbdd" label={labels.mp} textColor={p.text} />
      </Box>
    </Flex>
  )
}

// ── Command Menu ──
export const CommandMenu = ({ onAttack, onCast, onItem, onRun, player, spells }) => {
  const [sub, setSub] = useState(null)
  const p = usePanel()

  const Btn = ({ label, onClick, disabled }) => (
    <Box
      as="button" onClick={disabled ? undefined : onClick}
      fontFamily="monospace" fontSize={{ base: '11px', md: '13px' }}
      color={disabled ? '#555' : p.text} bg="transparent"
      px={3} py={1} textAlign="left"
      cursor={disabled ? 'not-allowed' : 'pointer'}
      _hover={disabled ? {} : { bg: `${p.accent}22`, color: p.accent }}
      letterSpacing="0.08em" w="100%" transition="all 0.15s"
    >
      ▸ {label}
    </Box>
  )

  const mpLabel = 'nrg'

  if (sub === 'magic') {
    return (
      <Box bg={p.bg} border={p.border} borderRadius="sm" p={2} boxShadow={p.shadow} minW="130px">
        {Object.entries(spells).map(([key, s]) => (
          <Btn key={key} label={`${s.label} ${s.mp}${mpLabel}`}
            onClick={() => { onCast(key); setSub(null) }}
            disabled={player.mp < s.mp} />
        ))}
        <Btn label="Back" onClick={() => setSub(null)} />
      </Box>
    )
  }

  return (
    <Box bg={p.bg} border={p.border} borderRadius="sm" p={2} boxShadow={p.shadow} minW="110px">
      <Btn label="Attack" onClick={onAttack} />
      <Btn label="Abilities ▸" onClick={() => setSub('magic')} />
      <Btn label="Battery" onClick={onItem} disabled={player.itemUsed} />
      <Btn label="Retreat" onClick={onRun} />
    </Box>
  )
}

// ── Battle Log ──
export const BattleLog = ({ messages }) => {
  const p = usePanel()
  return (
    <Box bg={p.bg} border={p.border} borderRadius="sm" px={3} py={2} boxShadow={p.shadow} flex={1} minH="52px">
      {messages.map((msg, i) => (
        <Text key={i} fontFamily="monospace" fontSize={{ base: '10px', md: '12px' }}
          color={i === messages.length - 1 ? p.text : p.muted} letterSpacing="0.05em">
          {msg}
        </Text>
      ))}
    </Box>
  )
}

// ── Floating Damage Number ──
export const DamageNumber = ({ value, position }) => (
  <AnimatePresence>
    {value !== 0 && (
      <motion.div key={`${Date.now()}`}
        initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -30 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
        style={{ position: 'absolute', ...position, zIndex: 10, pointerEvents: 'none' }}>
        <Text fontFamily="monospace" fontWeight="bold" fontSize="20px"
          color={value < 0 ? '#44dd66' : '#ff4444'} textShadow="0 0 4px rgba(0,0,0,0.8)">
          {value < 0 ? `+${Math.abs(value)}` : value}
        </Text>
      </motion.div>
    )}
  </AnimatePresence>
)

// ── Victory Screen ──
export const VictoryScreen = ({ enemyName, onClose }) => {
  const p = usePanel()
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20, cursor: 'pointer' }}
      onClick={onClose}>
      <Box bg={p.bg} border={p.border} borderRadius="md" px={8} py={6} textAlign="center" boxShadow={`0 0 30px ${p.accent}44`}>
        <Text fontFamily="monospace" fontSize="xl" color={p.accent} fontWeight="bold" letterSpacing="0.2em" mb={2}>
          ⚡ VICTORY ⚡
        </Text>
        <Text fontFamily="monospace" fontSize="sm" color={p.text}>{enemyName} was defeated!</Text>
        <Text fontFamily="monospace" fontSize="xs" color={p.muted} mt={3}>(click to close)</Text>
      </Box>
    </motion.div>
  )
}

// ── Defeat Screen ──
export const DefeatScreen = ({ onClose }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20, background: 'rgba(80,0,0,0.3)', cursor: 'pointer' }}
      onClick={onClose}>
      <Box bg={PALETTE.panelBg} border="2px solid #882222" borderRadius="md" px={8} py={6} textAlign="center">
        <Text fontFamily="monospace" fontSize="xl" color="#ff4444" fontWeight="bold" letterSpacing="0.2em" mb={2}>
          DEFEAT
        </Text>
        <Text fontFamily="monospace" fontSize="sm" color={PALETTE.muted}>
          The Swarm prevails...
        </Text>
        <Text fontFamily="monospace" fontSize="xs" color={PALETTE.muted} mt={3}>(click to close)</Text>
      </Box>
    </motion.div>
  )
}
