import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { useLandingTheme } from '@/hooks/useLandingTheme';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import { HITS_PATH } from '@/lib/corpSiteRoutes';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/pitchdeck/prosper.css';

const HITS_SIGNALS = [
  {
    id: 'human',
    label: 'Human',
    detail: 'People opening AIWEB Pages from browsers, links, and assistants.',
  },
  {
    id: 'ai',
    label: 'AI',
    detail: 'Agents and crawlers that discover, read, and act on your pages.',
  },
  {
    id: 'search',
    label: 'Search',
    detail: 'Search engines and retrieval systems that surface your business.',
  },
  {
    id: 'page',
    label: 'Page',
    detail: 'Signals tied to each AIWEB Page — what got visited, and how often.',
  },
] as const;

const HITS_RESOURCES = [
  {
    id: 'overview',
    kind: 'Overview',
    title: 'What HITS measures on the AI web',
    href: '#hits-signals',
    image: {
      src: '/corporate/browser/aiweb-browser-hits-macbook.png',
      alt: 'MacBook showing the HITS dashboard.',
    },
  },
  {
    id: 'signals',
    kind: 'Feature brief',
    title: 'Human, AI, Search, and Page traffic signals',
    href: '#hits-about',
    image: {
      src: '/corporate/browser/aiweb-browser-hits-dashboard.png',
      alt: 'HITS chart of human, AI, search, and page signals over time.',
    },
  },
  {
    id: 'seo',
    kind: 'Guide',
    title: 'Using HITS for AEO and GEO',
    href: '#hits-why',
    image: {
      src: '/corporate/browser/aiweb-browser-hiw-hits-icon.png',
      alt: 'HITS product mark on a MacBook screen.',
    },
  },
] as const;

const HITS_FAQS = [
  {
    question: 'What is HITS used for?',
    answer:
      'HITS collects and reports how people, search engines, and AI agents find and visit your AIWEB Pages — so you can see what is working and improve discovery on the AI web.',
  },
  {
    question: 'Is HITS free?',
    answer:
      'HITS reporting is included with AIWEB Phone. There is no separate analytics subscription.',
  },
  {
    question: 'How do I view my HITS?',
    answer:
      'Sign in to AIWEB Phone, open HITS, and pick the page you want to inspect. You’ll see totals over time for human, AI, search, and page signals.',
  },
  {
    question: 'Is HITS an SEO tool?',
    answer:
      'HITS is analytics for AEO and GEO — it shows whether your AIWEB Pages are being found by people, search, and agents. Use it to improve discovery the way you’d use analytics for the open web.',
  },
  {
    question: 'How much does HITS cost?',
    answer:
      'Nothing extra. AIWEB Phone is $4.99/month and includes HITS for your published pages.',
  },
] as const;

