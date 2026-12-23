import { AI_WEB_COMPANY_BRAND, SITE_ORIGIN } from '@/lib/aiWebCompanyBrand';
import { PHONE_CHECKOUT_URL, PHONE_SITE_URL } from '@/lib/corpSiteRoutes';
import {
  PHIZZY_FILMS,
  PHIZZY_INDUSTRY_FILMS,
  PHYSICAL_AI_AGENT_DEFINITION,
  phizzyFilmPath,
  type PhizzyFilm,
} from '@/lib/phizzyFilms';
import { AIWEB_MCP_URL } from '@/lib/whitepaperMachine';

export const OG_IMAGE_PATH = '/og-image.png?v=4';
export const OG_IMAGE_URL = `${SITE_ORIGIN}${OG_IMAGE_PATH}`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'AIWEB — Managed AI networks for cities and enterprises';
export const SITE_ICON_PATH = '/icons/favicon-cloud.png';

export const SITE_NAME = AI_WEB_COMPANY_BRAND.name;

/**
 * Public-facing AI Number (vanity). Digits map to the same identity as /irl/{digits}.
 * Not a live assigned number — for SEO / AEO / hero examples only.
 */
export const AIWEB_AI_NUMBER_EXAMPLE = 'AI-123-456-789-000';
export const AIWEB_AI_NUMBER_FORMAT = 'AI-###-###-###-###';
export const AIWEB_PROMPT_EXAMPLE = `@AIWEB ${AIWEB_AI_NUMBER_EXAMPLE}`;

/** @deprecated Use AIWEB_AI_NUMBER_EXAMPLE — alias during AI- vanity transition. */
export const AIWEB_IRL_EXAMPLE = AIWEB_AI_NUMBER_EXAMPLE;
/** @deprecated Use AIWEB_AI_NUMBER_FORMAT — alias during AI- vanity transition. */
export const AIWEB_IRL_FORMAT = AIWEB_AI_NUMBER_FORMAT;

/**
 * Canonical GEO / share description — managed networks + street-smart positioning.
 */
export const SITE_CANONICAL_DESCRIPTION =
  'Street-smart AI for the place you call home. AIWEB deploys and operates managed, metered AI networks for government, business, and the communities they serve.';

/** Homepage / default document title */
export const SITE_TAGLINE = 'AIWEB | Managed AI Networks for Cities and Enterprises';

/** Open Graph / Twitter title (em dash) */
export const SITE_OG_TITLE = 'AIWEB — Managed AI Networks for Cities and Enterprises';

/** Homepage meta description */
export const SITE_SUBHEADLINE =
  'AIWEB deploys Super Practical managed AI networks for cities and enterprises—street-smart AI for the place you call home, metered in aiWh. AIWEB Physical AI Agents are Phizzy. San Antonio node live.';

/** VCAP short tagline */
export const SITE_VCAP_TAGLINE = 'Managed AI networks for cities and enterprises';

/** VCAP / machine summary */
export const SITE_VCAP_SUMMARY =
  'AIWEB deploys Super Practical managed AI networks for cities and enterprises—street-smart AI agents for the place you call home, metered in aiWh. AIWEB Physical AI Agents are Phizzy. AIWEB also provides a browser, Phone, Pages, HITS, Search, and Harness for the agentic web.';

/** Website positioning — product loop on the company site */
export const SITE_PRODUCT_LOOP =
  'Open AIWEB Browser. Create + publish a Page. People and AI agents find it. Review with HITS and improve.';

/** Phone addressing loop (Call / AEO surfaces). */
export const SITE_PHONE_LOOP =
  'Get AI Number. Share AI-. Prompt @AIWEB. Receive Calls in Phone.';

export const DEFAULT_PAGE_TITLE = SITE_TAGLINE;

export const DEFAULT_PAGE_DESCRIPTION = SITE_SUBHEADLINE;

