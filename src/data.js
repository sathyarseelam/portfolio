// ─────────────────────────────────────────────────────────────────────────────
// All site content lives in this file. Edit here; the components just render it.
//
// IMAGES: put files in /public/images and set `image: '/images/name.jpg'` on any
// item below. Until then, every image slot shows a clearly-labelled placeholder.
//
// INTEGRITY NOTES (from your brief):
//  • Only verified metrics are used. Org-wide results are worded as team results.
//  • The invoice-intelligence idea is shown as PLANNED, never as built.
//  • FBI / Docusign / Sandia use high-level descriptions only.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sathya Seelam',
  eyebrow: 'Computer Engineering · UC Santa Cruz',
  headline: 'I build products, grow businesses, and write the code.',
  intro:
    'I’m a computer engineering student who has helped run a café business, led a software product from idea to 200+ users, and scaled a student technology organization. I care about how technology and business decisions fit together.',
  location: 'San Francisco Bay Area, California',
  graduation: 'December 2027',
  email: 'hello@example.com', // TODO: replace with your real email
  links: [
    { label: 'GitHub', href: 'https://github.com/sathyarseelam' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/' }, // TODO: add your profile URL
  ],
}

// Count-up metrics. Each is verified in your brief; org-wide ones are labelled as such.
export const metrics = [
  { value: 60, suffix: '+', label: 'Local businesses supported', note: 'Through CIED at UC Santa Cruz' },
  { value: 200, suffix: '+', label: 'Users of Calendarize', note: 'AI scheduling product I led' },
  { value: 2000, suffix: '+', label: 'THub loyalty members', note: 'Across two locations' },
  { value: 20, prefix: '~', suffix: '%', label: 'THub revenue growth in 18 months', note: 'Business-wide, a team result' },
]

export const interests = [
  'Entrepreneurship', 'Product management & marketing', 'Growth & go-to-market',
  'AI & business automation', 'Strategic partnerships', 'Government technology', 'Emerging technology',
]

export const perspectives = [
  {
    title: 'The operator',
    body:
      'Customers, revenue, expenses, pricing, marketing, and the day-to-day. I’ve seen how those pieces affect each other firsthand at THub Cafe.',
    tone: 'clay',
  },
  {
    title: 'The product builder',
    body:
      'Taking an idea from problem to launch to adoption, from Calendarize and VoteSmart to the nonprofit projects Blueprint ships.',
    tone: 'sage',
  },
  {
    title: 'The engineer',
    body:
      'I understand how the technology works and can build solutions myself, from C#/.NET microservices at Docusign to Python and FastAPI products and enterprise software at Sandia.',
    tone: 'ink',
  },
]

