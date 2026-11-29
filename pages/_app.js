import Layout from '../components/layouts/main'
import Fonts from '../components/fonts'
import { AnimatePresence } from 'framer-motion'
import Chakra from '../components/chakra'
import { SiteThemeProvider } from '../lib/site-theme-context'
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
      <SiteThemeProvider>
        <Fonts />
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
      </SiteThemeProvider>
    </Chakra>
  )
}

export default Website