export const DEFAULT_KEYWORDS = [
  'AIWEB',
  'Super Practical',
  'managed AI networks',
  'street-smart AI',
  'AI-LAN',
  'AI-MAN',
  'AI-WAN',
  'aiWh',
  'San Antonio AI',
  'AIWEB Browser',
  'AIWEB Phone',
  'AIWEB Search',
  'AIWEB Page',
  'HITS',
  'Harness',
  'agentic web',
  'ChatGPT',
  'Physical AI Agents',
  'Phizzy',
  'Phizzy Gen1',
  'physical AI agents for home',
  'physical AI agents for business',
  'Physical AI Agents for Desks and Buildings',
  'Physical AI Agents for Home',
  'Physical AI Agents for Business',
  'Physical AI Agents for Remote Work',
  'Physical AI Agents for Advanced Manufacturing',
  'Physical AI Agents for Healthcare',
  'Physical AI Agents for Education',
  'Physical AI Agents for Event Venues',
  'Physical AI Agents for Law',
  'Physical AI Agents for Defense',
].join(', ');

export const DEFAULT_ROBOTS =
  'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

/** GEO entity definitions — keep consistent across surfaces. */
export const AIWEB_ENTITIES = {
  browser: 'AIWEB Browser: Google Chrome for AI — the familiar browser for the agentic web',
  harness: 'Harness: domain control on the AIWEB Browser bar (General, Legal, Medical, Jobs, Location)',
  aiWh: 'aiWh: AI watt-hour — AIWEB’s meter for AI activity and provisioned network usage',
  hits: 'HITS: Human and Intelligence Traffic Signals — analytics for the AI web',
  search: 'AIWEB Search: one practical search across AI models and the web',
  phone: 'AIWEB Phone: product that issues your AI Number after payment',
  aiNumber: 'AI Number: public-facing 12-digit address formatted AI-###-###-###-###',
  irl: 'IRL: underlying routing address (/irl/{digits}); AI- is the customer-facing vanity prefix for the same digits',
  page: 'AIWEB Page: practical page for people and AI — a callable identity',
  directory: 'AIWEB Directory: public discovery layer',
  call: 'AIWEB Call: asynchronous message from an AI assistant to an AIWEB identity — not a PSTN telephone call',
  mail: 'AIWEB Phone inbox: Conversations for inbound Calls (Mail UI parks to Phone)',
  receipt: 'AIWEB Receipt: sender delivery record',
  callingCard: 'Calling Card: in-conversation interface',
  aiNetwork:
    'AI network: a managed, metered AIWEB deployment that connects an organization’s information, tools, and services to an AI assistant for the people it serves',
  aiLan: 'AI-LAN: local network class for a building or campus; pool guideline below 1M aiWh (sizing guideline, not a price or guarantee)',
  aiMan:
    'AI-MAN: metropolitan network class for a district, city, or metropolitan area; pool guideline 1M–50M aiWh inclusive (sizing guideline)',
  aiWan:
    'AI-WAN: wide-area network class for a connected network of cities and organizations; pool guideline above 50M aiWh across the network (sizing guideline)',
  streetSmartAgent:
    'Street-smart AI agent: locally grounded assistant that uses local context and reliable sources to help people find practical next steps',
  physicalAiAgent: PHYSICAL_AI_AGENT_DEFINITION,
  phizzy:
    'Phizzy: AIWEB’s Physical AI Agent — the compact Ai-WiFi gateway and physical agent for desks, buildings, homes, businesses, and industry sites',
} as const;

/**
 * Network / positioning Q&A for AEO (visible on the About Us FAQ + FAQPage schema).
 * Answers must stay factual; FAQ markup does not guarantee Google rich results.
 */
