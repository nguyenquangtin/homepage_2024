import { BLOG_URL, CV_URL, EMAIL_URL } from './social-profile-urls'

// Questions people (and AI assistants) ask about Tony, grouped for /faq.
// One source feeds both the visible list and the FAQPage JSON-LD, so the
// schema always matches what is on the page. Keep answers self-contained:
// AI search quotes a single answer without the rest of the page.
// Rules: always "19+ years"; Ecomdy is past tense (left Nov 2026); only
// products already listed on /works.
export const FAQ_GROUPS = [
  {
    title: 'About Tony',
    items: [
      {
        q: 'Who is Tony Nguyen?',
        a: 'Tony Tin Nguyen (Nguyễn Quang Tín) is a Technical Architect and AI Applied Engineer based in Da Nang, Vietnam. He is a former CTO with 19+ years in software, shipping web products for global brands and startups.',
        link: { href: '/about', label: 'Read the full profile' }
      },
      {
        q: 'What is Tony’s background?',
        a: 'Tony started as a frontend and interactive web developer. He spent 2010 to 2017 at Webpuppies Singapore, rising from Senior Interactive Developer to Branch Manager Vietnam, then was Tech Lead and Product Manager for the ZAZU and VTV Giải Trí internet TV products at Dotmark Connect (ADT Group), worked as Technical Leader at Ylinkee and NFQ Asia on Shopware, and was CTO of Ecomdy Media from 2022 to 2026. He holds a First Class Honours BTech in Computer Science from the University of Greenwich.',
        link: { href: CV_URL, label: 'Download the CV' }
      },
      {
        q: 'What did Tony build at Ecomdy Media?',
        a: 'As CTO of Ecomdy Media from 2022 to 2026, Tony scaled its TikTok ad tech platform to 8-figure annual ad spend and led TikTok Management (TTM), a SaaS for managing TikTok ad accounts, and its White Label edition for marketing agencies. In 2026 he moved to Head of Tech Partnership before leaving in November 2026.',
        link: { href: '/works', label: 'See the projects' }
      },
      {
        q: 'What results has Tony delivered?',
        a: '80,000+ users across three SaaS products, 8-figure annual ad spend on a TikTok ad tech platform, 20+ engineers led, and 298K peak concurrent viewers on the ZAZU internet TV platform.'
      }
    ]
  },
  {
    title: 'Working together',
    items: [
      {
        q: 'Is Tony available for hire?',
        a: 'Yes. Tony is open to full-time Technical Architect, Tech Lead, Forward Deployed Engineer and AI Applied Engineer roles from January 2027, remote or in Da Nang, and to project partnerships.',
        link: { href: EMAIL_URL, label: 'Send an email' }
      },
      {
        q: 'How can I work with Tony?',
        a: 'Tony helps with architecture and technical requirements, AI-agent products built on Claude Code and LLM systems, and multi-tenant partner and API platforms. Email him with a short description of the role or project.',
        link: { href: EMAIL_URL, label: 'Send an email' }
      },
      {
        q: 'What time zone does Tony work in?',
        a: 'Tony is in Da Nang, Vietnam (GMT+7). His working day overlaps fully with Singapore and most of Asia-Pacific, largely with Australia, and with the morning in Europe. He works in English and Vietnamese.'
      },
      {
        q: 'What tech stack does Tony use?',
        a: 'TypeScript, React and Next.js, and Node.js for products; production LLM agents with RAG, MCP, evals and guardrails, built with Claude Code workflows; and partner APIs including TikTok, Google, Meta, Amazon and Shopify for multi-tenant platforms.'
      }
    ]
  },
  {
    title: 'Writing & community',
    items: [
      {
        q: 'What does Coder Horizon cover?',
        a: 'Coder Horizon (coderhorizon.com) is Tony’s newsletter on Substack, with 60+ issues on developer careers, AI tools and building software products.',
        link: { href: BLOG_URL, label: 'Read Coder Horizon' }
      },
      {
        q: 'Is Coder Horizon in English?',
        a: 'No. Coder Horizon is written in Vietnamese for Vietnamese developers. This site and Tony’s profile are in English.',
        link: { href: '/posts', label: 'Browse recent issues' }
      },
      {
        q: 'Is Tony part of a tech community?',
        a: 'Yes. Tony co-founded GDG Mien Trung, the Google Developer Group for central Vietnam.'
      }
    ]
  }
]
