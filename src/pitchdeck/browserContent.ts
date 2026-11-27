/**
 * Browser pitch deck copy — cloned from Business.
 * Forked from the Health / Prosper deck — update this file for the Browser deck.
 */

/** @deprecated Prefer BUSINESS_* names as this deck diverges from Health. */

export const PROSPER_META = {
  program: 'Prosper HealthTech Accelerator — Spring 2027',
  company: 'The AI Web Company',
  site: 'theaiwebcompany.com',
  founder: 'La Terrance “Terry” French',
  founderRole: 'Founder & CEO',
  deckPdf: '/corporate/AIWEB-Prosper-Deck-DRAFT-2026-10-20.pdf',
  summaryPdf: '/corporate/AIWEB-Executive-Summary-Prosper-DRAFT-2026-10-20.pdf',
} as const;

export const PROSPER_PHONE_EXAMPLE = {
  title: 'Example AI Phone Number',
  areaCodeLabel: 'Area code',
  areaCode: 'AI',
  numberLabel: 'Number',
  number: '123-456-789-000',
} as const;

export const PROSPER_PRODUCT_LOOP = {
  send: {
    label: 'Find',
    src: '/corporate/browser/aiweb-business-discover-phone.png',
    alt: 'AIWEB Phone discover view — Find businesses near me with local business listings.',
  },
  receive: {
    label: 'Inbox',
    src: '/corporate/browser/aiweb-business-inbox-phone.png',
    alt: 'AIWEB Phone inbox with messages from local businesses.',
    backdrop: {
      src: '/corporate/browser/aiweb-business-calling-card.png',
      alt: 'Your business calling card with AI Number and Message, Call, Video actions.',
    },
  },
} as const;

const PROSPER_PRODUCT_SLIDE_BODY = {
  note: 'Live today: AIWEB Call is an accepted plugin on Chat GPT.',
  noteIcon: {
    id: 'chatgpt',
    label: 'Chat GPT',
    src: '/images/promo/chatgpt-mark.png',
  },
  compatible: [
    { id: 'claude', label: 'Claude', src: '/images/promo/claude-mark.png' },
    { id: 'gemini', label: 'Gemini', src: '/images/promo/gemini-mark.png' },
    { id: 'grok', label: 'Grok', src: '/images/demo/workers/grok.png' },
    { id: 'muse', label: 'Muse', src: '/images/promo/muse-mark.png' },
    { id: 'web', label: 'Web', src: '/images/promo/web-mark.svg' },
  ],
} as const;

