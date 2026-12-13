import { PERSON_REF } from '../components/profile-page-json-ld'

// JSON-LD builders for the shared article layout (components/layouts/article.js)
export const SITE_URL = 'https://www.nguyenquangtin.com'

// Plain names for the parent segments of nested routes (/works/ttm)
const SECTION_NAMES = { works: 'Works' }

// BreadcrumbList for any page below home: Home › [Section ›] Page title
export const buildBreadcrumbSchema = (path, title) => {
  const segments = path.split(/[?#]/)[0].split('/').filter(Boolean)
  if (!segments.length || !title) return null

  const crumbs = [{ name: 'Home', path: '/' }]
  segments.forEach((segment, i) => {
    const isLast = i === segments.length - 1
    crumbs.push({
      name: isLast ? title : SECTION_NAMES[segment] || segment,
      path: `/${segments.slice(0, i + 1).join('/')}`
    })
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`
    }))
  }
}

// CreativeWork for a /works/* page. `work.role` says how Tony relates to it:
// 'creator' for his own projects, 'contributor' for products he worked on
// for a company (Ecomdy, Shopware, VTV), so credit stays accurate.
export const buildWorkSchema = ({ path, title, description, image, work }) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: title,
  description,
  url: `${SITE_URL}${path}`,
  ...(image && { image: `${SITE_URL}${image.src}` }),
  ...(work.dateCreated && { dateCreated: work.dateCreated }),
  ...(work.keywords && { keywords: work.keywords.join(', ') }),
  ...(work.externalUrl && { sameAs: work.externalUrl }),
  [work.role === 'creator' ? 'creator' : 'contributor']: PERSON_REF,
  ...(work.publisher && {
    publisher: { '@type': 'Organization', name: work.publisher }
  })
})