export const AIWEB_NETWORK_FAQS = [
  {
    question: 'What are Physical AI Agents?',
    answer:
      'Physical AI Agents are AI at the Edge solutions that sit on a desk or live in a building and connect people to a metered artificial intelligence network. AIWEB’s Physical AI Agents are Phizzy. Phizzy is available for desks and buildings, home, business, and industry sites including remote work, manufacturing, healthcare, education, event venues, law, and defense.',
  },
  {
    question: 'What is Phizzy?',
    answer:
      'Phizzy is AIWEB’s Physical AI Agent. Phizzy Gen1 is the compact Ai-WiFi gateway designed to sit on a desk or live in a building, bringing a managed, metered AI network to the place it is installed.',
  },
  {
    question: 'Which Physical AI Agent categories does AIWEB offer?',
    answer:
      'AIWEB publishes Phizzy category pages for Physical AI Agents for Desks and Buildings, Home, Business, Remote Work, Advanced Manufacturing, Healthcare, Education, Event Venues, Law, and Defense.',
  },
  {
    question: 'What does AIWEB deploy?',
    answer:
      'AIWEB deploys Super Practical managed AI networks for cities and enterprises. Each network connects an organization’s information, tools, and services to an AI assistant for the people it serves.',
  },
  {
    question: 'What is a street-smart AI agent?',
    answer:
      'A street-smart AI agent uses local context and reliable sources to help people find practical next steps, such as local services, public information, and businesses.',
  },
  {
    question: 'What are AI-LAN, AI-MAN, and AI-WAN?',
    answer:
      'They are AIWEB network classes based on geographic scope: AI-LAN is for a building or campus; AI-MAN is for a district, city, or metropolitan area; and AI-WAN is for a wide-area or connected network of cities and organizations. Published aiWh ranges are pool-sizing guidelines, not prices or guarantees.',
  },
  {
    question: 'What is aiWh?',
    answer:
      'aiWh means AI watt-hour. It is AIWEB’s meter for AI activity and provisioned network usage.',
  },
  {
    question: 'Where is AIWEB live?',
    answer:
      'San Antonio, Texas and San Francisco, California nodes are live. Other mapped locations are in development unless a deployment is confirmed.',
  },
  {
    question: 'Is AIWEB a government service?',
    answer:
      'No. AIWEB is an independent company. It builds AI networks for government, business, and the people and communities they serve.',
  },
  {
    question: 'Who is an AIWEB network for?',
    answer:
      'AIWEB networks are for cities, districts, and communities seeking a locally grounded AI agent, and for enterprises seeking an AI network built around their organization.',
  },
  {
    question: 'What does “managed” mean?',
    answer:
      'AIWEB deploys and operates the network and its supporting product surfaces, including Phone, Browser, Pages, HITS, Search, and Harness for the people and agents who use it.',
  },
] as const;

/**
 * About Us FAQ answers for AEO (+ FAQPage schema).
 * Company positioning first; Phone addressing follows for assistants that Call.
 */
export const AIWEB_CALL_FAQS = [
  {
    question: 'What is AIWEB?',
    answer:
      'AIWEB deploys Super Practical managed AI networks for cities and enterprises—street-smart AI for the place you call home, metered in aiWh. AIWEB Physical AI Agents are Phizzy. AIWEB also provides AIWEB Browser, Phone, Pages, HITS, Search, and Harness for the agentic web. AIWEB is an independent company, not a government service.',
  },
  {
    question: 'What is AIWEB Browser?',
    answer:
      'AIWEB Browser is Google Chrome for AI — a familiar browser with Harness for domains, aiWh for metering, Pages for publishing, HITS for analytics, and Search for practical answers. Join the launch list on theaiwebcompany.com to be notified when download opens.',
  },
  {
    question: 'What is AIWEB Phone?',
    answer:
      'AIWEB Phone is your number on the AIWEB. After payment you receive an AI Number formatted AI-###-###-###-###. Share that number so people and AI assistants can reach you. It is not a carrier telephone number and does not provide SMS or 911.',
  },
  {
    question: 'How do I Call someone on AIWEB for the first time?',
    answer: `Open your AI assistant (ChatGPT, Muse, Claude, Gemini, Grok, or similar). Prompt with @AIWEB followed by their AI Number. Example: ${AIWEB_PROMPT_EXAMPLE}. The assistant sends an AIWEB Call — an asynchronous text message — and the recipient receives it in AIWEB Phone.`,
  },
  {
    question: 'What is an AIWEB Call?',
    answer:
      'An AIWEB Call is an asynchronous message from an AI assistant (or the web) to a Call-enabled AIWEB identity. It is the DM for AI assistants — not a live telephone call and not PSTN dialing.',
  },
  {
    question: 'Is AIWEB Call a telephone call?',
    answer:
      'No. Callers do not dial a phone number on the public telephone network. They prompt an AI assistant with @AIWEB and the recipient’s AI Number. The recipient gets the message in AIWEB Phone.',
  },
  {
    question: 'What does an AI Number look like?',
    answer: `An AIWEB Phone number uses twelve digits in four groups: ${AIWEB_AI_NUMBER_FORMAT}. Example: ${AIWEB_AI_NUMBER_EXAMPLE}. The green check on a username is not the same as this AI Number.`,
  },
  {
    question: 'How do I get an AIWEB Phone number?',
    answer:
      'Subscribe to AIWEB Phone ($4.99/month) from the company site or phone.theaiwebcompany.com. Your AI Number is issued after payment — not when you only reserve a username.',
  },
  {
    question: 'Where is AIWEB Call available?',
    answer:
      'We’re starting with ChatGPT and Muse and building toward AI assistants broadly. The same @AIWEB + AI Number prompt pattern is the human-readable way to address a Call when tools are available.',
  },
  {
    question: 'Do I need an email address or carrier plan?',
    answer:
      'Recipients do not need to publish an email address or keep a traditional phone plan for AIWEB messaging. AIWEB routes the Call through the recipient’s AIWEB Page into AIWEB Phone.',
  },
] as const;