export const PROSPER_DECK_SLIDES = [
  {
    id: 'cover',
    section: 'Cover',
    headline: 'Super Practical',
    tagline: 'Solutions for the agentic web every business needs.',
    loop: PROSPER_PRODUCT_LOOP,
    coverSend: {
      src: '/corporate/browser/aiweb-browser-discover-macbook.png',
      alt: 'MacBook showing AIWEB Browser with AIWEB Phone dialer open beside a chat workspace.',
    },
    coverBackdrop: {
      src: '/corporate/browser/aiweb-browser-hits-dashboard.png',
      alt: 'HITS dashboard — Human & Intelligent Traffic Signals over time.',
    },
    coverReceive: null,
    partners: [
      {
        id: 'google',
        label: 'Google for Startups',
        src: '/images/promo/google-for-startups.png',
      },
      {
        id: 'fi',
        label: 'Founder Institute',
        src: '/images/promo/founder-institute.png',
      },
    ],
    stage: 'Pre-Seed',
  },
  {
    id: 'founder',
    section: 'The Founder',
    title: 'Founder',
    lede: 'Military communications → IT Guy → Healthcare IT SMB → AI Startup Founder → Government HIT consultant → Launching AIWEB Company',
    name: 'La Terrance D. French “Terry”',
    role: 'Founder & CEO',
    company: 'The AIWEB Company',
    headshot: {
      src: '/corporate/browser/aiweb-business-founder.jpg',
      alt: 'La Terrance “Terry” French, Founder & CEO of The AIWEB Company.',
    },
    portrait: {
      src: '/corporate/terry-french.jpg',
      alt: 'La Terrance “Terry” French speaking at a podium.',
      note: 'Speaking at UTSA School of Data Science Scooter Lab (2026)',
    },
    highlights: [
      {
        icon: 'tech',
        text: '20+ years in information technology, communications, and digital infrastructure.',
      },
      {
        icon: 'military',
        text: 'Former U.S. Army Signal Corps (25U)',
      },
      {
        icon: 'health',
        text: 'SMB healthcare IT at VA hospital, City of San Antonio IT consultant',
      },
      {
        icon: 'venture',
        text: 'Worked on the frontlines of several Fortune 500 companies to understand the problem.',
      },
      {
        icon: 'build',
        text: 'Currently building the AIWEB Company',
      },
      {
        icon: 'art',
        text: 'Professional Artist. Multidisciplinary, Holland oil on canvas, art+technology. Most recent exhibit Fall 2024.',
      },
    ],
    quote: {
      text: 'This is how I save the world.',
      by: 'Terry French, Founder & CEO',
    },
    employers: [
      {
        id: 'army',
        label: 'U.S. Army',
        src: '/images/promo/employer-logos/us-army.webp',
      },
      {
        id: '7eleven',
        label: '7-Eleven',
        src: '/images/promo/employer-logos/7-eleven.webp',
      },
      {
        id: 'papa-johns',
        label: "Papa John's",
        src: '/images/promo/employer-logos/papa-johns.png?v=2',
      },
      {
        id: 'amazon',
        label: 'Amazon',
        src: '/images/promo/employer-logos/amazon.jpg',
      },
      {
        id: 'vista',
        label: 'VISTA International Operations',
        src: '/images/promo/employer-logos/vista.jpg',
      },
      {
        id: 'metro-health',
        label: 'City of San Antonio Metro Health',
        src: '/images/promo/employer-logos/metro-health.png',
      },
      {
        id: 'va',
        label: 'U.S. Department of Veterans Affairs',
        src: '/images/promo/employer-logos/va.png',
      },
      {
        id: 'founder-institute',
        label: 'Founder Institute',
        src: '/images/promo/founder-institute.png',
      },
    ],
  },
  {
    id: 'problem',
    section: 'The Problem',
    title: 'The problem',
    layout: 'business',
    headline: 'The Diffusion Gap',
    headlineAccent: '',
    lede: 'AI capabilities are being created faster than they’re spreading through the market. As foundation models advance faster than companies can adopt them, the opportunity for application-layer businesses grows.',
    ledeAttribution: 'Sequoia partner Pat Grady, during the AI Ascent 2026 keynote.',
    prompt: 'Who should I buy from?',
    metrics: ['Visibility', 'Accuracy', 'Contact'],
  },
  {
    id: 'solution',
    section: 'The Solution',
    title: 'The solution',
    layout: 'business',
    headlineBefore: '',
    headlineAccent: 'Super',
    headlineAfter: ' Practical',
    number: null,
    lede: 'AIWEB closes the diffusion gap by making AI super practical for businesses.',
    ledePoints: [
      {
        icon: 'browser',
        text: 'AIWEB Browser — Google Chrome for AI.',
      },
      {
        icon: 'hits',
        text: 'HITS — Google Analytics for AI.',
      },
    ],
    note: PROSPER_PRODUCT_SLIDE_BODY.note,
    noteIcon: PROSPER_PRODUCT_SLIDE_BODY.noteIcon,
    statusNotes: [
      {
        text: 'Microsoft — Browser under diligence review.',
        tone: 'microsoft',
        icon: {
          id: 'microsoft',
          label: 'Microsoft',
          src: '/images/promo/microsoft-mark.svg',
        },
      },
    ],
    compatible: PROSPER_PRODUCT_SLIDE_BODY.compatible,
    visual: {
      src: '/corporate/browser/aiweb-browser-solution-macbook.png',
      alt: 'MacBook showing AIWEB Browser with AIWEB Phone dialer open beside a chat workspace.',
      kind: 'laptop',
      label: 'AI Web Browser',
      labelIcon: 'browser',
    },
  },
  {
    id: 'product',
    section: 'The Product',
    title: 'The Product',
    layout: 'business',
    headlineBefore: '',
    headlineAccent: '',
    headlineAfter: '',
    number: null,
    lede: '',
    ledePoints: [
      {
        icon: 'hits',
        text: 'HITS — Google Analytics for AI.',
        definition: {
          term: 'HITS',
          pos: 'noun',
          body: 'Human and Intelligence Traffic Signals — analytics for the AI web, measuring how people, search engines, and AI agents find and visit a business’s pages.',
        },
      },
    ],
    note: '',
    visual: {
      src: '/corporate/browser/aiweb-browser-hits-macbook.png',
      alt: 'MacBook showing HITS — Human & Intelligent Traffic Signals dashboard over time.',
      kind: 'laptop',
    },
  },
  {
    id: 'howitworks',
    section: 'How it works',
    title: 'How it works',
    diagram: {
      kind: 'loop',
      center: {
        title: 'AIWEB',
        subtitle: 'Super practical AI',
      },
      steps: [
        {
          id: 'open',
          title: 'Open AIWEB Browser',
          detail: 'Start with a familiar browser.',
          icon: {
            src: '/corporate/browser/aiweb-browser-hiw-open-icon.png',
            alt: 'MacBook showing AIWEB Browser with AIWEB Phone dialer.',
          },
        },
        {
          id: 'publish',
          title: 'Create + publish',
          detail: 'an AIWEB Page. Tell people and AI what you offer.',
          icon: {
            src: '/images/promo/browser-window-mark-check.svg',
            alt: 'Browser window with green check.',
          },
        },
        {
          id: 'discover',
          title: 'People + AI agents find it',
          detail: 'HITS track activity. AIWEB Phone receives calls.',
          signals: ['Human', 'AI', 'Search', 'Page signals'],
          icon: {
            src: '/corporate/browser/aiweb-browser-hiw-hits-icon.png',
            alt: 'MacBook showing HITS dashboard.',
          },
        },
        {
          id: 'review',
          title: 'Review + improve',
          detail: 'Use HITS to see what’s happening. Update this page or publish another.',
          icon: {
            src: '/images/promo/browser-window-mark-plus.svg',
            alt: 'Browser window with plus.',
          },
        },
      ],
    },
  },
  {
    id: 'competition',
    section: 'Competitive Landscape',
    title: 'The Competitive Landscape (Healthcare example)',
    channels: [
      { id: 'chatgpt', label: 'Chat GPT', src: '/images/demo/workers/chatgpt.png' },
      { id: 'claude', label: 'Claude', src: '/images/promo/claude-mark.png' },
      { id: 'gemini', label: 'Gemini', src: '/images/promo/gemini-mark.png' },
      { id: 'grok', label: 'Grok', src: '/images/demo/workers/grok.png' },
      { id: 'muse', label: 'Muse', src: '/images/promo/muse-mark.png' },
      { id: 'web', label: 'Web', src: '/images/promo/web-mark.svg' },
    ],
    categories: [
      {
        name: 'Patient-facing search & discovery',
        competitors: [
          { id: 'zocdoc', label: 'Zocdoc', src: '/images/promo/competitors/zocdoc.png' },
          { id: 'healthgrades', label: 'Healthgrades', src: '/images/promo/competitors/healthgrades.png' },
          { id: 'google', label: 'Google', src: '/images/promo/competitors/google.png' },
          { id: 'solv', label: 'Solv', src: '/images/promo/competitors/solv.png' },
        ],
        // Practice-controlled endpoint across assistants / open web — not their model.
        reach: [false, false, false, false, false, true],
      },
      {
        name: 'Provider search infrastructure',
        competitors: [
          { id: 'kyruus', label: 'Kyruus Health', src: '/images/promo/competitors/kyruus.png' },
        ],
        reach: [false, false, false, false, false, false],
      },
      {
        name: 'EHR-native gateways',
        competitors: [
          { id: 'mychart', label: 'Epic MyChart', src: '/images/promo/competitors/mychart.png' },
          { id: 'oracle', label: 'Oracle Health', src: '/images/promo/competitors/oracle.png' },
          { id: 'athenahealth', label: 'athenahealth', src: '/images/promo/competitors/athenahealth.png' },
        ],
        reach: [false, false, false, false, false, true],
      },
      {
        name: 'Patient engagement platforms',
        competitors: [
          { id: 'luma', label: 'Luma Health', src: '/images/promo/competitors/luma.png' },
          { id: 'artera', label: 'Artera', src: '/images/promo/competitors/artera.png' },
          { id: 'phreesia', label: 'Phreesia', src: '/images/promo/competitors/phreesia.png' },
        ],
        reach: [false, false, false, false, false, true],
      },
      {
        name: 'AI voice patient interface',
        competitors: [
          { id: 'assort', label: 'Assort Health', src: '/images/promo/competitors/assort.png' },
        ],
        reach: [false, false, false, false, false, false],
      },
      {
        name: 'Provider-facing productivity, marketing & communication',
        competitors: [
          { id: 'aiweb', label: 'AIWEB', src: '/images/promo/aiweb-call-mark.png' },
        ],
        reach: [true, true, true, true, true, true],
      },
    ],
    objection: {
      question: 'Why wouldn’t Zocdoc, Epic, or Google simply add this feature?',
      observations: [
        {
          label: 'Google — Discovery',
          text: 'Strong at helping users find information and services, primarily inside Google’s ecosystem — including growing agentic search and actions.',
        },
        {
          label: 'Zocdoc - Browser directory',
          text: 'Connects patients with providers for appointments, reminders, and patient communications. Core model: find and book care.',
        },
        {
          label: 'Epic — Patient relationships',
          text: 'MyChart supports discovery, scheduling, and communication inside participating organizations. Strength: EHR-integrated relationships.',
        },
      ],
    },
  },
  {
    id: 'whynow',
    section: 'Why Now?',
    title: 'When was the last time you looked for a doctor?',
    subhead: 'Did you search Google, ask a friend, or ask AI?',
    stat: {
      value: '47%',
      text: 'of surveyed U.S. patients have used AI to research or find a healthcare provider.',
      trend: 'Up from 31% in 2025.',
    },
    photo: {
      src: '/corporate/aiweb-why-now-patient-phone.png',
      alt: 'A patient at home researches care on a smartphone.',
    },
    close: 'Patients are changing how they find care. But AI capabilities are being created faster than healthcare companies can adopt them.',
    source: {
      label: 'Source: rater8, 2026 Patient Choice Report (n=992).',
      href: 'https://rater8.com/2026-patient-choice-report/',
    },
  },
  {
    id: 'market',
    section: 'Market',
    title: 'Market',
    lede: 'A flat subscription for the practice’s line into every AI assistant — not a per-lead tax on patients.',
    layers: [
      {
        tier: 'TAM',
        value: '$48B',
        label: 'US patient acquisition & digital front door',
        detail:
          'What healthcare organizations spend to be found and contacted — search, listings, engagement platforms, and call centers.',
      },
      {
        tier: 'SAM',
        value: '$6.2B',
        label: 'Independent dental, vision & specialty',
        detail:
          'Practices that buy discovery and front-desk tools without an enterprise EHR-owned channel into AI assistants.',
      },
      {
        tier: 'SOM',
        value: '$2B',
        label: 'Beachhead ARR at Business ARPU',
        detail:
          '~333,000 US practices × $500/mo × 12 = $2B ARR — the first wave AIWEB for Health can reach as patients start care in chat.',
      },
    ],
    note: 'This is a market projection for the Healthcare Agentic Productivity Industry.',
  },
  {
    id: 'model',
    section: 'Revenue Model',
    title: 'Revenue model',
    lede: 'Businesses pay to publish calling cards and be discovered across AI assistants and the web.',
    plans: [
      {
        id: 'phone',
        name: 'Phone',
        price: '$4.99/mo',
        audience: 'Your number on the AIWEB',
        badge: 'Beta launch',
        recommended: false,
        features: [
          'AIWEB Browser',
          'AI Web Phone Number (AI-###-###-###-###)',
          'Limited voice and text',
          'Limited Cloud Storage',
          'aiWh credits — 1,000 daily cap before cooldown',
        ],
      },
      {
        id: 'individual',
        name: 'Individual',
        price: '$100/mo',
        audience: 'For small business individuals',
        recommended: false,
        features: [
          'AIWEB Browser',
          'AI Web Phone Number (AI-###-###-###-###)',
          'Unlimited voice and text',
          'Cloud Storage',
          'aiWh credits — 5,000 daily cap before cooldown',
        ],
      },
      {
        id: 'business',
        name: 'Business',
        price: '$500/mo',
        audience: 'For agencies or teams that work for the practice',
        recommended: true,
        features: [
          'AIWEB Browser',
          'AI Web Phone Number (AI-###-###-###-###)',
          'Unlimited voice and text',
          'Cloud Storage',
          'aiWh credits — 10,000 daily cap before cooldown',
        ],
      },
    ],
    note: 'AIWEB Phone is $4.99/mo at beta launch. Businesses pay to publish verified calling cards so they can be discovered and contacted.',
  },
  {
    id: 'roadmap',
    section: 'Traction & Roadmap',
    title: 'Building Super Practical Solutions for the Agentic Web',
    lede: 'Build the network, verify practices, establish trust controls, then scale.',
    traction: {
      label: 'Traction',
      summary: {
        label: 'HITS total',
        value: '470,353',
        detail: '',
      },
      nodes: [
        {
          id: 'q1',
          when: 'Q1 · 2026',
          current: false,
          points: ['Build AIWEB network + HITS instrumentation'],
        },
        {
          id: 'q2',
          when: 'Q2 · 2026',
          current: false,
          points: ['HITS history begins · Jun 19'],
        },
        {
          id: 'q3',
          when: 'Q3 · 2026',
          current: false,
          points: ['HITS scale across pages, crawlers, and agents'],
        },
        {
          id: 'q4',
          when: 'Q4 · 2026',
          current: true,
          points: [
            'Oct · AIWEB Call accepted as ChatGPT plugin',
            'Microsoft Browser under diligence review',
            'Nov 27 · 470,353 total HITS',
          ],
        },
      ],
    },
    phases: [
      {
        id: 'prove',
        when: 'Q4 · 2026',
        number: 'Q4',
        title: 'Prove VoAI',
        focus: 'Network + security',
        status: 'Live product / fixes in progress',
        current: true,
        points: [
          'Find, Call, receipt & Mail',
          'Close critical access, MCP abuse and secrets gaps',
        ],
      },
      {
        id: 'verify',
        when: 'Q1 · 2027',
        number: 'Q1',
        title: 'San Antonio Venture Expo',
        focus: 'Host expo',
        status: 'Planned',
        current: false,
        points: [
          'AI Activate various local SMB',
          'www.saventureexpo.com',
        ],
      },
      {
        id: 'validate',
        when: 'Q2 · 2027',
        number: 'Q2',
        title: 'Validate healthcare',
        focus: 'Nonclinical inquiries only',
        status: 'Target',
        current: false,
        points: [
          '3–5 administrative practice pilots',
          'Test $100 Individual / $500 Business pricing',
        ],
      },
      {
        id: 'scale',
        when: 'Q3 · 2027',
        number: 'Q3',
        title: 'Scale the network',
        focus: 'Metro-by-metro',
        status: 'Long-term goal',
        current: false,
        points: [
          'Expand verified practice coverage',
          'Pursue SOC 2 audit; HIPAA track only if funded and required',
        ],
      },
    ],
    trustGates: {
      label: 'Trust gates',
      path: [
        'Security + privacy controls',
        'SOC 2 Type I / II readiness + independent audit',
        'HIPAA-capable track before any PHI',
      ],
      disclaimer:
        'No SOC 2 attestation or HIPAA compliance is claimed; HIPAA depends on a separate legal, technical and funding decision.',
    },
  },
  {
    id: 'useoffunds',
    section: 'Use of Funds',
    title: 'Use of funds',
    lede: 'We plan to use a portion of the raise to test whether in-person demos and onboarding can reliably turn small businesses into paying AIWEB Phone customers.',
    estimate: {
      value: '$92,981',
      label: 'Estimate Cost',
      sublabel: 'Multi-city partnership package under negotiation',
      detail: '19 Small Business Expo events in 2027 · all over America',
    },
    note: 'We’ll pilot selected stops and measure activation, paid conversion, and retention before committing to a wider rollout.',
    timelineLabel: '2027 Small Business Expo Schedule',
    timelineUrl: 'https://www.thesmallbusinessexpo.com/',
    events: [
      { id: 'orlando', city: 'Orlando', date: '3/2/27' },
      { id: 'miami', city: 'Miami', date: '3/9/27' },
      { id: 'charlotte', city: 'Charlotte', date: '3/24/27' },
      { id: 'dc', city: 'Washington, DC', date: '4/7/27' },
      { id: 'nyc-spring', city: 'New York City (Spring)', date: '4/29/27' },
      { id: 'philadelphia', city: 'Philadelphia', date: '5/19/27' },
      { id: 'boston', city: 'Boston', date: '6/1/27' },
      { id: 'chicago', city: 'Chicago', date: '6/10/27' },
      { id: 'san-francisco', city: 'San Francisco', date: '6/23/27' },
      { id: 'seattle', city: 'Seattle', date: '8/25/27' },
      { id: 'san-diego', city: 'San Diego', date: '9/10/27' },
      { id: 'las-vegas', city: 'Las Vegas', date: '9/16/27' },
      { id: 'phoenix', city: 'Phoenix', date: '9/29/27' },
      { id: 'nyc-fall', city: 'New York City (Fall)', date: '10/14/27' },
      { id: 'los-angeles', city: 'Los Angeles', date: '10/28/27' },
      { id: 'dallas', city: 'Dallas', date: '11/9/27' },
      { id: 'san-antonio-austin', city: 'San Antonio-Austin', date: '11/16/27' },
      { id: 'houston', city: 'Houston', date: '12/1/27' },
      { id: 'atlanta', city: 'Atlanta', date: '12/16/27' },
    ],
  },
  {
    id: 'contact',
    section: 'Contact',
    title: 'Contact',
    logo: {
      src: '/images/promo/aiweb-logo-black.png',
      alt: 'aiweb',
    },
    company: PROSPER_META.company,
    site: PROSPER_META.site,
    email: 'support@theaiwebcompany.com',
    founder: `${PROSPER_META.founder}, ${PROSPER_META.founderRole}`,
    socials: [
      {
        id: 'x',
        label: 'X',
        handle: '@theaiwebcompany',
        href: 'https://x.com/theaiwebcompany',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'The AI Web Company',
        href: 'https://www.linkedin.com/company/the-ai-web-company',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@theaiwebcompany',
        href: 'https://www.instagram.com/theaiwebcompany',
      },
      {
        id: 'youtube',
        label: 'YouTube',
        handle: '@theaiwebcompany',
        href: 'https://www.youtube.com/@theaiwebcompany',
      },
    ],
  },
] as const;

