import { useState } from 'react'
import { Box, Text, Flex } from '@chakra-ui/react'
import { PALETTE } from '../../lib/site-design-tokens'
import Sc2Panel from './sc2-panel'

const TECH_ITEMS = [
  { label: 'System design', desc: 'ex-CTO'  },
  { label: 'AI agents',    desc: 'building' },
  { label: 'Claude Code',  desc: 'daily'    },
  { label: 'LLM systems',  desc: 'building' },
  { label: 'TypeScript',   desc: '5+ yrs'   },
  { label: 'Node.js',      desc: '10+ yrs'  },
  { label: 'React / Next.js', desc: '8+ yrs' },
  { label: 'TikTok API',   desc: 'expert'   },
]

const INTEREST_ITEMS = [
  { label: 'Music',       desc: '♪' },
  { label: 'Books',       desc: '▣' },
  { label: 'Coffee',      desc: '◉' },
  { label: 'Running',     desc: '▶' },
  { label: 'Open Source', desc: '◈' },
  { label: 'Community',   desc: '◎' },
]

const MenuItem = ({ label, desc, selected, onClick, accent, text, muted }) => (
  <Flex
    align="center"
    gap={2}
    py={1.5}
    px={2}
    cursor="pointer"
    bg={selected ? `${accent}1f` : 'transparent'}
    borderRadius="sm"
    onClick={onClick}
    transition="background 0.12s"
    _hover={{ bg: `${accent}14` }}
  >
    <Text fontSize="10px" color={selected ? accent : accent} w="10px" lineHeight={1} flexShrink={0}>
      {selected ? '◆' : '◇'}
    </Text>
    <Text fontSize="xs" fontFamily="monospace" color={selected ? text : muted} fontWeight={selected ? 600 : 400} flex={1}>
      {label}
    </Text>
    {desc && (
      <Text fontSize="10px" fontFamily="monospace" color={selected ? accent : muted}>{desc}</Text>
    )}
  </Flex>
)

// Self-contained panel — owns its own selection state
const MenuPanel = ({ title, items, footer }) => {
  const [selected, setSelected] = useState(0)
  const { accent, text, muted } = PALETTE

  // Shared gold frame outside, palette-driven list inside
  return (
    <Sc2Panel tone="cyan" title={title} unpadded dense h="100%">
      <Box p={2} fontFamily="monospace">
        {items.map((item, i) => (
          <MenuItem
            key={item.label}
            {...item}
            selected={selected === i}
            onClick={() => setSelected(i)}
            accent={accent}
            text={text}
            muted={muted}
          />
        ))}
        {footer}
      </Box>
    </Sc2Panel>
  )
}

// Interests folded into the skills panel as one compact "off-duty" line
// (replaces the separate full-width interests panel)
const OffDutyLine = () => {
  const { accent, muted } = PALETTE
  return (
    <Box mt={2} pt={2} px={2} borderTop={`1px solid ${accent}33`}>
      <Text fontSize="10px" color={muted} letterSpacing="0.12em" mb={1}>
        ◇ OFF-DUTY
      </Text>
      <Flex wrap="wrap" columnGap={3} rowGap={1}>
        {INTEREST_ITEMS.map(({ label, desc }) => (
          <Text key={label} fontSize="10px" color={muted} whiteSpace="nowrap">
            <Text as="span" color={accent} mr={1}>{desc}</Text>
            {label}
          </Text>
        ))}
      </Flex>
    </Box>
  )
}

const TechArsenalMenu = () => (
  <MenuPanel title="Skills & Stack" items={TECH_ITEMS} footer={<OffDutyLine />} />
)

export default TechArsenalMenu