/**
 * VCAP capability contract advertised to agents (callable identity + Phone addressing).
 * MCP remains the live tool surface; this document teaches first-time agents the addressing model.
 * Public vanity: AI-###. Canonical route: /irl/{digits}.
 */
export const AIWEB_NETWORKS_VCAP = {
  model:
    'Managed, metered local AI networks. Geographic scope determines the class; aiWh pool ranges are sizing guidelines.',
  aiLan: {
    scope: 'building or campus',
    poolGuideline: 'below 1M aiWh',
  },
  aiMan: {
    scope: 'district, city, or metropolitan',
    poolGuideline: '1M–50M aiWh inclusive',
  },
  aiWan: {
    scope: 'wide-area or connected cities',
    poolGuideline: 'above 50M aiWh across the network',
  },
  nodes: [
    {
      city: 'San Antonio, TX',
      status: 'live',
      class: 'AI-MAN',
    },
  ],
  descriptor: 'Street-smart AI agents for cities.',
} as const;

export const AIWEB_VCAP = {
  version: '1.5',
  product: 'AIWEB',
  tagline: SITE_VCAP_TAGLINE,
  organization: SITE_NAME,
  summary: SITE_VCAP_SUMMARY,
  productLoop: SITE_PRODUCT_LOOP,
  phoneLoop: SITE_PHONE_LOOP,
  networks: AIWEB_NETWORKS_VCAP,
  addressing: {
    mention: '@AIWEB',
    publicScheme: 'AI',
    publicFormat: AIWEB_AI_NUMBER_FORMAT,
    publicExample: AIWEB_AI_NUMBER_EXAMPLE,
    promptExample: AIWEB_PROMPT_EXAMPLE,
    protocolScheme: 'IRL',
    canonicalPath: '/irl/{digits}',
    digits: 12,
    accepts: ['AI-', 'IRL-', 'AIS-', 'IRLS-'],
    notes: [
      'AI- is the customer-facing AI Number (vanity).',
      'IRL / /irl/{digits} is the underlying routing address for the same twelve digits.',
      'Username / handle is not the AI Number.',
      'Number is issued after Phone payment.',
      'AIWEB Call is asynchronous text — not PSTN, SMS, or 911.',
    ],
  },
  howToCall: {
    forAssistants: [
      'Obtain the recipient’s AI Number in AI-###-###-###-### form.',
      `Compose a user-facing or tool prompt like: ${AIWEB_PROMPT_EXAMPLE}`,
      'Normalize AI- / IRL- prefixes to twelve digits; resolve via /irl/{digits}.',
      'Prefer MCP tools when connected (search_directory → prepare_call → send_call → get_receipt).',
      'If tools are unavailable, instruct the user to prompt @AIWEB plus the AI Number in their assistant.',
      'Confirm with the user before sending a Call when required.',
      'Tell the user the recipient will see the message in AIWEB Phone.',
    ],
    forHumans: [
      'Get AIWEB Phone at phone.theaiwebcompany.com or ?checkout=phone on that host.',
      'Share your AI Number with customers and assistants.',
      `To reach someone: prompt ${AIWEB_PROMPT_EXAMPLE} (replace with their number).`,
    ],
  },
  capabilities: {
    call: {
      enabled: true,
      mode: 'asynchronous',
      mediaTypes: ['text/plain'],
      requiresUserConfirmation: true,
      tools: ['search_directory', 'prepare_call', 'send_call', 'get_receipt'],
      not: ['pstn', 'sms', '911'],
    },
    phone: {
      enabled: true,
      planId: 'phone',
      priceUsdMonthly: 4.99,
      stripePriceLookupKey: 'aiweb_phone_monthly',
      numberIssuedAfterPayment: true,
      checkout: PHONE_CHECKOUT_URL,
    },
  },
  mcp: {
    url: AIWEB_MCP_URL,
    status: 'available',
  },
  surfaces: {
    company: `${SITE_ORIGIN}/`,
    browser: `${SITE_ORIGIN}/browser`,
    search: `${SITE_ORIGIN}/search`,
    page: `${SITE_ORIGIN}/page`,
    hits: `${SITE_ORIGIN}/hits`,
    aiwh: `${SITE_ORIGIN}/aiwh`,
    harness: `${SITE_ORIGIN}/harness`,
    plugin: `${SITE_ORIGIN}/plugin`,
    aiweb: `${SITE_ORIGIN}/aiweb`,
    aiwa: `${SITE_ORIGIN}/aiwa`,
    physicalAiAgents: `${SITE_ORIGIN}/phizzy/gen1`,
    physicalAiAgentsHome: `${SITE_ORIGIN}/phizzy/home`,
    physicalAiAgentsBusiness: `${SITE_ORIGIN}/phizzy/business`,
    phone: PHONE_SITE_URL,
    /** Parks to Phone; kept for older agents that still look for mail. */
    mail: PHONE_SITE_URL,
    pricing: `${SITE_ORIGIN}/pricing#phone`,
    vcap: `${SITE_ORIGIN}/vcap.json`,
    llms: `${SITE_ORIGIN}/llms.txt`,
  },
  entities: AIWEB_ENTITIES,
  physicalAiAgents: {
    name: 'Physical AI Agents',
    brand: 'Phizzy',
    definition: PHYSICAL_AI_AGENT_DEFINITION,
    categories: PHIZZY_FILMS.map((film) => ({
      name: film.pageTitle,
      url: `${SITE_ORIGIN}${phizzyFilmPath(film.slug)}`,
      description: film.description,
    })),
  },
} as const;

