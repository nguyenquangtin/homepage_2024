import { motion } from 'framer-motion'
import {
  PROTOSS_CYAN,
  PROTOSS_CYAN_RGB,
  KHALA_GOLD
} from '../../lib/site-theme-context'

// SC2-style galaxy star chart: a tilted two-arm spiral galaxy, the Koprulu
// Sector bracketed on one arm and the home base at Sol / Earth on the other,
// joined by a warp route. Pure SVG; the caller decides size and motion.
const W = 700
const H = 320
const CX = W / 2
const CY = H / 2
const TILT = 0.42 // vertical squash so the disc reads as seen at an angle
const TURNS = 3.2 * Math.PI

// Point on spiral arm `arm` (0 or 1) at parameter t (0..TURNS)
const armPoint = (arm, t) => {
  const r = 12 + t * 26
  const a = t + arm * Math.PI
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a) * TILT }
}

// Deterministic pseudo-random (LCG) so SSR and hydration draw the same stars
const makeRandom = seed => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

const STARS = (() => {
  const rand = makeRandom(7)
  const stars = []
  for (let arm = 0; arm < 2; arm++) {
    for (let i = 0; i < 170; i++) {
      const t = (i / 170) * TURNS
      const p = armPoint(arm, t)
      const spread = 6 + t * 3 // arms fan out towards the rim
      stars.push({
        x: p.x + (rand() - 0.5) * spread * 2,
        y: p.y + (rand() - 0.5) * spread * TILT * 2,
        r: 0.5 + rand() * 1.3,
        o: 0.25 + rand() * 0.6
      })
    }
  }
  // Loose halo stars between the arms
  for (let i = 0; i < 90; i++) {
    stars.push({
      x: rand() * W,
      y: rand() * H,
      r: 0.4 + rand() * 0.7,
      o: 0.1 + rand() * 0.3
    })
  }
  return stars
})()

const KOPRULU = armPoint(1, 2.75 * Math.PI)
const EARTH = armPoint(0, 2.35 * Math.PI)
const EARTH_GREEN = '#00ff66'

// Warp route: a curve bowing out past the core from Koprulu to Sol
const ROUTE = `M ${KOPRULU.x} ${KOPRULU.y} Q ${CX} ${CY - 120} ${EARTH.x} ${
  EARTH.y
}`

const GalaxyMapSvg = ({ reduceMotion }) => (
  <svg
    viewBox={`0 0 ${W} ${H}`}
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', width: '100%' }}
    role="img"
    aria-label="Galaxy map with the home base at Earth, Sol system"
  >
    <defs>
      <radialGradient id="galaxy-core">
        <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.95" />
        <stop offset="25%" stopColor={KHALA_GOLD} stopOpacity="0.45" />
        <stop offset="100%" stopColor={KHALA_GOLD} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="galaxy-disc">
        <stop offset="0%" stopColor={PROTOSS_CYAN} stopOpacity="0.16" />
        <stop offset="100%" stopColor={PROTOSS_CYAN} stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Disc haze and bright core */}
    <ellipse
      cx={CX}
      cy={CY}
      rx={300}
      ry={300 * TILT}
      fill="url(#galaxy-disc)"
    />
    <ellipse
      cx={CX}
      cy={CY}
      rx={70}
      ry={70 * TILT + 8}
      fill="url(#galaxy-core)"
    />

    {/* Stars */}
    {STARS.map((s, i) => (
      <circle
        key={i}
        cx={s.x.toFixed(1)}
        cy={s.y.toFixed(1)}
        r={s.r.toFixed(2)}
        fill="#e8f8ff"
        opacity={s.o.toFixed(2)}
      />
    ))}

    {/* Koprulu Sector bracket */}
    <ellipse
      cx={KOPRULU.x}
      cy={KOPRULU.y}
      rx={38}
      ry={22}
      fill={`rgba(${PROTOSS_CYAN_RGB}, 0.06)`}
      stroke={`rgba(${PROTOSS_CYAN_RGB}, 0.7)`}
      strokeWidth="1.2"
      strokeDasharray="4 3"
    />
    <text
      x={KOPRULU.x}
      y={KOPRULU.y + 40}
      textAnchor="middle"
      fontSize="15"
      fill={PROTOSS_CYAN}
      fontFamily="monospace"
      letterSpacing="1"
    >
      KOPRULU SECTOR
    </text>

    {/* Warp route, dashes flowing towards Earth */}
    <motion.path
      d={ROUTE}
      fill="none"
      stroke={KHALA_GOLD}
      strokeWidth="1.4"
      strokeDasharray="6 6"
      opacity="0.7"
      initial={{ strokeDashoffset: 0 }}
      animate={reduceMotion ? undefined : { strokeDashoffset: -24 }}
      transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
    />

    {/* Home base: Earth, Sol system */}
    {!reduceMotion && (
      <motion.circle
        cx={EARTH.x}
        cy={EARTH.y}
        r="7" // matches initial, avoids an SSR-to-hydration snap
        fill="none"
        stroke={EARTH_GREEN}
        strokeWidth="1.2"
        initial={{ r: 7, opacity: 0.8 }}
        animate={{ r: 20, opacity: 0 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
      />
    )}
    <circle cx={EARTH.x} cy={EARTH.y} r="5.5" fill="#2a7bd8" />
    <circle
      cx={EARTH.x}
      cy={EARTH.y}
      r="5.5"
      fill="none"
      stroke={EARTH_GREEN}
      strokeWidth="1.5"
    />
    <text
      x={EARTH.x}
      y={EARTH.y + 28}
      textAnchor="middle"
      fontSize="15"
      fill={KHALA_GOLD}
      fontFamily="monospace"
      letterSpacing="1"
    >
      SOL · EARTH
    </text>
  </svg>
)

export default GalaxyMapSvg
