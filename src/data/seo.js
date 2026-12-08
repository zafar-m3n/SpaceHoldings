// Page titles, descriptions and share-preview images, one entry per route.
// Used in the browser (Layout updates the <head> on every navigation) and at build
// time (scripts/seo.mjs writes a static HTML file per route, plus sitemap.xml).
// Keep this file free of Vite-only code so Node can import it.
import { divisions, divisionBySlug } from './divisions.js'
import { projects, news } from './content.js'

// The live address. To change it, set VITE_SITE_URL (in .env.local and on the host).
export const siteUrl = (import.meta.env?.VITE_SITE_URL || globalThis.process?.env?.VITE_SITE_URL || 'https://www.spaceholdings.com').replace(/\/$/, '')

export const siteName = 'Space Holdings'
const defaultTitle = 'Space Holdings | Diversified Businesses. Global Opportunities.'
const defaultImage = '/og/default.jpg'

// Share images live in public/og/ (1200 x 630 JPG).
const og = (id) => `/og/${id}.jpg`

const pages = {
  '/': {
    title: defaultTitle,
    description:
      'Space Holdings (Pvt) Ltd is a diversified business group headquartered in Sri Lanka, connecting international brands and manufacturers with opportunities across nine sectors.',
  },
  '/about': {
    title: 'About us',
    description:
      'Established in 2023 and headquartered in Sri Lanka, Space Holdings is an emerging diversified group building partnerships that connect Sri Lanka with international markets.',
    image: og('about-hero'),
  },
  '/businesses': {
    title: 'Our businesses',
    description:
      'Nine businesses, one group: beauty, technology, trading, real estate, gems, fashion, seafood, automotive and professional services, all run from Sri Lanka.',
  },
  '/brands-partners': {
    title: 'Brands & partners',
    description:
      'The international brands, manufacturers and partners Space Holdings represents and distributes in Sri Lanka, and the group companies behind them.',
  },
  '/projects': {
    title: 'Projects',
    description:
      'Developments, distribution networks and export programmes delivered across the Space Holdings group in Sri Lanka and beyond.',
  },
  '/partnerships': {
    title: 'Partnerships',
    description:
      'Bring your brand to Sri Lanka. Dealership, distribution, brand representation and joint ventures with Space Holdings, from first enquiry to launch.',
  },
  '/news': {
    title: 'News & insights',
    description: 'Announcements, partnership news and market insights from Space Holdings and its nine businesses.',
  },
  '/careers': {
    title: 'Careers',
    description:
      'Grow with a growing group. Roles across nine sectors at Space Holdings in Colombo, with room to learn, move between industries and take on real responsibility early.',
    image: og('careers-hero'),
  },
  '/contact': {
    title: 'Contact us',
    description:
      'Talk to Space Holdings about brand representation, dealerships, buying Sri Lankan products, investment or a general enquiry. The right team will reply by email.',
  },
  '/resources': {
    title: 'Resources',
    description: 'Corporate profile, partnership guide and brand guidelines from Space Holdings, plus answers to common questions.',
  },
}

const clip = (s, n = 160) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '') + '…')

// Every route the site serves, with its finished metadata.
export function allPages() {
  const list = Object.entries(pages).map(([path, p]) => ({ path, ...p }))
  for (const d of divisions)
    list.push({
      path: `/businesses/${d.slug}`,
      title: d.name,
      description: `${d.intro} ${d.summary}`.length <= 160 ? `${d.intro} ${d.summary}` : clip(d.intro),
      image: og(d.image),
      breadcrumb: [['Our businesses', '/businesses'], [d.name]],
    })
  for (const p of projects)
    list.push({
      path: `/projects/${p.slug}`,
      title: p.title,
      description: clip(`${p.title}, ${p.location}. ${p.status}, ${p.year}. A ${divisionBySlug[p.division]?.name ?? 'Space Holdings'} project.`),
      noindex: p.placeholder,
      breadcrumb: [['Projects', '/projects'], [p.title]],
    })
  for (const a of news)
    list.push({
      path: `/news/${a.slug}`,
      title: a.title,
      description: clip(a.excerpt),
      type: 'article',
      published: a.date,
      noindex: a.placeholder,
      breadcrumb: [['News & insights', '/news'], [a.title]],
    })
  return list.map(finish)
}

function finish(p) {
  return {
    ...p,
    title: p.title === defaultTitle ? p.title : `${p.title} | ${siteName}`,
    image: siteUrl + (p.image || defaultImage),
    // Pages are served as folders (/about/index.html), so canonical URLs end in a slash.
    url: siteUrl + (p.path === '/' ? '/' : `${p.path}/`),
    type: p.type || 'website',
  }
}

const notFound = finish({ path: '/404', title: 'Page not found', description: pages['/'].description, noindex: true })

let byPath
export function metaFor(pathname) {
  byPath ??= Object.fromEntries(allPages().map((p) => [p.path, p]))
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'
  return byPath[path] || notFound
}
export { notFound }