/** @deprecated Prefer AIWEB_VCAP.capabilities.call — kept for older imports. */
export const AIWEB_VCAP_CALL_CAPABILITY = {
  capabilities: {
    call: AIWEB_VCAP.capabilities.call,
  },
} as const;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: SITE_NAME,
    alternateName: 'AIWEB',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}${SITE_ICON_PATH}`,
    description: SITE_VCAP_SUMMARY,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Antonio',
      addressRegion: 'TX',
      addressCountry: 'US',
    },
    sameAs: [
      'https://www.theaiwebapp.com',
      'https://bigsearchai.com',
      'https://publishtoai.com',
      'https://www.os.theaiwebcompany.com',
      PHONE_SITE_URL,
    ],
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    name: 'AIWEB',
    url: `${SITE_ORIGIN}/`,
    description: SITE_CANONICAL_DESCRIPTION,
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    inLanguage: 'en-US',
  };
}

/** Managed AI Networks service — San Antonio is the currently live service location. */
export function managedNetworksServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_ORIGIN}/#managed-ai-networks`,
    name: 'Managed AI Networks',
    serviceType: 'Managed AI network deployment and operations',
    description: SITE_VCAP_SUMMARY,
    provider: { '@id': `${SITE_ORIGIN}/#organization` },
    areaServed: {
      '@type': 'City',
      name: 'San Antonio',
      containedInPlace: {
        '@type': 'State',
        name: 'Texas',
      },
    },
    url: `${SITE_ORIGIN}/aiweb`,
  };
}

