import { KHALA_GOLD, PROTOSS_CYAN } from '../../lib/site-theme-context'

// Tiny inline SC2 resource glyphs (LotV pass), shared by the nav resource
// bar and the Commander card's service record. Decorative only (aria-hidden).
export const MineralIcon = props => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <polygon points="5,0 10,5 5,10 0,5" fill={KHALA_GOLD} />
  </svg>
)

export const GasIcon = props => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <polygon
      points="5,0.5 9,2.75 9,7.25 5,9.5 1,7.25 1,2.75"
      fill={PROTOSS_CYAN}
    />
  </svg>
)

export const SupplyIcon = props => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <polygon
      points="5,0 10,4 8,4 8,10 2,10 2,4 0,4"
      fill="none"
      stroke={KHALA_GOLD}
      strokeWidth="1"
    />
  </svg>
)

// Four-point star: allied forces (brand clients)
export const AlliedIcon = props => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <polygon
      points="5,0 6.2,3.8 10,5 6.2,6.2 5,10 3.8,6.2 0,5 3.8,3.8"
      fill={PROTOSS_CYAN}
    />
  </svg>
)

// Pylon: crystal over a base plate (community raised)
export const PylonIcon = props => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <polygon points="5,0 7.5,5 5,8 2.5,5" fill={KHALA_GOLD} />
    <rect x="1.5" y="8.5" width="7" height="1.5" fill={PROTOSS_CYAN} />
  </svg>
)
