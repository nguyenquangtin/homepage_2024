import { motion } from 'framer-motion'

// Converts a 16x16 grid (array of strings) + palette into an SVG
const PixelSprite = ({ grid, palette, size = 128, flip = false, ...props }) => {
  const cells = []
  const px = size / 16
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y]
    for (let x = 0; x < row.length; x++) {
      const c = row[x]
      if (c === '0') continue
      const color = palette[c]
      if (!color) continue
      cells.push(<rect key={`${x}-${y}`} x={x * px} y={y * px} width={px} height={px} fill={color} />)
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      style={{ imageRendering: 'pixelated', transform: flip ? 'scaleX(-1)' : undefined }} {...props}>
      {cells}
    </svg>
  )
}

// ── SC2 Palettes ──
const P_TEMPLAR = { 1:'#0a0a2e',2:'#1a3366',3:'#2255aa',4:'#00ddff',5:'#c0e8ff',6:'#112244',7:'#3388cc',8:'#1a4488',9:'#00ffff' }
// Phase-Smith: navy suit (1-3), khalai gold plating (4-7), cyan energy (8-9), protoss skin (a)
const P_PHASE_SMITH = { 1:'#0b0a1e',2:'#1b1740',3:'#2f2c6c',4:'#f0c040',5:'#c89a30',6:'#8a6d2f',7:'#ffe8a8',8:'#00ddff',9:'#eafcff',a:'#6b7aa0' }
const P_ZERGLING = { 1:'#1a0a00',2:'#553300',3:'#886633',4:'#aa8844',5:'#cc6622',6:'#331a00',7:'#dd7733',8:'#ffaa44' }
const P_HYDRA = { 1:'#0a1a0a',2:'#224422',3:'#338833',4:'#55aa55',5:'#88cc44',6:'#112211',7:'#44bb44',8:'#aaddaa' }
const P_BANE = { 1:'#0a1a00',2:'#226600',3:'#44aa00',4:'#66dd00',5:'#aaff44',6:'#113300',7:'#55cc00',8:'#ccff88' }
const P_ULTRA = { 1:'#1a1a1a',2:'#333333',3:'#555555',4:'#888888',5:'#aaaaaa',6:'#222222',7:'#666666',8:'#cccccc' }
const P_BROOD = { 1:'#1a0a1a',2:'#442244',3:'#664466',4:'#886688',5:'#aa88aa',6:'#331133',7:'#775577',8:'#cc99cc' }

// ── SC2 16x16 Sprite Grids ──
// High Templar — hooded figure with psionic glow, energy hands
const TEMPLAR_GRID = [
  '0000006660000000','0000066166000000','0000661116600000','0006614416600000',
  '0066154451600000','0661155511600000','0066666666600000','0001144441100000',
  '0001133331100000','0000133331000000','0901238832109000','9012233332210900',
  '0012233332210000','0001223322100000','0000122221000000','0000011110000000',
]

// Master Phase-Smith — open gold helm with a back-swept crest, cyan visor band, plated
// pauldrons + breastplate with a core crystal over a navy suit, short tabard, tool
// gauntlet firing a phase beam to the right, and a small probe hovering top-right.
// Drawn facing right; BattleSprite flips it to face the enemy on the left.
const PHASE_SMITH_GRID = [
  '0007400000000000','0047444500000400','0054444450004940','0064888985000500',
  '0005aaaa50000000','00003aa300000000','0047333333740000','0045344443540000',
  '0026348943620000','0022354453220000','0045224422548000','0008352253448998',
  '0000352253008000','0000355553000000','0000330033000000','0000550055000000',
]

// Zergling — small hunched insect with scythe arms
const ZERGLING_GRID = [
  '0000000000000000','0050000000000000','0005000000600000','0000511116000000',
  '0005233336000000','0053344443600000','0532344443260000','0003244444300000',
  '0003344444300000','0063234443600000','0006233336000000','0000622226000000',
  '0006011110600000','0060000000060000','0600000000006000','0000000000000000',
]

// Hydralisk — serpentine body, upright, spine launcher
const HYDRA_GRID = [
  '0000011100000000','0000133310000000','0001345431000000','0001355531000000',
  '0001344431000000','0000133310000000','0000133310000000','0001333310000000',
  '0001333100000000','0013331000000000','0013331000000000','0001333100000000',
  '0000133310000000','0000013331000000','0000001333100000','0000000111000000',
]

// Baneling — round glowing blob about to burst
const BANE_GRID = [
  '0000000000000000','0000011100000000','0001133311000000','0013344433100000',
  '0134455544310000','1345555555431000','1345575755431000','1345555555431000',
  '1345557555431000','1345555555431000','0134455544310000','0013344433100000',
  '0001133311000000','0000011100000000','0000000000000000','0000000000000000',
]

// Ultralisk — massive armored beast
const ULTRA_GRID = [
  '0000000110000000','0000001331000000','0000013331000000','0001133331100000',
  '0013344443310000','0134455554431000','1345555555543100','1345555555543100',
  '1345555555543100','0134455554431000','0013344443310000','0013311113310000',
  '0013100001310000','0013100001310000','0001100001100000','0000000000000000',
]

// Brood Lord — winged flyer with dark body
const BROOD_GRID = [
  '0060000000006000','0006000000060000','0000611111600000','0006233332600000',
  '0063344443360000','0633444444336000','6333444444333600','0633444444336000',
  '0063344443360000','0006233332600000','0000611111600000','0000061116000000',
  '0000006660000000','0000000600000000','0000000000000000','0000000000000000',
]

const SPRITE_DATA = {
  highTemplar:   { grid: TEMPLAR_GRID,  palette: P_TEMPLAR },
  phaseSmith:    { grid: PHASE_SMITH_GRID, palette: P_PHASE_SMITH },
  zergling:      { grid: ZERGLING_GRID, palette: P_ZERGLING },
  hydralisk:     { grid: HYDRA_GRID,    palette: P_HYDRA },
  baneling:      { grid: BANE_GRID,     palette: P_BANE },
  ultralisk:     { grid: ULTRA_GRID,    palette: P_ULTRA },
  broodLord:     { grid: BROOD_GRID,    palette: P_BROOD },
}

// Animated sprite wrapper with idle bobbing
export const BattleSprite = ({ spriteKey, size = 128, flip = false, ...rest }) => {
  const data = SPRITE_DATA[spriteKey]
  if (!data) return null
  return (
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }} {...rest}>
      <PixelSprite grid={data.grid} palette={data.palette} size={size} flip={flip} />
    </motion.div>
  )
}

export default BattleSprite
