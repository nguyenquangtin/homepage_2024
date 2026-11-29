import { ChakraProvider } from '@chakra-ui/react'
import theme from '../lib/theme'

// The site is dark-only (no color-mode toggle). A fixed manager keeps pages
// static (no per-request cookie read) and ignores any stale "light" value a
// returning visitor may still have saved from the old toggle.
const darkOnlyColorModeManager = {
  type: 'localStorage',
  ssr: true,
  get: () => 'dark',
  set: () => {}
}

export default function Chakra({ children }) {
  return (
    <ChakraProvider theme={theme} colorModeManager={darkOnlyColorModeManager}>
      {children}
    </ChakraProvider>
  )
}
