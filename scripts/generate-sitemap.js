// Writes public/sitemap.xml from the routes in pages/, with <lastmod> taken
// from each page file's last git commit (today if it has uncommitted edits).
// Runs before every local `yarn build` (prebuild) and via `yarn sitemap`; the
// output is committed. Skipped on Vercel: its shallow clone gives wrong dates.
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const SITE = 'https://www.nguyenquangtin.com'
const ROOT = path.join(__dirname, '..')
const PAGES_DIR = path.join(ROOT, 'pages')
const OUTPUT = path.join(ROOT, 'public', 'sitemap.xml')

// Not useful in search: Next.js internals, error page, the mini-game
const EXCLUDED_ROUTES = new Set(['/404', '/battle'])
// Content comes from the Substack feed, so the file date says nothing
const NO_LASTMOD_ROUTES = new Set(['/posts'])

const listPageFiles = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory())
      return entry.name === 'api' ? [] : listPageFiles(full)
    return /\.(js|jsx|ts|tsx)$/.test(entry.name) && !entry.name.startsWith('_')
      ? [full]
      : []
  })

const toRoute = file => {
  const route = path
    .relative(PAGES_DIR, file)
    .replace(/\\/g, '/')
    .replace(/\.(js|jsx|ts|tsx)$/, '')
    .replace(/(^|\/)index$/, '')
  return `/${route}`
}

const git = args => {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

const today = () => new Date().toISOString().slice(0, 10)

const lastModified = file => {
  const rel = path.relative(ROOT, file)
  if (git(['status', '--porcelain', '--', rel])) return today()
  return git(['log', '-1', '--format=%cs', '--', rel]) || today()
}

const buildSitemap = () => {
  const urls = listPageFiles(PAGES_DIR)
    .map(file => ({ file, route: toRoute(file) }))
    .filter(({ route }) => !EXCLUDED_ROUTES.has(route))
    .sort((a, b) => a.route.localeCompare(b.route))
    .map(({ file, route }) => {
      const loc = `    <loc>${SITE}${route === '/' ? '/' : route}</loc>`
      const lastmod = NO_LASTMOD_ROUTES.has(route)
        ? ''
        : `\n    <lastmod>${lastModified(file)}</lastmod>`
      return `  <url>\n${loc}${lastmod}\n  </url>`
    })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n')
}

if (process.env.VERCEL) {
  console.log('sitemap: skipped on Vercel, using the committed file')
} else {
  try {
    fs.writeFileSync(OUTPUT, buildSitemap())
    console.log(`sitemap: wrote ${path.relative(ROOT, OUTPUT)}`)
  } catch (error) {
    // Never block a build over the sitemap; the committed file still ships
    console.warn(`sitemap: not updated (${error.message})`)
  }
}