// ─── Featured case studies ───────────────────────────────────────────────────
// Section `blocks` types: p | list (ordered?) | callout | stats | tools | gallery
export const cases = [
  {
    slug: 'thub-cafe',
    title: 'Helping a Family Café Grow From One Location to Two',
    short: 'THub Cafe',
    kind: 'Strategy · Growth · Operations',
    categories: ['Strategy', 'Market entry', 'Product marketing', 'Financial analysis', 'AI adoption'],
    period: '2022 — Present',
    role: 'Strategy & Operations Lead',
    setting: 'Mountain House & Berkeley, CA',
    summary:
      'A family-owned café I help run across strategy, product, marketing, finance, and technology, including the work of taking it into a second market.',
    blurb:
      'Berkeley market entry, seasonal product launches, loyalty and growth marketing, and the systems behind a two-location café.',
    tags: ['Market entry', 'Product marketing', 'Financial analysis', 'Toast POS', 'AI adoption'],
    tone: 'clay',
    image: null,
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        blocks: [
          { type: 'p', text: 'THub Cafe is a family-owned food and beverage business. I’m not a founder. I work closely with the owners and take ownership of several commercial and operational functions, from menu development and marketing to financial analysis and the technology we run on.' },
          { type: 'p', text: 'That mix has given me a close look at what operating and scaling a business actually involves, and it’s the lens I bring to everything else in this portfolio.' },
          { type: 'stats', items: [
            { value: 2, label: 'Locations' },
            { value: 15, label: 'Employees at Mountain House' },
            { value: 2000, suffix: '+', label: 'Loyalty program members' },
            { value: 20, prefix: '~', suffix: '%', label: 'Revenue growth over 18 months (business-wide)' },
          ] },
        ],
      },
      {
        id: 'berkeley',
        title: 'Taking the business into Berkeley',
        blocks: [
          { type: 'p', text: 'Once Mountain House was established, the business set out to open in Berkeley. A second market meant new questions: who the customers are, how crowded the local competition is, what people expect to pay, what it takes to operate there, and whether a second location made financial sense.' },
          { type: 'p', text: 'I took part in planning and executing the expansion alongside the owners and outside stakeholders, covering market research, financial modeling, the business plan, presentations, and launch planning.' },
          { type: 'list', title: 'What I worked on', items: [
            'Researching the Berkeley market and its competitive landscape',
            'Evaluating local demographics and demand',
            'Building business plans and revenue forecasts',
            'Contributing to location evaluation and expansion decisions',
            'Shaping product, pricing, and marketing for a new market',
            'Presenting business plans and funding requests to landlords and other external stakeholders',
            'Coordinating marketing and promotional materials for the grand opening',
          ] },
          { type: 'p', text: 'The result: the business went from one location to two, with a strategic and financial foundation for entering a new market.' },
        ],
      },
      {
        id: 'products',
        title: 'Turning new products into repeat customers',
        blocks: [
          { type: 'p', text: 'In a crowded food and beverage market, a good product isn’t enough. Selection, pricing, positioning, promotion, the in-store experience, and retention all shape whether someone comes back.' },
          { type: 'p', text: 'I lead major parts of menu development, marketing, and product launches. For each new drink or menu item I follow roughly the same loop:' },
          { type: 'list', ordered: true, items: [
            'Spot customer preferences and emerging trends',
            'Compare against our existing menu and competitors’ offerings',
            'Develop menu concepts',
            'Check pricing, ingredient costs, and margins',
            'Build positioning and promotional materials',
            'Launch in-store and through digital channels',
            'Watch sales and customer response',
            'Adjust the product, price, or promotion as needed',
          ] },
          { type: 'p', text: 'Seasonal beverages are where this shows up most: Biscoff Cloud, Tiramisu Latte, Brown Butter Maple Latte, Pumpkin Cream Chai, Peppermint Swirl, Coco Mallow, and Peppermint Mocha Frappe, among others.' },
          { type: 'gallery' },
        ],
      },
      {
        id: 'growth',
        title: 'Bringing customers in, and back',
        blocks: [
          { type: 'p', text: 'Growth runs through several channels at once, and I help manage most of them:' },
          { type: 'list', items: [
            'Organic social media and paid digital advertising',
            'Email and SMS marketing',
            'The loyalty program',
            'Local SEO and our Google Business Profile',
            'In-store promotional materials',
            'The website and online ordering platforms',
          ] },
          { type: 'p', text: 'Over an 18-month period the business’s revenue grew roughly 20%. That’s a team result; my part was in the product, marketing, and customer work above.' },
          { type: 'p', text: 'Along the way, social media generated six-figure engagement, followers grew by the thousands, loyalty enrollment passed 2,000 members, and repeat purchasing improved.' },
        ],
      },
      {
        id: 'operations',
        title: 'Making operations smarter',
        blocks: [
          { type: 'p', text: 'Small businesses tend to run on disconnected systems and manual processes: inventory in one place, expenses in another, training in someone’s head. Running THub gave me a firsthand view of that friction.' },
          { type: 'list', title: 'What I’ve done about it', items: [
            'Configured Toast and Clover POS systems and online ordering',
            'Evaluated and rolled out third-party business software',
            'Built internal tools and integrations',
            'Analyzed sales by product, time, and location, plus food costs and margins, in Excel, Google Sheets, and AI tools',
            'Digitized employee scheduling and training',
            'Used AI tools, including Claude Code and Cursor, for research, analysis, and planning',
          ] },
          { type: 'callout', label: 'Planned · not built yet', text: 'I’m exploring an AI-powered invoice and procurement intelligence platform: extracting structured data from supplier invoices, tracking expenses by supplier and category, watching ingredient costs and supplier price changes, and surfacing procurement insights. It hasn’t been developed or deployed, so there are no results to report yet.' },
        ],
      },
    ],
  },
  {
    slug: 'calendarize',
    title: 'From a Scheduling Frustration to 200+ Users',
    short: 'Calendarize',
    kind: 'Zero-to-one product',
    categories: ['Product management', 'AI', 'Engineering', 'Zero-to-one'],
    period: 'Jan — Jun 2025',
    role: 'Software Developer & Project Lead, SlugAI',
    setting: 'UC Santa Cruz',
    summary:
      'An AI scheduling tool that turns messy event details into calendar events, built from scratch with a six-person engineering team.',
    blurb:
      'An AI scheduling tool I led from user problem to 200+ users, with a six-person engineering team.',
    tags: ['Python', 'FastAPI', 'LLMs', 'Google Calendar', 'Outlook'],
    tone: 'ink',
    image: null,
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        blocks: [
          { type: 'p', text: 'Students get event details from emails, messages, and announcements, almost never in a clean format. Copying them into a calendar by hand is small, constant friction.' },
        ],
      },
      {
        id: 'product',
        title: 'The product',
        blocks: [
          { type: 'p', text: 'Calendarize takes natural-language event details and turns them into structured calendar events that sync with the calendars people already use.' },
        ],
      },
      {
        id: 'role',
        title: 'My role',
        blocks: [
          { type: 'p', text: 'I led a six-person engineering team and also built features myself. On the product side that meant finding user pain points, defining requirements, setting the roadmap, prioritizing features, and coordinating milestones. On the engineering side I wrote features, tested AI output, and worked on reliability.' },
          { type: 'p', text: 'We started with a problem and no internal playbook, so we worked out the process as we went.' },
        ],
      },
      {
        id: 'build',
        title: 'How it works',
        blocks: [
          { type: 'list', items: [
            'Python and FastAPI services',
            'LLMs that extract structured event details from free-form text',
            'Output validation and error handling for when the model gets it wrong',
            'Google Calendar and Microsoft Outlook integrations',
            'Ongoing prompt and parsing refinements',
            'Automated deployment workflows',
          ] },
        ],
      },
      {
        id: 'outcomes',
        title: 'Outcomes',
        blocks: [
          { type: 'stats', items: [
            { value: 200, suffix: '+', label: 'Users' },
            { value: 100, suffix: '+', label: 'Daily scheduling inputs' },
            { value: 90, prefix: '~', suffix: '%', label: 'Parsing accuracy' },
            { value: 6, label: 'Engineers on the team' },
          ] },
        ],
      },
    ],
  },
  {
    slug: 'cied',
    title: 'Connecting Student Innovation With Real Business Problems',
    short: 'CIED',
    kind: 'Consulting · Partnerships',
    categories: ['Business consulting', 'Partnerships', 'Operations', 'Growth'],
    period: null, // TODO: add your dates
    role: 'Program Manager Intern',
    setting: 'Center for Innovation & Entrepreneurial Development (CIED), UCSC',
    summary:
      'I managed a portfolio of business and technology projects that paired student teams with local small businesses.',
    blurb:
      'Managed 60+ projects pairing student teams with local businesses, and redesigned how those projects run.',
    tags: ['Consulting', 'Program operations', 'Partnerships', 'Events'],
    tone: 'sand',
    image: null,
    sections: [
      {
        id: 'background',
        title: 'Background',
        blocks: [
          { type: 'p', text: 'CIED connects UCSC students with local businesses, founders, mentors, and technology projects, so students get practical experience while local organizations get help with real needs.' },
          { type: 'p', text: 'I managed a portfolio of business and technology projects that paired student teams with local businesses. I talked with owners about their challenges and shaped projects around them.' },
        ],
      },
      {
        id: 'consulting',
        title: 'Consulting local businesses',
        blocks: [
          { type: 'list', items: [
            'Worked with 60+ local small businesses',
            'Identified business and operational challenges and did market research',
            'Developed growth recommendations',
            'Supported marketing and customer engagement work',
            'Coordinated website and data analytics projects',
            'Matched each business with the right student team',
          ] },
        ],
      },
      {
        id: 'operations',
        title: 'Redesigning the program',
        blocks: [
          { type: 'p', text: 'I redesigned how projects ran so students had a clearer path from start to finish:' },
          { type: 'list', ordered: true, items: [
            'Initial business outreach',
            'Client onboarding',
            'Project scoping',
            'Development milestones',
            'Deliverable tracking',
            'Stakeholder communication',
          ] },
        ],
      },
      {
        id: 'partnerships',
        title: 'Partnerships, marketing, and events',
        blocks: [
          { type: 'p', text: 'To widen mentorship and entrepreneurship opportunities, I worked with and presented to City of Santa Cruz representatives, UCSC leadership, university board members, alumni, startup founders, investors, and industry mentors.' },
          { type: 'p', text: 'I built marketing for entrepreneurship courses, study-abroad programs, startup pitch competitions, and professional development events, and helped run events through speaker and funding outreach, campaigns, planning, and stakeholder coordination.' },
          { type: 'tools', items: ['ClickUp', 'Google Workspace', 'Tableau', 'Excel', 'Google Sheets', 'Canva'] },
        ],
      },
      {
        id: 'outcomes',
        title: 'Outcomes',
        blocks: [
          { type: 'stats', items: [
            { value: 60, suffix: '+', label: 'Local business partners' },
            { value: 60, suffix: '+', label: 'Business & technology projects' },
            { value: 300, suffix: '+', label: 'Students participating annually' },
            { display: '120 → 200+', label: 'Event attendance' },
          ] },
          { type: 'p', text: 'Local business partners reported improvements in revenue and social media engagement.' },
        ],
      },
    ],
  },
  {
    slug: 'ucsc-blueprint',
    title: 'Scaling a Mission-Driven Technology Organization',
    short: 'UCSC Blueprint',
    kind: 'Leadership · Strategy',
    categories: ['Leadership', 'Partnerships', 'AI adoption', 'Product'],
    period: 'Nov 2024 — Present',
    role: 'President (previously VP of Operations & Software Developer)',
    setting: 'UC Santa Cruz',
    summary:
      'A student-led organization that builds software for nonprofits, and what it has taken to grow it.',
    blurb:
      'President of a ~50-member student organization that builds software for nonprofits.',
    tags: ['Leadership', 'Partnerships', 'Fundraising', 'AI-assisted development'],
    tone: 'sage',
    image: null,
    sections: [
      {
        id: 'background',
        title: 'Background',
        blocks: [
          { type: 'p', text: 'Blueprint is a student-led technology organization that builds software for nonprofits. It exists to put technology to work for social good while giving students real engineering, design, and product experience.' },
          { type: 'p', text: 'As President I lead about 50 members: organizational strategy, recruitment, partnerships, funding, project selection, resource allocation, and making sure products actually ship.' },
          { type: 'stats', items: [
            { value: 50, label: 'Members' },
            { value: 150, suffix: '+', label: 'Applications, up from 100' },
            { value: 4, label: 'Nonprofit projects, up from 3' },
            { value: 4000, prefix: '$', suffix: '+', label: 'Funding secured' },
          ] },
        ],
      },
      {
        id: 'growth',
        title: 'Building capacity to take on more',
        blocks: [
          { type: 'list', items: [
            'Membership applications rose from 100 to 150+',
            'Redesigned recruitment and developer onboarding',
            'Grew the nonprofit project portfolio from three to four projects',
            'Introduced new approaches to give developers more ownership',
          ] },
        ],
      },
      {
        id: 'partnerships',
        title: 'Partnerships and funding',
        blocks: [
          { type: 'list', items: [
            'Sourced 10+ prospective nonprofit partners',
            'Built relationships with 10+ businesses and organizations',
            'Secured $4,000+ in funding through coordinated outreach, delegating work and collaborating with the executive team',
          ] },
        ],
      },
      {
        id: 'product',
        title: 'Product and technology',
        blocks: [
          { type: 'p', text: 'On the product side I evaluate prospective nonprofit partners, work out their operational challenges, translate them into software requirements, support roadmaps and priorities, and coordinate developers, designers, and project managers through delivery.' },
          { type: 'p', text: 'I also introduced AI-assisted development tools and workflows to make developers more productive, reduce friction, and help us support a larger portfolio. I haven’t measured the productivity impact yet, so I’m not claiming one.' },
        ],
      },
      {
        id: 'summit',
        title: 'Tech for Social Good Summit',
        blocks: [
          { type: 'p', text: 'I helped lead an event that brought nonprofit organizations, student developers, and industry professionals together.' },
          { type: 'stats', items: [
            { value: 100, suffix: '+', label: 'Attendees' },
            { value: 3, label: 'Nonprofit organizations' },
            { value: 3, label: 'Speakers' },
          ] },
        ],
      },
    ],
  },
]

