import { useEffect, useRef, useState } from 'react'
import NextImage from 'next/image'
import { AspectRatio, Box, HStack, Link } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Sc2Button from './sc2-button'
import LiveFeedStatusChip from './live-feed-status-chip'
import {
  CHAMFER,
  chamferClip,
  KHALA_GOLD_RGB,
  PROTOSS_CYAN_RGB,
  PROTOSS_PANEL_BG
} from '../../lib/site-design-tokens'

// AspectRatio has no "fill" mode, so fullscreen swaps in a full-height box
const Viewport = ({ isFullscreen, children }) =>
  isFullscreen ? (
    <Box h="100vh" sx={{ '& > *': { w: '100%', h: '100%' } }}>
      {children}
    </Box>
  ) : (
    <AspectRatio ratio={[4 / 3, 16 / 9]}>{children}</AspectRatio>
  )

// Live embed of an external 3D scene on a work detail page. Shows the
// screenshot poster until the visitor engages, so the heavy WebGL page is
// only loaded on demand; then warps the iframe in with a cyan flash.
// Controls: fullscreen (where supported), open in new tab, disengage.
const LiveSceneEmbed = ({ src, poster, title }) => {
  const frameRef = useRef(null)
  const iframeRef = useRef(null)
  const engageRef = useRef(null)
  // Engage/Disengage unmount the focused button; move focus on purpose
  // (into the scene, or back to Engage) instead of dropping it to <body>
  const focusAfter = useRef(null)
  const reduceMotion = useReducedMotion()
  const [status, setStatus] = useState('standby')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [canFullscreen, setCanFullscreen] = useState(false)
  const engaged = status !== 'standby'

  useEffect(() => {
    if (focusAfter.current === 'scene') iframeRef.current?.focus()
    if (focusAfter.current === 'engage') engageRef.current?.focus()
    focusAfter.current = null
  }, [engaged])

  useEffect(() => {
    // Element fullscreen is missing on iPhone Safari; hide the control there
    setCanFullscreen(Boolean(document.fullscreenEnabled))
    const onChange = () =>
      setIsFullscreen(document.fullscreenElement === frameRef.current)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await frameRef.current?.requestFullscreen()
    } catch (err) {
      // Browser refused (e.g. permissions policy) - keep the inline view
      console.warn('Fullscreen unavailable:', err)
    }
  }

  const disengage = async () => {
    if (document.fullscreenElement)
      await document.exitFullscreen().catch(() => {})
    focusAfter.current = 'engage'
    setStatus('standby')
  }

  return (
    <Box mb={4}>
      <Box
        clipPath={chamferClip(CHAMFER.md)}
        bg={`rgba(${KHALA_GOLD_RGB}, 0.45)`}
        p="1px"
        position="relative"
      >
        {/* Energy seam travelling along the top edge */}
        <Box
          className="protoss-seam"
          aria-hidden
          position="absolute"
          top={0}
          left={0}
          right={0}
          h="2px"
          zIndex={2}
        />
        <Box
          ref={frameRef}
          clipPath={isFullscreen ? 'none' : chamferClip(CHAMFER.md - 1)}
          bg={PROTOSS_PANEL_BG}
          p={isFullscreen ? 0 : '2px'}
          position="relative"
        >
          <Viewport isFullscreen={isFullscreen}>
            {engaged ? (
              <iframe
                ref={iframeRef}
                src={src}
                title={title}
                allow="fullscreen"
                style={{ border: 0, width: '100%', height: '100%' }}
                onLoad={() => setStatus('online')}
              />
            ) : (
              // `poster` is a static import: next/image serves a resized WebP
              // instead of the raw PNG
              <Box position="relative">
                <NextImage
                  src={poster}
                  alt={`${title} preview`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 100vw, 720px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
            )}
          </Viewport>

          {/* Poster overlay: scanlines + engage CTA */}
          {!engaged && (
            <Box
              position="absolute"
              inset={0}
              display="flex"
              alignItems="center"
              justifyContent="center"
              bg={`repeating-linear-gradient(0deg, rgba(${PROTOSS_CYAN_RGB}, 0.06) 0 1px, transparent 1px 3px), rgba(5, 4, 12, 0.45)`}
            >
              <Sc2Button
                ref={engageRef}
                variant="gold"
                onClick={() => {
                  focusAfter.current = 'scene'
                  setStatus('warping')
                }}
              >
                Engage 3D Office
              </Sc2Button>
            </Box>
          )}

          {/* Warp-in flash while the scene boots */}
          <AnimatePresence>
            {status === 'warping' && !reduceMotion && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0.9, scale: 1.04 }}
                animate={{ opacity: 0.35, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background: `radial-gradient(circle, rgba(${PROTOSS_CYAN_RGB}, 0.55), rgba(${PROTOSS_CYAN_RGB}, 0.05) 70%)`
                }}
              />
            )}
          </AnimatePresence>

          {/* Controls below the frame are outside the fullscreen element,
              so fullscreen needs its own exit in the scene's empty top band */}
          {isFullscreen && (
            <Box
              position="absolute"
              top={3}
              left="50%"
              transform="translateX(-50%)"
            >
              <Sc2Button size="sm" onClick={toggleFullscreen}>
                Exit fullscreen
              </Sc2Button>
            </Box>
          )}
        </Box>
      </Box>

      <HStack mt={3} spacing={2} flexWrap="wrap">
        {engaged && canFullscreen && (
          <Sc2Button size="sm" onClick={toggleFullscreen}>
            Fullscreen
          </Sc2Button>
        )}
        {engaged && (
          <>
            <Sc2Button
              size="sm"
              as={Link}
              href={src}
              isExternal
              _hover={{ textDecoration: 'none' }}
            >
              New tab <ExternalLinkIcon ml={1} />
            </Sc2Button>
            <Sc2Button size="sm" onClick={disengage}>
              Disengage
            </Sc2Button>
          </>
        )}
        <Box ml="auto">
          <LiveFeedStatusChip status={status} />
        </Box>
      </HStack>
    </Box>
  )
}

export default LiveSceneEmbed
