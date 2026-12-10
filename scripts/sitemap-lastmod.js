// Refresh <lastmod> in public/sitemap.xml from git history.
// Each URL maps to the page file that renders it; lastmod is that file's
// last commit date (YYYY-MM-DD). Run `yarn sitemap` before committing page changes.
// Needs full or deep git history: in a shallow clone, older files get the
// date of the oldest fetched commit, so do not run this in CI.
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const SITE = 'https://www.nguyenquangtin.com'
const SITEMAP = path.join(__dirname, '..', 'public', 'sitemap.xml')

// URL path -> source file. '/' is the homepage.
const fileFor = urlPath =>
  urlPath === '/' ? 'pages/index.js' : `pages${urlPath}.js`

const lastCommitDate = file => {
  const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], {
    encoding: 'utf8'
  }).trim()
  if (!out) throw new Error(`No git history for ${file}`)
  return out
}

const xml = fs.readFileSync(SITEMAP, 'utf8')
const updated = xml.replace(
  /<url>([\s\S]*?)<\/url>/g,
  (block, inner) => {
    const loc = inner.match(/<loc>(.*?)<\/loc>/)[1]
    const urlPath = loc.replace(SITE, '') || '/'
    const date = lastCommitDate(fileFor(urlPath))
    const withoutOld = inner.replace(/\s*<lastmod>.*?<\/lastmod>/, '')
    const next = withoutOld.replace(
      /(<loc>.*?<\/loc>)/,
      `$1\n    <lastmod>${date}</lastmod>`
    )
    return `<url>${next}</url>`
  }
)

fs.writeFileSync(SITEMAP, updated)
console.log('sitemap.xml lastmod refreshed')
