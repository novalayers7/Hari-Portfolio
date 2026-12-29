// ALL EDITABLE TEXT LIVES HERE. Change text, links and projects in this file only.
export const site = {
  name: 'Hariharan', title: 'Performance Marketer | Meta Ads Specialist',
  email: 'Harikailash900@gmail.com', phone: '+91 63793 78103',
  whatsapp: 'https://wa.me/916379378103',
  linkedin: 'https://www.linkedin.com/in/hari-haran-b7a2522a6',
}
export const projectCount = { n: 8, suffix: '+' }
export const hero = {
  intro: 'I help brands reach the right audience, generate quality leads, and grow through smarter Meta Ads campaigns.',
  badge: `1+ year of hands-on experience · ${projectCount.n}${projectCount.suffix} client projects`,
}
export const stats = [
  { n: 50000, suffix: '+', label: 'Reported leads across selected lead campaigns' },
  { n: 25000, suffix: '+', label: 'Messaging conversations across selected campaigns' },
  { ...projectCount, label: 'Client projects across multiple industries' },
  { n: 10, prefix: '₹', suffix: 'L+', label: 'Ad Spend Managed', detail: 'Across Meta Ads Campaigns' },
]
export const statement = 'Effective marketing starts with understanding the business — not just running advertisements.'
export const measurementNote = 'Platform-reported results from different report windows. Campaign metrics can overlap; totals do not represent verified unique customers or completed sales. Client-reported revenue is contextual and not independently attributable to ads.'
export const about = {
  portrait: '/about me image.jpeg',
  paragraphs: [
    "I'm Hariharan, a Performance Marketer and Meta Ads Specialist passionate about connecting marketing strategies with real business opportunities.",
    'My journey began with a six-month Digital Marketing and Business Analytics program at KGiSL MicroCollege, Coimbatore, followed by a three-month internship as a Junior SEO Analyst.',
    'In September 2025, I started working on real client projects, turning foundational knowledge into hands-on marketing experience. My journey later expanded into freelancing and a startup co-partnership, where I took responsibility for understanding business objectives, researching markets, planning strategies, coordinating creative production, managing Meta Ads, and analyzing performance.',
    "Working across industries has taught me that every business requires a different approach. I focus on practical, data-informed advertising strategies aligned with each client's goals, audience, and budget.",
  ],
}
export const expertise = [
  'Meta Ads campaign planning, execution, and optimization', 'Lead generation and WhatsApp advertising',
  'Brand awareness, engagement, and audience targeting', 'Budget management, performance monitoring, and reporting',
  'Market and competitor research; business-specific strategy',
  'Creative concepts, promotional scripts, voiceovers, shoot planning, and editor coordination',
]
export const tools = [
  { group: 'Client-project tools', items: ['Meta Ads Manager', 'Meta Business Suite', 'Meta Ads Library', 'Canva'] },
  { group: 'Research & marketing', items: ['Google Trends', 'Semrush', 'Keywords Everywhere'] },
  { group: 'AI-assisted research', items: ['ChatGPT', 'Gemini', 'Perplexity'] },
  { group: 'Foundational knowledge (not client delivery)', items: ['Google Ads', 'Google Analytics (GA4)', 'Google Tag Manager', 'Google Search Console'] },
]
export const experience = [
  { when: 'Nov 2025 – Present', role: 'Startup Co-Partner & Freelance Performance Marketer', current: true, points: [
    'Develop marketing approaches suited to each business, audience, and budget.',
    'Plan, manage, and optimize Meta lead generation, messaging, awareness, and engagement campaigns.',
    'Coordinate creative concepts, scripts, voiceovers, shoots, and editing where required.',
    'Conduct research, analyze performance, and share client reports.'] },
  { when: 'Sep – Nov 2025', role: 'Independent Client Projects', current: false, points: [
    'Started applying digital marketing skills on live business projects alongside the SEO internship, building early experience in campaign execution and client communication.'] },
  { when: 'Sep – Nov 2025', role: 'Junior SEO Analyst — Intern', current: false, points: [
    'Completed a three-month startup internship, developing foundational understanding of SEO, keyword research, website visibility, and digital marketing workflows.'] },
]
export const education = {
  school: 'KGiSL MicroCollege, Saravanampatti, Coimbatore',
  text: 'Six-month Digital Marketing & Business Analytics course; practical projects and course completion certificate.',
  certs: [
    { t: 'Introduction to Generative AI', s: 'Coursera · July 2025' },
    { t: 'Foundations of Digital Marketing and E-commerce', s: 'Coursera · July 2025' },
    { t: 'Digital Marketing', s: 'Coursera · July 2025' },
    { t: 'Content Marketing Principles for Business', s: 'Semrush · July 2025 · Expired July 2026' },
  ],
}
export const approach = [
  ['Business Discovery', 'Understand the business, goals, customers, budget, and challenges.'],
  ['Market Research', 'Study competitors, audience behaviour, and advertising opportunities.'],
  ['Strategy & Roadmap', 'Explain campaign objectives, budget considerations, potential outcomes, and a clear roadmap. Forecasts are estimates, not guarantees.'],
  ['Account Preparation', 'Prepare advertising accounts, campaign structure, targeting, and relevant setup.'],
  ['Content & Creative Coordination', 'Plan concepts and scripts; coordinate shoots, voiceovers, and editing where needed.'],
  ['Campaign Launch', 'Launch Meta campaigns against agreed objectives.'],
  ['Monitor & Optimize', 'Review results, costs, and audience responses; test and refine campaigns.'],
  ['Analyze & Report', 'Share campaign performance and recommendations for improvement.'],
]
export const why = [
  ['Budget-Conscious Strategies', 'Plan campaigns around business goals and available budgets.'],
  ['Direct & Transparent Communication', 'Explain decisions clearly and set realistic expectations.'],
  ['Consistent Performance Updates', 'Review results and communicate meaningful progress.'],
  ['Business-First Thinking', 'Understand customer needs and business challenges before recommending tactics.'],
  ['Creative & Strategic Thinking', 'Combine audience insights with practical creative concepts.'],
  ['Proactive Problem-Solving', 'Investigate underperformance, test improvements, and adapt to data.'],
]
export type Project = { id: string; name: string; category: string; tags: string[]; objective: string; contributions: string[]; results: string; window: string; impact?: string; context: string; highlight: string; highlightLabel: string; image: string; images?: string[]; year: string; proofImages: string[]; externalUrl?: string }
export const projects: Project[] = [
  { id: 'cool-in-cool', name: 'Cool in Cool Sportswear', category: 'Bulk sportswear / jerseys', tags: ['Lead generation'],
    objective: 'Generate bulk-order leads through Meta lead forms.',
    contributions: ['Campaign management and optimization; content planning, promotional scripts, model shoots, and editing coordination.'],
    results: '37,396 leads · ₹5.71 CPL · ₹2,13,400.70 spend · 18,11,767 reach · 55,56,450 impressions', window: 'Nov 1, 2025 – Sep 17, 2026',
    impact: 'Client reported reaching ₹1 crore in overall business revenue within roughly 6–7 months; not independently attributable to Meta Ads.',
    context: 'Approx. 8-month engagement; client sales team estimated 20–30% qualified leads. Client testimonial video available.', highlight: '37,396', highlightLabel: 'leads at ₹5.71 CPL', image: '/cool-in-cool-campaign.png', images: ['/cool-in-cool-campaign.png'], year: '2026', proofImages: []},
  { id: 'tikq', name: 'Tikq Kidswear', category: 'Kidswear wholesale', tags: ['WhatsApp'],
    objective: 'Generate wholesale enquiries through WhatsApp messaging campaigns.',
    contributions: ['Meta advertising, content planning, shoot and script coordination, and optimization.'],
    results: '23,516 messaging conversations started · 21,158 new messaging conversations · ₹1,66,458.07 spend · approx. ₹7.87 per new conversation (derived)', window: 'Nov 1, 2025 – Jun 11, 2026',
    impact: 'Client reported ₹1 crore overall business revenue within 8–9 months; not independently attributable to advertising.',
    context: '10-month engagement, 7 WhatsApp numbers; client team estimated 20–30% qualified. Testimonial video available.', highlight: '23,516', highlightLabel: 'messaging conversations', image: '/tikq-campaign.png', images: ['/tikq-campaign.png'], year: '2026', proofImages: [] },
  { id: 'nova', name: 'Nova Garments', category: 'Wholesale T-shirts', tags: ['Lead generation'],
    objective: 'Generate bulk apparel enquiries through Meta lead forms.',
    contributions: ['Meta campaign management and optimization, creative planning and coordination (not editing).'],
    results: '11,124 leads · ₹3.58 CPL · ₹39,814.42 spend · 4,29,833 reach · 11,67,061 impressions', window: 'Nov 1, 2025 – Sep 30, 2026',
    impact: 'Client reported ₹20–30 lakh overall business revenue during engagement; not independently attributable to Meta Ads.',
    context: 'Approx. 10 months; client team estimated 20–30% qualified. Testimonial video available.', highlight: '11,124', highlightLabel: 'leads at ₹3.58 CPL', image: '/novagarments-campaign.png', images: ['/novagarments-campaign.png'], year: '2026', proofImages: []},
  { id: 'vault', name: 'Vault Clothing', category: 'DTF printing / custom bulk jobs', tags: ['WhatsApp'],
    objective: 'Generate customer conversations for custom printing and apparel work.',
    contributions: ['Content planning, scripts, voiceovers, shoots, Meta Ads setup, management and optimization; editing handled externally.'],
    results: '2,226 messaging conversations · ₹6.37 per conversation · ₹14,179.56 spend · 2,86,940 reach · 5,66,318 impressions', window: 'Jul 1 – Oct 22, 2026',
    context: 'Approx. 4 months; estimated 30–40% qualified enquiries, not verified sales.', highlight: '2,226', highlightLabel: 'conversations at ₹6.37', image: '/vault-campaign.png', images: ['/vault-campaign.png'], year: '2026', proofImages: []},
  { id: 'she', name: 'She. Boutique', category: "Modest women's fashion", tags: ['Lead generation', 'WhatsApp'],
    objective: 'Generate enquiries through lead and WhatsApp campaigns.',
    contributions: ['Creative planning, model shoots, voiceovers, and Meta campaign management.'],
    results: '1,519 leads · 1,346 messaging conversations · ₹11.69 CPL · ₹13.19 per conversation · ₹17,754.16 spend · 4,77,420 reach · 7,04,204 impressions', window: 'Jul 1 – Oct 22, 2026',
    context: 'Approx. 3 months; estimated 10–20% qualified enquiries. Lead and messaging metrics may overlap.', highlight: '1,519', highlightLabel: 'leads at ₹11.69 CPL', image: '/she-campaign.png', images: ['/she-campaign.png'], year: '2026', proofImages: []},
  { id: 'dream-world', name: 'Dream World Furniture', category: 'Furniture retail, Coimbatore', tags: ['WhatsApp', 'Awareness'],
    objective: 'Support local awareness, engagement, lead forms and messaging.',
    contributions: ['Meta Ads management only.'],
    results: '757 messaging conversations across selected campaign groups · 17 lead forms · ₹5,321.41 combined spend · awareness campaigns reported aggregate reach of 3,00,063', window: 'Mar 1 – Oct 22, 2026',
    context: 'Approx. 6 months, intermittent campaigns; reported reach may overlap across campaigns. No qualified-sales figures supplied.', highlight: '757', highlightLabel: 'messaging conversations', image: '/dw-furniture 1.jpeg', images: ['/dw-furniture 1.jpeg', '/dw-furniture 2.jpeg', '/dw-furniture 3.jpeg'], year: '2026', proofImages: [] },
  { id: 'janani', name: 'Janani Jewellers', category: 'Jewellery retail, Coimbatore', tags: ['Awareness'],
    objective: 'Build awareness and encourage Instagram profile visits.',
    contributions: ['Meta Ads management only.'],
    results: 'Awareness: aggregate reported reach 18,34,717 · 23,67,731 impressions · ₹4,288.39 spend. Profile campaigns: 2,577 Instagram profile visits at ₹0.85 per visit · ₹2,194.03 spend. Combined spend ₹6,482.42', window: 'Mar 1 – Sep 30, 2026',
    context: 'Approx. 6 months; 2–3 campaigns monthly as needed. Awareness reach is not deduplicated across campaigns.', highlight: '2,577', highlightLabel: 'profile visits at ₹0.85', image: '/janani-jwellery-campaign 1.jpeg', images: ['/janani-jwellery-campaign 1.jpeg', '/janani-jwellery-caompagin 2.jpeg'], year: '2026', proofImages: []},
  { id: 'anish-aqua', name: 'Anish Aqua Rider Tech', category: 'Water purifiers & softeners', tags: ['WhatsApp'],
    objective: 'Generate local WhatsApp enquiries within roughly 20 km of the showroom.',
    contributions: ['Content planning, shooting ideas/creative direction, voiceovers, Meta Ads management and optimization.'],
    results: '644 messaging conversations · ₹37.08 per conversation · ₹23,878.68 spend · 2,09,745 reach · 6,24,180 impressions', window: 'Mar 1 – Oct 20, 2026 (filtered)',
    impact: 'According to client feedback, ad-generated enquiries contributed to approx. ₹10–12 lakh in orders; not independently verified attribution.',
    context: 'Estimated 20–30% qualified enquiries. Customer testimonial creatives were particularly effective according to client feedback. Client testimonial video available.', highlight: '644', highlightLabel: 'conversations', image: '/anish-campaign.jpeg', images: ['/anish-campaign.jpeg'], year: '2026', proofImages: [] },
]

