// Photo brief: every image slot on the site.
// To add a photo, save it as  src/assets/images/<id>.webp  (about 2400 px wide; .jpg / .png also work).
// It replaces the placeholder automatically. Run `npm run brief` to regenerate IMAGE-BRIEF.md.

// homeFeature: the photo is also cropped to a tall 4:5 frame on the home page.
const divisionShot = (page, subject, keywords, homeFeature = false) => ({
  page: homeFeature ? `Home: feature (4:5 crop) + ${page}: banner` : `${page}: banner`,
  type: 'Photo, landscape',
  ratio: homeFeature ? 'Landscape banner + 4:5 centre crop' : 'Landscape banner',
  min: '2400 px wide',
  subject,
  keywords,
  notes: homeFeature
    ? 'Full-width banner, white headline over a dark gradient at the bottom left. Also cropped to 4:5 on the home page: the subject must survive a centre crop.'
    : 'Full-width banner, white headline over a dark gradient at the bottom left. Subject centred.',
})

export const imageBrief = {
  'about-hero': {
    page: 'About: page banner',
    type: 'Photo, wide',
    ratio: '16:9 mobile · 21:9 desktop',
    min: '2400 px wide',
    subject: 'Glass-and-steel office building',
    keywords: ['glass steel office building', 'corporate building facade dark', 'modern skyscraper glass'],
    notes: 'Wide banner under the page headline. Subject centred.',
  },
  'div-beauty': divisionShot('Beauty page', 'Premium perfume or cosmetics, studio shot', ['luxury perfume bottle dark', 'cosmetics studio shot dark', 'perfume bottle black background'], true),
  'div-tech': divisionShot('Technology page', 'Smartphones on a dark background', ['smartphones dark background', 'mobile phones black studio', 'smartphone moody']),
  'div-trading': divisionShot('Trading page', 'Port containers or a modern warehouse', ['shipping containers port night', 'container terminal aerial', 'modern warehouse interior']),
  'div-realestate': divisionShot('Real Estate page', 'Modern tropical architecture, or a construction site with cranes', ['modern tropical architecture', 'tropical modern house dusk', 'construction cranes dusk']),
  'div-gems': divisionShot('Gems page', 'Ceylon blue sapphires / loose gemstones, close up', ['blue sapphire loose gemstones', 'Ceylon sapphire', 'loose gemstones macro dark'], true),
  'div-fashion': divisionShot('Fashion page', 'Fabric rolls or textile close up', ['fabric rolls textile', 'textile close up', 'fabric bolts dark']),
  'div-fisheries': divisionShot('Seafood page', 'Fresh tuna on ice, or Sri Lankan fishing boats', ['fresh tuna on ice', 'Sri Lanka fishing boats', 'tuna fish market'], true),
  'div-automotive': divisionShot('Automotive page', 'Modern car showroom, or a car carrier ship', ['modern car showroom', 'car showroom night', 'car carrier ship']),
  'div-services': divisionShot('Services & Travel page', 'Aircraft wing above clouds, or Sri Lanka travel', ['airplane wing above clouds', 'aircraft window sunset clouds', 'Sri Lanka travel']),
  'careers-hero': {
    page: 'Careers: page banner',
    type: 'Photo, wide',
    ratio: '16:9 mobile · 21:9 desktop',
    min: '2400 px wide',
    subject: 'South Asian team working together in a modern office',
    keywords: ['South Asian team office', 'Indian business team meeting', 'Sri Lankan professionals office'],
    notes: 'Wide banner under the page headline. Natural, not posed. Subject centred.',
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

// Where each supplied photo came from. Filled in when a photo is added; listed under "Sources" in IMAGE-BRIEF.md.
// id: { assetId, title, url, licence: 'Premium', realPhoto: true }
export const imageSources = {
  'div-gems': { assetId: 2071397, title: 'Blue sapphire on black shire table', url: 'https://www.magnific.com/premium-photo/blue-sapphire-black-shire-table_2071397.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-fisheries': { assetId: 22849449, title: 'Raw tuna steak with spices on ice, dark background, top view', url: 'https://www.magnific.com/premium-photo/raw-tuna-steak-with-spices-ice-dark-background-top-view_22849449.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-beauty': { assetId: 17369671, title: 'Perfume on a stone on a dark background', url: 'https://www.magnific.com/premium-photo/perfume-stone-dark-background_17369671.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-tech': { assetId: 22719244, title: 'Black metal smartphone on a black background', url: 'https://www.magnific.com/premium-photo/black-metal-smartphone-with-rectangular-edges-two-cameras-black-isolated-background_22719244.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-trading': { assetId: 27319961, title: 'Industrial container freight trade port scene at night', url: 'https://www.magnific.com/premium-photo/industrial-container-freight-trade-port-scene-night_27319961.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-realestate': { assetId: 25356637, title: 'Construction of new residential high-rise buildings against a sunset sky', url: 'https://www.magnific.com/premium-photo/construction-new-residential-highrise-buildings-against-background-sunset-sky_25356637.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-fashion': { assetId: 25861583, title: 'Spools of black cotton thread near the production line', url: 'https://www.magnific.com/premium-photo/spools-black-cotton-thread-stand-near-production-line_25861583.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-automotive': { assetId: 19675211, title: 'Luxury showroom interior, car dealership', url: 'https://www.magnific.com/premium-photo/luxury-showroom-interior-car-dealership-office-new-car-parked-modern-showroom-chairs_19675211.htm', licence: 'Magnific Premium', realPhoto: true },
  'div-services': { assetId: 10551529, title: 'Airplane wing in flight from window, sunset sky', url: 'https://www.magnific.com/premium-photo/airplane-wing-flight-from-window-sunset-sky_10551529.htm', licence: 'Magnific Premium', realPhoto: true },
  'about-hero': { assetId: 75733560, title: 'Office building windows illuminated at night, glass architecture', url: 'https://www.magnific.com/premium-photo/pattern-office-buildings-windows-illuminated-night-glass-architecture-corporate-building_75733560.htm', licence: 'Magnific Premium', realPhoto: true },
  'careers-hero': { assetId: 47745236, title: 'Group of Asian business people meeting in an office', url: 'https://www.magnific.com/premium-photo/group-asian-business-people-creative-designer-meeting-office_47745236.htm', licence: 'Magnific Premium', realPhoto: true },
}
