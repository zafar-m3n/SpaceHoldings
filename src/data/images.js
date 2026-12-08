// Photo brief: every image slot on the site.
// To add a photo, save it as  src/assets/images/<id>.jpg  (or .png / .webp).
// It replaces the placeholder automatically. Run `npm run brief` to regenerate IMAGE-BRIEF.md.

const divisionShot = (subject, keywords, notes) => ({
  page: 'Our Businesses + division page',
  type: 'Photo, landscape',
  ratio: '3:2',
  min: '2000 × 1333 px',
  subject,
  keywords,
  notes: notes ?? 'Clean, modern, premium. Leave space for dark overlay text on the left.',
})

export const imageBrief = {
  'about-hero': {
    page: 'About: hero',
    type: 'Photo, wide',
    ratio: '16:9',
    min: '2400 × 1350 px',
    subject: 'Modern office or corporate building exterior, glass and steel',
    keywords: ['modern office building glass', 'corporate headquarters exterior', 'architecture glass facade teal'],
  },
  'div-beauty': divisionShot('Cosmetics and perfume bottles, premium product styling', ['luxury perfume bottles', 'cosmetics flat lay', 'beauty products studio', 'beauty retail store interior']),
  'div-tech': divisionShot('Smartphones and electronics, sleek dark styling', ['smartphones on dark background', 'mobile phone store', 'electronics accessories flat lay', 'telecom technology']),
  'div-trading': divisionShot('Warehouse, pallets, containers, distribution', ['modern warehouse distribution', 'shipping containers port', 'logistics forklift warehouse', 'import export cargo']),
  'div-realestate': divisionShot('Modern residential or commercial building, construction site', ['modern apartment building', 'construction site cranes', 'luxury real estate exterior', 'architecture tropical modern']),
  'div-gems': divisionShot('Sri Lankan blue sapphires and gemstones, jewellery', ['blue sapphire gemstones', 'Ceylon sapphire', 'loose gemstones macro', 'fine jewellery close up']),
  'div-fashion': divisionShot('Fabric rolls, garments, textile production', ['fabric rolls textile', 'garment factory', 'fashion clothing rack', 'textile close up']),
  'div-fisheries': divisionShot('Fresh seafood, fishing boats, cold storage', ['fresh tuna seafood', 'Sri Lanka fishing boats', 'seafood processing', 'fish market ice']),
  'div-automotive': divisionShot('Cars in a showroom or car carrier, auto parts', ['car showroom modern', 'new cars lineup', 'car carrier ship', 'auto spare parts']),
  'div-services': divisionShot('Airplane, travel, business services', ['airplane wing sky', 'Sri Lanka travel tourism', 'business travel airport', 'call centre office']),
  'careers-hero': {
    page: 'Careers: hero',
    type: 'Photo, wide',
    ratio: '16:9',
    min: '2400 × 1350 px',
    subject: 'Young diverse team at work, energetic, modern office',
    keywords: ['young professionals team office', 'South Asian team collaboration', 'modern workplace'],
  },
  ...Object.fromEntries(
    [1, 2, 3, 4, 5, 6].map((n) => [
      `project-${n}`,
      {
        page: `Projects: card ${n}`,
        type: 'Photo, landscape',
        ratio: '4:3',
        min: '1600 × 1200 px',
        subject: 'Real photo of the project (to be supplied by the company)',
        keywords: ['use real project photography'],
        notes: 'Use a stock shot matching the project sector only until real photos exist.',
      },
    ]),
  ),
  ...Object.fromEntries(
    [1, 2, 3, 4].map((n) => [
      `news-${n}`,
      {
        page: `News: article ${n}`,
        type: 'Photo, landscape',
        ratio: '16:10',
        min: '1600 × 1000 px',
        subject: 'Matches the article topic',
        keywords: ['business news', 'corporate announcement', 'Sri Lanka business'],
      },
    ]),
  ),
  ...Object.fromEntries(
    [1, 2, 3, 4].map((n) => [
      `leader-${n}`,
      {
        page: `About: leadership portrait ${n}`,
        type: 'Portrait photo of the real person',
        ratio: '4:5',
        min: '1000 × 1250 px',
        subject: 'Professional headshot on a plain light or dark background',
        keywords: ['real headshot (not stock)'],
        notes: 'Same background and lighting for all four.',
      },
    ]),
  ),
}