// ---------- Added: Home journey, testimonials, letter, About extras ----------
export const journey = [
  { when: 'Nov 2025 – Present', current: true, title: 'Startup Co-Partner & Freelance Performance Marketer', sub: 'Meta Ads · Strategy · Creative coordination', points: experience[0].points },
  { when: 'Sep – Nov 2025', current: false, title: 'Independent Client Projects', sub: 'Live business projects', points: experience[1].points },
  { when: 'Jul 2025', current: false, title: 'Certified & levelling up', sub: 'KGiSL MicroCollege · Online', points: [
    'Six-month Digital Marketing & Business Analytics course at KGiSL MicroCollege, Coimbatore.',
    'Introduction to Generative AI, Foundations of Digital Marketing and E-commerce, and Digital Marketing — Coursera.',
    'Content Marketing Principles for Business — Semrush (expired July 2026).'] },
  { when: 'Sep – Nov 2025', current: false, title: 'Junior SEO Analyst — Intern', sub: 'Three-month startup internship', points: experience[2].points },
]
// Shared image assignments keep the Home and About journey cards consistent.
export const journeyVisuals: Record<string, { images: { src: string; alt: string }[] }> = {
  'Startup Co-Partner & Freelance Performance Marketer': { images: [
    { src: '/novagarments-campaign.png', alt: 'Nova Garments Meta Ads campaign report' },
    { src: '/cool-in-cool-campaign.png', alt: 'Cool in Cool Sportswear Meta Ads campaign report' },
    { src: '/vault-campaign.png', alt: 'Vault Clothing Meta Ads campaign report' },
  ] },
  'Independent Client Projects': { images: [
    { src: '/tikq-campaign.png', alt: 'Tikq Kidswear Meta Ads campaign report' },
    { src: '/janani-jwellery-campaign 1.jpeg', alt: 'Janani Jewellers Meta Ads campaign image' },
    { src: '/she-campaign.png', alt: 'She Boutique Meta Ads campaign report' },
  ] },
  'Certified & levelling up': { images: [
    { src: '/googlecloud certoficate.png', alt: 'Introduction to Generative AI certificate' },
    { src: '/googlecloud-dm certificate.png', alt: 'Foundations of Digital Marketing and E-commerce certificate' },
    { src: '/Adobe certificate.png', alt: 'Digital Marketing certificate' },
  ] },
}
// Temporary sample copy only; replace with approved testimonials before presenting as client statements.
export const testimonials = [
  { quote: 'Great communication, creative ideas, and a well-structured approach to digital marketing. The overall experience was smooth and professional.', name: 'Nova Garments', logo: '/Nova Garments logo.png' },
  { quote: 'A thoughtful approach to campaigns, with attention to detail and a clear understanding of brand positioning and audience engagement.', name: 'Vault', logo: '/vault.png' },
  { quote: 'Strong focus on campaign performance, lead generation, and continuous improvement. The collaboration was organized and results-focused.', name: 'Cool in Cool Sportswear', logo: '/cool in cool logo.png' },
]
export const letter = [
  'Dear potential client,',
  'I help businesses turn Meta Ads into real customer enquiries.',
  'I start by understanding your business, goals, audience and budget, before running a single ad.',
  "If that sounds like your team, let's chat.",
  'Thanks for reading this.',
  'Hariharan',
]
export const skillPills = ['Meta Ads', 'Lead Generation', 'WhatsApp Advertising', 'Audience Targeting', 'Brand Awareness', 'Budget Management', 'Market Research', 'Competitor Research', 'Creative Planning', 'Performance Reporting']
export const whyChose = 'Effective marketing starts with understanding the business, not just running advertisements. Every business needs a different approach.'
export const whatInto = 'Meta advertising, audience research, creative planning, and continuous campaign optimization.'
