// Supporting content. Everything with `placeholder: true` is sample content
// shown so the layout can be reviewed. Replace it with real material before launch.

// Values follow the brand guidelines' "Tone of voice" section.
export const values = [
  { icon: 'ph:rocket-launch', title: 'Confident', text: 'We speak and act with clarity and purpose.' },
  { icon: 'ph:lightbulb', title: 'Clear', text: 'We make complex things simple for our partners.' },
  { icon: 'ph:sparkle', title: 'Modern', text: 'We embrace innovation and progress.' },
  { icon: 'ph:compass', title: 'Forward-looking', text: 'We focus on what comes next, building for a bigger tomorrow.' },
  { icon: 'ph:shield-check', title: 'Trustworthy', text: 'We are reliable, responsible and focused on people.' },
]

export const milestones = [
  { year: '2023', title: 'Established in Sri Lanka', text: 'Space Holdings (Pvt) Ltd is founded as a diversified business group.' },
  { year: 'Today', title: 'Nine business sectors', text: 'Interests across beauty, technology, trading, real estate, gems, fashion, seafood, automotive and services.' },
  { year: 'Next', title: 'Sri Lanka to the world', text: 'Connecting Sri Lanka with international markets through trusted partnerships.' },
]

export const leaders = [
  { placeholder: true, name: 'Full Name', role: 'Chairman', image: 'leader-1' },
  { placeholder: true, name: 'Full Name', role: 'Managing Director', image: 'leader-2' },
  { placeholder: true, name: 'Full Name', role: 'Director, Business Development', image: 'leader-3' },
  { placeholder: true, name: 'Full Name', role: 'Director, Operations', image: 'leader-4' },
]

export const groupCompanies = [
  {
    name: 'Space Holdings (Pvt) Ltd',
    role: 'Parent company',
    text: 'The group holding company, headquartered in Sri Lanka.',
  },
  {
    name: 'Space Builders',
    role: 'Real estate & construction',
    text: 'Construction-related business within the Real Estate, Construction & Development sector.',
    division: 'real-estate-construction',
  },
]

// PLACEHOLDER: brands the group represents or distributes
export const brands = Array.from({ length: 12 }, (_, i) => ({
  placeholder: true,
  name: `Brand ${String(i + 1).padStart(2, '0')}`,
  division: ['beauty-personal-care', 'technology-telecommunications', 'international-trading', 'automotive-mobility', 'fashion-textiles', 'gems-jewellery'][i % 6],
}))

export const projects = [
  { placeholder: true, slug: 'project-one', title: 'Residential development', division: 'real-estate-construction', location: 'Colombo, Sri Lanka', year: '2025', status: 'In progress', image: 'project-1' },
  { placeholder: true, slug: 'project-two', title: 'Flagship beauty retail store', division: 'beauty-personal-care', location: 'Colombo, Sri Lanka', year: '2025', status: 'Completed', image: 'project-2' },
  { placeholder: true, slug: 'project-three', title: 'Seafood cold-chain facility', division: 'fisheries-seafood', location: 'Southern Province, Sri Lanka', year: '2026', status: 'Planned', image: 'project-3' },
  { placeholder: true, slug: 'project-four', title: 'Device distribution network', division: 'technology-telecommunications', location: 'Island-wide', year: '2024', status: 'Completed', image: 'project-4' },
  { placeholder: true, slug: 'project-five', title: 'Gem export programme', division: 'gems-jewellery', location: 'Ratnapura, Sri Lanka', year: '2025', status: 'In progress', image: 'project-5' },
  { placeholder: true, slug: 'project-six', title: 'Vehicle import partnership', division: 'automotive-mobility', location: 'Colombo, Sri Lanka', year: '2026', status: 'Planned', image: 'project-6' },
]

const sampleBody = [
  'This is sample article text that shows how a news story will look on the Space Holdings website. Replace it with the real announcement before launch.',
  'Articles can run to several paragraphs. Keep each paragraph short and to the point, in a confident, clear and forward-looking voice, as the brand guidelines describe.',
  'A closing paragraph can point readers to the relevant business, the partnerships team or the contact page.',
]

export const news = [
  { placeholder: true, slug: 'new-corporate-identity', title: 'Space Holdings introduces its new corporate identity', category: 'Corporate', date: '2026-12-01', image: 'news-1', excerpt: 'A unified identity for a bigger tomorrow: our new logo, colours and website.', body: sampleBody },
  { placeholder: true, slug: 'partnership-announcement', title: 'Sample headline: a new international brand partnership', category: 'Partnerships', date: '2026-11-12', image: 'news-2', excerpt: 'A short summary of the partnership and what it means for customers in Sri Lanka.', body: sampleBody },
  { placeholder: true, slug: 'real-estate-update', title: 'Sample headline: real estate and construction update', category: 'Real Estate', date: '2026-10-20', image: 'news-3', excerpt: 'Progress from our real estate, construction and development activities.', body: sampleBody },
  { placeholder: true, slug: 'export-insight', title: 'Sample insight: opportunities for Sri Lankan exports', category: 'Insights', date: '2026-09-28', image: 'news-4', excerpt: 'Where we see growth for Sri Lankan gems, seafood and textiles in international markets.', body: sampleBody },
]

export const jobs = [
  { placeholder: true, title: 'Business Development Executive', team: 'International Trading & Distribution', location: 'Colombo', type: 'Full-time' },
  { placeholder: true, title: 'Retail Store Manager', team: 'Beauty, Fragrances & Personal Care', location: 'Colombo', type: 'Full-time' },
  { placeholder: true, title: 'Travel Consultant', team: 'Professional Services, BPO & Travel', location: 'Colombo', type: 'Full-time' },
]

export const brochures = [
  { placeholder: true, title: 'Corporate profile', text: 'Who we are, our sectors, vision and mission.', file: null },
  { placeholder: true, title: 'Partnership guide', text: 'How dealership, distribution and brand representation work with us.', file: null },
  { placeholder: true, title: 'Brand guidelines (press)', text: 'Logo files and usage rules for media and partners.', file: null },
]

export const faqs = [
  { q: 'Where is Space Holdings based?', a: 'Space Holdings (Pvt) Ltd is headquartered in Sri Lanka and was established in 2023.' },
  { q: 'Which sectors does the group operate in?', a: 'Nine: beauty and personal care; technology and telecommunications; international trading and distribution; real estate and construction; gems and jewellery; fashion and textiles; fisheries and seafood; automotive; and professional services, BPO and travel.' },
  { q: 'I represent an international brand. How do we enter the Sri Lankan market with you?', a: 'Send an enquiry through our Partnerships page. Tell us about your brand, products and target markets, and our team will get back to you to discuss dealership, distribution or brand representation.' },
  { q: 'How can I apply for a job?', a: 'See current openings on our Careers page, or send a general application with your CV using the form there.' },
  { q: 'How do I contact a specific business?', a: 'Use the contact form and choose the business you are interested in. Your message goes to the right team.' },
]

// The four stations a partnership passes through (Home + Partnerships).
export const partnerStations = [
  { title: 'Enquiry', text: 'You tell us about the brand, the product or the proposal, and the market you have in mind.' },
  { title: 'Inspection', text: 'We look at fit: the category, pricing, demand in Sri Lanka or abroad, and what it takes to move it.' },
  { title: 'Terms', text: 'We agree the model, whether dealership, distribution, representation or a joint venture.' },
  { title: 'Launch', text: 'The product reaches its market, and we keep working it together.' },
]
