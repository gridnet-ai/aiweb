export const PHIZZY_PATH = '/phizzy';

export const PHIZZY_FILMS = [
  {
    id: 'gen1',
    slug: 'gen1',
    title: 'Phizzy Gen1',
    src: '/corporate/network/videos/phizzy-gen1.mp4',
    poster: '/corporate/network/videos/phizzy-gen1.png',
    label: 'Phizzy Gen1 product film.',
    description: 'Phizzy Gen1 is a physical AI agent designed to sit on your desk or live in your building.',
  },
  {
    id: 'remote-work',
    slug: 'remote-work',
    title: 'Remote work',
    src: '/corporate/network/videos/phizzy-remote-work.mp4',
    poster: '/corporate/network/videos/phizzy-remote-work.jpg',
    label: 'Phizzy on a remote-work desk.',
    description: 'Phizzy for remote work. A physical AI agent that sits on your desk.',
  },
  {
    id: 'factory-campus',
    slug: 'data-center-and-factories',
    title: 'Data Center and Factories',
    src: '/corporate/network/videos/phizzy-factory-campus.mp4',
    poster: '/corporate/network/videos/phizzy-factory-campus.jpg',
    label: 'Phizzy across a data center and factories.',
    description: 'Phizzy for data centers and factories.',
  },
  {
    id: 'hospital-campus',
    slug: 'medical-industry',
    title: 'Medical Industry',
    src: '/corporate/network/videos/phizzy-hospital-campus.mp4',
    poster: '/corporate/network/videos/phizzy-hospital-campus.jpg',
    label: 'Phizzy across a hospital campus.',
    description: 'Phizzy for the medical industry.',
  },
  {
    id: 'university',
    slug: 'education',
    title: 'Education',
    src: '/corporate/network/videos/phizzy-university.mp4',
    poster: '/corporate/network/videos/phizzy-university.jpg',
    label: 'Phizzy across a university campus.',
    description: 'Phizzy for education.',
  },
  {
    id: 'event-venue',
    slug: 'event-venue',
    title: 'Event Venue',
    src: '/corporate/network/videos/phizzy-event-venue.mp4',
    poster: '/corporate/network/videos/phizzy-event-venue.jpg',
    label: 'Phizzy at an event venue.',
    description: 'Phizzy for event venues.',
  },
  {
    id: 'defense',
    slug: 'defense',
    title: 'Defense',
    src: '/corporate/network/videos/phizzy-defense.mp4',
    poster: '/corporate/network/videos/phizzy-defense.jpg',
    label: 'Phizzy at a defense forward operating base.',
    description: 'Phizzy for defense.',
  },
] as const;

export type PhizzyFilm = (typeof PHIZZY_FILMS)[number];

export function phizzyFilmPath(slug: string): string {
  return `${PHIZZY_PATH}/${slug}`;
}

export function getPhizzyFilm(slug: string | undefined): PhizzyFilm | undefined {
  return PHIZZY_FILMS.find((film) => film.slug === slug);
}