export function HitsPage() {
  const { isDark } = useLandingTheme();
  useMarketingPageSeo({
    title: 'HITS — Human & Intelligent Traffic Signals',
    description:
      'HITS gives you the tools to understand discovery on the AI web — how people, search engines, and AI agents find and visit your pages.',
    canonicalPath: HITS_PATH,
  });

  return (
    <div className={`landing-v2${isDark ? ' landing-v2--dark' : ''}`}>
      <LandingNavV2 />
      <main className="hits-mkt">
        <section className="hits-mkt-hero" aria-label="HITS">
          <div className="hits-mkt-hero-copy">
            <p className="hits-mkt-brand">HITS</p>
            <h1 className="hits-mkt-headline">The Google Analytics for AI.</h1>
            <p className="hits-mkt-support">
              HITS gives you the tools to understand discovery on the AI web — and improve how
              people, search, and agents find your business.
            </p>
            <div className="hits-mkt-cta-row">
              <a className="hits-mkt-inpage" href="#hits-about">
                More information
              </a>
            </div>
          </div>
          <figure className="hits-mkt-hero-visual">
            <img
              src="/corporate/browser/aiweb-browser-hits-macbook.png"
              alt="MacBook showing HITS — Human & Intelligent Traffic Signals dashboard over time."
            />
          </figure>
        </section>

        <section id="hits-about" className="hits-mkt-define" aria-label="What HITS means">
          <div className="hits-mkt-define-inner">
            <div className="prosper-solution-biz-lede-point-row hits-mkt-define-row">
              <span
                className="prosper-solution-biz-lede-icon prosper-solution-biz-lede-icon--hits"
                aria-hidden
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 20v-7M12 20V8M19 20V3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="hits-mkt-define-tagline">HITS — Google Analytics for AI.</span>
            </div>
            <p className="prosper-solution-biz-definition hits-mkt-definition">
              <span className="prosper-solution-biz-definition-term">HITS</span>
              <span className="prosper-solution-biz-definition-pos">noun</span>
              <span className="prosper-solution-biz-definition-body">
                Human and Intelligence Traffic Signals — analytics for the AI web, measuring how
                people, search engines, and AI agents find and visit a business’s pages.
              </span>
            </p>
          </div>
        </section>

        <section id="hits-signals" className="hits-mkt-signals" aria-label="What HITS measures">
          <div className="hits-mkt-signals-head">
            <h2 className="hits-mkt-section-title">What gets measured</h2>
            <p className="hits-mkt-section-lede">
              Track where discovery comes from, how pages perform, and which signals matter when
              customers and agents find you.
            </p>
          </div>
          <ul className="hits-mkt-signal-list">
            {HITS_SIGNALS.map((signal) => (
              <li key={signal.id} className={`hits-mkt-signal hits-mkt-signal--${signal.id}`}>
                <span className="hits-mkt-signal-dot" aria-hidden />
                <div className="hits-mkt-signal-copy">
                  <h3 className="hits-mkt-signal-label">{signal.label}</h3>
                  <p className="hits-mkt-signal-detail">{signal.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="hits-why" className="hits-mkt-why" aria-label="AEO and GEO">
          <div className="hits-mkt-why-copy">
            <h2 className="hits-mkt-section-title">Built for AEO &amp; GEO</h2>
            <p className="hits-mkt-section-lede">
              Foundation models move faster than businesses can adopt them. HITS shows whether your
              AIWEB Pages are being found — by people, search, and AI agents — so you can publish,
              measure, and improve.
            </p>
            <dl className="hits-mkt-aeo-geo">
              <div className="hits-mkt-aeo-geo-item">
                <dt>
                  <span className="hits-mkt-aeo-geo-term">GEO</span>
                  <span className="hits-mkt-aeo-geo-pos">noun</span>
                </dt>
                <dd>
                  Generative Engine Optimization — the protocols and page framework AI systems use
                  to discover and read you, such as an AIWEB Page /{' '}
                  <a
                    href="https://web4page.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Web4 Page
                  </a>
                  .
                </dd>
              </div>
              <div className="hits-mkt-aeo-geo-item">
                <dt>
                  <span className="hits-mkt-aeo-geo-term">AEO</span>
                  <span className="hits-mkt-aeo-geo-pos">noun</span>
                </dt>
                <dd>
                  Answer Engine Optimization — the content you put into that framework so answer
                  engines and agents can understand, cite, and act on your business.
                </dd>
              </div>
            </dl>
          </div>
          <figure className="hits-mkt-why-visual">
            <img
              src="/corporate/browser/aiweb-browser-hits-dashboard.png"
              alt="HITS dashboard — Human & Intelligent Traffic Signals over time."
            />
          </figure>
        </section>

        <section id="hits-resources" className="hits-mkt-resources" aria-label="Resources">
          <h2 className="hits-mkt-section-title hits-mkt-resources-title">Resources</h2>
          <ul className="hits-mkt-resource-grid">
            {HITS_RESOURCES.map((resource) => (
              <li key={resource.id} className="hits-mkt-resource">
                <a className="hits-mkt-resource-link" href={resource.href}>
                  <span className="hits-mkt-resource-media">
                    <img src={resource.image.src} alt={resource.image.alt} />
                  </span>
                  <span className="hits-mkt-resource-kind">{resource.kind}</span>
                  <span className="hits-mkt-resource-heading">{resource.title}</span>
                  <span className="hits-mkt-resource-more">Read more</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="hits-faq" className="hits-mkt-faq" aria-label="HITS FAQ">
          <h2 className="hits-mkt-section-title">Questions about HITS</h2>
          <div className="hits-mkt-faq-list">
            {HITS_FAQS.map((item) => (
              <details key={item.question} className="hits-mkt-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="hits-mkt-close" aria-label="HITS question">
          <h2 className="hits-mkt-close-title">How many HITS did your page get this month?</h2>
        </section>
      </main>
    </div>
  );
}