// Marketing visuals for the THub case study. Names are real campaigns;
// artwork is placeholder until you add photos / designs via `image`.
export const gallery = [
  { title: 'Biscoff Cloud', caption: 'Seasonal beverage', tone: 'sand' },
  { title: 'Tiramisu Latte', caption: 'Seasonal beverage', tone: 'clay' },
  { title: 'Brown Butter Maple Latte', caption: 'Seasonal beverage', tone: 'ink' },
  { title: 'Pumpkin Cream Chai', caption: 'Seasonal beverage', tone: 'clay' },
  { title: 'Peppermint Swirl', caption: 'Seasonal beverage', tone: 'sage' },
  { title: 'Coco Mallow', caption: 'Seasonal beverage', tone: 'sand' },
  { title: 'Peppermint Mocha Frappe', caption: 'Seasonal beverage', tone: 'ink' },
]

// ─── Secondary projects ──────────────────────────────────────────────────────
export const moreProjects = [
  {
    title: 'VoteSmart',
    meta: 'April 2025 · Civic technology',
    badge: '1st place at CruzHacks, 67 teams',
    body: 'An AI-powered platform that makes ballot measures easier to understand. Summaries came out about 60% shorter while preserving about 95% of the factual information.',
    stack: ['AI', 'Product development', 'Civic tech'],
  },
  {
    title: 'Pennywise',
    meta: 'January 2026 · Fintech & AI',
    badge: null,
    body: 'An AI-powered financial education platform with user profiling, personalized topic recommendations, adaptive learning pathways, learning dashboards, and progress tracking.',
    stack: ['Python', 'FastAPI', 'React', 'Supabase', 'Gemini API'],
  },
]

