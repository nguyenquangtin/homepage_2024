import Head from 'next/head'
import {
  LINKEDIN_URL,
  GITHUB_URL,
  TWITTER_URL,
  INSTAGRAM_URL,
  BLOG_URL,
  SUBSTACK_URL
} from '../lib/social-profile-urls'

// Stable id for Tony's Person entity: /about and /faq point at it so search
// engines and AI tools merge every page into one profile.
const PERSON_ID = 'https://www.nguyenquangtin.com/#person'
export const PERSON_REF = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Tony Tin Nguyen',
  url: 'https://www.nguyenquangtin.com/'
}

// schema.org ProfilePage (Google-supported rich result type) wrapping the
// Person entity. Rendered on the home page only: other routes are not
// profile pages. Verify with https://search.google.com/test/rich-results
const PROFILE_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://www.nguyenquangtin.com/',
  mainEntity: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Tony Tin Nguyen',
    alternateName: 'Nguyễn Quang Tín',
    url: 'https://www.nguyenquangtin.com/',
    jobTitle: 'Technical Architect & AI Applied Engineer',
    image: 'https://www.nguyenquangtin.com/images/tony.png',
    description:
      'Technical Architect and AI Applied Engineer with 19+ years in software, based in Da Nang. Ex-CTO of Ecomdy (TikTok Premier Partner): scaled three SaaS products to 80,000+ users and led 20+ engineers. Multi-tenant SaaS, LLM agents, API platforms.',
    knowsAbout: [
      'Software architecture',
      'LLM agents',
      'RAG',
      'Model Context Protocol (MCP)',
      'API platforms',
      'Claude Code',
      'Multi-tenant SaaS',
      'TikTok Marketing API',
      'TypeScript',
      'React',
      'Node.js'
    ],
    alumniOf: [
      'Ecomdy Media',
      'NFQ Asia',
      'Ylinkee',
      'Dotmark Connect',
      'Webpuppies Singapore'
    ]
      .map(name => ({ '@type': 'Organization', name }))
      .concat({
        '@type': 'CollegeOrUniversity',
        name: 'University of Greenwich'
      }),
    knowsLanguage: ['en', 'vi'],
    memberOf: {
      '@type': 'Organization',
      name: 'GDG Mien Trung',
      url: 'https://gdgmientrung.com/'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Da Nang',
      addressCountry: 'VN'
    },
    sameAs: [
      LINKEDIN_URL,
      GITHUB_URL,
      TWITTER_URL,
      INSTAGRAM_URL,
      BLOG_URL,
      SUBSTACK_URL
    ]
  }
}

const ProfilePageJsonLd = () => (
  <Head>
    <script
      key="profile-page-json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_PAGE_SCHEMA) }}
    />
  </Head>
)

export default ProfilePageJsonLd