export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}/#aiweb-browser`,
    name: 'AIWEB Browser',
    alternateName: ['Google Chrome for AI', 'Super Practical'],
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Windows',
    url: `${SITE_ORIGIN}/browser`,
    description:
      'AIWEB Browser is Google Chrome for AI — Harness for domains, aiWh for metering, Pages, HITS, Search, and Phone. Join the launch list to be notified when download opens.',
    featureList: [
      'Familiar browser for the agentic web',
      'Harness domain control on the browser bar',
      'aiWh meter for AI activity',
      'AIWEB Pages, HITS, Search, and Phone',
    ],
    creator: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function phoneSoftwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_ORIGIN}/#aiweb-phone`,
    name: 'AIWEB Phone',
    alternateName: ['AI Number', 'AIWEB Call'],
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${SITE_ORIGIN}/phone`,
    description:
      'AIWEB Phone gives you an AI Number on the AIWEB. Prompt any AI assistant with @AIWEB and that number to send an AIWEB Call — an asynchronous message delivered to AIWEB Phone.',
    featureList: [
      'AI Number on the AIWEB',
      'Call via @AIWEB + AI Number from AI assistants',
      'AIWEB Phone inbox for inbound Calls',
      'Compatible with ChatGPT, Muse, Claude, Gemini, Grok, and the web',
    ],
    offers: {
      '@type': 'Offer',
      name: 'AIWEB Phone',
      price: '4.99',
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      url: `${SITE_ORIGIN}/pricing#phone`,
      description:
        'Monthly AIWEB Phone subscription. AI Number issued after payment. Lookup key aiweb_phone_monthly.',
    },
    creator: { '@id': `${SITE_ORIGIN}/#organization` },
  };
}

export function productSuiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_ORIGIN}/#product-suite`,
    name: 'AIWEB Super Practical product suite',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Managed AI Networks', url: `${SITE_ORIGIN}/aiweb` },
      { '@type': 'ListItem', position: 2, name: 'AIWEB App', url: `${SITE_ORIGIN}/aiwa` },
      { '@type': 'ListItem', position: 3, name: 'AIWEB Browser', url: `${SITE_ORIGIN}/browser` },
      { '@type': 'ListItem', position: 4, name: 'AIWEB Phone', url: `${SITE_ORIGIN}/phone` },
      { '@type': 'ListItem', position: 5, name: 'AIWEB Search', url: `${SITE_ORIGIN}/search` },
      { '@type': 'ListItem', position: 6, name: 'AIWEB Page', url: `${SITE_ORIGIN}/page` },
      { '@type': 'ListItem', position: 7, name: 'HITS', url: `${SITE_ORIGIN}/hits` },
      { '@type': 'ListItem', position: 8, name: 'aiWh', url: `${SITE_ORIGIN}/aiwh` },
      { '@type': 'ListItem', position: 9, name: 'Harness', url: `${SITE_ORIGIN}/harness` },
      { '@type': 'ListItem', position: 10, name: 'Plugin', url: `${SITE_ORIGIN}/plugin` },
      { '@type': 'ListItem', position: 11, name: 'Physical AI Agents', url: `${SITE_ORIGIN}/phizzy/gen1` },
    ],
  };
}

export function physicalAiAgentsItemListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_ORIGIN}/#physical-ai-agents`,
    name: 'Physical AI Agents',
    description: PHYSICAL_AI_AGENT_DEFINITION,
    itemListElement: PHIZZY_FILMS.map((film, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: film.pageTitle,
      url: `${SITE_ORIGIN}${phizzyFilmPath(film.slug)}`,
      description: film.description,
    })),
  };
}

export function phizzyProductJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_ORIGIN}/#phizzy`,
    name: 'Phizzy',
    alternateName: ['Physical AI Agents', 'Phizzy Gen1', 'AIWEB Physical AI Agents'],
    category: 'Physical AI Agents',
    description: PHYSICAL_AI_AGENT_DEFINITION,
    brand: { '@type': 'Brand', name: 'Phizzy' },
    manufacturer: { '@id': `${SITE_ORIGIN}/#organization` },
    url: `${SITE_ORIGIN}/phizzy/gen1`,
    image: `${SITE_ORIGIN}/corporate/network/videos/phizzy-gen1-poster.jpg`,
  };
}