export const PROSPER_EXEC_SUMMARY = {
  title: 'Executive Summary',
  subtitle: PROSPER_META.program,
  paragraphs: [
    'Patients now start their search for care inside AI assistants — asking Chat GPT, Claude, or Gemini who to see, who is taking new patients, and how to reach them. Healthcare organizations have no direct line into that conversation. They guess: paying agencies and visibility retainers, maintaining listings channel by channel, and losing inquiries to phone tag, web forms, and stale insurance directories. Administrative bottlenecks are where patient access goes to die.',
    'AIWEB is the communications network for the AI era: a public directory of verified organizational pages that AI assistants can read, and a mailbox that lets any person, from any assistant or the open web, start a direct conversation with the organization — no app to install, no per-lead fee, one persistent thread with a receipt. The assistants are the phones. The AI web pages are the numbers. The AI Web is the network that makes them ring. The product is live, not a concept: AIWEB Call is an accepted plugin on Chat GPT; the same directory and two-way messaging were demonstrated across assistants on October 20, 2026, and the network’s first organic healthcare inquiry — from a clinic seeking administrative FAQ and appointment communication — arrived on October 2, before healthcare was a target market.',
    'The founder has worked this problem from inside the building. La Terrance “Terry” French studied biology on a pre-med track, then worked at the Audie L. Murphy VA Hospital in San Antonio as a patient escort in nursing services (2016–2017) and volunteered 1,200+ hours there, before founding and operating Life Over Ethernet Technologies LLC (Seibertronics, 2017–2020), a healthcare IT company that served the same hospital under federal contract. An Army Signal Corps veteran (25U) with two decades in IT, he has since built the AIWEB network — roughly one million lines of code, largely solo — including its directory, calling, mail, and measurement systems.',
    'The healthcare opportunity is the front door: make independent practices — dental, vision, and small specialty first — discoverable and directly reachable from AI assistants for general and administrative inquiries, with clinical communication explicitly out of scope until a HIPAA-ready architecture, business associate agreements, and partner-validated workflows exist. AIWEB complements the systems practices already run (scheduling, intake, EHR); it does not replace them. Incumbents validate the direction — Zocdoc’s 2026 Care Access Network syndicates booking into Gemini and Amazon — while leaving the open, conversation-first endpoint unbuilt: Zocdoc sells bookings per patient; front-desk agent companies automate channels a practice already owns. Nobody sells the practice its own line into every assistant.',
    'The business model is deliberately simple: listings are free, messaging is free, and organizations pay a flat mailbox subscription (currently $19.99–$500/month by tier). We do not sell patients as leads. The company is pre-revenue, with free users on the live network and a $500,000 pre-seed raise as the current target.',
    'Prosper HealthTech is the right place to test the vertical: five teams, healthcare partners who can validate a front-door pilot’s scope, and a Birmingham ecosystem anchored by UAB. Our program objectives: (1) launch scoped discovery-and-inquiry pilots with three to five partner practices; (2) define, with compliance guidance, the HIPAA-ready tier of the network; (3) convert pilots into the company’s first paying healthcare customers. We are not a healthcare company asking permission to enter technology. We are a communications network whose founder started in a hospital — asking to be introduced to the industry he came from.',
  ],
} as const;
