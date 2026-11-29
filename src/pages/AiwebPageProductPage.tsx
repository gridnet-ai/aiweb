import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { BROWSER_DOWNLOAD_URL, BROWSER_PATH, PAGE_PATH } from '@/lib/corpSiteRoutes';
import { Link } from 'react-router-dom';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';

type PageShotFit = 'workspace' | 'strip' | 'panel' | 'chip';

type PageSectionImage = {
  src: string;
  alt: string;
  fit?: PageShotFit;
};

const PAGE_SECTIONS: readonly {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  images: readonly PageSectionImage[];
}[] = [
  {
    id: 'templates',
    eyebrow: 'Templates',
    title: 'Start from a template. Make it yours.',
    body: 'Choose a purpose-led starting point — Business, Product, Service, Social, Landing, Portfolio, Local, or Brief — then adapt recent pages and assets to your brand. The Publisher gets you to a useful draft faster.',
    images: [
      {
        src: '/brand/page/screen-page-publisher-workspace.png',
        alt: 'AIWEB Pages Publisher workspace showing a business page canvas with assets and editing tools.',
        fit: 'workspace',
      },
    ],
  },
  {
    id: 'build',
    eyebrow: 'Build in context',
    title: 'Put the important details in one place.',
    body: 'Edit on the canvas, pull media from the asset library, and use the AI-assisted build panel to organize identity, offers, answers, and the next customer action — without leaving the AIWEB Browser.',
    images: [
      {
        src: '/brand/page/screen-page-canvas.png',
        alt: 'In-canvas text editing with a selected title on an AIWEB Page draft.',
        fit: 'strip',
      },
      {
        src: '/brand/page/screen-assets.png',
        alt: 'Assets panel with image and document uploads for the AIWEB Page Publisher.',
        fit: 'panel',
      },
    ],
  },
  {
    id: 'review',
    eyebrow: 'Review across screens',
    title: 'Check how the page appears before release.',
    body: 'Switch between Edit, Desktop, Mobile, and AI preview so you can review presentation across screens and AI experiences before you publish.',
    images: [
      {
        src: '/brand/page/screen-preview-controls.png',
        alt: 'Preview controls with Edit, Desktop, Mobile, and AI preview options.',
        fit: 'chip',
      },
    ],
  },
  {
    id: 'publish',
    eyebrow: 'Verify and publish',
    title: 'Publish under a name people recognize.',
    body: 'Connect and verify your domain, preview the page, then publish deliberately from the Browser — so your business page ships under an address customers already know.',
    images: [
      {
        src: '/brand/page/screen-verified-domain.png',
        alt: 'Verified domain card to connect and verify a custom domain for an AIWEB Page.',
        fit: 'chip',
      },
      {
        src: '/brand/page/screen-publish-controls.png',
        alt: 'Preview and Publish controls in the AIWEB Pages Publisher.',
        fit: 'chip',
      },
    ],
  },
  {
    id: 'improve',
    eyebrow: 'Monitor and improve',
    title: 'Improve the page with your approval.',
    body: 'AI Score is a readiness signal for how your page presents to AI. The self-improving loop can check appearance, measure results, and propose draft changes — you approve every change before anything goes live. It does not guarantee rankings, citations, or traffic.',
    images: [
      {
        src: '/brand/page/screen-ai-score.png',
        alt: 'AI Score indicator showing readiness on a 100-point scale.',
        fit: 'chip',
      },
      {
        src: '/brand/page/screen-improvement-loop.png',
        alt: 'Self-Improving Loop settings with scheduled checks and publisher approval before republish.',
        fit: 'panel',
      },
    ],
  },
];

export function AiwebPageProductPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'AIWEB Page | Publish a practical page for people and AI',
    description:
      'Build and publish an AIWEB Page in the AIWEB Browser. Organize your business identity, offers, answers and actions in a page people and AI can use.',
    canonicalPath: PAGE_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="page-mkt">
        <section className="page-mkt-hero" aria-label="AIWEB Page">
          <div className="page-mkt-hero-copy">
            <p className="page-mkt-brand">AIWEB Page</p>
            <h1 className="page-mkt-headline">A practical page for people and AI.</h1>
            <p className="page-mkt-support">
              Build a business page in the AIWEB Browser — identity, offers, answers, media, and
              next actions in one place. Pages is the blue toolbar button that opens the Publisher.
            </p>
            <div className="page-mkt-cta-row">
              <a
                className="page-mkt-download"
                href={BROWSER_DOWNLOAD_URL}
                download="AIWEB-Browser-Setup-win-x64.zip"
              >
                Open AIWEB Browser
              </a>
              <a className="page-mkt-inpage" href="#page-how">
                Explore the Publisher
              </a>
            </div>
          </div>
          <figure className="page-mkt-hero-visual">
            <img
              src="/brand/page/screen-page-publisher-workspace.png"
              alt="AIWEB Pages Publisher editing a business page canvas with rulers, assets, and selected title."
            />
          </figure>
        </section>

        <section id="page-how" className="page-mkt-sections" aria-label="How AIWEB Page works">
          <ul className="page-mkt-section-list">
            {PAGE_SECTIONS.map((section, index) => (
              <li
                key={section.id}
                id={`page-${section.id}`}
                className={`page-mkt-section${index % 2 === 1 ? ' page-mkt-section--flip' : ''}`}
              >
                <div className="page-mkt-section-copy">
                  <p className="page-mkt-section-eyebrow">{section.eyebrow}</p>
                  <h2 className="page-mkt-section-title">{section.title}</h2>
                  <p className="page-mkt-section-body">{section.body}</p>
                </div>
                <figure
                  className={`page-mkt-section-visual${
                    section.images.length > 1 ? ' page-mkt-section-visual--stack' : ''
                  }`}
                >
                  {section.images.map((image) => (
                    <img
                      key={image.src}
                      className={`page-mkt-shot page-mkt-shot--${image.fit ?? 'workspace'}`}
                      src={image.src}
                      alt={image.alt}
                    />
                  ))}
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-mkt-close" aria-label="Create an AIWEB Page">
          <h2 className="page-mkt-close-title">
            Give your business a practical page on the AI Web.
          </h2>
          <p className="page-mkt-close-lede">
            Create, preview, publish, and improve — with approval on every change — inside the
            AIWEB Browser.
          </p>
          <div className="page-mkt-cta-row page-mkt-cta-row--center">
            <a
              className="page-mkt-download"
              href={BROWSER_DOWNLOAD_URL}
              download="AIWEB-Browser-Setup-win-x64.zip"
            >
              Open AIWEB Browser
            </a>
            <Link className="page-mkt-inpage" to={BROWSER_PATH}>
              Explore AIWEB Browser
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
