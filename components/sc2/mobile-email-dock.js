import { useEffect, useState } from 'react'
import { Box } from '@chakra-ui/react'
import { IoMail } from 'react-icons/io5'
import Sc2Button from './sc2-button'
import { EMAIL_URL } from '../../lib/social-profile-urls'

// Phones only: once the hero (with its own CTA buttons) scrolls away, pin an
// "Email me" button to the bottom so contact stays one tap away on a long page.
const SHOW_AFTER_PX = 700

const MobileEmailDock = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <Box
      display={{ base: 'block', md: 'none' }}
      position="fixed"
      right={4}
      bottom="calc(16px + env(safe-area-inset-bottom))"
      zIndex="sticky"
      opacity={visible ? 1 : 0}
      transform={visible ? 'translateY(0)' : 'translateY(12px)'}
      pointerEvents={visible ? 'auto' : 'none'}
      transition="opacity 0.2s, transform 0.2s"
      filter="drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))"
      aria-hidden={!visible}
    >
      <Sc2Button
        as="a"
        href={`${EMAIL_URL}?subject=${encodeURIComponent('Project enquiry')}`}
        variant="gold"
        size="md"
        leftIcon={<IoMail />}
        tabIndex={visible ? 0 : -1}
      >
        Email me
      </Sc2Button>
    </Box>
  )
}

export default MobileEmailDock
