// Company facts come from "Space holdings - intro page.pdf".
// Anything marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: 'Space Holdings',
  legalName: 'Space Holdings (Pvt) Ltd',
  founded: 2023,
  hq: 'Sri Lanka',
  tagline: ['Diversified Businesses.', 'Global Opportunities.', 'Sustainable Growth.'],
  brandLine: 'People. Possibilities. A brighter planet.',
  intro: [
    'Established in 2023 and headquartered in Sri Lanka, Space Holdings (Pvt) Ltd is an emerging diversified business group focused on connecting industries, developing strategic partnerships and creating long-term commercial opportunities.',
    'Our interests span technology and telecommunications, beauty and personal care, international trading and distribution, real estate, gems and jewellery, automotive trading, textiles, fisheries, business services, and travel and tourism.',
    'With an entrepreneurial approach and a commitment to building strong business relationships, Space Holdings aims to connect international brands and manufacturers with opportunities in the Sri Lankan market while developing new avenues for local and international growth.',
  ],
  vision:
    'To become a recognized diversified business group, connecting Sri Lanka with international markets through innovation, trusted partnerships and sustainable enterprise.',
  mission:
    'To identify emerging opportunities, develop competitive businesses, foster strategic partnerships and deliver lasting value to our customers, partners and stakeholders.',

  // PLACEHOLDER: replace with real contact details
  contact: {
    placeholder: true,
    address: ['Level 00, Placeholder Building', '000 Galle Road, Colombo 03', 'Sri Lanka'],
    phone: '+94 11 000 0000',
    whatsapp: '94770000000', // international format, digits only
    whatsappDisplay: '+94 77 000 0000',
    email: 'info@spaceholdings.com',
    hours: 'Monday to Friday, 9:00 to 17:30',
    mapQuery: 'Colombo, Sri Lanka',
  },
  // PLACEHOLDER: replace '#' with real profile URLs
  social: [
    { label: 'LinkedIn', icon: 'ph:linkedin-logo', href: '#' },
    { label: 'Facebook', icon: 'ph:facebook-logo', href: '#' },
    { label: 'Instagram', icon: 'ph:instagram-logo', href: '#' },
  ],

  // Contact forms post to Web3Forms when VITE_WEB3FORMS_KEY is set (see README).
  web3formsKey: import.meta.env?.VITE_WEB3FORMS_KEY || '',

  // Shows small "Placeholder" tags on content still to be replaced. Set false for launch.
  showPlaceholderTags: true,
}

// Enquiry topics. `?role=` on /contact and /partnerships preselects one.
export const topics = {
  brand: 'Brand representation or dealership',
  buyer: 'Buying Sri Lankan products',
  investor: 'Investment or joint venture',
  customer: 'Customer enquiry',
  supplier: 'Supplier',
  media: 'Media',
  general: 'General enquiry',
}

export const nav = [
  { to: '/about', label: 'About' },
  { to: '/businesses', label: 'Our Businesses' },
  { to: '/brands-partners', label: 'Brands & Partners' },
  { to: '/projects', label: 'Projects' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/news', label: 'News & Insights' },
]

export const secondaryNav = [
  { to: '/careers', label: 'Careers' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact Us' },
]
