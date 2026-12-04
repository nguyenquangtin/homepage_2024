import { useState, useEffect } from 'react'
import { Box, Text, Flex } from '@chakra-ui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { PALETTE } from '../../lib/site-design-tokens'

const EFFECTS = [
  { label: 'PSIONIC FOCUS', color: '#00ddff' },
  { label: 'ENERGIZED',     color: '#ffcc00' },
  { label: 'WARPING IN',    color: '#00cc55' },
  { label: 'ANALYZING',     color: '#ff8844' },
  { label: 'EN TARO ADUN',  color: '#00aaff' },
  { label: 'PHASE FORGE',   color: '#aa88ff' },
  { label: 'KHALA LINK',    color: '#00bbdd' },
]

// Show 3 effects at a time, cycle one out every 2.5 s
const StatusEffectsRow = () => {
  const effects = EFFECTS
  const [trio, setTrio] = useState([0, 1, 2])

  useEffect(() => {
    const id = setInterval(() => {
      setTrio(prev => {
        const next = (prev[2] + 1) % effects.length
        return [prev[1], prev[2], next]
      })
    }, 2500)
    return () => clearInterval(id)
  }, [effects.length])

  return (
    <Flex gap={2} wrap="wrap" align="center">
      <Text fontSize="9px" fontFamily="monospace" color={PALETTE.muted} letterSpacing="0.1em" mr={1}>
        STATUS
      </Text>
      <AnimatePresence mode="popLayout">
        {trio.map(i => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, scale: 0.75, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 4 }}
            transition={{ duration: 0.3 }}
          >
            <Box
              bg={PALETTE.panelBg}
              border={`1px solid ${effects[i].color}55`}
              borderRadius="sm"
              px={2}
              py="2px"
            >
              <Text
                fontSize="9px"
                fontFamily="monospace"
                color={effects[i].color}
                fontWeight="bold"
                letterSpacing="0.12em"
              >
                ✦ {effects[i].label}
              </Text>
            </Box>
          </motion.div>
        ))}
      </AnimatePresence>
    </Flex>
  )
}

export default StatusEffectsRow
