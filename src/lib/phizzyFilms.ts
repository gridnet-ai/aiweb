export const PHIZZY_PATH = '/phizzy';
export const PHIZZY_MANUFACTURING_ONE_PAGER_PDF = '/corporate/phizzy/AIWEB-Manufacturing-One-Pager.pdf';
export const PHIZZY_MANUFACTURING_ONE_PAGER_PREVIEW = '/corporate/phizzy/AIWEB-Manufacturing-One-Pager.png';

const PHIZZY_SLUG_ALIASES: Record<string, string> = {
  'data-center-and-factories': 'advanced-manufacturing',
  'factory-campus': 'advanced-manufacturing',
};

export const PHIZZY_FILMS = [
  {
    id: 'gen1',
    slug: 'gen1',
    title: 'Phizzy Gen1',
    navLabel: 'Desks and Buildings',
    pageTitle: 'Physical AI Agents for Desks and Buildings',
    src: '/corporate/network/videos/phizzy-gen1.mp4',
    poster: '/corporate/network/videos/phizzy-gen1.png',
    label: 'Phizzy Gen1 product film.',
    description:
      'Phizzy Gen1 is a physical AI agent designed to sit on your desk or live in your building.',
    keywords: 'physical AI agents, Phizzy Gen1, desks, buildings, Ai-WiFi',
  },
  {
    id: 'remote-work',
    slug: 'remote-work',
    title: 'Remote work',
    navLabel: 'Remote Work',
    pageTitle: 'Physical AI Agents for Remote Work',
    src: '/corporate/network/videos/phizzy-remote-work.mp4',
    poster: '/corporate/network/videos/phizzy-remote-work.jpg',
    label: 'Phizzy on a remote-work desk.',
    description:
      'Physical AI agents for remote work. Phizzy sits on your desk and brings a managed Ai-WiFi network to the place you work.',
    keywords: 'physical AI agents, remote work, Phizzy, Ai-WiFi, portable AI network',
  },
  {
    id: 'factory-campus',
    slug: 'advanced-manufacturing',
    title: 'Advanced Manufacturing',
    navLabel: 'Advanced Manufacturing',
    pageTitle: 'Physical AI Agents for Advanced Manufacturing',
    src: '/corporate/network/videos/phizzy-factory-campus.mp4',
    poster: '/corporate/network/videos/phizzy-factory-campus.jpg',
    label: 'Phizzy across a manufacturing campus.',
    description:
      'Physical AI agents for advanced manufacturing. Phizzy G1 is a compact Ai-WiFi gateway that gives factory workers a department-specific AI agent for equipment, procedures, and shift handoffs.',
    keywords:
      'physical AI agents, advanced manufacturing, Phizzy G1, shop floor AI, Ai-WiFi, industrial AI, factory AI agent, department AI agent',
  },
  {
    id: 'hospital-campus',
    slug: 'medical-industry',
    title: 'Medical Industry',
    navLabel: 'Healthcare',
    pageTitle: 'Physical AI Agents for Healthcare',
    src: '/corporate/network/videos/phizzy-hospital-campus.mp4',
    poster: '/corporate/network/videos/phizzy-hospital-campus.jpg',
    label: 'Phizzy across a hospital campus.',
    description:
      'Physical AI agents for healthcare. Phizzy brings a managed Ai-WiFi network and a local AI agent to hospital and medical campuses.',
    keywords: 'physical AI agents, healthcare, medical industry, hospital campus, Phizzy, Ai-WiFi',
  },
  {
    id: 'university',
    slug: 'education',
    title: 'Education',
    navLabel: 'Education',
    pageTitle: 'Physical AI Agents for Education',
    src: '/corporate/network/videos/phizzy-university.mp4',
    poster: '/corporate/network/videos/phizzy-university.jpg',
    label: 'Phizzy across a university campus.',
    description:
      'Physical AI agents for education. Phizzy brings a managed Ai-WiFi network and a local AI agent to campuses and learning buildings.',
    keywords: 'physical AI agents, education, university campus, Phizzy, Ai-WiFi',
  },
  {
    id: 'event-venue',
    slug: 'event-venue',
    title: 'Event Venue',
    navLabel: 'Event Venues',
    pageTitle: 'Physical AI Agents for Event Venues',
    src: '/corporate/network/videos/phizzy-event-venue.mp4',
    poster: '/corporate/network/videos/phizzy-event-venue.jpg',
    label: 'Phizzy at an event venue.',
    description:
      'Physical AI agents for event venues. Phizzy brings a managed Ai-WiFi network and a local AI agent to stadiums, halls, and live events.',
    keywords: 'physical AI agents, event venues, stadiums, Phizzy, Ai-WiFi',
  },
  {
    id: 'law-firm',
    slug: 'law',
    title: 'Law',
    navLabel: 'Law',
    pageTitle: 'Physical AI Agents for Law',
    src: '/corporate/network/videos/phizzy-law-firm.mp4',
    poster: '/corporate/network/videos/phizzy-law-firm.jpg',
    label: 'Phizzy at a law firm.',
    description:
      'Physical AI agents for law. Phizzy brings a managed Ai-WiFi network and a local AI agent to law firms and legal offices.',
    keywords: 'physical AI agents, law, law firm, legal office, Phizzy, Ai-WiFi',
  },
  {
    id: 'defense',
    slug: 'defense',
    title: 'Defense',
    navLabel: 'Defense',
    pageTitle: 'Physical AI Agents for Defense',
    src: '/corporate/network/videos/phizzy-defense.mp4',
    poster: '/corporate/network/videos/phizzy-defense.jpg',
    label: 'Phizzy at a defense forward operating base.',
    description:
      'Physical AI agents for defense. Phizzy brings a managed Ai-WiFi network and a local AI agent to bases and field operations.',
    keywords: 'physical AI agents, defense, military bases, Phizzy, Ai-WiFi',
  },
] as const;

export type PhizzyFilm = (typeof PHIZZY_FILMS)[number];

export function phizzyFilmPath(slug: string): string {
  return `${PHIZZY_PATH}/${slug}`;
}

export function resolvePhizzySlug(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  return PHIZZY_SLUG_ALIASES[slug] ?? slug;
}

export function getPhizzyFilm(slug: string | undefined): PhizzyFilm | undefined {
  const resolved = resolvePhizzySlug(slug);
  return PHIZZY_FILMS.find((film) => film.slug === resolved);
}
