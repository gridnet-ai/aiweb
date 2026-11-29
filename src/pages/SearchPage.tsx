import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { BROWSER_DOWNLOAD_URL, BROWSER_PATH, SEARCH_PATH } from '@/lib/corpSiteRoutes';
import { Link } from 'react-router-dom';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

type SearchSectionImage = {
  src: string;
  alt: string;
};

const SEARCH_SECTIONS: readonly {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  images: readonly SearchSectionImage[];
}[] = [
  {
    id: 'summary',
    eyebrow: 'AIWEB Summary',
    title: 'Start with a clear answer.',
    body: 'AIWEB Summary gives you a practical starting point for the question you asked — with source references you can check, customer search intent prompts, and a map preview when place matters. Scan first, then open a citation or follow a sharper angle.',
    images: [
      {
        src: '/brand/search/screen-summary.png',
        alt: 'AIWEB Search showing an AIWEB Summary for commercial property investing in New York, with source chips and a map preview.',
      },
      {
        src: '/brand/search/summary-intent.png',
        alt: 'Expanded AIWEB Summary with customer search intention stages and pricing and cost signals for New York commercial real estate.',
      },
      {
        src: '/brand/search/summary-detail.png',
        alt: 'Continued AIWEB Summary covering zoning conversion, page and CTA improvements, and categorized source references with a Show less control.',
      },
    ],
  },
  {
    id: 'places',
    eyebrow: 'Places and map',
    title: 'Connect information to a place.',
    body: 'When a search has a location, pins and a map put nearby and regional context next to the answer. Expand the map, inspect entities on it, and keep reading related results underneath — so place stays part of the search, not a separate detour.',
    images: [
      {
        src: '/brand/search/screen-places-map.png',
        alt: 'AIWEB Search Places map of the New York area with pins, plus Across AI results beneath the map.',
      },
    ],
  },
  {
    id: 'across',
    eyebrow: 'Across AI and the web',
    title: 'Move from the answer to the useful parts of the web.',
    body: 'After the summary, Search surfaces AIWEB Pages and web listings, then images and videos when they help you compare and learn. One search can stay concise and still open the formats you need next.',
    images: [
      {
        src: '/brand/search/screen-web-results.png',
        alt: 'AIWEB Search web results with green titles, an Images row, and a Videos row for commercial real estate topics.',
      },
    ],
  },
  {
    id: 'next',
    eyebrow: 'Related searches and next steps',
    title: 'Turn a search into your next useful question.',
    body: 'Related prompts, follow-up suggestions, and answer controls help you narrow or expand without starting over. Sponsored placements stay clearly labeled so paid context never masquerades as the answer.',
    images: [
      {
        src: '/brand/search/screen-next-steps.png',
        alt: 'AIWEB Search related prompts, Want to go further suggestions, aiWh meter, and a labeled sponsored Wings & Beer listing.',
      },
    ],
  },
];

export function SearchPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'AIWEB Search | Search on the AI Web',
    description:
      'Search across AI and the web in the AIWEB Browser. Get a clear summary, source references, places, images, videos, and useful next steps in one search experience.',
    canonicalPath: SEARCH_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="search-mkt">
        <section className="search-mkt-hero" aria-label="AIWEB Search">
          <div className="search-mkt-hero-copy">
            <p className="search-mkt-status">Now live in the AIWEB Browser</p>
            <div className="search-mkt-brand-row">
              <img
                className="search-mkt-brand-mark"
                src="/brand/mail/aiweb-cloud.png"
                alt=""
                aria-hidden
              />
              <p className="search-mkt-brand">AIWEB Search</p>
            </div>
            <h1 className="search-mkt-headline">
              One big search across all the AI models and the web. One practical answer.
            </h1>
            <p className="search-mkt-support">
              Search brings together a clear summary, source references, place context, images,
              videos, and follow-up paths — formally Big Search, now live in the AIWEB Browser.
            </p>
            <div className="search-mkt-cta-row">
              <a
                className="search-mkt-download"
                href={BROWSER_DOWNLOAD_URL}
                download="AIWEB-Browser-Setup-win-x64.zip"
              >
                Get the AIWEB Browser
              </a>
              <a className="search-mkt-inpage" href="#search-how">
                See how it works
              </a>
            </div>
          </div>
          <figure className="search-mkt-hero-visual">
            <img
              src="/brand/search/screen-summary.png"
              alt="AIWEB Search on a phone-sized results view with AIWEB Summary, sources, and a map preview."
            />
          </figure>
        </section>

        <section id="search-how" className="search-mkt-sections" aria-label="How AIWEB Search works">
          <ul className="search-mkt-section-list">
            {SEARCH_SECTIONS.map((section, index) => (
              <li
                key={section.id}
                id={`search-${section.id}`}
                className={`search-mkt-section${index % 2 === 1 ? ' search-mkt-section--flip' : ''}`}
              >
                <div className="search-mkt-section-copy">
                  <p className="search-mkt-section-eyebrow">{section.eyebrow}</p>
                  <h2 className="search-mkt-section-title">{section.title}</h2>
                  <p className="search-mkt-section-body">{section.body}</p>
                </div>
                <figure
                  className={`search-mkt-section-visual${
                    section.images.length > 1 ? ' search-mkt-section-visual--stack' : ''
                  }`}
                >
                  {section.images.map((image, imageIndex) =>
                    section.id === 'summary' && imageIndex === 0 ? (
                      <span key={image.src} className="search-mkt-section-fade">
                        <img src={image.src} alt={image.alt} />
                      </span>
                    ) : (
                      <img key={image.src} src={image.src} alt={image.alt} />
                    ),
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="search-mkt-close" aria-label="Try AIWEB Search">
          <h2 className="search-mkt-close-title">Search is live in the AIWEB Browser.</h2>
          <p className="search-mkt-close-lede">
            Get a clear starting answer, see your sources, stay grounded in place, and keep moving
            with the next useful question.
          </p>
          <div className="search-mkt-cta-row search-mkt-cta-row--center">
            <a
              className="search-mkt-download"
              href={BROWSER_DOWNLOAD_URL}
              download="AIWEB-Browser-Setup-win-x64.zip"
            >
              Get the AIWEB Browser
            </a>
            <Link className="search-mkt-inpage" to={BROWSER_PATH}>
              Explore AIWEB Browser
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
