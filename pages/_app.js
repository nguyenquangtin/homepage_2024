import Layout from '../components/layouts/main'
import { FONT_CSS_VARIABLES } from '../lib/site-fonts'
import { AnimatePresence } from 'framer-motion'
import Chakra from '../components/chakra'
import { useEffect } from 'react'
import { markFirstLoadDone } from '../lib/first-load-flag'

if (typeof window !== 'undefined') {
  window.history.scrollRestoration = 'manual'
}

function Website({ Component, pageProps, router }) {
  // First paint shows content settled; later navigations animate in
  useEffect(() => markFirstLoadDone(), [])

  return (
    <Chakra>
      {/* next/font families as CSS variables, read by lib/theme.js */}
      <style jsx global>
        {FONT_CSS_VARIABLES}
      </style>
      <Layout router={router}>
        <AnimatePresence
          mode="wait"
          initial={true}
          onExitComplete={() => {
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0 })
            }
          }}
        >
          <Component {...pageProps} key={router.route} />
        </AnimatePresence>
      </Layout>
    </Chakra>
  )
}

export default Website
