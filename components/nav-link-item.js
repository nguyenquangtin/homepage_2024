import { forwardRef } from 'react'
import NextLink from 'next/link'
import { Link, MenuItem } from '@chakra-ui/react'
import {
  PROTOSS_CYAN,
  PROTOSS_CYAN_RGB,
  PROTOSS_CYAN_BRIGHT,
  PROTOSS_NAVY_RAISED,
  PROTOSS_GOLD_LIGHT_RGB,
  CHAMFER,
  chamferClip,
  KHALA_GOLD_RGB
} from '../lib/site-theme-context'

// Command-bar link primitives, split out of navbar.js to keep it small.
// Reusable pseudo props — inset ring, clip-path clips outline (a11y §6)
export const focusRing = {
  outline: 'none',
  boxShadow: `inset 0 0 0 2px ${PROTOSS_CYAN}`
}

const ACTIVE_SHADOW = `inset 0 2px 0 rgba(${PROTOSS_CYAN_RGB}, .9), inset 0 0 24px rgba(${PROTOSS_CYAN_RGB}, .18), 0 0 14px rgba(${PROTOSS_CYAN_RGB}, .25)`

// LotV pass: chamfered tab. Inactive = dim gold text;
// hover = cursor only; active = raised navy block.
// A section is current on its own page and its sub-pages (e.g. /works/ttm);
// "/" only matches the homepage itself.
export const isCurrentSection = (href, path = '') =>
  path === href || (href !== '/' && path.startsWith(`${href}/`))

export const LinkItem = ({ href, path, target, children, ...props }) => {
  const active = isCurrentSection(href, path)
  return (
    <Link
      as={NextLink}
      href={href}
      scroll={false}
      aria-current={active ? 'page' : undefined}
      display="flex"
      alignItems="center"
      h="100%"
      px={5}
      fontFamily="mono"
      fontSize="sm"
      fontWeight="bold"
      textTransform="uppercase"
      letterSpacing="0.16em"
      clipPath={chamferClip(CHAMFER.sm, 'tl')}
      bg={active ? PROTOSS_NAVY_RAISED : 'transparent'}
      // inactive tabs: light gold @0.7 ≈ 8:1 on the navy bar; 0.5 khala gold
      // measured ~3.5:1, under AA for 14px bold (LotV pass)
      color={active ? '#ffffff' : `rgba(${PROTOSS_GOLD_LIGHT_RGB}, 0.7)`}
      boxShadow={active ? ACTIVE_SHADOW : 'none'}
      textShadow={active ? `0 0 12px rgba(${PROTOSS_CYAN_RGB}, .8)` : 'none'}
      // hover only swaps the cursor: no underline, fill, glow or sweep
      cursor="pointer"
      _hover={{ textDecoration: 'none' }}
      _focusVisible={focusRing}
      transition="all 0.15s"
      target={target}
      {...props}
    >
      {children}
    </Link>
  )
}

const MenuLink = forwardRef((props, ref) => (
  <Link ref={ref} as={NextLink} {...props} />
))
MenuLink.displayName = 'MenuLink'

const menuItemHoverProps = {
  bg: `rgba(${KHALA_GOLD_RGB}, 0.12)`,
  color: PROTOSS_CYAN_BRIGHT,
  _before: { opacity: 1 }
}

// LotV pass: mono uppercase item, `▸` prefix fades in on hover/keyboard
// focus (kept in _before so it never shifts layout at rest). The current
// section keeps the `▸`, white text and a cyan edge. Keyboard focus uses
// _focusVisible: the menu focuses its first item on open, and plain _focus
// made "About" look current on every page.
export const MobileMenuItem = ({ href, path, children }) => {
  const active = isCurrentSection(href, path)
  return (
    <MenuItem
      as={MenuLink}
      href={href}
      aria-current={active ? 'page' : undefined}
      bg={active ? `rgba(${PROTOSS_CYAN_RGB}, 0.1)` : 'transparent'}
      color={active ? '#ffffff' : '#c0e8ff'}
      boxShadow={active ? `inset 2px 0 0 ${PROTOSS_CYAN}` : 'none'}
      textTransform="uppercase"
      letterSpacing="0.1em"
      _before={{
        content: '"▸ "',
        color: PROTOSS_CYAN,
        opacity: active ? 1 : 0,
        transition: 'opacity 0.15s'
      }}
      _hover={menuItemHoverProps}
      _focus={{ bg: undefined }}
      _focusVisible={menuItemHoverProps}
    >
      {children}
    </MenuItem>
  )
}
