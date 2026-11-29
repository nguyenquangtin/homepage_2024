import { motion } from 'framer-motion'
import Head from 'next/head'
import { GridItemStyle } from '../grid-item'
import { isFirstLoad } from '../../lib/first-load-flag'

const variants = {
  hidden: { opacity: 0, x: 0, y: 20 },
  enter: { opacity: 1, x: 0, y: 0 },
  exit: { opacity: 0, x: -0, y: 20 }
}

// `title` and optional `description` override the site-wide defaults in
// layouts/main.js; matching `key`s make next/head keep only these tags
const Layout = ({ children, title, description }) => {
  const t = `${title} - Tony Tin Nguyen`
  return (
    <motion.article
      initial={isFirstLoad() ? false : 'hidden'}
      animate="enter"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.4, type: 'easeInOut' }}
      style={{ position: 'relative' }}
    >
      <>
        {title && (
          <Head>
            <title>{t}</title>
            <meta key="twitter:title" name="twitter:title" content={t} />
            <meta key="og:title" property="og:title" content={t} />
          </Head>
        )}
        {description && (
          <Head>
            <meta key="description" name="description" content={description} />
            <meta
              key="twitter:description"
              name="twitter:description"
              content={description}
            />
            <meta
              key="og:description"
              property="og:description"
              content={description}
            />
          </Head>
        )}
        {children}

        <GridItemStyle />
      </>
    </motion.article>
  )
}

export default Layout
