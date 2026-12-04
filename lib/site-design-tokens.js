// Site design tokens: SC2 Protoss palette, glow colors and chamfer helpers.

// Panel palette used by the profile panels and the /battle UI
export const PALETTE = {
  accent: '#00bbdd', // protoss cyan
  text: '#c0e8ff', // light cyan
  panelBg: 'rgba(4, 12, 28, 0.97)',
  muted: '#7090a8',
  jobColor: '#00ddff',
  headerBg: 'rgba(0,187,221,0.06)',
  headerBorder: '#00bbdd44',
  itemBg: 'rgba(0,187,221,0.07)',
  itemBorder: '#00bbdd33'
}

// Shared effect colors: single source for the Protoss glow accents.
// RGB triplets are for rgba() templates, hex for style props.
export const PROTOSS_CYAN = '#00ddff'
export const PROTOSS_CYAN_RGB = '0, 221, 255'
export const PROTOSS_TEAL_RGB = '0, 187, 221'
export const KHALA_GOLD = '#f0c040'
export const KHALA_GOLD_RGB = '240, 192, 64'
// Protoss canon frame tokens (#9): gold/bronze chrome, purple-navy bodies
export const PROTOSS_BRONZE = '#8a6d2f'
export const PROTOSS_DEEP_GOLD = '#c89a30'
export const PROTOSS_PANEL_BG = 'rgba(10, 8, 24, 0.97)'
export const PROTOSS_PANEL_RGB = '10, 8, 24'

// LotV pass: chrome highlight, brightest energy tint, raised/active surface
export const PROTOSS_GOLD_LIGHT = '#ffe8a8'
export const PROTOSS_GOLD_LIGHT_RGB = '255, 232, 168'
export const PROTOSS_CYAN_BRIGHT = '#eafcff'
export const PROTOSS_NAVY_RAISED =
  'linear-gradient(180deg, rgba(34, 64, 118, 0.95), rgba(10, 20, 45, 0.95))'

// LotV pass: chamfer sizes in px — sm buttons/tabs, md cards/panels, lg hero
export const CHAMFER = { sm: 10, md: 14, lg: 20 }

// clip-path polygon for the SC2 angular corner cut.
// corners: 'tl-br' (the signature diagonal pair), 'tr-bl', 'tl', 'all'.
export function chamferClip(px = CHAMFER.md, corners = 'tl-br') {
  const c = `${px}px`
  const inv = `calc(100% - ${c})`
  switch (corners) {
    case 'all':
      return `polygon(${c} 0, ${inv} 0, 100% ${c}, 100% ${inv}, ${inv} 100%, ${c} 100%, 0 ${inv}, 0 ${c})`
    case 'tr-bl':
      return `polygon(0 0, ${inv} 0, 100% ${c}, 100% 100%, ${c} 100%, 0 ${inv})`
    case 'tl':
      return `polygon(${c} 0, 100% 0, 100% 100%, 0 100%, 0 ${c})`
    default:
      return `polygon(${c} 0, 100% 0, 100% ${inv}, ${inv} 100%, 0 100%, 0 ${c})`
  }
}