// ─── Professional timeline (newest first) ────────────────────────────────────
export const experience = [
  { org: 'Sandia National Laboratories', role: 'Software Engineering Intern', detail: 'Supporting enterprise security and physical access-control applications; modernizing and maintaining enterprise software.', period: 'Oct 2026 — Present' },
  { org: 'Federal Bureau of Investigation', role: 'AI Research Intern', detail: 'Research on digital forensics and the identification of AI-generated imagery. Quantico, Virginia.', period: 'Jun — Aug 2026' },
  { org: 'Docusign', role: 'Software Engineering Intern', detail: 'C#/.NET microservices and REST APIs supporting trial-to-paid subscription conversion. San Francisco.', period: 'Jun — Aug 2025' },
  { org: 'SlugAI', role: 'Software Developer & Project Lead', detail: 'Led the six-person team behind Calendarize.', period: 'Jan — Jun 2025', slug: 'calendarize' },
  { org: 'UCSC Blueprint', role: 'President', detail: 'Leads a ~50-member student organization building software for nonprofits.', period: 'Nov 2024 — Present', slug: 'ucsc-blueprint' },
  { org: 'CIED, UC Santa Cruz', role: 'Program Manager Intern', detail: 'Managed business and technology projects for 60+ local small businesses.', period: 'UC Santa Cruz', slug: 'cied' },
  { org: 'THub Cafe', role: 'Strategy & Operations Lead', detail: 'Strategy, product, marketing, finance, and operations for a family-owned café.', period: '2022 — Present', slug: 'thub-cafe' },
]
