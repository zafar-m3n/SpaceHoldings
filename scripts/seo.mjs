// Runs after `vite build` (see package.json). Writes one static HTML file per route
// with that page's title, description, canonical URL, share tags and structured data,
// so link previews (WhatsApp, LinkedIn, Facebook, X) and search engines see the right
// page without running JavaScript. Also writes 404.html, sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { allPages, notFound, siteUrl, siteName } from '../src/data/seo.js'
import { site } from '../src/data/site.js'
import { divisions } from '../src/data/divisions.js'

const dist = new URL('../dist/', import.meta.url)
const shell = readFileSync(new URL('index.html', dist), 'utf8')
const START = /<!-- seo:start[^>]*-->/
const END = '<!-- seo:end -->'
if (!START.test(shell) || !shell.includes(END)) throw new Error('seo markers missing from index.html')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

const organization = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  legalName: site.legalName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/brand/logo-dark.png`,
  foundingDate: String(site.founded),
  description: site.intro[0],
  slogan: site.tagline.join(' '),
  address: { '@type': 'PostalAddress', addressCountry: 'LK' },
  knowsAbout: divisions.map((d) => d.name),
  // Contact details and social profiles are added once they stop being placeholders.
  ...(!site.contact.placeholder && { email: site.contact.email, telephone: site.contact.phone }),
  ...(site.social.some((s) => s.href !== '#') && { sameAs: site.social.map((s) => s.href).filter((h) => h !== '#') }),
}

function structuredData(p) {
  const graph = []
  if (p.path === '/') graph.push(organization, { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: siteName, publisher: { '@id': organization['@id'] } })
  if (p.breadcrumb)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...p.breadcrumb].map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        ...(path ? { item: siteUrl + (path === '/' ? '/' : `${path}/`) } : {}),
      })),
    })
  if (p.type === 'article' && !p.noindex)
    graph.push({ '@type': 'NewsArticle', headline: p.title.replace(` | ${siteName}`, ''), datePublished: p.published, image: p.image, url: p.url, publisher: { '@id': organization['@id'] } })
  return graph.length ? `\n    <script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>` : ''
}

function head(p) {
  const tags = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    p.noindex ? `<meta name="robots" content="noindex, follow" />` : `<link rel="canonical" href="${esc(p.url)}" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:type" content="${p.type}" />`,
    `<meta property="og:url" content="${esc(p.url)}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${esc(p.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${esc(p.image)}" />`,
  ]
  return tags.join('\n    ') + structuredData(p)
}

const render = (p) => shell.replace(new RegExp(`${START.source}[\\s\\S]*?${END}`), head(p))

const pages = allPages()
for (const p of pages) {
  const dir = new URL(p.path === '/' ? './' : `.${p.path}/`, dist)
  mkdirSync(dir, { recursive: true })
  writeFileSync(new URL('index.html', dir), render(p))
}
writeFileSync(new URL('404.html', dist), render(notFound))

const indexed = pages.filter((p) => !p.noindex)
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((p) => `  <url><loc>${esc(p.url)}</loc></url>`).join('\n')}\n</urlset>\n`,
)
writeFileSync(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

console.log(`seo: ${pages.length} pages + 404.html, ${indexed.length} in sitemap.xml (${siteUrl})`)