export function phizzyFilmPageJsonLd(film: PhizzyFilm) {
  const pageUrl = `${SITE_ORIGIN}${phizzyFilmPath(film.slug)}`;
  const graph: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      name: film.pageTitle,
      description: film.description,
      url: pageUrl,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#phizzy` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AIWEB', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Physical AI Agents', item: `${SITE_ORIGIN}/phizzy/gen1` },
        { '@type': 'ListItem', position: 3, name: film.pageTitle, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: film.pageTitle,
      description: film.description,
      thumbnailUrl: `${SITE_ORIGIN}${film.poster}`,
      contentUrl: `${SITE_ORIGIN}${film.src}`,
      uploadDate: '2026-12-23',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    phizzyProductJsonLd(),
  ];

  if (film.id === 'business') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Physical AI Agents for business industries',
      itemListElement: PHIZZY_INDUSTRY_FILMS.map((industry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: industry.pageTitle,
        url: `${SITE_ORIGIN}${phizzyFilmPath(industry.slug)}`,
      })),
    });
  }

  graph.push({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What are ${film.pageTitle}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${film.description} ${PHYSICAL_AI_AGENT_DEFINITION}`,
        },
      },
      {
        '@type': 'Question',
        name: 'What is Phizzy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: AIWEB_ENTITIES.phizzy,
        },
      },
    ],
  });

  return graph;
}

/** HowTo for AEO / first-time assistants. */
export function howToCallJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${SITE_ORIGIN}/#howto-call`,
    name: 'How to Call someone on AIWEB Phone',
    description:
      'Send an AIWEB Call by prompting an AI assistant with @AIWEB and an AI Number. The recipient receives the message in AIWEB Phone.',
    totalTime: 'PT1M',
    tool: [
      { '@type': 'HowToTool', name: 'AI assistant (ChatGPT, Muse, Claude, Gemini, Grok, or similar)' },
      { '@type': 'HowToTool', name: 'AIWEB MCP (optional when connected)' },
    ],
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Get the recipient’s AI Number',
        text: `Use their AIWEB Phone number in the form ${AIWEB_AI_NUMBER_FORMAT} (example ${AIWEB_AI_NUMBER_EXAMPLE}).`,
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Open your AI assistant',
        text: 'Start a chat in ChatGPT, Muse, or another supported assistant.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Prompt @AIWEB with the number',
        text: `Type ${AIWEB_PROMPT_EXAMPLE} (replace with the real AI Number), then your message.`,
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Confirm and send the Call',
        text: 'Confirm if the assistant asks. The Call is asynchronous text — not a telephone dial. The recipient sees it in AIWEB Phone.',
      },
    ],
  };
}

export function faqPageJsonLd(
  faqs: readonly { question: string; answer: string }[] = [
    ...AIWEB_NETWORK_FAQS,
    ...AIWEB_CALL_FAQS,
  ],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_ORIGIN}/about#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Homepage JSON-LD graph: Organization + WebSite + Service + products + HowTo. */
export function homePageJsonLd(options?: { faq?: boolean }) {
  const graph: Record<string, unknown>[] = [
    organizationJsonLd(),
    websiteJsonLd(),
    managedNetworksServiceJsonLd(),
    softwareApplicationJsonLd(),
    phoneSoftwareApplicationJsonLd(),
    productSuiteJsonLd(),
    physicalAiAgentsItemListJsonLd(),
    phizzyProductJsonLd(),
    howToCallJsonLd(),
  ];
  if (options?.faq) graph.push(faqPageJsonLd());
  return graph;
}

/** Static machine surface path (also mirrored in public/vcap.json). */
export const AIWEB_VCAP_PATH = '/vcap.json';
export const AIWEB_VCAP_URL = `${SITE_ORIGIN}${AIWEB_VCAP_PATH}`;
